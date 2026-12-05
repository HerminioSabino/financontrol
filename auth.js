// api/auth.js — Proxy seguro de autenticação (Supabase Auth) para a Vercel
// Nenhuma chave fica exposta no HTML. Usa SUPABASE_URL e SUPABASE_KEY das Environment Variables.

function getHeaders(apiKey, userToken = null) {
  const headers = {
    'Content-Type': 'application/json',
    'apikey': apiKey,
  };
  if (userToken) {
    headers['Authorization'] = `Bearer ${userToken}`;
  } else if (apiKey && apiKey.startsWith('eyJ')) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }
  return headers;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
  const SUPABASE_KEY = process.env.SUPABASE_KEY || '';

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return res.status(500).json({
      error: 'Variáveis SUPABASE_URL ou SUPABASE_KEY não configuradas na Vercel.'
    });
  }

  try {
    // GET /api/auth — Valida o token atual do usuário
    if (req.method === 'GET') {
      const authHeader = req.headers.authorization || '';
      const token = authHeader.replace(/^Bearer\s+/i, '').trim();
      if (!token) {
        return res.status(401).json({ error: 'Token não informado.' });
      }

      const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
        method: 'GET',
        headers: getHeaders(SUPABASE_KEY, token),
      });
      const data = await response.json();
      return res.status(response.status).json(data);
    }

    // POST /api/auth — Login, Cadastro, Refresh ou Logout
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const action = (body.action || req.query.action || body.type || 'login').toLowerCase();

      // 1. Criar conta (Sign Up)
      if (action === 'signup' || action === 'register' || action === 'criar') {
        const { email, password } = body;
        if (!email || !password) {
          return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
        }

        const response = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
          method: 'POST',
          headers: getHeaders(SUPABASE_KEY),
          body: JSON.stringify({ email, password }),
        });
        const data = await response.json();
        return res.status(response.status).json(data);
      }

      // 2. Renovar sessão (Refresh Token)
      if (action === 'refresh') {
        const { refresh_token } = body;
        if (!refresh_token) {
          return res.status(400).json({ error: 'refresh_token não informado.' });
        }

        const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
          method: 'POST',
          headers: getHeaders(SUPABASE_KEY),
          body: JSON.stringify({ refresh_token }),
        });
        const data = await response.json();
        return res.status(response.status).json(data);
      }

      // 3. Sair (Logout)
      if (action === 'logout' || action === 'signout') {
        const authHeader = req.headers.authorization || '';
        const token = authHeader.replace(/^Bearer\s+/i, '').trim();
        if (token) {
          await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
            method: 'POST',
            headers: getHeaders(SUPABASE_KEY, token),
          });
        }
        return res.status(200).json({ ok: true });
      }

      // 4. Entrar (Login com E-mail e Senha — padrão)
      const { email, password } = body;
      if (!email || !password) {
        return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
      }

      const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: getHeaders(SUPABASE_KEY),
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      return res.status(response.status).json(data);
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Erro em /api/auth:', err);
    return res.status(500).json({ error: 'Erro interno ao comunicar com o Supabase Auth.' });
  }
}
