// ── State ─────────────────────────────────────────────────────
let tasks = [];
let deleteTargetId = null;
const taskModal = new bootstrap.Modal(document.getElementById('taskModal'));
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));

// ── API helpers ───────────────────────────────────────────────
async function api(url, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  return res;
}

// ── Load Tasks ────────────────────────────────────────────────
async function loadTasks() {
  try {
    const res = await api('/api/tasks');
    if (!res.ok) throw new Error();
    tasks = await res.json();
    renderBoard();
  } catch {
    showGlobalAlert('Failed to load tasks. Please refresh.', 'danger');
    renderBoard(true);
  }
}

// ── Render ────────────────────────────────────────────────────
function renderBoard(error = false) {
  const stages = ['todo', 'inprogress', 'done'];
  const totals = {};
  stages.forEach(s => totals[s] = 0);

  stages.forEach(stage => {
    const container = document.getElementById(`cards-${stage}`);
    const stageTasks = tasks.filter(t => t.stage === stage);
    totals[stage] = stageTasks.length;

    if (error) {
      container.innerHTML = `<div class="kanban-empty"><i class="bi bi-wifi-off"></i>Error loading tasks</div>`;
      return;
    }

    if (stageTasks.length === 0) {
      const labels = { todo: 'No tasks yet', inprogress: 'Nothing in progress', done: 'No completed tasks' };
      container.innerHTML = `<div class="kanban-empty"><i class="bi bi-inbox"></i>${labels[stage]}</div>`;
      return;
    }

    container.innerHTML = stageTasks.map(t => buildCard(t)).join('');
  });

  // Update counts
  stages.forEach(s => {
    document.getElementById(`count-${s}`).textContent = totals[s];
  });

  // Update header label
  const total = tasks.length;
  document.getElementById('task-count-label').textContent =
    total === 0 ? 'No tasks yet — create your first one!' :
    `${total} task${total !== 1 ? 's' : ''} total`;
}

function buildCard(t) {
  const stageMap = { todo: 'inprogress', inprogress: 'done', done: null };
  const stageLabelMap = { todo: 'Move to In Progress →', inprogress: 'Mark as Done ✓', done: null };
  const nextStage = stageMap[t.stage];
  const nextLabel = stageLabelMap[t.stage];

  const moveBtn = nextStage
    ? `<button class="stage-btn" onclick="moveTask(${t.id}, '${nextStage}')">${nextLabel}</button>`
    : `<button class="stage-btn" onclick="moveTask(${t.id}, 'todo')">← Move to Todo</button>`;

  const desc = t.description
    ? `<div class="task-desc">${escapeHtml(t.description)}</div>` : '';

  return `
    <div class="task-card" id="task-${t.id}">
      <div class="task-title">${escapeHtml(t.title)}</div>
      ${desc}
      <div class="task-meta"><i class="bi bi-calendar3 me-1"></i>${t.created_at}</div>
      <div class="task-actions">
        ${moveBtn}
        <button class="action-btn edit-btn" onclick="openEditModal(${t.id})" title="Edit">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="action-btn del-btn" onclick="openDeleteModal(${t.id})" title="Delete">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    </div>`;
}

// ── Create Modal ──────────────────────────────────────────────
function openCreateModal() {
  document.getElementById('taskModalLabel').textContent = 'New Task';
  document.getElementById('modal-task-id').value = '';
  document.getElementById('modal-title').value = '';
  document.getElementById('modal-desc').value = '';
  document.getElementById('modal-stage').value = 'todo';
  clearModalAlert();
  document.getElementById('modal-save-btn').querySelector('.btn-text').textContent = 'Save Task';
}

// ── Edit Modal ────────────────────────────────────────────────
function openEditModal(id) {
  const t = tasks.find(t => t.id === id);
  if (!t) return;
  document.getElementById('taskModalLabel').textContent = 'Edit Task';
  document.getElementById('modal-task-id').value = t.id;
  document.getElementById('modal-title').value = t.title;
  document.getElementById('modal-desc').value = t.description;
  document.getElementById('modal-stage').value = t.stage;
  clearModalAlert();
  document.getElementById('modal-save-btn').querySelector('.btn-text').textContent = 'Update Task';
  taskModal.show();
}

// ── Save (Create or Update) ───────────────────────────────────
async function saveTask() {
  const id = document.getElementById('modal-task-id').value;
  const title = document.getElementById('modal-title').value.trim();
  const description = document.getElementById('modal-desc').value.trim();
  const stage = document.getElementById('modal-stage').value;

  if (!title) { showModalAlert('Title is required.'); return; }

  const btn = document.getElementById('modal-save-btn');
  const spinner = document.getElementById('modal-spinner');
  const btnText = btn.querySelector('.btn-text');
  setLoading(btn, spinner, btnText, true);

  try {
    let res;
    if (id) {
      res = await api(`/api/tasks/${id}`, 'PUT', { title, description, stage });
    } else {
      res = await api('/api/tasks', 'POST', { title, description, stage });
    }

    const data = await res.json();
    if (!res.ok) { showModalAlert(data.error || 'Something went wrong.'); return; }

    taskModal.hide();
    await loadTasks();
  } catch {
    showModalAlert('Network error. Please try again.');
  } finally {
    setLoading(btn, spinner, btnText, false);
  }
}

// ── Move Stage ────────────────────────────────────────────────
async function moveTask(id, stage) {
  try {
    const res = await api(`/api/tasks/${id}`, 'PUT', { stage });
    if (!res.ok) throw new Error();
    await loadTasks();
  } catch {
    showGlobalAlert('Failed to move task.', 'danger');
  }
}

// ── Delete ────────────────────────────────────────────────────
function openDeleteModal(id) {
  deleteTargetId = id;
  deleteModal.show();
}

async function confirmDelete() {
  if (!deleteTargetId) return;
  const btn = document.getElementById('confirm-delete-btn');
  const spinner = document.getElementById('delete-spinner');
  const btnText = btn.querySelector('.btn-text');
  setLoading(btn, spinner, btnText, true);

  try {
    const res = await api(`/api/tasks/${deleteTargetId}`, 'DELETE');
    if (!res.ok) throw new Error();
    deleteModal.hide();
    deleteTargetId = null;
    await loadTasks();
  } catch {
    showGlobalAlert('Failed to delete task.', 'danger');
  } finally {
    setLoading(btn, spinner, btnText, false);
  }
}

// ── Alerts ────────────────────────────────────────────────────
function showGlobalAlert(msg, type = 'danger') {
  const el = document.getElementById('global-alert');
  el.className = `alert alert-${type}`;
  el.textContent = msg;
  el.classList.remove('d-none');
  setTimeout(() => el.classList.add('d-none'), 4000);
}

function showModalAlert(msg) {
  const el = document.getElementById('modal-alert');
  el.className = 'alert alert-danger';
  el.textContent = msg;
  el.classList.remove('d-none');
}

function clearModalAlert() {
  const el = document.getElementById('modal-alert');
  el.classList.add('d-none');
}

// ── Helpers ───────────────────────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function setLoading(btn, spinner, btnText, loading) {
  btn.disabled = loading;
  spinner.classList.toggle('d-none', !loading);
  btnText.classList.toggle('d-none', loading);
}

// ── Init ──────────────────────────────────────────────────────
loadTasks();
