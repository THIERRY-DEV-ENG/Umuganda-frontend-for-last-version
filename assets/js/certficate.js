// certificate.js – download PDF certificate
document.getElementById('downloadCertBtn')?.addEventListener('click', async () => {
  const token = localStorage.getItem('token');
  if (!token) return alert('Please login again');

  const res = await fetch('/api/certificate/generate', {
    headers: { 'Authorization': `Bearer ${token}` }
  });

  if (res.ok) {
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Umuganda_Certificate_${Date.now()}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  } else {
    const err = await res.json();
    alert(err.msg || 'Certificate not available yet');
  }
});