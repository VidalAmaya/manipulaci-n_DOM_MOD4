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

// ========== Formulario de reserva (validación con JavaScript) ==========
const form = document.getElementById('reserva-form');
const successBox = document.getElementById('form-success');
const successSummary = document.getElementById('success-summary');
const btnNuevaReserva = document.getElementById('btn-nueva-reserva');

const DESTINOS = {
  'ruta-flores': 'Ruta de las Flores',
  suchitoto: 'Suchitoto',
  'el-tunco': 'El Tunco',
  'volcan-santa-ana': 'Volcán de Santa Ana',
  'joya-ceren': 'Joya de Cerén',
  'costa-sol': 'Costa del Sol',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRegex = /^[\d\s\-+()]{8,20}$/;

function hoyISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function setError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`error-${fieldId}`);
  if (!input || !errorEl) return;
  errorEl.textContent = message;
  if (message) {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
  }
}

function clearAllErrors() {
  ['nombre', 'correo', 'telefono', 'destino', 'fecha', 'personas', 'satisfaccion'].forEach((id) =>
    setError(id, '')
  );
}

function validarNombre(value) {
  const v = value.trim();
  if (!v) return 'El nombre es obligatorio.';
  if (v.length < 2) return 'Escribe al menos 2 caracteres.';
  if (!/^[\p{L}\s'.-]+$/u.test(v)) return 'Usa solo letras y espacios.';
  return '';
}

function validarCorreo(value) {
  const v = value.trim();
  if (!v) return 'El correo es obligatorio.';
  if (!emailRegex.test(v)) return 'Introduce un correo válido (ej. nombre@dominio.com).';
  return '';
}

function validarTelefono(value) {
  const v = value.trim();
  if (!v) return '';
  if (!phoneRegex.test(v)) return 'Teléfono inválido (8–20 dígitos o símbolos + - ( ) ).';
  return '';
}

function validarDestino(value) {
  if (!value) return 'Selecciona un destino turístico.';
  return '';
}

function validarFecha(value) {
  if (!value) return 'Indica la fecha de tu visita.';
  if (value < hoyISO()) return 'La fecha no puede ser anterior a hoy.';
  return '';
}

function validarPersonas(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) return 'Mínimo 1 persona.';
  if (n > 30) return 'Máximo 30 personas por reserva.';
  return '';
}

function validarSatisfaccion(value) {
  const v = value.trim();
  if (!v) return 'Comparte un mensaje de satisfacción o expectativa.';
  if (v.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
  if (v.length > 500) return 'El mensaje no puede superar 500 caracteres.';
  return '';
}

function validarFormulario() {
  clearAllErrors();
  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const telefono = document.getElementById('telefono').value;
  const destino = document.getElementById('destino').value;
  const fecha = document.getElementById('fecha').value;
  const personas = document.getElementById('personas').value;
  const satisfaccion = document.getElementById('satisfaccion').value;

  const errores = {
    nombre: validarNombre(nombre),
    correo: validarCorreo(correo),
    telefono: validarTelefono(telefono),
    destino: validarDestino(destino),
    fecha: validarFecha(fecha),
    personas: validarPersonas(personas),
    satisfaccion: validarSatisfaccion(satisfaccion),
  };

  let valido = true;
  for (const [campo, mensaje] of Object.entries(errores)) {
    if (mensaje) {
      setError(campo, mensaje);
      valido = false;
    }
  }
  return valido;
}

function actualizarContador() {
  const textarea = document.getElementById('satisfaccion');
  const counter = document.getElementById('char-count');
  if (!textarea || !counter) return;
  const len = textarea.value.length;
  counter.textContent = `${len} / 500`;
}

function formatearFecha(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

const fechaInput = document.getElementById('fecha');
if (fechaInput) {
  fechaInput.min = hoyISO();
}

document.getElementById('satisfaccion')?.addEventListener('input', actualizarContador);

const validadoresPorCampo = {
  nombre: () => setError('nombre', validarNombre(document.getElementById('nombre').value)),
  correo: () => setError('correo', validarCorreo(document.getElementById('correo').value)),
  telefono: () => setError('telefono', validarTelefono(document.getElementById('telefono').value)),
  destino: () => setError('destino', validarDestino(document.getElementById('destino').value)),
  fecha: () => setError('fecha', validarFecha(document.getElementById('fecha').value)),
  personas: () => setError('personas', validarPersonas(document.getElementById('personas').value)),
  satisfaccion: () =>
    setError('satisfaccion', validarSatisfaccion(document.getElementById('satisfaccion').value)),
};

Object.keys(validadoresPorCampo).forEach((id) => {
  const el = document.getElementById(id);
  el?.addEventListener('blur', validadoresPorCampo[id]);
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validarFormulario()) return;

  const destinoKey = document.getElementById('destino').value;
  const destinoNombre = DESTINOS[destinoKey] || destinoKey;
  const fecha = document.getElementById('fecha').value;
  const personas = document.getElementById('personas').value;
  const nombre = document.getElementById('nombre').value.trim();

  successSummary.textContent = `Gracias, ${nombre}. Tu visita a ${destinoNombre} el ${formatearFecha(fecha)} para ${personas} persona(s) quedó registrada. Revisaremos tu mensaje de satisfacción pronto.`;

  form.hidden = true;
  successBox.hidden = false;
  successBox.focus();
});

btnNuevaReserva?.addEventListener('click', () => {
  form.reset();
  clearAllErrors();
  actualizarContador();
  if (fechaInput) fechaInput.min = hoyISO();
  successBox.hidden = true;
  form.hidden = false;
  document.getElementById('nombre')?.focus();
});