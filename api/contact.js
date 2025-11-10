export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  try {
    const body = req.body || {};
    if (!body.fullName || !body.capacity || !body.phone) {
      return res.status(400).json({ error: 'Champs requis manquants.' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
}
