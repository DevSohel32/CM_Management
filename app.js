const productSelect = document.getElementById('productSelect');
const productSelectWrap = document.getElementById('productSelectWrap');
const productSelectBtn = document.getElementById('productSelectBtn');
const productSelectLabel = document.getElementById('productSelectLabel');
const productSelectMenu = document.getElementById('productSelectMenu');
const productSelectChevron = document.getElementById('productSelectChevron');
const partsHeader = document.getElementById('partsHeader');
const partsList = document.getElementById('partsList');
const processHeader = document.getElementById('processHeader');
const processTable = document.getElementById('processTable');
const partSmvLabel = document.getElementById('partSmvLabel');
const partSmvValue = document.getElementById('partSmvValue');
const summaryTable = document.getElementById('summaryTable');
const totalSmv = document.getElementById('totalSmv');
const resetBtn = document.getElementById('resetBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const menuBtn = document.getElementById('menuBtn');
const sidebarClose = document.getElementById('sidebarClose');
const dashboardView = document.getElementById('dashboardView');
const calculatorView = document.getElementById('calculatorView');
const productsView = document.getElementById('productsView');
const productsGrid = document.getElementById('productsGrid');
const productsCount = document.getElementById('productsCount');
const addProductBtn = document.getElementById('addProductBtn');
const resetDataBtn = document.getElementById('resetDataBtn');
const doughnutProduct = document.getElementById('doughnutProduct');
const overviewTable = document.getElementById('overviewTable');
const editorModal = document.getElementById('editorModal');
const editorTitle = document.getElementById('editorTitle');
const editorName = document.getElementById('editorName');
const editorParts = document.getElementById('editorParts');
const addPartBtn = document.getElementById('addPartBtn');
const editorClose = document.getElementById('editorClose');
const editorCancel = document.getElementById('editorCancel');
const editorSave = document.getElementById('editorSave');
const editorDelete = document.getElementById('editorDelete');
const ordersView = document.getElementById('ordersView');
const ordersCount = document.getElementById('ordersCount');
const ordersTable = document.getElementById('ordersTable');
const ordersMinutes = document.getElementById('ordersMinutes');
const addOrderBtn = document.getElementById('addOrderBtn');
const orderModal = document.getElementById('orderModal');
const orderClose = document.getElementById('orderClose');
const orderCancel = document.getElementById('orderCancel');
const orderSave = document.getElementById('orderSave');
const ordNo = document.getElementById('ordNo');
const ordBuyer = document.getElementById('ordBuyer');
const ordProduct = document.getElementById('ordProduct');
const ordQty = document.getElementById('ordQty');
const ordDelivery = document.getElementById('ordDelivery');
const ordStatus = document.getElementById('ordStatus');
const buyersView = document.getElementById('buyersView');
const buyersCount = document.getElementById('buyersCount');
const buyersGrid = document.getElementById('buyersGrid');
const addBuyerBtn = document.getElementById('addBuyerBtn');
const buyerModal = document.getElementById('buyerModal');
const buyerClose = document.getElementById('buyerClose');
const buyerCancel = document.getElementById('buyerCancel');
const buyerSave = document.getElementById('buyerSave');
const buyName = document.getElementById('buyName');
const buyCountry = document.getElementById('buyCountry');
const buyContact = document.getElementById('buyContact');
const buyEmail = document.getElementById('buyEmail');
const reportsView = document.getElementById('reportsView');
const repOrders = document.getElementById('repOrders');
const repQty = document.getElementById('repQty');
const repMinutes = document.getElementById('repMinutes');
const repCompleted = document.getElementById('repCompleted');
const repBuyerTable = document.getElementById('repBuyerTable');
const buyerList = document.getElementById('buyerList');
const navLinks = document.querySelectorAll('#sidebar nav a');

const openSidebar = () => {
    sidebar.classList.remove('-translate-x-full');
    sidebarOverlay.classList.remove('hidden');
};
const closeSidebar = () => {
    sidebar.classList.add('-translate-x-full');
    sidebarOverlay.classList.add('hidden');
};
menuBtn.addEventListener('click', openSidebar);
sidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

function showView(name) {
    history.replaceState(null, '', '#' + name);
    dashboardView.classList.toggle('hidden', name !== 'dashboard');
    calculatorView.classList.toggle('hidden', name !== 'calculator');
    productsView.classList.toggle('hidden', name !== 'products');
    ordersView.classList.toggle('hidden', name !== 'orders');
    buyersView.classList.toggle('hidden', name !== 'buyers');
    reportsView.classList.toggle('hidden', name !== 'reports');
    navLinks.forEach(a => {
        const active = a.dataset.view === name;
        a.classList.toggle('bg-brand/10', active);
        a.classList.toggle('text-brand-dark', active);
        a.classList.toggle('font-semibold', active);
        a.classList.toggle('text-slate-600', !active);
        a.classList.toggle('hover:bg-white/60', !active);
    });
    closeSidebar();
}

navLinks.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (a.dataset.view) showView(a.dataset.view);
}));

const closeProductMenu = () => {
    productSelectMenu.classList.add('hidden');
    productSelectChevron.classList.remove('rotate-180');
};

function syncProductDropdown() {
    productSelectLabel.textContent = productSelect.value || 'Select product';
    productSelectMenu.innerHTML = '';
    [...productSelect.options].forEach(opt => {
        const active = opt.value === productSelect.value;
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'w-full text-left px-3 py-2 rounded-lg text-[15px] font-medium flex items-center justify-between gap-2 transition ' +
            (active ? 'bg-gradient-to-r from-[#1e40af] to-[#3b82f6] text-white shadow-md shadow-blue-500/30' : 'text-slate-700 hover:bg-white/80');
        item.innerHTML = `<span class="truncate">${esc(opt.textContent)}</span>` +
            (active ? '<svg class="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4l2.3 2.3 6.3-6.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>' : '');
        item.addEventListener('click', () => {
            productSelect.value = opt.value;
            productSelect.dispatchEvent(new Event('change'));
            closeProductMenu();
        });
        productSelectMenu.appendChild(item);
    });
}

productSelectBtn.addEventListener('click', () => {
    if (productSelectMenu.classList.contains('hidden')) {
        syncProductDropdown();
        productSelectMenu.classList.remove('hidden');
        productSelectChevron.classList.add('rotate-180');
    } else {
        closeProductMenu();
    }
});
document.addEventListener('click', e => {
    if (!productSelectWrap.contains(e.target)) closeProductMenu();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProductMenu();
});

const fmt = n => n.toFixed(2);
const partSmv = part => part.processes.filter(p => p.selected).reduce((s, p) => s + p.smv, 0);
const isPartSelected = part => part.selected;
const partTotal = part => part.processes.reduce((s, pr) => s + pr.smv, 0);
const productTotal = parts => parts.reduce((s, p) => s + partTotal(p), 0);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STORAGE_KEY = 'smvProducts';
const persist = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(PRODUCTS));

let PRODUCTS = {};
let state = {};
let currentProduct = null;
let barChart = null;
let partDoughnut = null;
let editingProduct = null;

let ORDERS = [];
const ORDERS_KEY = 'smvOrders';
const persistOrders = () => localStorage.setItem(ORDERS_KEY, JSON.stringify(ORDERS));
const STATUS_CLS = {
    'Pending': 'bg-amber-500/15 text-amber-700',
    'In Production': 'bg-blue-500/15 text-blue-700',
    'Completed': 'bg-emerald-500/15 text-emerald-700'
};
const STATUS_COLOR = { 'Pending': '#fbbf24', 'In Production': '#3b82f6', 'Completed': '#34d399' };

let BUYERS = [];
const BUYERS_KEY = 'smvBuyers';
const persistBuyers = () => localStorage.setItem(BUYERS_KEY, JSON.stringify(BUYERS));

const orderMinutes = o => {
    const parts = PRODUCTS[o.product];
    return Math.round((parts ? productTotal(parts) : 0) * o.qty);
};

function orderStatsFor(buyerName) {
    return ORDERS.filter(o => o.buyer === buyerName).reduce((s, o) => {
        s.orders++;
        s.qty += o.qty;
        s.minutes += orderMinutes(o);
        return s;
    }, { orders: 0, qty: 0, minutes: 0 });
}

function buildBuyers() {
    buyersCount.textContent = `${BUYERS.length} buyers`;
    buyersGrid.innerHTML = '';
    BUYERS.forEach((b, i) => {
        const st = orderStatsFor(b.name);
        const card = document.createElement('div');
        card.className = 'glass rounded-2xl shadow-lg shadow-slate-400/20 overflow-hidden flex flex-col';
        card.innerHTML = `
            <div class="card-head text-white px-4 py-2.5 flex items-center justify-between gap-2">
                <h3 class="font-bold text-[17px] truncate">${esc(b.name)}</h3>
                <span class="text-xs font-medium bg-white/20 px-2 py-0.5 rounded-full whitespace-nowrap">${esc(b.country || '—')}</span>
            </div>
            <div class="p-4 flex-1 flex flex-col">
                <div class="flex justify-between text-sm py-1 gap-2"><span class="text-slate-500 shrink-0">Contact</span><span class="font-medium text-right">${esc(b.contact || '—')}</span></div>
                <div class="flex justify-between text-sm py-1 gap-2"><span class="text-slate-500 shrink-0">Email</span><span class="font-medium text-right truncate">${esc(b.email || '—')}</span></div>
                <div class="flex justify-between text-sm py-1"><span class="text-slate-500">Orders</span><span class="font-semibold">${st.orders}</span></div>
                <div class="flex justify-between text-sm py-1"><span class="text-slate-500">Total Qty</span><span class="font-semibold tabular-nums">${st.qty.toLocaleString()}</span></div>
                <div class="flex justify-between text-sm py-1"><span class="text-slate-500">Est. Minutes</span><span class="font-bold text-brand-dark tabular-nums">${st.minutes.toLocaleString()}</span></div>
                <button class="del-buyer mt-3 bg-white/70 border border-slate-300/60 text-slate-600 hover:bg-white hover:text-red-600 font-semibold text-sm py-2 rounded-xl">Remove</button>
            </div>`;
        card.querySelector('.del-buyer').addEventListener('click', () => {
            BUYERS.splice(i, 1);
            persistBuyers();
            buildBuyers();
        });
        buyersGrid.appendChild(card);
    });
    buyerList.innerHTML = '';
    new Set([...BUYERS.map(b => b.name), ...ORDERS.map(o => o.buyer)]).forEach(n => {
        const opt = document.createElement('option');
        opt.value = n;
        buyerList.appendChild(opt);
    });
}

function openBuyerModal() {
    buyName.value = '';
    buyCountry.value = '';
    buyContact.value = '';
    buyEmail.value = '';
    buyerModal.classList.remove('hidden');
    buyName.focus();
}

const closeBuyerModal = () => buyerModal.classList.add('hidden');

addBuyerBtn.addEventListener('click', openBuyerModal);
buyerClose.addEventListener('click', closeBuyerModal);
buyerCancel.addEventListener('click', closeBuyerModal);
buyerModal.addEventListener('click', e => { if (e.target === buyerModal) closeBuyerModal(); });

buyerSave.addEventListener('click', () => {
    const name = buyName.value.trim();
    if (!name) { buyName.focus(); return; }
    BUYERS.push({
        name,
        country: buyCountry.value.trim(),
        contact: buyContact.value.trim(),
        email: buyEmail.value.trim()
    });
    persistBuyers();
    buildBuyers();
    closeBuyerModal();
});

let repBuyerChart = null;
let repStatusChart = null;
let repMinChart = null;

function initReports() {
    repBuyerChart = new Chart(document.getElementById('qtyBuyerChart'), {
        type: 'bar',
        data: { labels: [], datasets: [{ label: 'Qty (pcs)', data: [], backgroundColor: '#3b82f6', borderRadius: 8 }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true }, x: { grid: { display: false } } }
        }
    });
    repStatusChart = new Chart(document.getElementById('statusChart'), {
        type: 'doughnut',
        data: { labels: [], datasets: [{ data: [], backgroundColor: [], borderWidth: 2, borderColor: '#fff' }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });
    repMinChart = new Chart(document.getElementById('minProductChart'), {
        type: 'bar',
        data: { labels: [], datasets: [{ label: 'Est. Minutes', data: [], backgroundColor: '#34d399', borderRadius: 8 }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true }, x: { grid: { display: false } } }
        }
    });
}

function refreshReports() {
    const totalQty = ORDERS.reduce((s, o) => s + o.qty, 0);
    const totalMin = ORDERS.reduce((s, o) => s + orderMinutes(o), 0);
    const done = ORDERS.filter(o => o.status === 'Completed').length;
    repOrders.textContent = ORDERS.length;
    repQty.textContent = totalQty.toLocaleString();
    repMinutes.textContent = totalMin.toLocaleString();
    repCompleted.textContent = (ORDERS.length ? Math.round(done / ORDERS.length * 100) : 0) + '%';

    const byBuyer = {};
    const byStatus = {};
    const byProd = {};
    ORDERS.forEach(o => {
        byBuyer[o.buyer] = (byBuyer[o.buyer] || 0) + o.qty;
        byStatus[o.status] = (byStatus[o.status] || 0) + 1;
        byProd[o.product] = (byProd[o.product] || 0) + orderMinutes(o);
    });

    repBuyerChart.data.labels = Object.keys(byBuyer);
    repBuyerChart.data.datasets[0].data = Object.values(byBuyer);
    repBuyerChart.update();

    repStatusChart.data.labels = Object.keys(byStatus);
    repStatusChart.data.datasets[0].data = Object.values(byStatus);
    repStatusChart.data.datasets[0].backgroundColor = repStatusChart.data.labels.map(l => STATUS_COLOR[l] || '#94a3b8');
    repStatusChart.update();

    repMinChart.data.labels = Object.keys(byProd);
    repMinChart.data.datasets[0].data = Object.values(byProd);
    repMinChart.update();

    repBuyerTable.innerHTML = '';
    Object.keys(byBuyer).forEach(b => {
        const st = orderStatsFor(b);
        const tr = document.createElement('tr');
        tr.className = 'border-t border-slate-100';
        [b, st.orders, st.qty.toLocaleString(), st.minutes.toLocaleString()].forEach((v, i) => {
            const td = document.createElement('td');
            td.className = i === 0 ? 'px-4 py-2.5 font-medium' : 'px-4 py-2.5 text-right tabular-nums';
            td.textContent = v;
            tr.appendChild(td);
        });
        repBuyerTable.appendChild(tr);
    });
}

function refreshOrderData() {
    buildOrders();
    buildBuyers();
    if (repBuyerChart) refreshReports();
}

function buildOrders() {
    ordersCount.textContent = `${ORDERS.length} orders`;
    ordersTable.innerHTML = '';
    let totalMin = 0;
    ORDERS.forEach((o, i) => {
        const parts = PRODUCTS[o.product];
        const smv = parts ? productTotal(parts) : 0;
        const mins = Math.round(smv * o.qty);
        totalMin += mins;

        const tr = document.createElement('tr');
        tr.className = 'border-t border-slate-100 hover:bg-white/50';
        const cells = [
            { v: o.orderNo, cls: 'px-4 py-2.5 font-semibold' },
            { v: o.buyer, cls: 'px-4 py-2.5 font-medium' },
            { v: o.product, cls: 'px-4 py-2.5' },
            { v: Number(o.qty).toLocaleString(), cls: 'px-4 py-2.5 text-right tabular-nums' },
            { v: fmt(smv), cls: 'px-4 py-2.5 text-right tabular-nums' },
            { v: mins.toLocaleString(), cls: 'px-4 py-2.5 text-right tabular-nums' },
            { v: o.delivery, cls: 'px-4 py-2.5' }
        ];
        cells.forEach(c => {
            const td = document.createElement('td');
            td.className = c.cls;
            td.textContent = c.v;
            tr.appendChild(td);
        });
        const tdStatus = document.createElement('td');
        tdStatus.className = 'px-4 py-2.5';
        tdStatus.innerHTML = `<span class="text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_CLS[o.status] || 'bg-slate-100 text-slate-600'}">${esc(o.status)}</span>`;
        const tdDel = document.createElement('td');
        tdDel.className = 'px-4 py-2.5 text-right';
        const del = document.createElement('button');
        del.className = 'text-slate-400 hover:text-red-600 p-1';
        del.title = 'Delete order';
        del.innerHTML = X_ICON;
        del.addEventListener('click', () => {
            ORDERS.splice(i, 1);
            persistOrders();
            refreshOrderData();
        });
        tdDel.appendChild(del);
        tr.append(tdStatus, tdDel);
        ordersTable.appendChild(tr);
    });
    ordersMinutes.textContent = `Total: ${totalMin.toLocaleString()} min`;
}

function openOrderModal() {
    ordProduct.innerHTML = '';
    Object.keys(PRODUCTS).forEach(n => {
        const opt = document.createElement('option');
        opt.value = n;
        opt.textContent = n;
        ordProduct.appendChild(opt);
    });
    const nextNo = 1040 + ORDERS.length + 1;
    ordNo.value = `PO-${nextNo}`;
    ordBuyer.value = '';
    ordQty.value = '';
    ordDelivery.value = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
    ordStatus.value = 'Pending';
    orderModal.classList.remove('hidden');
    ordBuyer.focus();
}

const closeOrderModal = () => orderModal.classList.add('hidden');

addOrderBtn.addEventListener('click', openOrderModal);
orderClose.addEventListener('click', closeOrderModal);
orderCancel.addEventListener('click', closeOrderModal);
orderModal.addEventListener('click', e => { if (e.target === orderModal) closeOrderModal(); });

orderSave.addEventListener('click', () => {
    const buyer = ordBuyer.value.trim();
    if (!buyer) { ordBuyer.focus(); return; }
    ORDERS.push({
        orderNo: ordNo.value.trim() || `PO-${Date.now() % 10000}`,
        buyer,
        product: ordProduct.value,
        qty: Math.max(1, parseInt(ordQty.value) || 1),
        delivery: ordDelivery.value,
        status: ordStatus.value
    });
    persistOrders();
    refreshOrderData();
    closeOrderModal();
});

function renderParts() {
    const s = state[currentProduct];
    partsHeader.textContent = `Parts (${currentProduct || '-'})`;
    if (!s) { partsList.innerHTML = ''; return; }
    partsList.innerHTML = '';
    s.parts.forEach((part, i) => {
        const row = document.createElement('div');
        row.className = `flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-[15px] font-medium ${i === s.activePart ? 'bg-rowhi' : 'hover:bg-white/60'}`;

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = isPartSelected(part);
        cb.className = 'w-4 h-4 accent-[#3b82f6] cursor-pointer';
        cb.addEventListener('change', () => {
            part.selected = cb.checked;
            s.activePart = i;
            render();
        });

        const name = document.createElement('span');
        name.textContent = part.name;

        row.append(cb, name);
        row.addEventListener('click', () => {
            s.activePart = i;
            [...partsList.children].forEach((el, j) => {
                el.classList.toggle('bg-rowhi', j === i);
                el.classList.toggle('hover:bg-white/60', j !== i);
            });
            renderProcesses();
        });
        partsList.appendChild(row);
    });
}

function renderProcesses() {
    const s = state[currentProduct];
    const active = s && s.parts[s.activePart];

    if (!active) {
        processHeader.textContent = 'Processes';
        partSmvLabel.textContent = 'Part SMV:';
        partSmvValue.textContent = '0.00';
        processTable.innerHTML = '';
        return;
    }

    processHeader.textContent = `Processes (${active.name})`;
    partSmvLabel.textContent = `Part SMV (${active.name}):`;
    partSmvValue.textContent = fmt(partSmv(active));

    processTable.innerHTML = '';
    active.processes.forEach(proc => {
        const tr = document.createElement('tr');
        tr.className = 'border-t border-slate-100';

        const tdName = document.createElement('td');
        tdName.className = 'px-4 py-2.5';
        const wrap = document.createElement('div');
        wrap.className = 'flex items-center gap-3';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = proc.selected;
        cb.className = 'w-4 h-4 accent-[#3b82f6] cursor-pointer';
        cb.addEventListener('change', () => {
            proc.selected = cb.checked;
            if (proc.selected) active.selected = true;
            render();
        });
        const label = document.createElement('span');
        label.textContent = proc.name;
        label.className = 'font-medium';
        wrap.append(cb, label);
        tdName.appendChild(wrap);

        const tdSmv = document.createElement('td');
        tdSmv.className = 'px-4 py-2.5 text-right';
        tdSmv.textContent = fmt(proc.smv);

        tr.append(tdName, tdSmv);
        processTable.appendChild(tr);
    });
}

function renderSummary() {
    const s = state[currentProduct];
    summaryTable.innerHTML = '';
    if (!s) { totalSmv.textContent = '0.00'; return; }
    let total = 0;
    s.parts.forEach(part => {
        if (!isPartSelected(part)) return;
        const smv = partSmv(part);
        total += smv;
        const tr = document.createElement('tr');
        tr.className = 'border-t border-slate-100';
        const tdName = document.createElement('td');
        tdName.className = 'px-4 py-2.5 font-medium';
        tdName.textContent = part.name;
        const tdSmv = document.createElement('td');
        tdSmv.className = 'px-4 py-2.5 text-right';
        tdSmv.textContent = fmt(smv);
        tr.append(tdName, tdSmv);
        summaryTable.appendChild(tr);
    });
    totalSmv.textContent = fmt(total);
}

function render() {
    renderParts();
    renderProcesses();
    renderSummary();
}

function buildProducts() {
    const names = Object.keys(PRODUCTS);
    productsCount.textContent = `${names.length} items`;
    productsGrid.innerHTML = '';
    names.forEach(n => {
        const parts = PRODUCTS[n];
        const procCount = parts.reduce((s, p) => s + p.processes.length, 0);
        const total = productTotal(parts);

        const card = document.createElement('div');
        card.className = 'glass rounded-2xl shadow-lg shadow-slate-400/20 overflow-hidden flex flex-col';
        card.innerHTML = `
            <div class="card-head text-white px-4 py-2.5 flex items-center justify-between gap-2">
                <h3 class="font-bold text-[17px]">${esc(n)}</h3>
                <span class="text-xs font-medium bg-white/20 px-2 py-0.5 rounded-full whitespace-nowrap">${parts.length} parts</span>
            </div>
            <div class="p-4 flex-1 flex flex-col">
                <div class="flex justify-between text-sm py-1"><span class="text-slate-500">Processes</span><span class="font-semibold">${procCount}</span></div>
                <div class="flex justify-between text-sm py-1"><span class="text-slate-500">Total SMV</span><span class="font-bold text-brand-dark tabular-nums">${fmt(total)}</span></div>
                <div class="flex justify-between text-sm py-1"><span class="text-slate-500">Target / hr</span><span class="font-semibold">${total > 0 ? Math.round(60 / total) + ' pcs' : '-'}</span></div>
                <div class="mt-3 flex gap-2">
                    <button class="calc-btn flex-1 btn-primary text-white font-semibold text-sm py-2 rounded-xl">Calculate SMV</button>
                    <button class="edit-btn px-4 bg-white/70 border border-slate-300/60 text-slate-600 hover:bg-white font-semibold text-sm py-2 rounded-xl">Edit</button>
                </div>
            </div>`;
        card.querySelector('.calc-btn').addEventListener('click', () => {
            currentProduct = n;
            productSelect.value = n;
            syncProductDropdown();
            render();
            showView('calculator');
        });
        card.querySelector('.edit-btn').addEventListener('click', () => openEditor(n));
        productsGrid.appendChild(card);
    });
}

const PALETTE = ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#34d399', '#6ee7b7', '#fbbf24', '#a78bfa', '#94a3b8'];

function initDashboard() {
    barChart = new Chart(document.getElementById('smvBarChart'), {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Total SMV',
                data: [],
                backgroundColor: '#3b82f6',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, title: { display: true, text: 'SMV' } },
                x: { grid: { display: false } }
            }
        }
    });

    partDoughnut = new Chart(document.getElementById('partDoughnut'), {
        type: 'doughnut',
        data: { labels: [], datasets: [{ data: [], backgroundColor: PALETTE, borderWidth: 2, borderColor: '#fff' }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });
    doughnutProduct.addEventListener('change', updateDoughnut);

    new Chart(document.getElementById('outputLineChart'), {
        type: 'line',
        data: {
            labels: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            datasets: [{
                label: 'Output (pcs)',
                data: [420, 465, 448, 512, 495, 538, 470],
                borderColor: '#1e40af',
                backgroundColor: 'rgba(59,130,246,0.15)',
                fill: true,
                tension: 0.35,
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: false }, x: { grid: { display: false } } }
        }
    });
}

function updateDoughnut() {
    const parts = PRODUCTS[doughnutProduct.value] || [];
    partDoughnut.data.labels = parts.map(p => p.name);
    partDoughnut.data.datasets[0].data = parts.map(p => +partTotal(p).toFixed(2));
    partDoughnut.update();
}

function refreshDashboard() {
    const names = Object.keys(PRODUCTS);
    const totals = {};
    let totalParts = 0, totalProcs = 0;
    names.forEach(n => {
        totals[n] = productTotal(PRODUCTS[n]);
        totalParts += PRODUCTS[n].length;
        totalProcs += PRODUCTS[n].reduce((s, p) => s + p.processes.length, 0);
    });
    const avg = names.length ? names.reduce((s, n) => s + totals[n], 0) / names.length : 0;

    document.getElementById('kpiProducts').textContent = names.length;
    document.getElementById('kpiParts').textContent = totalParts;
    document.getElementById('kpiProcesses').textContent = totalProcs;
    document.getElementById('kpiAvgSmv').textContent = fmt(avg);

    barChart.data.labels = names;
    barChart.data.datasets[0].data = names.map(n => +totals[n].toFixed(2));
    barChart.update();

    const prev = doughnutProduct.value;
    doughnutProduct.innerHTML = '';
    names.forEach(n => {
        const opt = document.createElement('option');
        opt.value = n;
        opt.textContent = n;
        doughnutProduct.appendChild(opt);
    });
    if (names.includes(prev)) doughnutProduct.value = prev;
    updateDoughnut();

    overviewTable.innerHTML = '';
    names.forEach(n => {
        const tr = document.createElement('tr');
        tr.className = 'border-t border-slate-100';
        const procCount = PRODUCTS[n].reduce((s, p) => s + p.processes.length, 0);
        [n, PRODUCTS[n].length, procCount, fmt(totals[n]), totals[n] > 0 ? Math.round(60 / totals[n]) + ' pcs' : '-'].forEach((v, i) => {
            const td = document.createElement('td');
            td.className = i === 0 ? 'px-4 py-2.5 font-medium' : 'px-4 py-2.5 text-right';
            td.textContent = v;
            tr.appendChild(td);
        });
        overviewTable.appendChild(tr);
    });
}

function refreshProductSelect() {
    productSelect.innerHTML = '';
    Object.keys(PRODUCTS).forEach(n => {
        const opt = document.createElement('option');
        opt.value = n;
        opt.textContent = n;
        productSelect.appendChild(opt);
    });
    if (!PRODUCTS[currentProduct]) currentProduct = Object.keys(PRODUCTS)[0] || null;
    productSelect.value = currentProduct;
    syncProductDropdown();
}

function buildStateEntry(name) {
    const parts = PRODUCTS[name] || [];
    state[name] = {
        activePart: 0,
        parts: parts.map(p => ({
            name: p.name,
            selected: false,
            processes: p.processes.map(pr => ({ ...pr, selected: false }))
        }))
    };
}

const inputCls = 'bg-white/70 border border-slate-300/60 rounded-lg px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand';
const X_ICON = '<svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"/></svg>';

function addProcRow(list, proc = {}) {
    const row = document.createElement('div');
    row.className = 'proc-row flex items-center gap-2';
    row.innerHTML = `
        <input type="text" class="proc-name flex-1 ${inputCls}" placeholder="Process name">
        <input type="number" class="proc-smv w-24 ${inputCls}" step="0.05" min="0" placeholder="SMV">
        <button class="del-proc text-slate-400 hover:text-red-600 p-1 shrink-0" title="Remove process">${X_ICON}</button>`;
    row.querySelector('.proc-name').value = proc.name || '';
    row.querySelector('.proc-smv').value = proc.smv ?? '';
    row.querySelector('.del-proc').addEventListener('click', () => row.remove());
    list.appendChild(row);
}

function addPartBlock(part = { name: '', processes: [] }) {
    const block = document.createElement('div');
    block.className = 'border border-slate-300/50 bg-white/40 rounded-xl p-3';
    block.innerHTML = `
        <div class="flex items-center gap-2">
            <input type="text" class="part-name flex-1 ${inputCls}" placeholder="Part name">
            <button class="del-part text-slate-400 hover:text-red-600 p-1 shrink-0" title="Remove part">${X_ICON}</button>
        </div>
        <div class="proc-list mt-2 flex flex-col gap-1.5"></div>
        <button class="add-proc mt-2 text-xs font-semibold text-brand-dark hover:underline">+ Add Process</button>`;
    block.querySelector('.part-name').value = part.name;
    const procList = block.querySelector('.proc-list');
    part.processes.forEach(pr => addProcRow(procList, pr));
    block.querySelector('.add-proc').addEventListener('click', () => addProcRow(procList));
    block.querySelector('.del-part').addEventListener('click', () => block.remove());
    editorParts.appendChild(block);
}

function openEditor(name) {
    editingProduct = name || null;
    editorTitle.textContent = name ? `Edit: ${name}` : 'Add Product';
    editorName.value = name || '';
    editorParts.innerHTML = '';
    (name ? PRODUCTS[name] : [{ name: '', processes: [] }]).forEach(addPartBlock);
    editorDelete.classList.toggle('hidden', !name);
    editorModal.classList.remove('hidden');
    editorName.focus();
}

const closeEditor = () => editorModal.classList.add('hidden');

function collectEditor() {
    const name = editorName.value.trim();
    const parts = [...editorParts.children].map(block => ({
        name: block.querySelector('.part-name').value.trim(),
        processes: [...block.querySelectorAll('.proc-row')].map(r => ({
            name: r.querySelector('.proc-name').value.trim(),
            smv: Math.max(0, parseFloat(r.querySelector('.proc-smv').value) || 0)
        })).filter(p => p.name)
    })).filter(p => p.name);
    return { name, parts };
}

function refreshAll() {
    refreshProductSelect();
    buildProducts();
    refreshDashboard();
    refreshOrderData();
    render();
}

editorSave.addEventListener('click', () => {
    const { name, parts } = collectEditor();
    if (!name) { editorName.focus(); return; }
    if (editingProduct && editingProduct !== name) {
        delete PRODUCTS[editingProduct];
        delete state[editingProduct];
    }
    PRODUCTS[name] = parts;
    buildStateEntry(name);
    persist();
    refreshAll();
    closeEditor();
});

editorDelete.addEventListener('click', () => {
    if (!editingProduct || !confirm(`Delete "${editingProduct}"? This cannot be undone.`)) return;
    delete PRODUCTS[editingProduct];
    delete state[editingProduct];
    persist();
    refreshAll();
    closeEditor();
});

addProductBtn.addEventListener('click', () => openEditor(null));
addPartBtn.addEventListener('click', () => addPartBlock());
editorClose.addEventListener('click', closeEditor);
editorCancel.addEventListener('click', closeEditor);
editorModal.addEventListener('click', e => { if (e.target === editorModal) closeEditor(); });

resetDataBtn.addEventListener('click', () => {
    if (!confirm('Reset all product data to the original demo values? Your edits will be lost.')) return;
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
});

function init(products) {
    PRODUCTS = products;
    Object.keys(PRODUCTS).forEach(buildStateEntry);
    currentProduct = Object.keys(PRODUCTS)[0] || null;
    refreshProductSelect();

    productSelect.addEventListener('change', () => {
        currentProduct = productSelect.value;
        syncProductDropdown();
        render();
    });

    resetBtn.addEventListener('click', () => {
        const s = state[currentProduct];
        if (!s) return;
        s.parts.forEach(part => {
            part.selected = false;
            part.processes.forEach(p => p.selected = false);
        });
        s.activePart = 0;
        render();
    });

    render();
    initDashboard();
    refreshDashboard();
    buildProducts();
    initReports();
    refreshOrderData();

    const hashView = location.hash.slice(1);
    if (['dashboard', 'products', 'orders', 'buyers', 'reports', 'calculator'].includes(hashView)) showView(hashView);
}

const stored = localStorage.getItem(STORAGE_KEY);
const storedOrders = localStorage.getItem(ORDERS_KEY);
const storedBuyers = localStorage.getItem(BUYERS_KEY);
Promise.all([
    stored ? Promise.resolve(JSON.parse(stored)) : fetch('data.json').then(res => res.json()),
    storedOrders ? Promise.resolve(JSON.parse(storedOrders)) : fetch('orders.json').then(res => res.json()),
    storedBuyers ? Promise.resolve(JSON.parse(storedBuyers)) : fetch('buyers.json').then(res => res.json())
]).then(([products, orders, buyers]) => {
    ORDERS = orders;
    BUYERS = buyers;
    init(products);
});
