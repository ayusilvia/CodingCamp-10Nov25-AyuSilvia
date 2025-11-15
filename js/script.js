let todos = [];
let currentFilter = { range: 'All', text: '' };

function saveTodos() { localStorage.setItem('todos', JSON.stringify(todos)); }

function loadTodos() {
    const raw = localStorage.getItem('todos');
    try { todos = raw ? JSON.parse(raw) : []; if (!Array.isArray(todos)) todos = []; }
    catch (e) { todos = []; }
}

function showError(message) {
    const el = document.getElementById('form-error');
    if (el) el.textContent = message || '';
}

function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');
    const text = (todoInput?.value || '').trim();
    const date = todoDate?.value || '';
    showError('');
    if (!text || !date) { showError('Please fill in both fields.'); return; }
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    const createdAt = new Date().toISOString();
    todos.push({ id, text, date, createdAt });
    saveTodos();
    if (todoInput) todoInput.value = '';
    if (todoDate) todoDate.value = '';
    renderTodos();
}

function deleteTodo(id) {
    const i = todos.findIndex(t => t.id === id);
    if (i > -1) { todos.splice(i, 1); saveTodos(); renderTodos(); }
}

function clearTodos() { todos = []; saveTodos(); renderTodos(); }

function dateRangeOf(todoDate) {
    const today = new Date(); today.setHours(0,0,0,0);
    const d = new Date(todoDate); d.setHours(0,0,0,0);
    if (d.getTime() === today.getTime()) return 'Today';
    if (d.getTime() > today.getTime()) return 'Upcoming';
    return 'Past';
}

function filteredTodos() {
    let arr = todos.slice();
    if (currentFilter.range && currentFilter.range !== 'All') {
        arr = arr.filter(t => dateRangeOf(t.date) === currentFilter.range);
    }
    if (currentFilter.text) {
        const q = currentFilter.text.toLowerCase();
        arr = arr.filter(t => t.text.toLowerCase().includes(q));
    }
    return arr;
}

function renderTodos() {
    const list = document.getElementById('todo-list');
    if (!list) return;
    list.innerHTML = '';
    const items = filteredTodos();
    if (!items.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'No todos available'; list.appendChild(li); return; }
    items.forEach(t => {
        const li = document.createElement('li'); li.className = 'todo-item';
        const p = document.createElement('p'); p.className = 'todo-text';
        const span = document.createElement('span'); span.className = 'todo-date'; span.textContent = `(${t.date})`;
        p.textContent = t.text + ' '; p.appendChild(span);
        const btn = document.createElement('button'); btn.className = 'btn btn-delete'; btn.textContent = 'Delete'; btn.dataset.id = t.id;
        li.appendChild(p); li.appendChild(btn); list.appendChild(li);
    });
}

function applyFilter() {
    const select = document.getElementById('filter-select');
    const text = document.getElementById('filter-text');
    currentFilter.range = select ? select.value : 'All';
    currentFilter.text = text ? (text.value || '') : '';
    renderTodos();
}

function bindEvents() {
    const addBtn = document.getElementById('add-btn');
    const clearBtn = document.getElementById('clear-btn');
    const filterSelect = document.getElementById('filter-select');
    const filterText = document.getElementById('filter-text');
    const inputText = document.getElementById('todo-input');
    addBtn && addBtn.addEventListener('click', addTodo);
    clearBtn && clearBtn.addEventListener('click', clearTodos);
    filterSelect && filterSelect.addEventListener('change', applyFilter);
    filterText && filterText.addEventListener('input', applyFilter);
    inputText && inputText.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addTodo(); } });
    const list = document.getElementById('todo-list');
    list && list.addEventListener('click', e => {
        const target = e.target;
        if (target && target.classList && target.classList.contains('btn-delete')) {
            const id = target.dataset.id; if (id) deleteTodo(id);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => { loadTodos(); bindEvents(); renderTodos(); });
