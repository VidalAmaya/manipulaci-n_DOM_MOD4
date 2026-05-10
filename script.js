// Referencias a elementos del HTML: botón del menú (☰) y bloque de enlaces
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

// ?. = optional chaining: si `toggle` no existe, no se registra el listener (evita error)
toggle?.addEventListener('click', () => {
  // toggle('is-open'): si la clase no está, la añade; si ya está, la quita
  // `open` es true si el menú quedó visible, false si quedó oculto
  const open = links.classList.toggle('is-open');

  // Atributo ARIA para lectores de pantalla: indica si el menú está expandido
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});