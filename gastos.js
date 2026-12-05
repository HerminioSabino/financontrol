// api/gastos.js — Proxy seguro para CRUD da tabela `gastos` no Supabase
// Exige token de usuário autenticado (Authorization: Bearer <access_token>).

function getHeaders(apiKey, userToken = null, extra = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'apikey': apiKey,
    ...extra,
  };
  if (userToken) {
    headers['Authorization'] = `Bearer ${userToken}`;
  } else if (apiKey && apiKey.startsWith('eyJ')) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }
  return headers;
}

async function validarUsuario(supabaseUrl, apiKey, authHeader) {
  const token = (authHeader || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return null;

  const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
    method: 'GET',
    headers: getHeaders(apiKey, token),
  });
  if (!res.ok) return null;
  return await res.json();
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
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
    // Bloqueia qualquer acesso sem login válido no Supabase Auth
    const user = await validarUsuario(SUPABASE_URL, SUPABASE_KEY, req.headers.authorization);
    if (!user) {
      return res.status(401).json({ error: 'Não autorizado. Faça login novamente.' });
    }

    const baseUrl = `${SUPABASE_URL}/rest/v1/gastos`;
    const dbHeaders = getHeaders(SUPABASE_KEY);

    // GET /api/gastos — Lista todos os gastos ordenados por data
    if (req.method === 'GET') {
      const response = await fetch(`${baseUrl}?select=*&order=data.desc,id.desc`, {
        method: 'GET',
        headers: dbHeaders,
      });
      const data = await response.json();
      return res.status(response.status).json(data);
    }

    // POST /api/gastos — Cria um ou mais gastos
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const sanitize = (item) => {
        const payload = {
          estabelecimento: item.estabelecimento,
          valor: Number(item.valor),
          categoria: item.categoria || 'Outros',
          data: item.data || new Date().toISOString().split('T')[0],
          origem: item.origem || 'Manual',
          observacao: item.observacao || '',
        };
        return payload;
      };

      const payload = Array.isArray(body) ? body.map(sanitize) : sanitize(body);

      const response = await fetch(baseUrl, {
        method: 'POST',
        headers: getHeaders(SUPABASE_KEY, null, { 'Prefer': 'return=representation' }),
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      return res.status(response.status).json(Array.isArray(body) ? data : (data[0] || data));
    }

    // PUT ou PATCH /api/gastos?id=123 — Atualiza um gasto existente
    if (req.method === 'PUT' || req.method === 'PATCH') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const id = req.query.id || body.id;
      if (!id) {
        return res.status(400).json({ error: 'ID do gasto não informado.' });
      }

      const updateFields = {};
      if (body.estabelecimento !== undefined) updateFields.estabelecimento = body.estabelecimento;
      if (body.valor !== undefined) updateFields.valor = Number(body.valor);
      if (body.categoria !== undefined) updateFields.categoria = body.categoria;
      if (body.data !== undefined) updateFields.data = body.data;
      if (body.origem !== undefined) updateFields.origem = body.origem;
      if (body.observacao !== undefined) updateFields.observacao = body.observacao;

      const response = await fetch(`${baseUrl}?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: getHeaders(SUPABASE_KEY, null, { 'Prefer': 'return=representation' }),
        body: JSON.stringify(updateFields),
      });
      const data = await response.json();
      return res.status(response.status).json(data[0] || data);
    }

    // DELETE /api/gastos?id=123 — Exclui um gasto
    if (req.method === 'DELETE') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const id = req.query.id || body.id;
      if (!id) {
        return res.status(400).json({ error: 'ID do gasto não informado.' });
      }

      const response = await fetch(`${baseUrl}?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: dbHeaders,
      });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        return res.status(response.status).json(errData);
      }
      return res.status(200).json({ deleted: true, id });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Erro em /api/gastos:', err);
    return res.status(500).json({ error: 'Erro interno ao acessar os gastos.' });
  }
}
Como subir no GitHub e ativar na Vercel
Estrutura final no repositório do GitHub:

Plaintext
financontrol/
├── index.html          <-- Última versão sem chaves no código
└── api/
    ├── auth.js         <-- Faz login, cadastro e validação de sessão
    └── gastos.js       <-- Lista, cria, edita e exclui gastos (exige login)
