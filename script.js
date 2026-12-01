const CONFIG = {
  whatsapp: '5511932138684', // Telefone/WhatsApp do endereço Rua Humberto I, 846 (confirme quando fechar!)
  mensagemPadrao: 'Olá! Vim pelo site do Espaço Unissex (Rua Humberto I, 846) e gostaria de agendar um horário.'
};

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  // Seletor interativo Feminino / Masculino / Tratamentos
  const btns = document.querySelectorAll('.mode-btn');
  const cards = document.querySelectorAll('#cards-grid .card');
  btns.forEach((b) => {
    b.addEventListener('click', () => {
      btns.forEach((x) => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('active');
      b.setAttribute('aria-selected', 'true');
      const m = b.dataset.mode;
      cards.forEach((c) => {
        const show = c.dataset.group === m;
        c.classList.toggle('hidden', !show);
        if (show) c.classList.add('visible');
      });
    });
  });

  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
