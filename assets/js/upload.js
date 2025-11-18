// upload.js – camera, GPS, 30-minute rule, Cloudinary upload
let photo1 = null, photo2 = null, time1 = null, gps = null;
const video = document.getElementById('camera');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('captureBtn');
const submitBtn = document.getElementById('submitBtn');
const status = document.getElementById('status');
const errorEl = document.getElementById('error-message');
const token = localStorage.getItem('token');

if (!token) window.location.href = 'login.html';

// ----- CAMERA -----
navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
  .then(stream => { video.srcObject = stream; })
  .catch(() => {
    status.textContent = 'Camera denied';
    status.style.color = '#EF3340';
  });

// ----- GPS -----
navigator.geolocation.getCurrentPosition(
  pos => {
    gps = `${pos.coords.latitude},${pos.coords.longitude}`;
    status.textContent = 'GPS ready – take Photo 1';
    status.style.color = '#00A651';
  },
  () => {
    status.textContent = 'GPS failed';
    status.style.color = '#EF3340';
  }
);

// ----- CAPTURE -----
captureBtn.onclick = () => {
  if (!gps) {
    errorEl.textContent = 'GPS required';
    errorEl.style.display = 'block';
    return;
  }

  const ctx = canvas.getContext('2d');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL('image/jpeg');
  const now = new Date();

  if (!photo1) {
    // First photo
    photo1 = dataUrl; time1 = now;
    document.getElementById('photo1').src = dataUrl;
    document.getElementById('photo1').style.display = 'block';
    document.getElementById('time1').textContent = now.toLocaleTimeString();
    captureBtn.textContent = 'Capture Photo 2';
    status.textContent = 'Wait 30 minutes for Photo 2';
  } else if (!photo2) {
    // Second photo – enforce 30 min
    const diffMin = (now - time1) / 60000;
    if (diffMin < 30) {
      errorEl.textContent = `Wait ${(30 - diffMin).toFixed(1)} more minutes`;
      errorEl.style.display = 'block';
      return;
    }
    photo2 = dataUrl;
    document.getElementById('photo2').src = dataUrl;
    document.getElementById('photo2').style.display = 'block';
    document.getElementById('time2').textContent = now.toLocaleTimeString();
    captureBtn.style.display = 'none';
    submitBtn.style.display = 'block';
    status.textContent = 'Both photos ready – click Submit';
  }
};

// ----- SUBMIT -----
submitBtn.onclick = async () => {
  errorEl.style.display = 'none';
  status.textContent = 'Uploading…';

  const payload = {
    photo1,
    photo2,
    gps,
    time1: time1.toISOString(),
    time2: new Date().toISOString()
  };

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (res.ok) {
    status.textContent = 'Success! Redirecting…';
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
  } else {
    errorEl.textContent = data.msg || 'Upload failed';
    errorEl.style.display = 'block';
  }
};