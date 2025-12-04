document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('loginForm');
  const notice = document.getElementById('notice');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) return;

    const password = document.getElementById('password').value;

    // Disable while "authenticating"
    submitBtn.disabled = true;
    submitBtn.textContent = 'Connecting...';
    notice.textContent = '';

    // Simulate an authentication step (replace with real request if needed)
    setTimeout(() => {
      // Example simple check (for demo only): non-empty password
      if (password && password.length >= 1) {
        notice.textContent = 'Connected — redirecting...';
        setTimeout(() => { window.location.href = 'success.html'; }, 700);
      } else {
        notice.textContent = 'Invalid password';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Connect';
      }
    }, 900);
  });
});
