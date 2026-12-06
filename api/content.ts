import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ensureTables, getExpectedAdminPassword, getSql } from './_db.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    await ensureTables();
    const sql = getSql();

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT content, updated_at
        FROM hotel_cms_state
        WHERE id = 'main'
        LIMIT 1
      `;
      if (!rows.length) {
        return res.status(200).json({ content: null, updatedAt: null });
      }
      return res.status(200).json({
        content: rows[0].content,
        updatedAt: rows[0].updated_at,
      });
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      const providedPassword = String(req.headers['x-admin-password'] || '');
      const expectedPassword = await getExpectedAdminPassword();

      if (providedPassword !== expectedPassword) {
        return res.status(401).json({ error: 'No autorizado. Verificá tu contraseña.' });
      }

      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const content = body?.content;
      if (!content || typeof content !== 'object') {
        return res.status(400).json({ error: 'Falta el objeto content.' });
      }

      await sql`
        INSERT INTO hotel_cms_state (id, content, updated_at)
        VALUES ('main', ${JSON.stringify(content)}::jsonb, NOW())
        ON CONFLICT (id)
        DO UPDATE SET
          content = EXCLUDED.content,
          updated_at = NOW()
      `;

      return res.status(200).json({ ok: true, updatedAt: new Date().toISOString() });
    }

    res.setHeader('Allow', 'GET, PUT, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Error in /api/content:', err);
    return res.status(500).json({ error: 'Error conectando con Neon Postgres.' });
  }
}
