const form = document.getElementById('access-form');
const subject = document.getElementById('subject');
const movement = document.getElementById('movement');
const filter = document.getElementById('filter');
const historyList = document.getElementById('history');
const feedback = document.getElementById('feedback');
const emptyHistory = document.getElementById('empty-history');
const inside = document.getElementById('inside');
const reset = document.getElementById('reset');
const openAccesses = new Set();
const records = [];

function renderHistory() {
    const visibleRecords = records.filter(record => filter.value === 'all' || record.type === filter.value);
    historyList.replaceChildren(...visibleRecords.map(record => {
        const item = document.createElement('li');
        const action = document.createElement('strong');
        action.textContent = record.type === 'entry' ? 'Entrada' : 'Salida';
        const name = document.createElement('span');
        name.textContent = record.name;
        item.append(action, name);
        return item;
    }));

    const count = openAccesses.size;
    inside.textContent = count === 1 ? '1 acceso abierto' : count + ' accesos abiertos';
    emptyHistory.hidden = visibleRecords.length > 0;
    emptyHistory.textContent = records.length ? 'No hay movimientos con este filtro.' : 'Aún no hay movimientos.';
    reset.disabled = records.length === 0;
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const id = subject.value;
    const name = subject.selectedOptions[0].textContent;
    const type = movement.value;
    const isEntry = type === 'entry';

    if (isEntry === openAccesses.has(id)) {
        feedback.textContent = isEntry
            ? 'Este acceso ya tiene una entrada abierta.'
            : 'Registra una entrada antes de registrar la salida.';
        return;
    }

    if (isEntry) {
        openAccesses.add(id);
    } else {
        openAccesses.delete(id);
    }

    records.unshift({name, type});
    filter.value = 'all';
    feedback.textContent = isEntry ? 'Entrada registrada.' : 'Salida registrada.';
    renderHistory();
});

filter.addEventListener('change', renderHistory);

reset.addEventListener('click', () => {
    openAccesses.clear();
    records.length = 0;
    form.reset();
    filter.value = 'all';
    feedback.textContent = 'Demo reiniciada.';
    renderHistory();
    subject.focus();
});
