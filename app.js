const STORAGE_KEYS = {
      SESSION: 'financontrol_session_v1',
      DEMO_MODE: 'financontrol_demo_mode_v1',
      EXPENSES_CACHE: 'financontrol_expenses_cache_v1',
      CATEGORIES: 'financontrol_categories_v1',
      CUSTOM_TYPES: 'financontrol_custom_types_v1'
    };

    const DEFAULT_CATEGORIES = [
      { name: 'Alimentacao', color: '#059669' },
      { name: 'Transporte', color: '#0284c7' },
      { name: 'Moradia', color: '#7c3aed' },
      { name: 'Saude', color: '#e11d48' },
      { name: 'Educacao', color: '#d97706' },
      { name: 'Lazer', color: '#0d9488' },
      { name: 'Compras', color: '#4f46e5' },
      { name: 'Outros', color: '#64748b' }
    ];

    const COLOR_SWATCHES = ['#059669', '#0284c7', '#7c3aed', '#e11d48', '#d97706', '#0d9488', '#4f46e5', '#db2777', '#65a30d', '#475569'];

    const SAMPLE_RECEIPTS = [
      {
        estabelecimento: 'Supermercado Bom Preco',
        valor: 184.90,
        categoria: 'Alimentacao',
        tipo: 'Pessoal',
        observacao: 'Feira semanal, laticinios e hortifruti',
        image: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560" viewBox="0 0 420 560"><rect width="420" height="560" rx="16" fill="#fffbeb"/><rect x="24" y="24" width="372" height="512" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="2"/><text x="210" y="70" font-family="monospace" font-size="18" font-weight="bold" text-anchor="middle" fill="#1e293b">SUPERMERCADO BOM PRECO</text><text x="210" y="94" font-family="monospace" font-size="12" text-anchor="middle" fill="#64748b">CNPJ 12.345.678/0001-90</text><line x1="44" y1="116" x2="376" y2="116" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="48" y="150" font-family="monospace" font-size="13" fill="#334155">ARROZ INTEGRAL 5KG</text><text x="372" y="150" font-family="monospace" font-size="13" text-anchor="end" fill="#0f172a">32,90</text><text x="48" y="182" font-family="monospace" font-size="13" fill="#334155">FRUTAS E VERDURAS</text><text x="372" y="182" font-family="monospace" font-size="13" text-anchor="end" fill="#0f172a">64,00</text><text x="48" y="214" font-family="monospace" font-size="13" fill="#334155">LEITE / QUEIJOS / IOGURTE</text><text x="372" y="214" font-family="monospace" font-size="13" text-anchor="end" fill="#0f172a">58,00</text><text x="48" y="246" font-family="monospace" font-size="13" fill="#334155">PAES E PADARIA</text><text x="372" y="246" font-family="monospace" font-size="13" text-anchor="end" fill="#0f172a">30,00</text><line x1="44" y1="276" x2="376" y2="276" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="48" y="314" font-family="monospace" font-size="16" font-weight="bold" fill="#065f46">TOTAL R$</text><text x="372" y="314" font-family="monospace" font-size="16" font-weight="bold" text-anchor="end" fill="#065f46">184,90</text></svg>')
      },
      {
        estabelecimento: 'Auto Posto Horizonte',
        valor: 210.00,
        categoria: 'Transporte',
        tipo: 'Profissional',
        observacao: 'Abastecimento em visitas comerciais',
        image: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560" viewBox="0 0 420 560"><rect width="420" height="560" rx="16" fill="#f0f9ff"/><rect x="24" y="24" width="372" height="512" rx="10" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/><text x="210" y="70" font-family="monospace" font-size="18" font-weight="bold" text-anchor="middle" fill="#0f172a">AUTO POSTO HORIZONTE</text><text x="210" y="94" font-family="monospace" font-size="12" text-anchor="middle" fill="#64748b">CUPOM FISCAL ELETRONICO</text><line x1="44" y1="116" x2="376" y2="116" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="48" y="156" font-family="monospace" font-size="13" fill="#334155">GASOLINA COMUM (35,00L)</text><text x="372" y="156" font-family="monospace" font-size="13" text-anchor="end" fill="#0f172a">210,00</text><line x1="44" y1="200" x2="376" y2="200" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="48" y="240" font-family="monospace" font-size="16" font-weight="bold" fill="#0369a1">TOTAL R$</text><text x="372" y="240" font-family="monospace" font-size="16" font-weight="bold" text-anchor="end" fill="#0369a1">210,00</text></svg>')
      },
      {
        estabelecimento: 'Papelaria & Escritorio Central',
        valor: 96.50,
        categoria: 'Compras',
        tipo: 'Profissional',
        observacao: 'Cadernos, tintas e material de escritorio',
        image: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560" viewBox="0 0 420 560"><rect width="420" height="560" rx="16" fill="#eef2ff"/><rect x="24" y="24" width="372" height="512" rx="10" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/><text x="210" y="70" font-family="monospace" font-size="17" font-weight="bold" text-anchor="middle" fill="#1e293b">PAPELARIA ESCRITORIO CENTRAL</text><text x="210" y="94" font-family="monospace" font-size="12" text-anchor="middle" fill="#64748b">COMPROVANTE DE VENDA</text><line x1="44" y1="116" x2="376" y2="116" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="48" y="154" font-family="monospace" font-size="13" fill="#334155">RESMA PAPEL A4 + CANETAS</text><text x="372" y="154" font-family="monospace" font-size="13" text-anchor="end" fill="#0f172a">96,50</text><line x1="44" y1="196" x2="376" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/><text x="48" y="236" font-family="monospace" font-size="16" font-weight="bold" fill="#4338ca">TOTAL R$</text><text x="372" y="236" font-family="monospace" font-size="16" font-weight="bold" text-anchor="end" fill="#4338ca">96,50</text></svg>')
      }
    ];

    let state = {
      session: null,
      isDemo: false,
      expenses: [],
      categories: [],
      customTypes: [],
      activeView: 'dashboard',
      periodFilter: 'all',
      secondaryChartMode: 'evolution',
      selectedColor: COLOR_SWATCHES[0],
      recognition: null,
      isRecording: false
    };

    let categoryChartInstance = null;
    let secondaryChartInstance = null;

    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-slate-900 text-white border-emerald-500/50',
        error: 'bg-red-600 text-white border-red-400',
        info: 'bg-slate-800 text-white border-sky-400/50'
      };
      const iconMap = {
        success: 'check-circle-2',
        error: 'alert-circle',
        info: 'info'
      };
      toast.className = `toast-item flex items-center gap-2.5 px-4 py-3 rounded-2xl border shadow-xl text-xs font-semibold ${styles[type] || styles.info}`;
      toast.innerHTML = `<i data-lucide="${iconMap[type] || 'info'}" class="w-4 h-4 shrink-0"></i><span class="flex-1">${escapeHtml(message)}</span>`;
      container.appendChild(toast);
      lucide.createIcons();

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(6px)';
        toast.style.transition = 'all 0.2s ease';
        setTimeout(() => toast.remove(), 220);
      }, 3400);
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    // Sanitiza strings para PDF (jsPDF padrao usa WinAnsi/Latin1; evita caracteres como '•' ou '—' virarem 'ï¿½')
    function pdfText(str) {
      return String(str ?? '')
        .replace(/[•·]/g, '-')
        .replace(/[—–]/g, '-')
        .replace(/[^ -ÿ]/g, '');
    }

    function formatBRL(value) {
      const num = Number(value) || 0;
      return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function formatBRLPdf(value) {
      const num = Number(value) || 0;
      const fixed = Math.abs(num).toFixed(2).replace('.', ',');
      const parts = fixed.split(',');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return `${num < 0 ? '-' : ''}R$ ${parts.join(',')}`;
    }

    function formatDateBR(isoDate) {
      if (!isoDate) return '—';
      const clean = String(isoDate).slice(0, 10);
      const parts = clean.split('-');
      if (parts.length !== 3) return clean;
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function todayISO() {
      const now = new Date();
      const tzOffset = now.getTimezoneOffset() * 60000;
      return new Date(now - tzOffset).toISOString().slice(0, 10);
    }

    function loadPreferences() {
      try {
        const savedCats = JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES) || 'null');
        state.categories = Array.isArray(savedCats) && savedCats.length ? savedCats : [...DEFAULT_CATEGORIES];
      } catch {
        state.categories = [...DEFAULT_CATEGORIES];
      }

      try {
        const savedTypes = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_TYPES) || '[]');
        state.customTypes = Array.isArray(savedTypes) ? savedTypes : [];
      } catch {
        state.customTypes = [];
      }

      try {
        const cached = JSON.parse(localStorage.getItem(STORAGE_KEYS.EXPENSES_CACHE) || '[]');
        if (Array.isArray(cached)) state.expenses = cached;
      } catch {}
    }

    function saveCategories() {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(state.categories));
    }

    function saveCustomTypes() {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_TYPES, JSON.stringify(state.customTypes));
    }

    function getAllExpenseTypes() {
      const base = ['Pessoal', 'Profissional'];
      const merged = [...base];
      state.customTypes.forEach(t => {
        if (!merged.some(item => item.toLowerCase() === String(t).toLowerCase())) {
          merged.push(String(t));
        }
      });
      state.expenses.forEach(exp => {
        if (exp.tipo && !merged.some(item => item.toLowerCase() === String(exp.tipo).toLowerCase())) {
          merged.push(String(exp.tipo));
        }
      });
      return merged;
    }

    function getCategoryColor(catName) {
      const found = state.categories.find(c => c.name.toLowerCase() === String(catName || '').toLowerCase());
      return found ? found.color : '#64748b';
    }

    function switchAuthTab(tab) {
      const isLogin = tab === 'login';
      document.getElementById('tab-login').className = isLogin
        ? 'py-2 text-xs font-semibold rounded-lg bg-white text-emerald-700 shadow-sm transition'
        : 'py-2 text-xs font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition';
      document.getElementById('tab-signup').className = !isLogin
        ? 'py-2 text-xs font-semibold rounded-lg bg-white text-emerald-700 shadow-sm transition'
        : 'py-2 text-xs font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition';
      document.getElementById('auth-submit-text').textContent = isLogin ? 'Entrar na Nuvem Segura' : 'Criar Conta Segura';
      document.getElementById('auth-form').dataset.mode = tab;
      hideAuthMessages();
    }

    function toggleAuthPasswordVisibility() {
      const input = document.getElementById('auth-password');
      const icon = document.getElementById('eye-icon');
      const isPwd = input.type === 'password';
      input.type = isPwd ? 'text' : 'password';
      icon.setAttribute('data-lucide', isPwd ? 'eye-off' : 'eye');
      lucide.createIcons();
    }

    function showAuthError(msg) {
      const box = document.getElementById('auth-error-box');
      document.getElementById('auth-info-box').classList.add('hidden');
      box.textContent = msg;
      box.classList.remove('hidden');
    }

    function showAuthInfo(msg) {
      const box = document.getElementById('auth-info-box');
      document.getElementById('auth-error-box').classList.add('hidden');
      box.textContent = msg;
      box.classList.remove('hidden');
    }

    function hideAuthMessages() {
      document.getElementById('auth-error-box').classList.add('hidden');
      document.getElementById('auth-info-box').classList.add('hidden');
    }

    async function handleAuthSubmit(e) {
      e.preventDefault();
      hideAuthMessages();

      const mode = document.getElementById('auth-form').dataset.mode || 'login';
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value;
      const btn = document.getElementById('auth-submit-btn');

      btn.disabled = true;
      btn.classList.add('opacity-70');

      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: mode === 'signup' ? 'signup' : 'login',
            email,
            password
          })
        });

        if (res.status === 404) {
          showAuthError('Rota /api/auth nao encontrada. Verifique se o deploy na Vercel possui a pasta api/auth.js ou use o Modo Demonstracao Offline.');
          return;
        }

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showAuthError(data.error || data.msg || data.error_description || 'Falha na autenticacao.');
          return;
        }

        if (mode === 'signup' && !data.access_token) {
          showAuthInfo('Conta criada! Verifique seu e-mail para confirmar ou faca login caso a confirmacao esteja desativada.');
          switchAuthTab('login');
          return;
        }

        const sessionObj = {
          access_token: data.access_token,
          refresh_token: data.refresh_token,
          email: data.user?.email || email
        };
        state.session = sessionObj;
        state.isDemo = false;
        localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionObj));
        localStorage.removeItem(STORAGE_KEYS.DEMO_MODE);

        launchApp();
        await syncExpenses(false);
      } catch (err) {
        showAuthError('Nao foi possivel conectar ao servidor /api/auth. Verifique sua conexao ou use o Modo Demonstracao Offline.');
      } finally {
        btn.disabled = false;
        btn.classList.remove('opacity-70');
      }
    }

    function enterDemoMode() {
      state.isDemo = true;
      state.session = { email: 'demo@financontrol.local' };
      localStorage.setItem(STORAGE_KEYS.DEMO_MODE, '1');

      if (!state.expenses.length) {
        const today = todayISO();
        state.expenses = [
          { id: 'demo-1', estabelecimento: 'Supermercado Central', valor: 248.50, categoria: 'Alimentacao', tipo: 'Pessoal', data: today, origem: 'Manual', observacao: 'Compras da semana' },
          { id: 'demo-2', estabelecimento: 'Coworking & Cafe', valor: 89.00, categoria: 'Compras', tipo: 'Profissional', data: today, origem: 'Manual', observacao: 'Reuniao com cliente' },
          { id: 'demo-3', estabelecimento: 'Posto Rota Sul', valor: 165.00, categoria: 'Transporte', tipo: 'Profissional', data: today, origem: 'Nota Fiscal', observacao: 'Deslocamento tecnico' }
        ];
        localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
      }

      launchApp();
      renderAll();
      showToast('Modo Demonstracao ativo (dados locais).', 'info');
    }

    function logoutUser() {
      if (state.session?.access_token && !state.isDemo) {
        fetch('/api/auth', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.session.access_token}`
          },
          body: JSON.stringify({ action: 'logout' })
        }).catch(() => {});
      }
      state.session = null;
      state.isDemo = false;
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      localStorage.removeItem(STORAGE_KEYS.DEMO_MODE);

      document.getElementById('app-shell').classList.add('hidden');
      document.getElementById('auth-screen').classList.remove('hidden');
      lucide.createIcons();
    }

    function launchApp() {
      document.getElementById('auth-screen').classList.add('hidden');
      document.getElementById('app-shell').classList.remove('hidden');

      const badge = document.getElementById('connection-badge');
      const userLabel = document.getElementById('user-session-label');

      if (state.isDemo) {
        badge.className = 'hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200';
        badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Demo';
        userLabel.textContent = 'Modo Demonstracao • Local';
      } else {
        badge.className = 'hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
        badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Nuvem';
        userLabel.textContent = state.session?.email || 'Conta conectada';
      }

      populateSelects();
      navigateTo(state.activeView || 'dashboard');
      lucide.createIcons();
    }

    async function apiFetch(path, options = {}) {
      const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      };
      if (state.session?.access_token) {
        headers['Authorization'] = `Bearer ${state.session.access_token}`;
      }
      const res = await fetch(path, { ...options, headers });
      if (res.status === 401 && !state.isDemo) {
        showToast('Sessao expirada. Faca login novamente.', 'error');
        logoutUser();
        throw new Error('Sessao expirada');
      }
      return res;
    }

    async function syncExpenses(notify = true) {
      if (state.isDemo) {
        renderAll();
        if (notify) showToast('Dados locais atualizados.', 'info');
        return;
      }

      const icon = document.getElementById('sync-icon');
      icon?.classList.add('animate-spin');

      try {
        const res = await apiFetch('/api/gastos', { method: 'GET' });
        const data = await res.json().catch(() => []);
        if (!res.ok) {
          throw new Error(data.error || data.message || 'Erro ao buscar gastos.');
        }
        state.expenses = Array.isArray(data) ? data : [];
        localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
        populateSelects();
        renderAll();
        if (notify) showToast('Gastos sincronizados com a nuvem!', 'success');
      } catch (err) {
        if (notify) showToast(err.message || 'Falha ao sincronizar.', 'error');
        renderAll();
      } finally {
        icon?.classList.remove('animate-spin');
      }
    }

    function navigateTo(view) {
      state.activeView = view;
      ['dashboard', 'historico', 'categorias_tipos', 'scanner'].forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.toggle('hidden', v !== view);
      });

      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === view);
      });

      document.querySelectorAll('.desktop-nav-btn').forEach(btn => {
        const active = btn.dataset.nav === view;
        btn.className = active
          ? 'desktop-nav-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 bg-white text-emerald-700 shadow-xs'
          : 'desktop-nav-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 text-slate-600 hover:text-slate-900';
      });

      if (view === 'categorias_tipos') renderCategoriesAndTypesView();
      if (view === 'dashboard') updateCharts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      lucide.createIcons();
    }

    function setPeriodFilter(period) {
      state.periodFilter = period;
      document.querySelectorAll('.period-pill').forEach(btn => {
        const active = btn.dataset.period === period;
        btn.className = active
          ? 'period-pill px-3 py-1.5 rounded-xl text-xs font-semibold transition bg-emerald-600 text-white shadow-xs flex items-center gap-1'
          : 'period-pill px-3 py-1.5 rounded-xl text-xs font-semibold transition bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center gap-1';
      });
      document.getElementById('custom-date-range').classList.toggle('hidden', period !== 'custom');
      onFilterChange();
    }

    function resetAllFilters() {
      state.periodFilter = 'all';
      document.getElementById('filter-tipo').value = 'ALL';
      document.getElementById('filter-categoria').value = 'ALL';
      document.getElementById('date-start').value = '';
      document.getElementById('date-end').value = '';
      const searchEl = document.getElementById('search-input');
      if (searchEl) searchEl.value = '';
      setPeriodFilter('all');
    }

    function onFilterChange() {
      renderAll();
    }

    function getFilteredExpenses(customOpts = null) {
      const period = customOpts?.period ?? state.periodFilter;
      const tipoFilter = customOpts?.tipo ?? document.getElementById('filter-tipo')?.value ?? 'ALL';
      const catFilter = customOpts?.categoria ?? document.getElementById('filter-categoria')?.value ?? 'ALL';
      const startDate = customOpts?.dateStart ?? document.getElementById('date-start')?.value ?? '';
      const endDate = customOpts?.dateEnd ?? document.getElementById('date-end')?.value ?? '';
      const search = (customOpts?.search ?? document.getElementById('search-input')?.value ?? '').trim().toLowerCase();
      const sort = customOpts?.sort ?? document.getElementById('sort-select')?.value ?? 'date_desc';

      const now = new Date();
      const todayStr = todayISO();

      let list = state.expenses.filter(item => {
        const itemDate = String(item.data || '').slice(0, 10);

        if (period === '7d') {
          const cutoff = new Date(now.getTime() - 7 * 86400000).toISOString().slice(0, 10);
          if (itemDate < cutoff) return false;
        } else if (period === '30d') {
          const cutoff = new Date(now.getTime() - 30 * 86400000).toISOString().slice(0, 10);
          if (itemDate < cutoff) return false;
        } else if (period === 'month') {
          const prefix = todayStr.slice(0, 7);
          if (!itemDate.startsWith(prefix)) return false;
        } else if (period === 'custom') {
          if (startDate && itemDate < startDate) return false;
          if (endDate && itemDate > endDate) return false;
        }

        if (tipoFilter !== 'ALL' && String(item.tipo || 'Pessoal').toLowerCase() !== tipoFilter.toLowerCase()) {
          return false;
        }

        if (catFilter !== 'ALL' && String(item.categoria || 'Outros').toLowerCase() !== catFilter.toLowerCase()) {
          return false;
        }

        if (search) {
          const hay = `${item.estabelecimento || ''} ${item.categoria || ''} ${item.tipo || ''} ${item.observacao || ''} ${item.origem || ''}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }

        return true;
      });

      list.sort((a, b) => {
        if (sort === 'date_asc') return String(a.data || '').localeCompare(String(b.data || ''));
        if (sort === 'val_desc') return (Number(b.valor) || 0) - (Number(a.valor) || 0);
        if (sort === 'val_asc') return (Number(a.valor) || 0) - (Number(b.valor) || 0);
        return String(b.data || '').localeCompare(String(a.data || '')) || (Number(b.id) || 0) - (Number(a.id) || 0);
      });

      return list;
    }

    function populateSelects() {
      const catNames = state.categories.map(c => c.name);
      if (!catNames.includes('Outros')) catNames.push('Outros');
      state.expenses.forEach(e => {
        if (e.categoria && !catNames.some(c => c.toLowerCase() === String(e.categoria).toLowerCase())) {
          catNames.push(String(e.categoria));
        }
      });

      const allTypes = getAllExpenseTypes();

      const filterCat = document.getElementById('filter-categoria');
      if (filterCat) {
        const current = filterCat.value || 'ALL';
        filterCat.innerHTML = `<option value="ALL">Todas as Categorias</option>` +
          catNames.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        filterCat.value = [...filterCat.options].some(o => o.value === current) ? current : 'ALL';
      }

      const filterTipo = document.getElementById('filter-tipo');
      if (filterTipo) {
        const current = filterTipo.value || 'ALL';
        filterTipo.innerHTML = `<option value="ALL">Todos os Tipos</option>` +
          allTypes.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
        filterTipo.value = [...filterTipo.options].some(o => o.value === current) ? current : 'ALL';
      }

      const expCat = document.getElementById('expense-categoria');
      if (expCat) {
        const current = expCat.value || catNames[0];
        expCat.innerHTML = catNames.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        expCat.value = catNames.includes(current) ? current : catNames[0];
      }

      const scanCat = document.getElementById('scan-categoria');
      if (scanCat) {
        scanCat.innerHTML = catNames.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      }
      const scanTipo = document.getElementById('scan-tipo');
      if (scanTipo) {
        scanTipo.innerHTML = allTypes.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
      }

      const expTipo = document.getElementById('export-tipo');
      if (expTipo) {
        const current = expTipo.value || 'ALL';
        expTipo.innerHTML = `<option value="ALL">Todos os Tipos</option>` +
          allTypes.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
        expTipo.value = [...expTipo.options].some(o => o.value === current) ? current : 'ALL';
      }
      const expCatModal = document.getElementById('export-categoria');
      if (expCatModal) {
        const current = expCatModal.value || 'ALL';
        expCatModal.innerHTML = `<option value="ALL">Todas as Categorias</option>` +
          catNames.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        expCatModal.value = [...expCatModal.options].some(o => o.value === current) ? current : 'ALL';
      }

      renderExpenseTipoTags();
    }

    function renderExpenseTipoTags() {
      const container = document.getElementById('expense-tipo-tags');
      const hiddenInput = document.getElementById('expense-tipo');
      if (!container || !hiddenInput) return;

      const selected = hiddenInput.value || 'Pessoal';
      const types = getAllExpenseTypes();

      container.innerHTML = types.map(tipo => {
        const active = tipo.toLowerCase() === selected.toLowerCase();
        return `
          <button type="button" onclick="selectExpenseTipo('${escapeHtml(tipo)}')"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              active
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
            }">
            ${escapeHtml(tipo)}
          </button>
        `;
      }).join('');
    }

    function selectExpenseTipo(tipo) {
      document.getElementById('expense-tipo').value = tipo;
      renderExpenseTipoTags();
    }

    function openCustomTypeModal() {
      document.getElementById('new-custom-type-input').value = '';
      document.getElementById('custom-type-modal').classList.remove('hidden');
      lucide.createIcons();
      setTimeout(() => document.getElementById('new-custom-type-input').focus(), 50);
    }

    function closeCustomTypeModal() {
      document.getElementById('custom-type-modal').classList.add('hidden');
    }

    function addTypeInternal(rawName) {
      const clean = String(rawName || '').trim();
      if (!clean) return { ok: false, error: 'Digite o nome do tipo de gasto.' };
      const formatted = clean.charAt(0).toUpperCase() + clean.slice(1);
      const exists = getAllExpenseTypes().some(t => t.toLowerCase() === formatted.toLowerCase());
      if (!exists) {
        state.customTypes.push(formatted);
        saveCustomTypes();
      }
      document.getElementById('expense-tipo').value = formatted;
      populateSelects();
      renderCategoriesAndTypesView();
      renderAll();
      return { ok: true, name: formatted };
    }

    function saveCustomType() {
      const input = document.getElementById('new-custom-type-input');
      const res = addTypeInternal(input.value);
      if (!res.ok) {
        showToast(res.error, 'error');
        return;
      }
      closeCustomTypeModal();
      showToast(`Tipo "${res.name}" adicionado!`, 'success');
    }

    function handleCreateTypeFromTab(e) {
      e.preventDefault();
      const input = document.getElementById('tab-new-type-name');
      const res = addTypeInternal(input.value);
      if (!res.ok) {
        showToast(res.error, 'error');
        return;
      }
      input.value = '';
      showToast(`Tipo "${res.name}" criado!`, 'success');
    }

    function deleteCustomType(typeName) {
      if (!confirm(`Remover o tipo personalizado "${typeName}"?`)) return;
      state.customTypes = state.customTypes.filter(t => t.toLowerCase() !== String(typeName).toLowerCase());
      saveCustomTypes();
      if (document.getElementById('expense-tipo').value.toLowerCase() === String(typeName).toLowerCase()) {
        document.getElementById('expense-tipo').value = 'Pessoal';
      }
      populateSelects();
      renderCategoriesAndTypesView();
      renderAll();
      showToast(`Tipo "${typeName}" removido.`, 'info');
    }

    function renderAll() {
      const filtered = getFilteredExpenses();
      renderKPIs(filtered);
      renderTipoBreakdown(filtered);
      renderRecentList(filtered.slice(0, 5));
      renderHistory(filtered);
      updateCharts(filtered);
      lucide.createIcons();
    }

    function renderKPIs(list) {
      const total = list.reduce((acc, item) => acc + (Number(item.valor) || 0), 0);
      const pessoal = list
        .filter(item => String(item.tipo || 'Pessoal').toLowerCase() === 'pessoal')
        .reduce((acc, item) => acc + (Number(item.valor) || 0), 0);
      const profissional = list
        .filter(item => String(item.tipo || '').toLowerCase() === 'profissional')
        .reduce((acc, item) => acc + (Number(item.valor) || 0), 0);

      const catTotals = {};
      list.forEach(item => {
        const cat = item.categoria || 'Outros';
        catTotals[cat] = (catTotals[cat] || 0) + (Number(item.valor) || 0);
      });
      const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

      document.getElementById('kpi-total').textContent = formatBRL(total);
      document.getElementById('kpi-total-sub').textContent = `${list.length} ${list.length === 1 ? 'lancamento' : 'lancamentos'}`;

      document.getElementById('kpi-pessoal').textContent = formatBRL(pessoal);
      document.getElementById('kpi-pessoal-sub').textContent = total > 0 ? `${((pessoal / total) * 100).toFixed(1)}% do total` : '0% do total';

      document.getElementById('kpi-profissional').textContent = formatBRL(profissional);
      document.getElementById('kpi-profissional-sub').textContent = total > 0 ? `${((profissional / total) * 100).toFixed(1)}% do total` : '0% do total';

      if (sortedCats.length > 0) {
        document.getElementById('kpi-top-cat').textContent = sortedCats[0][0];
        document.getElementById('kpi-top-cat-val').textContent = formatBRL(sortedCats[0][1]);
      } else {
        document.getElementById('kpi-top-cat').textContent = '—';
        document.getElementById('kpi-top-cat-val').textContent = 'R$ 0,00';
      }
    }

    function renderTipoBreakdown(list) {
      const container = document.getElementById('tipo-breakdown-chips');
      const totals = {};
      list.forEach(item => {
        const tipo = item.tipo || 'Pessoal';
        totals[tipo] = (totals[tipo] || 0) + (Number(item.valor) || 0);
      });

      const keys = Object.keys(totals);
      if (!keys.length) {
        container.innerHTML = `<span class="text-xs text-slate-400">Nenhum gasto no periodo selecionado.</span>`;
        return;
      }

      container.innerHTML = keys.sort((a, b) => totals[b] - totals[a]).map(tipo => {
        const isPessoal = tipo.toLowerCase() === 'pessoal';
        const isProf = tipo.toLowerCase() === 'profissional';
        const badgeStyle = isPessoal
          ? 'bg-sky-50 text-sky-800 border-sky-200'
          : isProf
            ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
            : 'bg-emerald-50 text-emerald-800 border-emerald-200';
        return `
          <button type="button" onclick="quickFilterByTipo('${escapeHtml(tipo)}')"
            class="px-3 py-1.5 rounded-xl border ${badgeStyle} text-xs font-semibold flex items-center gap-2 hover:opacity-90 transition">
            <span>${escapeHtml(tipo)}</span>
            <span class="font-bold">${formatBRL(totals[tipo])}</span>
          </button>
        `;
      }).join('');
    }

    function quickFilterByTipo(tipo) {
      const sel = document.getElementById('filter-tipo');
      sel.value = sel.value === tipo ? 'ALL' : tipo;
      onFilterChange();
    }

    function renderRecentList(items) {
      const container = document.getElementById('dashboard-recent-list');
      if (!items.length) {
        container.innerHTML = `
          <div class="p-8 text-center text-slate-400 text-xs">
            <p class="font-medium text-slate-600 mb-1">Nenhum gasto encontrado</p>
            <p>Toque em <strong>Novo Gasto</strong> para registrar seu primeiro lancamento.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = items.map(item => {
        const color = getCategoryColor(item.categoria);
        return `
          <div class="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-3 h-3 rounded-full shrink-0" style="background-color:${color}"></span>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-900 truncate">${escapeHtml(item.estabelecimento)}</p>
                <p class="text-[11px] text-slate-500 truncate">
                  ${escapeHtml(item.categoria || 'Outros')} • <span class="font-medium text-slate-700">${escapeHtml(item.tipo || 'Pessoal')}</span> • ${formatDateBR(item.data)}
                </p>
              </div>
            </div>
            <div class="text-right shrink-0">
              <p class="text-sm font-bold text-slate-900">${formatBRL(item.valor)}</p>
              <p class="text-[10px] text-slate-400">${escapeHtml(item.origem || 'Manual')}</p>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderHistory(items) {
      const tbody = document.getElementById('history-table-body');
      const cards = document.getElementById('history-mobile-cards');

      if (!items.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-10 text-center text-xs text-slate-400">Nenhum lancamento corresponde aos filtros atuais.</td></tr>`;
        cards.innerHTML = `<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-400 border border-slate-200">Nenhum lancamento encontrado.</div>`;
        return;
      }

      tbody.innerHTML = items.map(item => {
        const color = getCategoryColor(item.categoria);
        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3.5 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">${formatDateBR(item.data)}</td>
            <td class="py-3.5 px-4">
              <p class="font-semibold text-slate-900">${escapeHtml(item.estabelecimento)}</p>
              ${item.observacao ? `<p class="text-xs text-slate-400 truncate max-w-xs">${escapeHtml(item.observacao)}</p>` : ''}
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                <span class="w-2 h-2 rounded-full" style="background-color:${color}"></span>
                ${escapeHtml(item.categoria || 'Outros')}
              </span>
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                ${escapeHtml(item.tipo || 'Pessoal')}
              </span>
            </td>
            <td class="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">${escapeHtml(item.origem || 'Manual')}</td>
            <td class="py-3.5 px-4 text-right font-bold text-slate-900 whitespace-nowrap">${formatBRL(item.valor)}</td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
              <button type="button" onclick="editExpense('${item.id}')" title="Editar" class="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition">
                <i data-lucide="pencil" class="w-4 h-4"></i>
              </button>
              <button type="button" onclick="deleteExpense('${item.id}')" title="Excluir" class="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </td>
          </tr>
        `;
      }).join('');

      cards.innerHTML = items.map(item => {
        const color = getCategoryColor(item.categoria);
        return `
          <div class="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="font-bold text-sm text-slate-900 truncate">${escapeHtml(item.estabelecimento)}</p>
                <p class="text-[11px] text-slate-500">${formatDateBR(item.data)} • ${escapeHtml(item.origem || 'Manual')}</p>
              </div>
              <p class="font-bold text-base text-slate-900 shrink-0">${formatBRL(item.valor)}</p>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-slate-100">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                  <span class="w-2 h-2 rounded-full" style="background-color:${color}"></span>
                  ${escapeHtml(item.categoria || 'Outros')}
                </span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                  ${escapeHtml(item.tipo || 'Pessoal')}
                </span>
              </div>
              <div class="flex items-center gap-1">
                <button type="button" onclick="editExpense('${item.id}')" class="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100">
                  <i data-lucide="pencil" class="w-4 h-4"></i>
                </button>
                <button type="button" onclick="deleteExpense('${item.id}')" class="p-1.5 rounded-lg text-red-500 hover:bg-red-50">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function switchSecondaryChart(mode) {
      state.secondaryChartMode = mode;
      document.getElementById('toggle-evolution').className = mode === 'evolution'
        ? 'px-2.5 py-1 rounded-md bg-white text-slate-900 shadow-xs'
        : 'px-2.5 py-1 rounded-md text-slate-600';
      document.getElementById('toggle-merchants').className = mode === 'merchants'
        ? 'px-2.5 py-1 rounded-md bg-white text-slate-900 shadow-xs'
        : 'px-2.5 py-1 rounded-md text-slate-600';
      updateCharts(getFilteredExpenses());
    }

    function updateCharts(list = getFilteredExpenses()) {
      const catCanvas = document.getElementById('chart-category');
      const secCanvas = document.getElementById('chart-secondary');
      if (!catCanvas || !secCanvas || typeof Chart === 'undefined') return;

      const catMap = {};
      list.forEach(item => {
        const c = item.categoria || 'Outros';
        catMap[c] = (catMap[c] || 0) + (Number(item.valor) || 0);
      });
      const catEntries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

      document.getElementById('empty-chart-category').classList.toggle('hidden', catEntries.length > 0);
      if (categoryChartInstance) categoryChartInstance.destroy();

      if (catEntries.length > 0) {
        categoryChartInstance = new Chart(catCanvas.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: catEntries.map(e => e[0]),
            datasets: [{
              data: catEntries.map(e => e[1]),
              backgroundColor: catEntries.map(e => getCategoryColor(e[0])),
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } }
            }
          }
        });
      }

      let secEntries = [];
      if (state.secondaryChartMode === 'evolution') {
        const dateMap = {};
        list.forEach(item => {
          const d = String(item.data || '').slice(0, 10);
          dateMap[d] = (dateMap[d] || 0) + (Number(item.valor) || 0);
        });
        secEntries = Object.entries(dateMap).sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => [formatDateBR(k), v]);
      } else {
        const locMap = {};
        list.forEach(item => {
          const l = item.estabelecimento || 'Local';
          locMap[l] = (locMap[l] || 0) + (Number(item.valor) || 0);
        });
        secEntries = Object.entries(locMap).sort((a, b) => b[1] - a[1]).slice(0, 6);
      }

      document.getElementById('empty-chart-secondary').classList.toggle('hidden', secEntries.length > 0);
      if (secondaryChartInstance) secondaryChartInstance.destroy();

      if (secEntries.length > 0) {
        secondaryChartInstance = new Chart(secCanvas.getContext('2d'), {
          type: 'bar',
          data: {
            labels: secEntries.map(e => e[0]),
            datasets: [{
              label: 'Valor (R$)',
              data: secEntries.map(e => e[1]),
              backgroundColor: '#059669',
              borderRadius: 8,
              maxBarThickness: 36
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, ticks: { font: { size: 11 } } },
              x: { ticks: { font: { size: 11 } } }
            }
          }
        });
      }
    }

    function renderColorSwatches() {
      const container = document.getElementById('cat-color-swatches');
      if (!container) return;
      container.innerHTML = COLOR_SWATCHES.map(hex => {
        const selected = state.selectedColor.toLowerCase() === hex.toLowerCase();
        return `
          <button type="button" onclick="selectCategoryColor('${hex}')"
            class="w-7 h-7 rounded-full transition transform ${selected ? 'ring-2 ring-offset-2 ring-slate-900 scale-110' : 'hover:scale-105'}"
            style="background-color:${hex}" aria-label="Cor ${hex}"></button>
        `;
      }).join('');
    }

    function selectCategoryColor(hex) {
      state.selectedColor = hex;
      renderColorSwatches();
    }

    function renderCategoriesAndTypesView() {
      renderColorSwatches();
      const grid = document.getElementById('categories-list-grid');
      const badge = document.getElementById('categories-count-badge');
      badge.textContent = `${state.categories.length}`;

      grid.innerHTML = state.categories.map(cat => {
        const count = state.expenses.filter(e => String(e.categoria || '').toLowerCase() === cat.name.toLowerCase()).length;
        const isProtected = cat.name.toLowerCase() === 'outros';
        return `
          <div class="p-3 rounded-2xl border border-slate-200/90 bg-slate-50/70 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-3.5 h-3.5 rounded-full shrink-0" style="background-color:${cat.color}"></span>
              <div class="min-w-0">
                <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(cat.name)}</p>
                <p class="text-[10px] text-slate-500">${count} ${count === 1 ? 'gasto' : 'gastos'}</p>
              </div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="renameCategory('${escapeHtml(cat.name)}')" title="Renomear" class="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              ${!isProtected ? `
                <button type="button" onclick="deleteCategory('${escapeHtml(cat.name)}')" title="Excluir" class="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');

      const typesGrid = document.getElementById('types-list-grid');
      const typesBadge = document.getElementById('types-count-badge');
      const allTypes = getAllExpenseTypes();
      typesBadge.textContent = `${allTypes.length}`;

      typesGrid.innerHTML = allTypes.map(tipo => {
        const isBase = ['pessoal', 'profissional'].includes(tipo.toLowerCase());
        const count = state.expenses.filter(e => String(e.tipo || 'Pessoal').toLowerCase() === tipo.toLowerCase()).length;
        return `
          <div class="p-3 rounded-2xl border border-slate-200/90 bg-slate-50/70 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(tipo)}</p>
              <p class="text-[10px] text-slate-500">${isBase ? 'Tipo padrao' : 'Tipo personalizado'} • ${count} ${count === 1 ? 'gasto' : 'gastos'}</p>
            </div>
            ${!isBase ? `
              <button type="button" onclick="deleteCustomType('${escapeHtml(tipo)}')" title="Remover tipo" class="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            ` : ''}
          </div>
        `;
      }).join('');

      lucide.createIcons();
    }

    function addCategoryInternal(rawName, color = state.selectedColor) {
      const clean = String(rawName || '').trim();
      if (!clean) return { ok: false, error: 'Informe um nome para a categoria.' };
      const formatted = clean.charAt(0).toUpperCase() + clean.slice(1);
      const exists = state.categories.some(c => c.name.toLowerCase() === formatted.toLowerCase());
      if (exists) {
        return { ok: false, error: `A categoria "${formatted}" ja existe.` };
      }
      state.categories.push({ name: formatted, color });
      saveCategories();
      populateSelects();
      renderCategoriesAndTypesView();
      return { ok: true, name: formatted };
    }

    function handleCreateCategory(e) {
      e.preventDefault();
      const input = document.getElementById('new-cat-name');
      const res = addCategoryInternal(input.value, state.selectedColor);
      if (!res.ok) {
        showToast(res.error, 'error');
        return;
      }
      input.value = '';
      showToast(`Categoria "${res.name}" criada!`, 'success');
    }

    function toggleInlineNewCategory() {
      const box = document.getElementById('inline-new-cat-box');
      box.classList.toggle('hidden');
      if (!box.classList.contains('hidden')) {
        document.getElementById('inline-new-cat-input').focus();
      }
    }

    function createInlineCategory() {
      const input = document.getElementById('inline-new-cat-input');
      const color = COLOR_SWATCHES[state.categories.length % COLOR_SWATCHES.length];
      const res = addCategoryInternal(input.value, color);
      if (!res.ok) {
        showToast(res.error, 'error');
        return;
      }
      document.getElementById('expense-categoria').value = res.name;
      input.value = '';
      document.getElementById('inline-new-cat-box').classList.add('hidden');
      showToast(`Categoria "${res.name}" selecionada!`, 'success');
    }

    async function renameCategory(oldName) {
      const nextRaw = prompt(`Novo nome para a categoria "${oldName}":`, oldName);
      if (nextRaw === null) return;
      const clean = nextRaw.trim();
      if (!clean) return;
      const nextName = clean.charAt(0).toUpperCase() + clean.slice(1);

      state.categories = state.categories.map(c => c.name === oldName ? { ...c, name: nextName } : c);
      saveCategories();

      const affected = state.expenses.filter(e => String(e.categoria || '').toLowerCase() === oldName.toLowerCase());
      state.expenses = state.expenses.map(e => String(e.categoria || '').toLowerCase() === oldName.toLowerCase()
        ? { ...e, categoria: nextName }
        : e
      );
      localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));

      if (!state.isDemo && affected.length) {
        for (const exp of affected) {
          await apiFetch(`/api/gastos?id=${encodeURIComponent(exp.id)}`, {
            method: 'PATCH',
            body: JSON.stringify({ categoria: nextName })
          }).catch(() => {});
        }
      }

      populateSelects();
      renderCategoriesAndTypesView();
      renderAll();
      showToast(`Categoria atualizada para "${nextName}".`, 'success');
    }

    async function deleteCategory(catName) {
      if (!confirm(`Excluir a categoria "${catName}"? Os gastos vinculados passarao para "Outros".`)) return;
      state.categories = state.categories.filter(c => c.name !== catName);
      saveCategories();

      const affected = state.expenses.filter(e => String(e.categoria || '').toLowerCase() === catName.toLowerCase());
      state.expenses = state.expenses.map(e => String(e.categoria || '').toLowerCase() === catName.toLowerCase()
        ? { ...e, categoria: 'Outros' }
        : e
      );
      localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));

      if (!state.isDemo && affected.length) {
        for (const exp of affected) {
          await apiFetch(`/api/gastos?id=${encodeURIComponent(exp.id)}`, {
            method: 'PATCH',
            body: JSON.stringify({ categoria: 'Outros' })
          }).catch(() => {});
        }
      }

      populateSelects();
      renderCategoriesAndTypesView();
      renderAll();
      showToast(`Categoria "${catName}" removida.`, 'info');
    }

    function openExpenseModal(expenseObj = null) {
      populateSelects();
      const modal = document.getElementById('expense-modal');
      document.getElementById('inline-new-cat-box').classList.add('hidden');

      if (expenseObj) {
        document.getElementById('expense-modal-title').textContent = 'Editar Gasto';
        document.getElementById('expense-edit-id').value = expenseObj.id;
        document.getElementById('expense-estabelecimento').value = expenseObj.estabelecimento || '';
        document.getElementById('expense-valor').value = expenseObj.valor || '';
        document.getElementById('expense-data').value = String(expenseObj.data || todayISO()).slice(0, 10);
        document.getElementById('expense-categoria').value = expenseObj.categoria || 'Outros';
        document.getElementById('expense-tipo').value = expenseObj.tipo || 'Pessoal';
        document.getElementById('expense-origem').value = expenseObj.origem || 'Manual';
        document.getElementById('expense-observacao').value = expenseObj.observacao || '';
      } else {
        document.getElementById('expense-modal-title').textContent = 'Novo Gasto';
        document.getElementById('expense-edit-id').value = '';
        document.getElementById('expense-estabelecimento').value = '';
        document.getElementById('expense-valor').value = '';
        document.getElementById('expense-data').value = todayISO();
        document.getElementById('expense-categoria').value = state.categories[0]?.name || 'Alimentacao';
        document.getElementById('expense-tipo').value = 'Pessoal';
        document.getElementById('expense-origem').value = 'Manual';
        document.getElementById('expense-observacao').value = '';
      }

      renderExpenseTipoTags();
      modal.classList.remove('hidden');
      lucide.createIcons();
      setTimeout(() => document.getElementById('expense-estabelecimento').focus(), 60);
    }

    function closeExpenseModal() {
      document.getElementById('expense-modal').classList.add('hidden');
    }

    function editExpense(id) {
      const found = state.expenses.find(e => String(e.id) === String(id));
      if (found) openExpenseModal(found);
    }

    async function handleSaveExpense(e) {
      e.preventDefault();
      const editId = document.getElementById('expense-edit-id').value;
      const payload = {
        estabelecimento: document.getElementById('expense-estabelecimento').value.trim(),
        valor: Number(document.getElementById('expense-valor').value),
        categoria: document.getElementById('expense-categoria').value || 'Outros',
        tipo: document.getElementById('expense-tipo').value || 'Pessoal',
        data: document.getElementById('expense-data').value || todayISO(),
        origem: document.getElementById('expense-origem').value || 'Manual',
        observacao: document.getElementById('expense-observacao').value.trim()
      };

      if (!payload.estabelecimento || !(payload.valor > 0)) {
        showToast('Preencha estabelecimento e valor valido.', 'error');
        return;
      }

      const btn = document.getElementById('save-expense-btn');
      btn.disabled = true;

      try {
        if (state.isDemo) {
          if (editId) {
            state.expenses = state.expenses.map(item => String(item.id) === String(editId) ? { ...item, ...payload } : item);
          } else {
            state.expenses.unshift({ id: 'demo-' + Date.now(), ...payload });
          }
          localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
          closeExpenseModal();
          renderAll();
          showToast(editId ? 'Gasto atualizado!' : 'Gasto salvo!', 'success');
          return;
        }

        if (editId) {
          const res = await apiFetch(`/api/gastos?id=${encodeURIComponent(editId)}`, {
            method: 'PATCH',
            body: JSON.stringify(payload)
          });
          const updated = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(updated.error || 'Erro ao atualizar gasto.');
          state.expenses = state.expenses.map(item => String(item.id) === String(editId) ? { ...item, ...updated, ...payload } : item);
          showToast('Gasto atualizado na nuvem!', 'success');
        } else {
          const res = await apiFetch('/api/gastos', {
            method: 'POST',
            body: JSON.stringify(payload)
          });
          const created = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(created.error || 'Erro ao salvar gasto.');
          const record = Array.isArray(created) ? created[0] : created;
          state.expenses.unshift(record && record.id ? record : { id: Date.now(), ...payload });
          showToast('Gasto salvo com sucesso!', 'success');
        }

        localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
        closeExpenseModal();
        renderAll();
      } catch (err) {
        showToast(err.message || 'Erro ao salvar gasto.', 'error');
      } finally {
        btn.disabled = false;
      }
    }

    async function deleteExpense(id) {
      if (!confirm('Deseja realmente excluir este gasto?')) return;

      try {
        if (!state.isDemo) {
          const res = await apiFetch(`/api/gastos?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error || 'Erro ao excluir gasto.');
          }
        }
        state.expenses = state.expenses.filter(item => String(item.id) !== String(id));
        localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
        renderAll();
        showToast('Gasto excluido.', 'info');
      } catch (err) {
        showToast(err.message || 'Falha ao excluir.', 'error');
      }
    }


    function loadSampleReceipt(idx) {
      const sample = SAMPLE_RECEIPTS[idx];
      if (!sample) return;

      const img = document.getElementById('receipt-preview-img');
      img.src = sample.image;
      img.classList.remove('hidden');
      document.getElementById('receipt-placeholder').classList.add('hidden');

      document.getElementById('scan-estabelecimento').value = sample.estabelecimento;
      document.getElementById('scan-valor').value = sample.valor.toFixed(2);
      document.getElementById('scan-data').value = todayISO();
      document.getElementById('scan-categoria').value = sample.categoria;
      document.getElementById('scan-tipo').value = sample.tipo;
      document.getElementById('scan-observacao').value = sample.observacao;
      showToast('Nota de exemplo carregada. Confira e salve!', 'info');
    }

    function handleReceiptUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = document.getElementById('receipt-preview-img');
        img.src = e.target.result;
        img.classList.remove('hidden');
        document.getElementById('receipt-placeholder').classList.add('hidden');
        document.getElementById('scan-data').value = todayISO();
        if (!document.getElementById('scan-estabelecimento').value) {
          document.getElementById('scan-estabelecimento').value = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        }
        showToast('Imagem anexada! Revise os dados antes de salvar.', 'info');
      };
      reader.readAsDataURL(file);
    }

    async function saveScannedExpense(e) {
      e.preventDefault();
      const payload = {
        estabelecimento: document.getElementById('scan-estabelecimento').value.trim(),
        valor: Number(document.getElementById('scan-valor').value),
        data: document.getElementById('scan-data').value || todayISO(),
        categoria: document.getElementById('scan-categoria').value || 'Outros',
        tipo: document.getElementById('scan-tipo').value || 'Pessoal',
        observacao: document.getElementById('scan-observacao').value.trim() || 'Registrado via Scanner NF',
        origem: 'Nota Fiscal'
      };

      if (!payload.estabelecimento || !(payload.valor > 0)) {
        showToast('Informe estabelecimento e valor da nota.', 'error');
        return;
      }

      try {
        if (state.isDemo) {
          state.expenses.unshift({ id: 'demo-' + Date.now(), ...payload });
          localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
        } else {
          const res = await apiFetch('/api/gastos', {
            method: 'POST',
            body: JSON.stringify(payload)
          });
          const created = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(created.error || 'Erro ao salvar gasto.');
          const record = Array.isArray(created) ? created[0] : created;
          state.expenses.unshift(record && record.id ? record : { id: Date.now(), ...payload });
          localStorage.setItem(STORAGE_KEYS.EXPENSES_CACHE, JSON.stringify(state.expenses));
        }

        document.getElementById('scanner-extract-form').reset();
        renderAll();
        showToast('Gasto da nota fiscal salvo!', 'success');
        navigateTo('historico');
      } catch (err) {
        showToast(err.message || 'Erro ao salvar nota fiscal.', 'error');
      }
    }

    function openLightbox(src) {
      if (!src) return;
      document.getElementById('lightbox-img').src = src;
      document.getElementById('lightbox-modal').classList.remove('hidden');
    }

    function closeLightbox() {
      document.getElementById('lightbox-modal').classList.add('hidden');
    }

    function openExportModal() {
      populateSelects();
      document.getElementById('export-date-start').value = document.getElementById('date-start')?.value || '';
      document.getElementById('export-date-end').value = document.getElementById('date-end')?.value || '';
      document.getElementById('export-tipo').value = document.getElementById('filter-tipo')?.value || 'ALL';
      document.getElementById('export-categoria').value = document.getElementById('filter-categoria')?.value || 'ALL';
      document.getElementById('export-fallback-box').classList.add('hidden');
      updateExportPreviewCount();
      document.getElementById('export-modal').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeExportModal() {
      document.getElementById('export-modal').classList.add('hidden');
    }

    function getExportRows() {
      const startDate = document.getElementById('export-date-start')?.value || '';
      const endDate = document.getElementById('export-date-end')?.value || '';
      const tipo = document.getElementById('export-tipo')?.value || 'ALL';
      const categoria = document.getElementById('export-categoria')?.value || 'ALL';

      return getFilteredExpenses({
        period: (startDate || endDate) ? 'custom' : 'all',
        dateStart: startDate,
        dateEnd: endDate,
        tipo,
        categoria,
        search: '',
        sort: 'date_desc'
      });
    }

    function updateExportPreviewCount() {
      const rows = getExportRows();
      const sum = rows.reduce((acc, r) => acc + (Number(r.valor) || 0), 0);
      document.getElementById('export-count-label').textContent = `${rows.length} ${rows.length === 1 ? 'registro encontrado' : 'registros encontrados'}`;
      document.getElementById('export-sum-label').textContent = formatBRL(sum);
    }

    function showExportFallback(textContent) {
      const box = document.getElementById('export-fallback-box');
      const ta = document.getElementById('export-fallback-text');
      if (box && ta) {
        ta.value = textContent;
        box.classList.remove('hidden');
      }
    }

    function copyExportFallback() {
      const ta = document.getElementById('export-fallback-text');
      if (!ta) return;
      ta.select();
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(ta.value).then(() => showToast('Texto copiado!', 'success')).catch(() => {
          document.execCommand('copy');
          showToast('Texto copiado!', 'success');
        });
      } else {
        document.execCommand('copy');
        showToast('Texto copiado!', 'success');
      }
    }

    function triggerFileDownload(blob, filename, plainFallbackText = '') {
      try {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.rel = 'noopener';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          if (a.parentNode) a.parentNode.removeChild(a);
          URL.revokeObjectURL(url);
        }, 2500);
      } catch {
        if (plainFallbackText) showExportFallback(plainFallbackText);
      }
    }

    function buildPdfDoc(rows, total, stamp) {
      const jsPDFConstructor = window.jspdf?.jsPDF;
      if (!jsPDFConstructor) return null;
      const doc = new jsPDFConstructor({ orientation: 'portrait', unit: 'pt', format: 'a4' });

      const pageW = doc.internal.pageSize.getWidth();
      doc.setFillColor(5, 150, 105);
      doc.rect(0, 0, pageW, 74, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(17);
      doc.setFont('helvetica', 'bold');
      doc.text(pdfText('FinanControl - Relatorio de Gastos'), 36, 35);

      doc.setFontSize(9.5);
      doc.setFont('helvetica', 'normal');
      const subtitle = pdfText(`Gerado em: ${formatDateBR(stamp)}  |  Registros: ${rows.length}  |  Total: ${formatBRLPdf(total)}`);
      doc.text(subtitle, 36, 56);

      const tableRows = rows.map(r => [
        pdfText(formatDateBR(r.data)),
        pdfText(r.estabelecimento || ''),
        pdfText(r.categoria || 'Outros'),
        pdfText(r.tipo || 'Pessoal'),
        pdfText(formatBRLPdf(r.valor))
      ]);

      if (typeof doc.autoTable === 'function') {
        doc.autoTable({
          startY: 90,
          margin: { left: 36, right: 36 },
          head: [['Data', 'Estabelecimento', 'Categoria', 'Tipo', 'Valor']],
          body: tableRows,
          theme: 'striped',
          headStyles: { fillColor: [5, 150, 105], textColor: 255, fontSize: 9.5, fontStyle: 'bold' },
          styles: { fontSize: 9, cellPadding: 6, overflow: 'linebreak' },
          columnStyles: {
            0: { cellWidth: 72 },
            1: { cellWidth: 'auto' },
            2: { cellWidth: 95 },
            3: { cellWidth: 85 },
            4: { cellWidth: 88, halign: 'right', fontStyle: 'bold' }
          }
        });
      } else {
        let y = 98;
        doc.setTextColor(15, 23, 42);
        tableRows.forEach(tr => {
          if (y > 760) { doc.addPage(); y = 48; }
          doc.text(`${tr[0]} | ${tr[1]} | ${tr[2]} | ${tr[3]} | ${tr[4]}`, 36, y);
          y += 18;
        });
      }
      return doc;
    }

    function exportFilteredData(format) {
      const rows = getExportRows();
      if (!rows.length) {
        showToast('Nao ha gastos nos filtros escolhidos para exportar.', 'error');
        return;
      }

      const stamp = todayISO();
      const total = rows.reduce((acc, r) => acc + (Number(r.valor) || 0), 0);

      if (format === 'csv') {
        const headers = ['Data', 'Estabelecimento', 'Categoria', 'Tipo', 'Origem', 'Valor (R$)', 'Observacao'];
        const csvLines = [headers.join(';')];
        rows.forEach(r => {
          const valNum = Number(r.valor) || 0;
          const line = [
            formatDateBR(r.data),
            String(r.estabelecimento || '').replace(/;/g, ','),
            String(r.categoria || 'Outros').replace(/;/g, ','),
            String(r.tipo || 'Pessoal').replace(/;/g, ','),
            String(r.origem || 'Manual').replace(/;/g, ','),
            valNum.toFixed(2).replace('.', ','),
            String(r.observacao || '').replace(/[\r\n;]+/g, ' ')
          ].map(field => `"${String(field).replace(/"/g, '""')}"`);
          csvLines.push(line.join(';'));
        });

        const csvString = csvLines.join('\r\n');
        const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' });
        triggerFileDownload(blob, `financontrol-gastos-${stamp}.csv`, csvString);
        showExportFallback(csvString);
        showToast(`CSV gerado (${rows.length} registros).`, 'success');
        return;
      }

      if (format === 'json') {
        const payloadObj = {
          exportado_em: new Date().toISOString(),
          total_registros: rows.length,
          valor_total: Number(total.toFixed(2)),
          gastos: rows
        };
        const jsonStr = JSON.stringify(payloadObj, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
        triggerFileDownload(blob, `financontrol-gastos-${stamp}.json`, jsonStr);
        showExportFallback(jsonStr);
        showToast('JSON gerado!', 'success');
        return;
      }

      if (format === 'pdf') {
        try {
          const doc = buildPdfDoc(rows, total, stamp);
          if (!doc) throw new Error('Biblioteca PDF indisponivel.');
          const pdfBlob = doc.output('blob');
          const summaryText = rows.map(r => `${formatDateBR(r.data)} - ${r.estabelecimento} (${r.categoria} / ${r.tipo}): ${formatBRL(r.valor)}`).join('\n') + `\nTotal: ${formatBRL(total)}`;
          triggerFileDownload(pdfBlob, `financontrol-relatorio-${stamp}.pdf`, summaryText);
          showExportFallback(summaryText);
          showToast('PDF gerado com formatacao limpa!', 'success');
        } catch (err) {
          showToast('Nao foi possivel gerar o PDF agora.', 'error');
        }
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      loadPreferences();
      setPeriodFilter('all');
      lucide.createIcons();

      try {
        const isDemoSaved = localStorage.getItem(STORAGE_KEYS.DEMO_MODE) === '1';
        const savedSession = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || 'null');

        if (savedSession && savedSession.access_token) {
          state.session = savedSession;
          state.isDemo = false;
          launchApp();
          syncExpenses(false);
        } else if (isDemoSaved) {
          enterDemoMode();
        }
      } catch {}
    });
