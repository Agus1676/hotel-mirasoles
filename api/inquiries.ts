import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ensureTables, getExpectedAdminPassword, getSql } from './_db.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    await ensureTables();
    const sql = getSql();

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const guestName = String(body?.guestName || 'Consulta Web').slice(0, 140);
      const checkIn = String(body?.checkIn || '');
      const checkOut = String(body?.checkOut || '');
      const nights = Math.max(1, Number(body?.nights || 1));
      const roomName = String(body?.roomName || 'A definir').slice(0, 140);
      const adults = Math.max(1, Number(body?.adults || 2));
      const children = Math.max(0, Number(body?.children || 0));
      const parking = Boolean(body?.parking);
      const comments = String(body?.comments || '').slice(0, 1000);
      const source = String(body?.source || 'cotizador').slice(0, 40);

      if (!checkIn || !checkOut) {
        return res.status(400).json({ error: 'Fechas de check-in y check-out requeridas.' });
      }

      const inserted = await sql`
        INSERT INTO booking_inquiries
          (guest_name, check_in, check_out, nights, room_name, adults, children, parking, comments, source)
        VALUES
          (${guestName}, ${checkIn}::date, ${checkOut}::date, ${nights}, ${roomName}, ${adults}, ${children}, ${parking}, ${comments}, ${source})
        RETURNING id, created_at
      `;

      return res.status(201).json({ ok: true, id: inserted[0].id, createdAt: inserted[0].created_at });
    }

    if (req.method === 'GET') {
      const providedPassword = String(req.headers['x-admin-password'] || '');
      const expectedPassword = await getExpectedAdminPassword();
      if (providedPassword !== expectedPassword) {
        return res.status(401).json({ error: 'No autorizado.' });
      }

      const rows = await sql`
        SELECT
          id,
          guest_name AS "guestName",
          TO_CHAR(check_in, 'YYYY-MM-DD') AS "checkIn",
          TO_CHAR(check_out, 'YYYY-MM-DD') AS "checkOut",
          nights,
          room_name AS "roomName",
          adults,
          children,
          parking,
          comments,
          source,
          created_at AS "createdAt"
        FROM booking_inquiries
        ORDER BY created_at DESC
        LIMIT 100
      `;

      return res.status(200).json({ inquiries: rows });
    }

    if (req.method === 'DELETE') {
      const providedPassword = String(req.headers['x-admin-password'] || '');
      const expectedPassword = await getExpectedAdminPassword();
      if (providedPassword !== expectedPassword) {
        return res.status(401).json({ error: 'No autorizado.' });
      }

      const id = Number(req.query.id);
      if (!Number.isFinite(id) || id <= 0) {
        return res.status(400).json({ error: 'ID inválido.' });
      }

      await sql`DELETE FROM booking_inquiries WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Error in /api/inquiries:', err);
    return res.status(500).json({ error: 'Error conectando con Neon Postgres.' });
  }
}
