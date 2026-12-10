/* eslint-env node */
// Vercel Function: POST /api/chat  ->  Gemini (khóa nằm ở biến môi trường của Vercel)
import { handleChat } from './_gemini.js'

export const config = { maxDuration: 60 }

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST')
        return res.status(405).json({ error: { status: 405, code: 'METHOD', message: 'Chỉ hỗ trợ POST' } })
    }
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown'
    const { status, body } = await handleChat({ body: req.body, env: process.env, ip })
    res.setHeader('Cache-Control', 'no-store')
    return res.status(status).json(body)
}
