document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  msg.textContent = 'Thanks! Your message has been sent.';
  this.reset();
  setTimeout(() => (msg.textContent = ''), 4000);
});
