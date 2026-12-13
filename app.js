const productSelect = document.getElementById('productSelect');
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

    const hashView = location.hash.slice(1);
    if (['dashboard', 'products', 'calculator'].includes(hashView)) showView(hashView);
}

const stored = localStorage.getItem(STORAGE_KEY);
(stored ? Promise.resolve(JSON.parse(stored)) : fetch('data.json').then(res => res.json()))
    .then(init);
