const toggleBtn = document.getElementById('toggle-theme');
    const body = document.body;

    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      body.classList.toggle('light-mode');

      if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️ Modo Claro';
      } else {
        toggleBtn.textContent = '🌙 Modo Escuro';
      }
    });