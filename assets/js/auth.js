// auth.js - Handle Login & Register API calls

const API_URL = '/api/auth';

// SHA256 Hash Function (same as PHP)
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Login Form
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const phone = document.getElementById('phone').value.trim();
    const national_id = document.getElementById('national_id').value.trim();
    const name = document.getElementById('name').value.trim();
    const errorEl = document.getElementById('error-message');

    if (!phone || !national_id || !name) {
        errorEl.textContent = 'All fields are required.';
        errorEl.style.display = 'block';
        return;
    }

    try {
        const password = await sha256(national_id + name);

        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, national_id, name, password })
        });

        const data = await res.json();

        if (res.ok) {
            // Save JWT & user info
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = 'dashboard.html';
        } else {
            errorEl.textContent = data.msg || 'Login failed.';
            errorEl.style.display = 'block';
        }
    } catch (err) {
        errorEl.textContent = 'Network error. Try again.';
        errorEl.style.display = 'block';
    }
});


// auth.js – login, register (client side) + logout helper
async function sha256(msg) {
  const buffer = new TextEncoder().encode(msg);
  const hash = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// ---------- LOGIN ----------
document.getElementById('loginForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const phone = document.getElementById('phone').value.trim();
  const national_id = document.getElementById('national_id').value.trim();
  const name = document.getElementById('name').value.trim();
  const error = document.getElementById('error-message');

  const password = await sha256(national_id + name);

  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, national_id, name, password })
  });
  const data = await res.json();

  if (res.ok) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    window.location.href = 'dashboard.html';
  } else {
    error.textContent = data.msg || 'Login failed';
    error.style.display = 'block';
  }
});

// ---------- LOGOUT ----------
function logout() {
  localStorage.clear();
  window.location.href = 'index.html';
}
document.querySelectorAll('#logoutBtn, .logout-btn')
  .forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    logout();
  }));