import { createServerFn } from '@tanstack/react-start'

// Persists a completed demo order to Cloudflare D1. Runs server-side only —
// the `orders` table and `DB` binding are set up in wrangler.jsonc.
export const saveOrder = createServerFn({ method: 'POST' })
  .validator((order) => order)
  .handler(async ({ data }) => {
    const { env } = await import('cloudflare:workers')
    await env.DB.prepare(
      `INSERT INTO orders (id, subtotal, tax, total, items_json, demo)
       VALUES (?, ?, ?, ?, ?, 1)`,
    )
      .bind(data.id, data.subtotal, data.tax, data.total, JSON.stringify(data.items))
      .run()
    return { saved: true }
  })
