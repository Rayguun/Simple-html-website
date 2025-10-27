document.addEventListener('DOMContentLoaded', () => {
  console.log('HTML workspace loaded');
  const btn = document.getElementById('changeBtn');
  const msg = document.getElementById('message');
  btn.addEventListener('click', () => {
    msg.textContent = 'Message changed at ' + new Date().toLocaleTimeString();
  });
});
