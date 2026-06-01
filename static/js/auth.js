function apiFetch(url, method, body) {
  return fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

function showAlert(msg, type = 'danger') {
  const box = document.getElementById('alert-box');
  box.className = `alert alert-${type}`;
  box.textContent = msg;
  box.classList.remove('d-none');
}

function setLoading(btn, spinner, btnText, loading) {
  btn.disabled = loading;
  spinner.classList.toggle('d-none', !loading);
  btnText.classList.toggle('d-none', loading);
}
