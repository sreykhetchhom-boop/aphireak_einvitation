
    // ==========================================
    // STATE & LOCAL STORAGE
    // ==========================================
    const STORAGE_KEY = 'my_wedding_system_v1';

    const defaultState = {
      capacity: 20,
      guests: [
        {
          id: 'g1',
          name: 'áž¢áž—áž·ážšáž€áŸ’ážŸ & ážŸáŸ’ážšáž¸ážáŸáž',
          initials: 'áž¢&',
          nickname: 'N/A',
          group: 'ážáž¶áž„áž€áž¼áž“áž€áŸ†áž›áŸ„áŸ‡',
          tag: 'áž˜áž·ážáŸ’ážáž—áž€áŸ’ážáž·ážœáž·áž‘áŸ’áž™áž¶áž›áŸáž™',
          status: 'áž˜áž·áž“áž‘áž¶áž“áŸ‹áž†áŸ’áž›áž¾áž™ážáž”',
          wish: 'N/A',
          note: 'N/A'
        }
      ],
      expenses: [
        { id: 'e1', title: 'áž€áž€áŸ‹áž‘áž¸ážáž¶áŸ†áž„ážŸáž¶áž›áž€áŸ„áŸ‡áž–áŸáž‡áŸ’ážš', cat: 'áž‘áž¸ážáž¶áŸ†áž„ & áž˜áŸ’áž áž¼áž”', amount: 1500, paid: true },
        { id: 'e2', title: 'ážˆáž»ážáž€áž¼áž“áž€áŸ†áž›áŸ„áŸ‡-áž€áž¼áž“áž€áŸ’ážšáž˜áž»áŸ†', cat: 'ážŸáŸ†áž›áŸ€áž€áž”áŸ†áž–áž¶áž€áŸ‹', amount: 650, paid: false }
      ],
      gifts: [
        { id: 'gf1', name: 'áž›áŸ„áž€ ážŸáž»áž áž…áž¶áž“áŸ‹ážŠáž¶', amount: 100, currency: 'USD', method: 'ABA', note: 'N/A' }
      ],
      template: {
        monogram: 'ážŸ & áž›',
        coverGuest: 'áž›áŸ„áž€ ážŸáž»áž ážšážáž“áŸˆážœáž·ážŸáž¶áž› áž“áž·áž„áž—ážšáž·áž™áž¶',
        groom: 'ážŸáž»áž ážœáž·ážŸáž¶áž›',
        bride: 'áž áŸáž„ ážŸáŸ’ážšáž¸áž“áž¶áž„',
        groomParents: 'áž›áŸ„áž€ ážŸáž»áž áž…áž¶áž“áŸ‹ážŠáž¶\náž¢áŸ’áž“áž€ážŸáŸ’ážšáž¸ áž€áŸ‚ážœ áž˜áŸ‰áž¶áž›áž¸',
        brideParents: 'áž›áŸ„áž€ áž áŸáž„ ážœáž»áž‘áŸ’áž’áž¸\náž¢áŸ’áž“áž€ážŸáŸ’ážšáž¸ áž›áž¹áž˜ ážŸáž»áž—áž¶',
        date: '2027-02-14T17:00',
        dateText: 'ážáŸ’áž„áŸƒáž¢áž¶áž‘áž·ážáŸ’áž™ áž‘áž¸ áŸ¡áŸ¤ ážáŸ‚ áž€áž»áž˜áŸ’áž—áŸˆ áž†áŸ’áž“áž¶áŸ† áŸ¢áŸ áŸ¢áŸ§',
        venue: 'áž˜áž‡áŸ’ážˆáž˜ážŽáŸ’ážŒáž›áž€áŸ„áŸ‡áž–áŸáž‡áŸ’ážš (áž¢áž‚áž¶ážš A)',
        map: 'https://maps.google.com/?q=Koh+Pich+Phnom+Penh',
        photo: 'https://placehold.co/360x480/5c0913/e5c17b?text=Couple+Portrait',
        groomPhoto: '',
        bridePhoto: '',
        kbach: '',
        bgPattern: '',
        bank: 'ABA: 000 123 456',
        qr: '',
        introPhotos: [
          'https://placehold.co/480x760/5c0913/e5c17b?text=Moment+1',
          'https://placehold.co/480x760/4d0811/e5c17b?text=Moment+2',
          'https://placehold.co/480x760/6e0f1a/e5c17b?text=Moment+3',
          'https://placehold.co/480x760/3d060c/e5c17b?text=Moment+4'
        ],
        galleryPhotos: [
          'https://placehold.co/320x520/5c0913/e5c17b?text=Moment+1',
          'https://placehold.co/300x260/4d0811/e5c17b?text=Moment+2',
          'https://placehold.co/300x260/6e0f1a/e5c17b?text=Moment+3',
          'https://placehold.co/600x280/3d060c/e5c17b?text=Forever+Together'
        ],
        schedule: [
          { time: 'áž˜áŸ‰áŸ„áž„ áŸ áŸ§:áŸ áŸ  áž–áŸ’ážšáž¹áž€', title: 'áž–áž·áž’áž¸áž áŸ‚áž‡áŸ†áž“áž¼áž“ (áž€áŸ†ážŽážáŸ‹)' },
          { time: 'áž˜áŸ‰áŸ„áž„ áŸ áŸ©:áŸ áŸ  áž–áŸ’ážšáž¹áž€', title: 'áž–áž·áž’áž¸áž€áž¶ážáŸ‹ážŸáž€áŸ‹áž”áž„áŸ’áž€áž€áŸ‹ážŸáž·ážšáž¸' },
          { time: 'áž˜áŸ‰áŸ„áž„ áŸ¡áŸ :áŸ£áŸ  áž–áŸ’ážšáž¹áž€', title: 'áž–áž·áž’áž¸ážŸáŸ‚áž“áž…áž„ážŠáŸƒ áž“áž·áž„áž–áž»áž‘áŸ’áž’áž¶áž—áž·ážŸáŸáž€' },
          { time: 'áž˜áŸ‰áŸ„áž„ áŸ áŸ¥:áŸ áŸ  áž›áŸ’áž„áž¶áž…', title: 'áž–áž·ážŸáž¶áž—áŸ„áž‡áž“áž¶áž áž¶ážšáž–áŸáž›áž›áŸ’áž„áž¶áž…' }
        ],
        wishes: [
          { name: 'áž›áŸ„áž€ áž…áž“áŸ’áž‘ ážŸáž»ážážŸáž½ážŸáŸ’ážáž¸', msg: 'ážŸáž¼áž˜áž‡áž¼áž“áž–ážšáž‚áž¼ážŸáŸ’ážœáž¶áž˜áž¸áž—ážšáž·áž™áž¶ážáŸ’áž˜áž¸ ážŸáŸ’ážšáž¡áž¶áž‰áŸ‹áž‚áŸ’áž“áž¶áž‡áž¶ážšáŸ€áž„ážšáž áž¼áž!', time: '13-10-2026 | 23:36' }
        ]
      }
    };

    let state = loadState();
    let guestPage = 1;
    let guestPerPage = 10;
    let selectedGuestIds = new Set();

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(defaultState));
        const parsed = JSON.parse(raw);
        return {
          ...defaultState,
          ...parsed,
          template: { ...defaultState.template, ...(parsed.template || {}) }
        };
      } catch (e) {
        return JSON.parse(JSON.stringify(defaultState));
      }
    }

    function persistState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('Storage full:', e);
      }
      updateDashboard();
    }

    // ==========================================
    // NAVIGATION TABS
    // ==========================================
    function switchTab(tabName) {
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.add('hidden');
        p.classList.remove('active');
      });
      const target = document.getElementById('tab-' + tabName);
      if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
      }

      document.querySelectorAll('.nav-tab').forEach(btn => {
        const isActive = btn.dataset.tab === tabName;
        btn.classList.toggle('bg-rose-50', isActive);
        btn.classList.toggle('text-brand-700', isActive);
        btn.classList.toggle('border-2', isActive);
        btn.classList.toggle('border-brand-600', isActive);
        btn.classList.toggle('shadow-sm', isActive);
        btn.classList.toggle('text-gray-600', !isActive);
      });
    }

    // ==========================================
    // DASHBOARD
    // ==========================================
    function updateDashboard() {
      const totalGuests = state.guests.length;
      const confirmed = state.guests.filter(g => g.status === 'áž…áž¼áž›ážšáž½áž˜').length;
      const pending = state.guests.filter(g => g.status === 'áž˜áž·áž“áž‘áž¶áž“áŸ‹áž†áŸ’áž›áž¾áž™ážáž”').length;
      const declined = state.guests.filter(g => g.status === 'áž˜áž·áž“áž¢áž¶áž…áž…áž¼áž›ážšáž½áž˜').length;
      const totalExp = state.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
      const totalGiftsUsd = state.gifts.filter(g => g.currency === 'USD').reduce((s, g) => s + Number(g.amount || 0), 0);

      const elTotal = document.getElementById('dash-total-guests');
      const elConf = document.getElementById('dash-confirmed-guests');
      const elExp = document.getElementById('dash-total-expenses');
      const elGifts = document.getElementById('dash-total-gifts');

      if (elTotal) elTotal.innerText = totalGuests;
      if (elConf) elConf.innerText = confirmed;
      if (elExp) elExp.innerText = '$' + totalExp.toLocaleString();
      if (elGifts) elGifts.innerText = '$' + totalGiftsUsd.toLocaleString();

      const pct = (n) => totalGuests === 0 ? 0 : Math.round((n / totalGuests) * 100);
      const pConf = pct(confirmed), pPend = pct(pending), pDec = pct(declined);

      const setBar = (barId, textId, val) => {
        const bar = document.getElementById(barId);
        const txt = document.getElementById(textId);
        if (bar) bar.style.width = val + '%';
        if (txt) txt.innerText = val + '%';
      };
      setBar('prog-confirmed-bar', 'prog-confirmed-text', pConf);
      setBar('prog-pending-bar', 'prog-pending-text', pPend);
      setBar('prog-declined-bar', 'prog-declined-text', pDec);
    }

    // ==========================================
    // GUESTS
    // ==========================================
    function getFilteredGuests() {
      const q = (document.getElementById('guest-search')?.value || '').trim().toLowerCase();
      const grp = document.getElementById('guest-filter-group')?.value || 'ALL';
      const tag = document.getElementById('guest-filter-tag')?.value || 'ALL';
      return state.guests.filter(g => {
        const matchQ = !q || g.name.toLowerCase().includes(q) || (g.nickname || '').toLowerCase().includes(q);
        const matchG = grp === 'ALL' || g.group === grp;
        const matchT = tag === 'ALL' || g.tag === tag;
        return matchQ && matchG && matchT;
      });
    }

    function renderGuests() {
      const filtered = getFilteredGuests();
      const total = filtered.length;
      const maxPage = Math.max(1, Math.ceil(total / guestPerPage));
      if (guestPage > maxPage) guestPage = maxPage;

      document.getElementById('guest-capacity-counter').innerText = `${state.guests.length}/${state.capacity}`;
      document.getElementById('guest-total-count').innerText = total;
      document.getElementById('guest-page-info').innerText = `áž‘áŸ†áž–áŸážš ${guestPage} áž“áŸƒ ${maxPage}`;

      const start = (guestPage - 1) * guestPerPage;
      const pageItems = filtered.slice(start, start + guestPerPage);
      const tbody = document.getElementById('guest-table-body');

      if (pageItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="py-8 text-center text-gray-400">áž˜áž·áž“áž˜áž¶áž“áž‘áž·áž“áŸ’áž“áž“áŸáž™áž—áŸ’áž‰áŸ€ážœáž‘áŸ</td></tr>`;
        document.getElementById('btn-delete-selected').disabled = true;
        return;
      }

      tbody.innerHTML = pageItems.map(g => {
        const groupColor = g.group === 'ážáž¶áž„áž€áž¼áž“áž€áŸ†áž›áŸ„áŸ‡'
          ? 'bg-brand-600 text-white'
          : g.group === 'ážáž¶áž„áž€áž¼áž“áž€áŸ’ážšáž˜áž»áŸ†'
          ? 'bg-amber-500 text-white'
          : 'bg-indigo-500 text-white';
        const statusColor = g.status === 'áž…áž¼áž›ážšáž½áž˜'
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : g.status === 'áž˜áž·áž“áž¢áž¶áž…áž…áž¼áž›ážšáž½áž˜'
          ? 'bg-rose-50 text-rose-700 border-rose-200'
          : 'bg-gray-50 text-gray-600 border-gray-200';
        const checked = selectedGuestIds.has(g.id) ? 'checked' : '';
        return `
          <tr class="hover:bg-rose-50/30 transition">
            <td class="py-3.5 px-4">
              <input type="checkbox" ${checked} onchange="toggleSelectGuest('${g.id}', this.checked)" class="rounded border-gray-300 text-brand-600" />
            </td>
            <td class="py-3.5 px-3">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-full bg-lime-100 text-emerald-800 text-[11px] font-bold flex items-center justify-center shrink-0">${g.initials || g.name.slice(0, 2)}</div>
                <span class="font-bold text-gray-800">${g.name}</span>
              </div>
            </td>
            <td class="py-3.5 px-3 text-gray-500">${g.nickname || 'N/A'}</td>
            <td class="py-3.5 px-3">
              <span class="inline-block text-[11px] font-bold px-3 py-1 rounded-full ${groupColor}">${g.group}</span>
            </td>
            <td class="py-3.5 px-3">
              <span class="inline-block text-[11px] font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">${g.tag}</span>
            </td>
            <td class="py-3.5 px-3">
              <span class="inline-block text-[11px] font-medium px-3 py-1 rounded-full border ${statusColor}">${g.status}</span>
            </td>
            <td class="py-3.5 px-3 text-gray-500 max-w-[140px] truncate" title="${g.wish || 'N/A'}">${g.wish || 'N/A'}</td>
            <td class="py-3.5 px-3 text-gray-500 max-w-[120px] truncate" title="${g.note || 'N/A'}">${g.note || 'N/A'}</td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1.5">
                <button onclick="cycleGuestStatus('${g.id}')" title="áž”áŸ’ážáž¼ážšážŸáŸ’ážáž¶áž“áž—áž¶áž–" class="w-8 h-8 rounded-full bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center shadow-sm transition">
                  <i class="fa-solid fa-check-double text-xs"></i>
                </button>
                <button onclick="openQrModal('${g.id}')" title="áž˜áž¾áž› QR & Link" class="w-8 h-8 rounded-full bg-white hover:bg-rose-50 text-gray-600 border border-gray-200 flex items-center justify-center transition">
                  <i class="fa-solid fa-qrcode text-xs"></i>
                </button>
                <button onclick="openGuestModal('${g.id}')" title="áž€áŸ‚áž”áŸ’ážšáŸ‚" class="w-8 h-8 rounded-full bg-white hover:bg-rose-50 text-gray-600 border border-gray-200 flex items-center justify-center transition">
                  <i class="fa-solid fa-ellipsis-vertical text-xs"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');

      document.getElementById('btn-delete-selected').disabled = selectedGuestIds.size === 0;
    }

    function toggleSelectGuest(id, isChecked) {
      if (isChecked) selectedGuestIds.add(id);
      else selectedGuestIds.delete(id);
      document.getElementById('btn-delete-selected').disabled = selectedGuestIds.size === 0;
    }

    function toggleSelectAllGuests(checkbox) {
      const filtered = getFilteredGuests();
      if (checkbox.checked) filtered.forEach(g => selectedGuestIds.add(g.id));
      else selectedGuestIds.clear();
      renderGuests();
    }

    function deleteSelectedGuests() {
      if (selectedGuestIds.size === 0) return;
      state.guests = state.guests.filter(g => !selectedGuestIds.has(g.id));
      selectedGuestIds.clear();
      document.getElementById('select-all-guests').checked = false;
      persistState();
      renderGuests();
      showToast('áž”áž¶áž“áž›áž»áž”áž—áŸ’áž‰áŸ€ážœážŠáŸ‚áž›áž”áž¶áž“áž‡áŸ’ážšáž¾ážŸážšáž¾ážŸ');
    }

    function cycleGuestStatus(id) {
      const order = ['áž˜áž·áž“áž‘áž¶áž“áŸ‹áž†áŸ’áž›áž¾áž™ážáž”', 'áž…áž¼áž›ážšáž½áž˜', 'áž˜áž·áž“áž¢áž¶áž…áž…áž¼áž›ážšáž½áž˜'];
      const g = state.guests.find(x => x.id === id);
      if (!g) return;
      g.status = order[(order.indexOf(g.status) + 1) % order.length];
      persistState();
      renderGuests();
      showToast(`áž”áž¶áž“áž”áŸ’ážáž¼ážšážŸáŸ’ážáž¶áž“áž—áž¶áž– ${g.name} áž‘áŸ…áž‡áž¶ "${g.status}"`);
    }

    function increaseGuestCapacity() {
      state.capacity += 10;
      persistState();
      renderGuests();
      showToast(`áž”áž¶áž“ážáŸ‚áž˜áž…áŸ†áž“áž½áž“áž—áŸ’áž‰áŸ€ážœážŠáž›áŸ‹ ${state.capacity}`);
    }

    function openGuestModal(id = null) {
      const modal = document.getElementById('guest-modal');
      const title = document.getElementById('guest-modal-title');
      if (id) {
        const g = state.guests.find(x => x.id === id);
        if (!g) return;
        title.innerText = 'áž€áŸ‚áž”áŸ’ážšáŸ‚áž–áŸážáŸŒáž˜áž¶áž“áž—áŸ’áž‰áŸ€ážœ';
        document.getElementById('guest-id').value = g.id;
        document.getElementById('guest-name').value = g.name;
        document.getElementById('guest-nickname').value = g.nickname || '';
        document.getElementById('guest-group').value = g.group;
        document.getElementById('guest-tag').value = g.tag;
        document.getElementById('guest-status').value = g.status;
        document.getElementById('guest-wish').value = g.wish || '';
        document.getElementById('guest-note').value = g.note || '';
      } else {
        title.innerText = 'áž”áž“áŸ’ážáŸ‚áž˜áž—áŸ’áž‰áŸ€ážœážáŸ’áž˜áž¸';
        document.getElementById('guest-form').reset();
        document.getElementById('guest-id').value = '';
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function saveGuest(e) {
      e.preventDefault();
      const id = document.getElementById('guest-id').value;
      const name = document.getElementById('guest-name').value.trim();
      const data = {
        name,
        initials: name.slice(0, 2),
        nickname: document.getElementById('guest-nickname').value.trim() || 'N/A',
        group: document.getElementById('guest-group').value,
        tag: document.getElementById('guest-tag').value,
        status: document.getElementById('guest-status').value,
        wish: document.getElementById('guest-wish').value.trim() || 'N/A',
        note: document.getElementById('guest-note').value.trim() || 'N/A'
      };

      if (id) {
        const idx = state.guests.findIndex(x => x.id === id);
        if (idx !== -1) state.guests[idx] = { ...state.guests[idx], ...data };
        showToast('áž”áž¶áž“áž€áŸ‚áž”áŸ’ážšáŸ‚áž–áŸážáŸŒáž˜áž¶áž“áž—áŸ’áž‰áŸ€ážœ');
      } else {
        state.guests.unshift({ id: 'g' + Date.now(), ...data });
        showToast('áž”áž¶áž“áž”áž“áŸ’ážáŸ‚áž˜áž—áŸ’áž‰áŸ€ážœážáŸ’áž˜áž¸ážŠáŸ„áž™áž‡áŸ„áž‚áž‡áŸáž™');
      }
      persistState();
      renderGuests();
      closeModal('guest-modal');
    }

    function openQrModal(id) {
      const g = state.guests.find(x => x.id === id);
      if (!g) return;
      const inviteUrl = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(g.name)}`;
      document.getElementById('qr-guest-name').innerText = `áž‡áž¼áž“áž…áŸ†áž–áŸ„áŸ‡áŸ– ${g.name}`;
      document.getElementById('qr-modal-link').innerText = inviteUrl;
      document.getElementById('qr-modal-img').src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(inviteUrl)}`;
      const modal = document.getElementById('qr-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function copyModalLink() {
      const link = document.getElementById('qr-modal-link').innerText;
      copyTextToClipboard(link, 'áž”áž¶áž“áž…áž˜áŸ’áž›áž„ážáŸ†ážŽáž—áŸ’áž‡áž¶áž”áŸ‹áž¢áž‰áŸ’áž‡áž¾áž‰!');
    }

    function changeGuestPerPage() {
      guestPerPage = Number(document.getElementById('guest-per-page').value);
      guestPage = 1;
      renderGuests();
    }
    function setGuestPage(p) { guestPage = p; renderGuests(); }
    function prevGuestPage() { if (guestPage > 1) { guestPage--; renderGuests(); } }
    function nextGuestPage() {
      const max = Math.max(1, Math.ceil(getFilteredGuests().length / guestPerPage));
      if (guestPage < max) { guestPage++; renderGuests(); }
    }
    function lastGuestPage() {
      guestPage = Math.max(1, Math.ceil(getFilteredGuests().length / guestPerPage));
      renderGuests();
    }

    // ==========================================
    // EXPENSES
    // ==========================================
    function renderExpenses() {
      const cat = document.getElementById('exp-filter-cat').value;
      const filtered = state.expenses.filter(e => cat === 'ALL' || e.cat === cat);

      const total = state.expenses.reduce((s, e) => s + Number(e.amount), 0);
      const paid = state.expenses.filter(e => e.paid).reduce((s, e) => s + Number(e.amount), 0);

      document.getElementById('exp-summary-total').innerText = '$' + total.toLocaleString();
      document.getElementById('exp-summary-paid').innerText = '$' + paid.toLocaleString();
      document.getElementById('exp-summary-unpaid').innerText = '$' + (total - paid).toLocaleString();

      const tbody = document.getElementById('expense-table-body');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-gray-400">áž˜áž·áž“áž˜áž¶áž“áž€áŸ†ážŽážáŸ‹ážáŸ’ážšáž¶áž…áŸ†ážŽáž¶áž™áž‘áŸ</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(e => `
        <tr class="hover:bg-rose-50/30">
          <td class="py-3 px-4 font-bold text-gray-800">${e.title}</td>
          <td class="py-3 px-3"><span class="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">${e.cat}</span></td>
          <td class="py-3 px-3 font-bold text-brand-700">$${Number(e.amount).toLocaleString()}</td>
          <td class="py-3 px-3">
            <button onclick="toggleExpensePaid('${e.id}')" class="text-xs font-bold px-3 py-1 rounded-full border ${e.paid ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}">
              ${e.paid ? 'áž”áž¶áž“áž”áž„áŸ‹ážšáž½áž…' : 'áž˜áž·áž“áž‘áž¶áž“áŸ‹áž”áž„áŸ‹'}
            </button>
          </td>
          <td class="py-3 px-4 text-right">
            <button onclick="deleteExpense('${e.id}')" class="text-rose-500 hover:text-rose-700 px-2"><i class="fa-regular fa-trash-can"></i></button>
          </td>
        </tr>
      `).join('');
    }

    function openExpenseModal() {
      const m = document.getElementById('expense-modal');
      m.classList.remove('hidden'); m.classList.add('flex');
    }

    function saveExpense(e) {
      e.preventDefault();
      state.expenses.unshift({
        id: 'e' + Date.now(),
        title: document.getElementById('exp-title').value.trim(),
        cat: document.getElementById('exp-cat').value,
        amount: Number(document.getElementById('exp-amount').value),
        paid: document.getElementById('exp-paid').checked
      });
      e.target.reset();
      persistState();
      renderExpenses();
      closeModal('expense-modal');
      showToast('áž”áž¶áž“áž”áž“áŸ’ážáŸ‚áž˜áž…áŸ†ážŽáž¶áž™ážáŸ’áž˜áž¸');
    }

    function toggleExpensePaid(id) {
      const item = state.expenses.find(e => e.id === id);
      if (item) { item.paid = !item.paid; persistState(); renderExpenses(); }
    }

    function deleteExpense(id) {
      state.expenses = state.expenses.filter(e => e.id !== id);
      persistState(); renderExpenses(); showToast('áž”áž¶áž“áž›áž»áž”áž€áŸ†ážŽážáŸ‹ážáŸ’ážšáž¶áž…áŸ†ážŽáž¶áž™');
    }

    // ==========================================
    // GIFTS
    // ==========================================
    function renderGifts() {
      const q = document.getElementById('gift-search').value.trim().toLowerCase();
      const filtered = state.gifts.filter(g => !q || g.name.toLowerCase().includes(q));

      const totalUsd = state.gifts.filter(g => g.currency === 'USD').reduce((s, g) => s + Number(g.amount), 0);
      const totalKhr = state.gifts.filter(g => g.currency === 'KHR').reduce((s, g) => s + Number(g.amount), 0);
      document.getElementById('gift-total-usd').innerText = '$' + totalUsd.toLocaleString();
      document.getElementById('gift-total-khr').innerText = totalKhr.toLocaleString() + ' áŸ›';

      const tbody = document.getElementById('gift-table-body');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-gray-400">áž˜áž·áž“áž˜áž¶áž“áž€áŸ†ážŽážáŸ‹ážáŸ’ážšáž¶áž…áŸ†ážŽáž„ážŠáŸƒáž‘áŸ</td></tr>`;
        return;
      }
      tbody.innerHTML = filtered.map(g => `
        <tr class="hover:bg-rose-50/30">
          <td class="py-3 px-4 font-bold text-gray-800">${g.name}</td>
          <td class="py-3 px-3 font-bold ${g.currency === 'USD' ? 'text-brand-700' : 'text-emerald-700'}">
            ${g.currency === 'USD' ? '$' + Number(g.amount).toLocaleString() : Number(g.amount).toLocaleString() + ' áŸ›'}
          </td>
          <td class="py-3 px-3"><span class="text-xs px-2.5 py-1 rounded-full bg-rose-50 text-brand-700 font-bold">${g.method}</span></td>
          <td class="py-3 px-3 text-gray-500">${g.note || 'N/A'}</td>
          <td class="py-3 px-4 text-right">
            <button onclick="deleteGift('${g.id}')" class="text-rose-500 hover:text-rose-700 px-2"><i class="fa-regular fa-trash-can"></i></button>
          </td>
        </tr>
      `).join('');
    }

    function openGiftModal() {
      const m = document.getElementById('gift-modal');
      m.classList.remove('hidden'); m.classList.add('flex');
    }

    function saveGift(e) {
      e.preventDefault();
      state.gifts.unshift({
        id: 'gf' + Date.now(),
        name: document.getElementById('gift-name').value.trim(),
        amount: Number(document.getElementById('gift-amount').value),
        currency: document.getElementById('gift-currency').value,
        method: document.getElementById('gift-method').value,
        note: document.getElementById('gift-note').value.trim() || 'N/A'
      });
      e.target.reset();
      persistState();
      renderGifts();
      closeModal('gift-modal');
      showToast('áž”áž¶áž“áž€ážáŸ‹ážáŸ’ážšáž¶áž…áŸ†ážŽáž„ážŠáŸƒážáŸ’áž˜áž¸');
    }

    function deleteGift(id) {
      state.gifts = state.gifts.filter(g => g.id !== id);
      persistState(); renderGifts(); showToast('áž”áž¶áž“áž›áž»áž”áž€áŸ†ážŽážáŸ‹ážáŸ’ážšáž¶áž…áŸ†ážŽáž„ážŠáŸƒ');
    }

    // ==========================================
    // TEMPLATE EDITOR & LIVE PREVIEW
    // ==========================================
    let previewMusicOn = false;

    function initRoyalFx() {
      const layer = document.getElementById('fx-layer');
      if (!layer || layer.dataset.init === '1') return;
      layer.dataset.init = '1';
      for (let i = 0; i < 16; i++) {
        const dot = document.createElement('span');
        dot.className = 'sparkle-dot';
        dot.style.left = Math.random() * 100 + '%';
        dot.style.top = Math.random() * 100 + '%';
        dot.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
        dot.style.animationDuration = (3 + Math.random() * 3).toFixed(2) + 's';
        layer.appendChild(dot);
      }
      for (let i = 0; i < 8; i++) {
        const petal = document.createElement('span');
        petal.className = 'petal-el';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDelay = (Math.random() * 7).toFixed(2) + 's';
        petal.style.animationDuration = (7 + Math.random() * 4).toFixed(2) + 's';
        layer.appendChild(petal);
      }
      initScrollReveal();
    }

    function initScrollReveal() {
      const container = document.getElementById('royal-scroll-container');
      const sections = document.querySelectorAll('.reveal-section');
      if (!container || !sections.length) return;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { root: container, threshold: 0.15 });
      sections.forEach(sec => observer.observe(sec));
    }

    function handleMatchstickSlide(val) {
      const seal = document.getElementById('wax-seal-el');
      if (seal) {
        if (Number(val) > 45) seal.classList.add('lit');
        else seal.classList.remove('lit');
      }
      if (Number(val) >= 88) {
        openEnvelopeCover();
      }
    }

    function openEnvelopeCover() {
      const seal = document.getElementById('wax-seal-el');
      if (seal) seal.classList.add('lit');
      setTimeout(() => {
        const cover = document.getElementById('envelope-cover');
        if (cover) cover.classList.add('opened');
        startIntroSlideshow();
      }, 220);
    }

    function resetEnvelopeCover() {
      skipIntroSlideshow();
      const cover = document.getElementById('envelope-cover');
      if (cover) cover.classList.remove('opened');
      const seal = document.getElementById('wax-seal-el');
      if (seal) seal.classList.remove('lit');
      const slider = document.querySelector('.match-range');
      if (slider) slider.value = 0;
    }

    function toggleFullscreenPreview() {
      const frame = document.getElementById('royal-card-frame');
      const exitBtn = document.getElementById('btn-exit-fullscreen');
      if (!frame) return;
      const isFull = frame.classList.toggle('is-fullscreen');
      if (exitBtn) exitBtn.classList.toggle('hidden', !isFull);
      document.body.style.overflow = isFull ? 'hidden' : '';
    }

    let introSlideTimer = null;
    let introSlideIndex = 0;
    const introSlideLabels = ['First Meet â€¢ ážŸáŸ’áž“áŸáž áŸážŠáŸ†áž”áž¼áž„', 'Sweet Memories â€¢ áž¢áž“áž»ážŸáŸ’ážŸáž¶ážœážšáž¸áž™áŸ', 'Pre-Wedding â€¢ ážšáŸ€áž”áž…áŸ†áž–áž·áž’áž¸', 'Forever Together â€¢ áž‡áž¶ážšáŸ€áž„ážšáž áž¼áž'];

    function startIntroSlideshow() {
      const overlay = document.getElementById('intro-slideshow');
      const wrap = document.getElementById('intro-slides-wrap');
      const barsWrap = document.getElementById('intro-progress-bars');
      if (!overlay || !wrap || !barsWrap) return;

      const photos = (state.template.introPhotos || []).filter(Boolean);
      if (photos.length === 0) return;

      const caption = document.getElementById('intro-couple-caption');
      if (caption) caption.innerText = `${state.template.groom || 'áž€áž¼áž“áž€áŸ†áž›áŸ„áŸ‡'} & ${state.template.bride || 'áž€áž¼áž“áž€áŸ’ážšáž˜áž»áŸ†'}`;

      wrap.innerHTML = photos.map((src, i) => `
        <img src="${src}" onerror="this.src='https://placehold.co/480x760/5c0913/e5c17b?text=Photo+${i+1}'" class="intro-slide-img kb-${(i % 4) + 1} ${i === 0 ? 'is-active' : ''}" alt="Intro ${i+1}" />
      `).join('');

      barsWrap.innerHTML = photos.map((_, i) => `
        <div class="h-1 flex-1 bg-white/25 rounded-full overflow-hidden">
          <div id="intro-bar-${i}" class="h-full bg-gradient-to-r from-[#e5c17b] to-[#fff4cc]" style="width:0%"></div>
        </div>
      `).join('');

      overlay.classList.add('active');
      introSlideIndex = 0;
      playIntroSlide(photos.length);
    }

    function playIntroSlide(total) {
      clearTimeout(introSlideTimer);
      const imgs = document.querySelectorAll('#intro-slides-wrap .intro-slide-img');
      imgs.forEach((img, idx) => img.classList.toggle('is-active', idx === introSlideIndex));

      const labelEl = document.getElementById('intro-slide-label');
      const capBox = document.getElementById('intro-caption-box');
      if (labelEl && capBox) {
        labelEl.innerText = introSlideLabels[introSlideIndex % introSlideLabels.length];
        capBox.classList.remove('intro-caption-anim');
        void capBox.offsetWidth;
        capBox.classList.add('intro-caption-anim');
      }

      for (let i = 0; i < total; i++) {
        const bar = document.getElementById('intro-bar-' + i);
        if (!bar) continue;
        bar.style.animation = 'none';
        bar.offsetHeight; // reflow
        if (i < introSlideIndex) bar.style.width = '100%';
        else if (i === introSlideIndex) bar.style.animation = 'introProgress 2.8s linear forwards';
        else bar.style.width = '0%';
      }

      introSlideTimer = setTimeout(() => {
        introSlideIndex++;
        if (introSlideIndex < total) {
          playIntroSlide(total);
        } else {
          skipIntroSlideshow();
        }
      }, 2800);
    }

    function playIntroSlide(total) {
      clearTimeout(introSlideTimer);
      const imgs = document.querySelectorAll('#intro-slides-wrap .intro-slide-img');
      imgs.forEach((img, idx) => img.classList.toggle('is-active', idx === introSlideIndex));

      for (let i = 0; i < total; i++) {
        const bar = document.getElementById('intro-bar-' + i);
        if (!bar) continue;
        bar.style.animation = 'none';
        bar.offsetHeight; // reflow
        if (i < introSlideIndex) bar.style.width = '100%';
        else if (i === introSlideIndex) bar.style.animation = 'introProgress 2.2s linear forwards';
        else bar.style.width = '0%';
      }

      introSlideTimer = setTimeout(() => {
        introSlideIndex++;
        if (introSlideIndex < total) {
          playIntroSlide(total);
        } else {
          skipIntroSlideshow();
        }
      }, 2200);
    }

    function skipIntroSlideshow() {
      clearTimeout(introSlideTimer);
      const overlay = document.getElementById('intro-slideshow');
      if (overlay) overlay.classList.remove('active');
    }

    function handleIntroPhotoUpload(event, idx) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        if (!Array.isArray(state.template.introPhotos)) state.template.introPhotos = [];
        state.template.introPhotos[idx] = e.target.result;
        persistState();
        showToast(`áž”áž¶áž“áž”áž‰áŸ’áž…áž¼áž›ážšáž¼áž”ážážáž›áŸ„ážáž‘áž¸ ${idx + 1}!`);
      };
      reader.readAsDataURL(file);
    }

    function handleImageUpload(event, field) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        state.template[field] = e.target.result;
        persistState();
        applyTemplateToPreview();
        showToast('áž”áž¶áž“áž”áž‰áŸ’áž…áž¼áž›ážšáž¼áž”áž—áž¶áž–ážŠáŸ„áž™áž‡áŸ„áž‚áž‡áŸáž™!');
      };
      reader.readAsDataURL(file);
    }

    function handleGalleryPhotoUpload(event, idx) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        if (!Array.isArray(state.template.galleryPhotos)) {
          state.template.galleryPhotos = [...defaultState.template.galleryPhotos];
        }
        state.template.galleryPhotos[idx] = e.target.result;
        persistState();
        applyTemplateToPreview();
        showToast(`áž”áž¶áž“áž”áž‰áŸ’áž…áž¼áž›ážšáž¼áž”áž€áž˜áŸ’ážšáž„ážšáž¼áž”áž—áž¶áž–áž‘áž¸ ${idx + 1}!`);
      };
      reader.readAsDataURL(file);
    }

    function renderPreviewWishes() {
      const list = document.getElementById('prev-wishes-list');
      if (!list) return;
      const wishes = state.template.wishes || [];
      list.innerHTML = wishes.map(w => `
        <div class="rounded-xl border border-[#e5c17b]/40 bg-[#3d060c]/60 p-3 shadow-sm">
          <div class="text-xs font-bold text-[#fceabb] mb-1">${w.name}</div>
          <div class="text-[11px] text-[#f6e3b4]/90 italic mb-1.5">"${w.msg}"</div>
          <div class="text-[9px] text-[#e5c17b]/70 text-right">${w.time}</div>
        </div>
      `).join('');
    }

    function submitPreviewWish(e) {
      e.preventDefault();
      const name = document.getElementById('wish-guest-input').value.trim();
      const msg = document.getElementById('wish-text-input').value.trim();
      if (!name || !msg) return;
      const now = new Date();
      const time = `${String(now.getDate()).padStart(2,'0')}-${String(now.getMonth()+1).padStart(2,'0')}-${now.getFullYear()} | ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
      state.template.wishes = state.template.wishes || [];
      state.template.wishes.unshift({ name, msg, time });
      persistState();
      renderPreviewWishes();
      e.target.reset();
      showToast('áž¢ážšáž‚áž»ážŽážŸáž˜áŸ’ážšáž¶áž”áŸ‹ážŸáž¶ážšáž‡áž¼áž“áž–ážš!');
    }

    function loadTemplateInputs() {
      const t = state.template;
      const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
      setVal('tpl-monogram', t.monogram || 'ážŸ & áž›');
      setVal('tpl-cover-guest', t.coverGuest || 'áž›áŸ„áž€ ážŸáž»áž ážšážáž“áŸˆážœáž·ážŸáž¶áž› áž“áž·áž„áž—ážšáž·áž™áž¶');
      populateCoverGuestSelect();
      setVal('tpl-groom', t.groom);
      setVal('tpl-bride', t.bride);
      setVal('tpl-groom-parents', t.groomParents);
      setVal('tpl-bride-parents', t.brideParents);
      setVal('tpl-date', t.date);
      setVal('tpl-date-text', t.dateText);
      setVal('tpl-venue', t.venue);
      setVal('tpl-map', t.map);
      setVal('tpl-photo', (t.photo && t.photo.startsWith('data:')) ? '' : (t.photo || ''));
      setVal('tpl-groom-photo', (t.groomPhoto && t.groomPhoto.startsWith('data:')) ? '' : (t.groomPhoto || ''));
      setVal('tpl-bride-photo', (t.bridePhoto && t.bridePhoto.startsWith('data:')) ? '' : (t.bridePhoto || ''));
      setVal('tpl-kbach-url', (t.kbach && t.kbach.startsWith('data:')) ? '' : (t.kbach || ''));
      setVal('tpl-bg-pattern', (t.bgPattern && t.bgPattern.startsWith('data:')) ? '' : (t.bgPattern || ''));
      setVal('tpl-bank', t.bank);
      setVal('tpl-qr', (t.qr && t.qr.startsWith('data:')) ? '' : (t.qr || ''));
      const intro = t.introPhotos || defaultState.template.introPhotos;
      [0, 1, 2, 3].forEach(i => {
        setVal('tpl-intro-' + (i + 1), (intro[i] && intro[i].startsWith('data:')) ? '' : (intro[i] || ''));
      });
      const gallery = t.galleryPhotos || defaultState.template.galleryPhotos;
      [0, 1, 2, 3].forEach(i => {
        setVal('tpl-gal-' + (i + 1), (gallery[i] && gallery[i].startsWith('data:')) ? '' : (gallery[i] || ''));
      });
      if (!t.schedule || !Array.isArray(t.schedule)) {
        state.template.schedule = JSON.parse(JSON.stringify(defaultState.template.schedule));
      }
      renderScheduleEditor();
      applyTemplateToPreview();
      initRoyalFx();
    }

    function renderScheduleEditor() {
      const wrap = document.getElementById('tpl-schedule-editor');
      if (!wrap) return;
      const items = state.template.schedule || [];
      wrap.innerHTML = items.map((item, idx) => `
        <div class="flex items-center gap-2">
          <input type="text" value="${item.time}" oninput="updateScheduleItem(${idx}, 'time', this.value)" placeholder="áž˜áŸ‰áŸ„áž„..." class="w-2/5 px-3 py-1.5 text-xs border border-gray-200 rounded-xl" />
          <input type="text" value="${item.title}" oninput="updateScheduleItem(${idx}, 'title', this.value)" placeholder="ážˆáŸ’áž˜áŸ„áŸ‡áž€áž˜áŸ’áž˜ážœáž·áž’áž¸..." class="flex-1 px-3 py-1.5 text-xs border border-gray-200 rounded-xl" />
          <button type="button" onclick="removeScheduleItem(${idx})" class="w-7 h-7 rounded-full text-rose-500 hover:bg-rose-50 flex items-center justify-center shrink-0" title="áž›áž»áž”">
            <i class="fa-regular fa-trash-can text-xs"></i>
          </button>
        </div>
      `).join('');
    }

    function updateScheduleItem(idx, field, value) {
      if (!state.template.schedule || !state.template.schedule[idx]) return;
      state.template.schedule[idx][field] = value;
      persistState();
      renderPreviewSchedule();
    }

    function addScheduleItem() {
      state.template.schedule = state.template.schedule || [];
      state.template.schedule.push({ time: 'áž˜áŸ‰áŸ„áž„ áŸ áŸ¨:áŸ áŸ  áž–áŸ’ážšáž¹áž€', title: 'áž€áž˜áŸ’áž˜ážœáž·áž’áž¸ážáŸ’áž˜áž¸' });
      persistState();
      renderScheduleEditor();
      renderPreviewSchedule();
    }

    function removeScheduleItem(idx) {
      if (!state.template.schedule) return;
      state.template.schedule.splice(idx, 1);
      persistState();
      renderScheduleEditor();
      renderPreviewSchedule();
    }

    function renderPreviewSchedule() {
      const list = document.getElementById('prev-schedule-list');
      if (!list) return;
      const items = state.template.schedule || defaultState.template.schedule;
      list.innerHTML = items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const marginClass = isLast ? '' : 'mb-4';
        if (idx % 2 === 0) {
          return `
            <div class="grid grid-cols-2 gap-4 ${marginClass} items-center">
              <div></div>
              <div class="pl-3 relative">
                <span class="w-3 h-3 rounded-full bg-[#e5c17b] absolute -left-[6px] top-1.5 border-2 border-[#4d0811] shadow"></span>
                <div class="font-bold text-[#fceabb]">${item.time}</div>
                <div class="text-[#f6e3b4]/85">${item.title}</div>
              </div>
            </div>
          `;
        } else {
          return `
            <div class="grid grid-cols-2 gap-4 ${marginClass} items-center">
              <div class="pr-3 text-right relative">
                <span class="w-3 h-3 rounded-full bg-[#e5c17b] absolute -right-[6px] top-1.5 border-2 border-[#4d0811] shadow"></span>
                <div class="font-bold text-[#fceabb]">${item.time}</div>
                <div class="text-[#f6e3b4]/85">${item.title}</div>
              </div>
              <div></div>
            </div>
          `;
        }
      }).join('');
    }

    function updateTemplatePreview() {
      const getVal = (id, fallback) => { const el = document.getElementById(id); return el ? el.value : fallback; };
      const photoUrl = getVal('tpl-photo', '').trim();
      const groomPhotoUrl = getVal('tpl-groom-photo', '').trim();
      const bridePhotoUrl = getVal('tpl-bride-photo', '').trim();
      const kbachUrl = getVal('tpl-kbach-url', '').trim();
      const bgPatternUrl = getVal('tpl-bg-pattern', '').trim();
      const qrUrl = getVal('tpl-qr', '').trim();
      const prevIntro = state.template.introPhotos || defaultState.template.introPhotos;
      const introPhotos = [0, 1, 2, 3].map(i => {
        const val = getVal('tpl-intro-' + (i + 1), '').trim();
        return val || prevIntro[i] || defaultState.template.introPhotos[i];
      });
      const prevGallery = state.template.galleryPhotos || defaultState.template.galleryPhotos;
      const galleryPhotos = [0, 1, 2, 3].map(i => {
        const val = getVal('tpl-gal-' + (i + 1), '').trim();
        return val || prevGallery[i] || defaultState.template.galleryPhotos[i];
      });
      state.template = {
        ...state.template,
        monogram: getVal('tpl-monogram', state.template.monogram),
        coverGuest: getVal('tpl-cover-guest', state.template.coverGuest),
        groom: getVal('tpl-groom', state.template.groom),
        bride: getVal('tpl-bride', state.template.bride),
        groomParents: getVal('tpl-groom-parents', state.template.groomParents),
        brideParents: getVal('tpl-bride-parents', state.template.brideParents),
        date: getVal('tpl-date', state.template.date),
        dateText: getVal('tpl-date-text', state.template.dateText),
        venue: getVal('tpl-venue', state.template.venue),
        map: getVal('tpl-map', state.template.map),
        photo: photoUrl || state.template.photo,
        groomPhoto: groomPhotoUrl || state.template.groomPhoto,
        bridePhoto: bridePhotoUrl || state.template.bridePhoto,
        kbach: kbachUrl || state.template.kbach,
        bgPattern: bgPatternUrl || state.template.bgPattern,
        bank: getVal('tpl-bank', state.template.bank),
        qr: qrUrl || state.template.qr,
        introPhotos,
        galleryPhotos
      };
      persistState();
      applyTemplateToPreview();
    }

    function resetCustomKbach() {
      state.template.kbach = '';
      document.getElementById('tpl-kbach-url').value = '';
      persistState();
      applyTemplateToPreview();
      showToast('áž”áž¶áž“ážáŸ’ážšáž¡áž”áŸ‹áž‘áŸ…áž€áŸ’áž”áž¶áž…áŸ‹ážáŸ’áž˜áŸ‚ážšážŠáž¾áž˜ážœáž·áž‰');
    }

    function resetBgPattern() {
      state.template.bgPattern = '';
      const el = document.getElementById('tpl-bg-pattern');
      if (el) el.value = '';
      persistState();
      applyTemplateToPreview();
      showToast('áž”áž¶áž“ážáŸ’ážšáž¡áž”áŸ‹áž‘áŸ…áž•áŸ’áž‘áŸƒáž€áŸ’áž”áž¶áž…áŸ‹ážŠáž¾áž˜ážœáž·áž‰');
    }

    function populateCoverGuestSelect() {
      const sel = document.getElementById('tpl-cover-guest-select');
      if (!sel) return;
      sel.innerHTML = `<option value="">-- áž‡áŸ’ážšáž¾ážŸážšáž¾ážŸáž–áž¸áž”áž‰áŸ’áž‡áž¸áž—áŸ’áž‰áŸ€ážœ (${state.guests.length}) --</option>` +
        state.guests.map(g => `<option value="${g.name}">${g.name}</option>`).join('');
    }

    function selectCoverGuestFromList(guestName) {
      if (!guestName) return;
      document.getElementById('tpl-cover-guest').value = guestName;
      updateTemplatePreview();
      resetEnvelopeCover();
      showToast(`áž”áž¶áž“áž”áŸ’ážáž¼ážšážˆáŸ’áž˜áŸ„áŸ‡áž›áž¾áž‚áž˜áŸ’ážšáž”áž‘áŸ…áž‡áž¶áŸ– ${guestName}`);
    }

    function applyTemplateToPreview() {
      const t = state.template;
      const mono = t.monogram || 'ážŸ & áž›';
      const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
      const setSrc = (id, val) => { const el = document.getElementById(id); if (el) el.src = val; };
      const monoEl = document.getElementById('cover-monogram');
      if (monoEl) {
        monoEl.className = 'font-moul text-lg sm:text-xl gold-text leading-loose mt-4 py-1 text-center whitespace-nowrap drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]';
        monoEl.innerText = mono;
      }
      setText('prev-mid-monogram', mono.replace(/\s+/g, ''));
      setText('prev-hero-monogram', mono);
      const customKbach = document.getElementById('cover-kbach-custom');
      const defaultKbach = document.getElementById('cover-kbach-default');
      if (customKbach && defaultKbach) {
        if (t.kbach) {
          customKbach.src = t.kbach;
          customKbach.classList.remove('hidden');
          defaultKbach.classList.add('hidden');
        } else {
          customKbach.classList.add('hidden');
          defaultKbach.classList.remove('hidden');
        }
      }
      setText('cover-guest-name', t.coverGuest || 'áž—áŸ’áž‰áŸ€ážœáž€áž·ážáŸ’ážáž·áž™ážŸ');
      setText('cover-date-text', t.dateText || '');
      setText('prev-groom', t.groom || 'áž€áž¼áž“áž€áŸ†áž›áŸ„áŸ‡');
      setText('prev-bride', t.bride || 'áž€áž¼áž“áž€áŸ’ážšáž˜áž»áŸ†');
      setText('prev-groom-top', t.groom || 'áž€áž¼áž“áž€áŸ†áž›áŸ„áŸ‡');
      setText('prev-bride-top', t.bride || 'áž€áž¼áž“áž€áŸ’ážšáž˜áž»áŸ†');
      setText('prev-groom-parents', t.groomParents);
      setText('prev-bride-parents', t.brideParents);
      setText('prev-date-text', t.dateText);
      setText('prev-venue', t.venue);
      setText('prev-venue-map', t.venue);
      const mapEl = document.getElementById('prev-map');
      if (mapEl) mapEl.href = t.map || '#';
      const photoSrc = t.photo || 'https://placehold.co/360x480/5c0913/e5c17b?text=Couple+Portrait';
      setSrc('prev-photo', photoSrc);
      setSrc('cover-couple-photo', photoSrc);
      setSrc('prev-gal-1', t.groomPhoto || 'https://placehold.co/240x320/5c0913/e5c17b?text=Groom');
      setSrc('prev-bride-img', t.bridePhoto || 'https://placehold.co/240x320/5c0913/e5c17b?text=Bride');
      const gal = t.galleryPhotos || defaultState.template.galleryPhotos;
      [0, 1, 2, 3].forEach(i => {
        setSrc('gal-img-' + i, gal[i] || defaultState.template.galleryPhotos[i]);
      });
      setText('prev-bank', t.bank);
      setSrc('prev-qr', t.qr || 'https://placehold.co/200x200/ffffff/4f0710?text=KHQR+Code');
      const cardFrame = document.getElementById('royal-card-frame');
      const coverEl = document.getElementById('envelope-cover');
      if (cardFrame) {
        cardFrame.style.backgroundImage = '';
        cardFrame.style.backgroundSize = '';
        cardFrame.style.backgroundRepeat = '';
        cardFrame.style.backgroundPosition = '';
        cardFrame.style.backgroundAttachment = '';
      }
      if (coverEl) {
        if (t.bgPattern) {
          coverEl.style.backgroundImage = `linear-gradient(rgba(77,8,17,0.38), rgba(46,3,8,0.52)), url("${t.bgPattern}")`;
          coverEl.style.backgroundSize = 'cover';
          coverEl.style.backgroundRepeat = 'no-repeat';
          coverEl.style.backgroundPosition = 'center';
        } else {
          coverEl.style.backgroundImage = '';
          coverEl.style.backgroundSize = '';
          coverEl.style.backgroundRepeat = '';
          coverEl.style.backgroundPosition = '';
        }
      }
      if (t.date) {
        const d = new Date(t.date);
        if (!isNaN(d)) {
          setText('prev-date-dots', `${String(d.getDate()).padStart(2,'0')} â€¢ ${String(d.getMonth()+1).padStart(2,'0')} â€¢ ${d.getFullYear()}`);
        }
      }
      renderPreviewWishes();
      renderPreviewSchedule();
      updateCountdown();
    }

    function exportStandaloneWeddingCard() {
      const t = state.template;
      const html = `<!DOCTYPE html>
<html lang="km"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${t.groom} & ${t.bride} | ážŸáž·ážšáž¸áž˜áž„áŸ’áž‚áž›áž¢áž¶áž–áž¶áž áŸáž–áž·áž–áž¶áž áŸ</title>
<script src="https://cdn.tailwindcss.com"><\/script>
<link href="https://fonts.googleapis.com/css2?family=Battambang:wght@300;400;700&family=Great+Vibes&family=Moul&display=swap" rel="stylesheet">
<style>body{font-family:'Battambang',sans-serif;background:#42050c;color:#f6e3b4;margin:0}.font-moul{font-family:'Moul',serif}.font-script{font-family:'Great Vibes',cursive}.gold-text{background:linear-gradient(135deg,#f9e7b2,#d4af57,#f3d991);-webkit-background-clip:text;-webkit-text-fill-color:transparent}</style>
</head><body class="flex justify-center py-6 px-3">
<div class="w-full max-w-md rounded-3xl border-2 border-[#e5c17b]/70 bg-gradient-to-b from-[#7d121f] via-[#5c0913] to-[#42050c] p-6 text-center shadow-2xl">
  <p class="font-script text-5xl gold-text mb-2">Save the Date</p>
  <h1 class="font-moul text-lg gold-text mb-3">${t.groom} & ${t.bride}</h1>
  <img src="${t.photo || 'https://placehold.co/360x480/5c0913/e5c17b?text=Couple+Portrait'}" class="w-56 h-72 object-cover rounded-2xl border-2 border-[#e5c17b] mx-auto mb-5" />
  <div class="grid grid-cols-2 gap-3 text-xs font-bold mb-4 whitespace-pre-line"><div>${t.groomParents}</div><div>${t.brideParents}</div></div>
  <p class="text-sm font-bold text-[#e5c17b] mb-1">${t.dateText}</p>
  <p class="text-xs mb-4">${t.venue}</p>
  <a href="${t.map}" target="_blank" class="inline-block bg-[#e5c17b] text-[#3d060c] font-bold text-xs px-5 py-2 rounded-full mb-6">áž˜áž¾áž›áž•áŸ‚áž“áž‘áž¸ Google Maps</a>
  <div class="bg-white rounded-2xl p-3 max-w-[210px] mx-auto text-gray-800"><img src="${t.qr || 'https://placehold.co/200x200/ffffff/4f0710?text=KHQR+Code'}" class="w-full rounded-lg mb-2" /><p class="text-xs font-bold">${t.bank}</p></div>
</div></body></html>`;
      const blob = new Blob([html], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'my-wedding-invitation.html';
      a.click();
      showToast('áž”áž¶áž“áž‘áž¶áž‰áž™áž€áž¯áž€ážŸáž¶ážš my-wedding-invitation.html!');
    }

    function updateCountdown() {
      const daysEl = document.getElementById('cd-days');
      const hoursEl = document.getElementById('cd-hours');
      const minsEl = document.getElementById('cd-mins');
      const secsEl = document.getElementById('cd-secs');
      if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

      const target = new Date(state.template.date).getTime();
      if (isNaN(target)) return;
      const diff = target - Date.now();
      if (diff <= 0) {
        daysEl.innerText = '00';
        hoursEl.innerText = '00';
        minsEl.innerText = '00';
        secsEl.innerText = '00';
        return;
      }
      daysEl.innerText = String(Math.floor(diff / 86400000)).padStart(2, '0');
      hoursEl.innerText = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
      minsEl.innerText = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      secsEl.innerText = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    }

    function copyGeneralInviteLink() {
      const url = `${window.location.origin}${window.location.pathname}#invite`;
      copyTextToClipboard(url, 'áž”áž¶áž“áž…áž˜áŸ’áž›áž„ážáŸ†ážŽáž—áŸ’áž‡áž¶áž”áŸ‹áž¢áž‰áŸ’áž‡áž¾áž‰!');
    }

    // Safe clipboard copy helper that works inside sandboxed iframes
    function copyTextToClipboard(text, successMsg) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch (err) {
        console.error('Copy failed:', err);
        showToast('áž˜áž·áž“áž¢áž¶áž…áž…áž˜áŸ’áž›áž„ážáŸ†ážŽáž—áŸ’áž‡áž¶áž”áŸ‹áž”áž¶áž“áž‘áŸ ážŸáž¼áž˜áž…áž˜áŸ’áž›áž„ážŠáŸ„áž™ážŠáŸƒ');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    // ==========================================
    // UTILS
    // ==========================================
    const galleryCaptions = ['ážŸáŸ’áž“áŸáž áŸážŠáŸ†áž”áž¼áž„', 'áž¢áž“áž»ážŸáŸ’ážŸáž¶ážœážšáž¸áž™áŸ', 'ážšáŸ€áž”áž…áŸ†áž–áž·áž’áž¸', 'Forever Together â€¢ áž‡áž¶ážšáŸ€áž„ážšáž áž¼áž'];
    let currentLightboxIdx = 0;

    function openGalleryLightbox(idx) {
      currentLightboxIdx = idx;
      updateGalleryLightbox();
      const m = document.getElementById('gallery-lightbox');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeGalleryLightbox() {
      const m = document.getElementById('gallery-lightbox');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function stepGalleryLightbox(dir) {
      currentLightboxIdx = (currentLightboxIdx + dir + 4) % 4;
      updateGalleryLightbox();
    }

    function updateGalleryLightbox() {
      const imgEl = document.getElementById('gal-img-' + currentLightboxIdx);
      if (!imgEl) return;
      document.getElementById('lightbox-img').src = imgEl.src;
      document.getElementById('lightbox-caption').innerText = galleryCaptions[currentLightboxIdx] || '';
      document.getElementById('lightbox-counter').innerText = `${currentLightboxIdx + 1} / 4`;
    }

    function closeModal(id) {
      const m = document.getElementById(id);
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-msg').innerText = msg;
      t.classList.remove('opacity-0', 'translate-y-2');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.add('opacity-0', 'translate-y-2'), 2800);
    }

    function openProfileToast() {
      showToast('áž‚ážŽáž“áž¸áŸ– My wedding Host');
    }

    // ==========================================
    // GOOGLE SHEETS INTEGRATION
    // ==========================================
    const SHEETS_URL_KEY = 'my_wedding_sheets_url';

    function openSheetsModal() {
      const savedUrl = localStorage.getItem(SHEETS_URL_KEY) || '';
      const input = document.getElementById('sheets-url-input');
      if (input) input.value = savedUrl;
      const m = document.getElementById('sheets-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function saveSheetsUrl() {
      const url = (document.getElementById('sheets-url-input')?.value || '').trim();
      localStorage.setItem(SHEETS_URL_KEY, url);
      showToast(url ? 'áž”áž¶áž“ážšáž€áŸ’ážŸáž¶áž‘áž»áž€ Google Sheets URL!' : 'áž”áž¶áž“áž›áž»áž” Google Sheets URL');
    }

    function copyAppsScriptCode() {
      const script = `function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = JSON.parse(e.postData.contents);

  function writeSheet(name, headers, rows) {
    var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
    sheet.clear();
    sheet.appendRow(headers);
    rows.forEach(function(r) { sheet.appendRow(r); });
  }

  writeSheet('Guests', ['Name', 'Nickname', 'Group', 'Tag', 'Status', 'Wish', 'Note'],
    (data.guests || []).map(function(g) { return [g.name, g.nickname, g.group, g.tag, g.status, g.wish, g.note]; }));

  writeSheet('Expenses', ['Title', 'Category', 'Amount (USD)', 'Paid'],
    (data.expenses || []).map(function(x) { return [x.title, x.cat, x.amount, x.paid ? 'Paid' : 'Unpaid']; }));

  writeSheet('Gifts', ['Guest Name', 'Amount', 'Currency', 'Method', 'Note'],
    (data.gifts || []).map(function(g) { return [g.name, g.amount, g.currency, g.method, g.note]; }));

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`;
      copyTextToClipboard(script, 'áž”áž¶áž“áž…áž˜áŸ’áž›áž„áž€áž¼ážŠ Google Apps Script ážšáž½áž…ážšáž¶áž›áŸ‹!');
    }

    async function syncToGoogleSheets() {
      const url = (document.getElementById('sheets-url-input')?.value || '').trim();
      if (!url) {
        showToast('ážŸáž¼áž˜áž”áž‰áŸ’áž…áž¼áž› Google Apps Script Web App URL áž‡áž¶áž˜áž»áž“ážŸáž·áž“');
        return;
      }
      localStorage.setItem(SHEETS_URL_KEY, url);
      showToast('áž€áŸ†áž–áž»áž„áž”áž‰áŸ’áž‡áž¼áž“áž‘áž·áž“áŸ’áž“áž“áŸáž™áž‘áŸ… Google Sheets...');
      try {
        await fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            guests: state.guests,
            expenses: state.expenses,
            gifts: state.gifts
          })
        });
        showToast('áž”áž¶áž“ Sync áž‘áž·áž“áŸ’áž“áž“áŸáž™áž‘áŸ… Google Sheets ážŠáŸ„áž™áž‡áŸ„áž‚áž‡áŸáž™!');
        closeModal('sheets-modal');
      } catch (err) {
        console.error('Sheets sync error:', err);
        showToast('áž˜áž¶áž“áž”áž‰áŸ’áž áž¶áž€áŸ’áž“áž»áž„áž€áž¶ážšáž—áŸ’áž‡áž¶áž”áŸ‹áž‘áŸ… Google Sheets');
      }
    }

    // Init
    window.addEventListener('DOMContentLoaded', () => {
      updateDashboard();
      renderGuests();
      renderExpenses();
      renderGifts();
      loadTemplateInputs();
      // Auto-fill guest name from personalized ?to= link
      const params = new URLSearchParams(window.location.search);
      const invitedName = params.get('to');
      if (invitedName) {
        state.template.coverGuest = invitedName;
        const input = document.getElementById('tpl-cover-guest');
        if (input) input.value = invitedName;
        applyTemplateToPreview();
        switchTab('template');
      }
      setInterval(updateCountdown, 1000);
    });
  