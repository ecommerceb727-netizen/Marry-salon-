import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {
  SALON_SERVICES,
  SALON_SPECIALISTS,
  TIME_SLOTS,
} from './src/data/salonData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const BOOKINGS_FILE = path.resolve(DATA_DIR, 'bookings.json');

// Strict path confinement check
if (!BOOKINGS_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid bookings storage path');
}

export interface StoredBooking {
  id: string;
  serviceId: string;
  serviceName: string;
  specialistId: string;
  specialistName: string;
  date: string;
  time: string;
  price: number;
  duration: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  specialRequests: string;
  offerCode: string;
  createdAt: string;
  webhookForwarded: boolean;
}

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, '[]', 'utf-8');
  }
}

function readBookings(): StoredBooking[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookings(bookings: StoredBooking[]): void {
  ensureStorage();
  const tempFile = path.resolve(DATA_DIR, `bookings.${process.pid}.tmp`);
  fs.writeFileSync(tempFile, JSON.stringify(bookings, null, 2), 'utf-8');
  fs.renameSync(tempFile, BOOKINGS_FILE);
}

function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const maxDate = new Date(today.getTime() + 180 * 24 * 60 * 60 * 1000);
  return parsed >= today && parsed <= maxDate;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({limit: '16kb'}));

  app.get('/api/integration-status', (_req, res) => {
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim() || '';
    res.json({
      storageReady: true,
      webhookConfigured: Boolean(webhookUrl && isSafeWebhookUrl(webhookUrl)),
    });
  });

  app.get('/api/availability', (req, res) => {
    const date = typeof req.query.date === 'string' ? req.query.date.trim() : '';
    const specialistId =
      typeof req.query.specialistId === 'string' ? req.query.specialistId.trim() : 'any';

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      res.status(400).json({error: 'Please provide a valid date in YYYY-MM-DD format.'});
      return;
    }

    const bookings = readBookings().filter((b) => b.date === date);
    const totalSpecialists = SALON_SPECIALISTS.length;
    const slotStatus: Record<string, {available: boolean; remainingSpecialists: number}> = {};

    for (const slot of TIME_SLOTS) {
      if (specialistId === 'any') {
        const bookedIds = new Set(
          bookings.filter((b) => b.time === slot).map((b) => b.specialistId),
        );
        const remaining = Math.max(0, totalSpecialists - bookedIds.size);
        slotStatus[slot] = {available: remaining > 0, remainingSpecialists: remaining};
      } else {
        const isTaken = bookings.some(
          (b) => b.time === slot && b.specialistId === specialistId,
        );
        slotStatus[slot] = {
          available: !isTaken,
          remainingSpecialists: isTaken ? 0 : 1,
        };
      }
    }

    res.json({date, specialistId, slots: slotStatus});
  });

  app.post('/api/bookings', async (req, res) => {
    const body = req.body ?? {};
    const serviceId = typeof body.serviceId === 'string' ? body.serviceId.trim() : '';
    const requestedSpecialistId =
      typeof body.specialistId === 'string' ? body.specialistId.trim() : 'any';
    const date = typeof body.date === 'string' ? body.date.trim() : '';
    const time = typeof body.time === 'string' ? body.time.trim() : '';
    const customerName =
      typeof body.customerName === 'string' ? body.customerName.trim() : '';
    const customerPhone =
      typeof body.customerPhone === 'string' ? body.customerPhone.trim() : '';
    const customerEmail =
      typeof body.customerEmail === 'string' ? body.customerEmail.trim().toLowerCase() : '';
    const specialRequests =
      typeof body.specialRequests === 'string' ? body.specialRequests.trim().slice(0, 500) : '';
    const offerCode =
      typeof body.offerCode === 'string' ? body.offerCode.trim().slice(0, 40) : '';

    const service = SALON_SERVICES.find((s) => s.id === serviceId);
    if (!service) {
      res.status(400).json({error: 'Please select a valid salon service.'});
      return;
    }

    if (!isValidDateString(date)) {
      res.status(400).json({error: 'Please choose an upcoming date within the next 180 days.'});
      return;
    }

    if (!TIME_SLOTS.includes(time as (typeof TIME_SLOTS)[number])) {
      res.status(400).json({error: 'Please choose a valid studio appointment time.'});
      return;
    }

    if (customerName.length < 2 || customerName.length > 80) {
      res.status(400).json({error: 'Please enter your full name (2 to 80 characters).'});
      return;
    }

    if (!/^[+\d\s().-]{7,24}$/.test(customerPhone)) {
      res.status(400).json({error: 'Please enter a valid contact phone number.'});
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customerEmail) || customerEmail.length > 120) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }

    const existingBookings = readBookings();
    const bookingsAtSlot = existingBookings.filter((b) => b.date === date && b.time === time);

    let assignedSpecialist =
      requestedSpecialistId === 'any'
        ? SALON_SPECIALISTS.find(
            (spec) => !bookingsAtSlot.some((b) => b.specialistId === spec.id),
          )
        : SALON_SPECIALISTS.find((spec) => spec.id === requestedSpecialistId);

    if (requestedSpecialistId !== 'any' && !assignedSpecialist) {
      res.status(400).json({error: 'Selected specialist was not found.'});
      return;
    }

    if (
      !assignedSpecialist ||
      bookingsAtSlot.some((b) => b.specialistId === assignedSpecialist!.id)
    ) {
      res.status(409).json({
        error:
          'This time slot has just been reserved. Please select another available time or specialist.',
      });
      return;
    }

    const referenceCode = `MA-${date.replace(/-/g, '').slice(2)}-${Math.floor(
      1000 + Math.random() * 9000,
    )}`;

    let webhookForwarded = false;
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim() || '';
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const hookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            referenceCode,
            serviceName: service.name,
            specialistName: assignedSpecialist.name,
            date,
            time,
            price: service.price,
            duration: service.duration,
            customerName,
            customerPhone,
            customerEmail,
            specialRequests,
            offerCode,
          }),
        });
        webhookForwarded = hookRes.ok;
      } catch {
        webhookForwarded = false;
      }
    }

    const newBooking: StoredBooking = {
      id: referenceCode,
      serviceId: service.id,
      serviceName: service.name,
      specialistId: assignedSpecialist.id,
      specialistName: assignedSpecialist.name,
      date,
      time,
      price: service.price,
      duration: service.duration,
      customerName,
      customerPhone,
      customerEmail,
      specialRequests,
      offerCode,
      createdAt: new Date().toISOString(),
      webhookForwarded,
    };

    existingBookings.push(newBooking);
    writeBookings(existingBookings);

    res.status(201).json({
      booking: {
        id: newBooking.id,
        serviceId: newBooking.serviceId,
        serviceName: newBooking.serviceName,
        specialistId: newBooking.specialistId,
        specialistName: newBooking.specialistName,
        date: newBooking.date,
        time: newBooking.time,
        price: newBooking.price,
        duration: newBooking.duration,
        offerCode: newBooking.offerCode,
        webhookForwarded: newBooking.webhookForwarded,
        createdAt: newBooking.createdAt,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true, allowedHosts: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Maison Amarante server running on http://0.0.0.0:${PORT}`);
  });
}

createApp();
