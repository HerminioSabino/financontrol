export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { data } = req.body;
  const isFromMe = data?.key?.fromMe;
  const text = data?.message?.conversation || data?.message?.extendedTextMessage?.text;

  if (isFromMe && text) {
    console.log('Gasto recebido do WhatsApp:', text);
    // Aqui você salvaria no banco (ex: Supabase) para o index.html ler
  }

  return res.status(200).json({ status: 'ok' });
}
