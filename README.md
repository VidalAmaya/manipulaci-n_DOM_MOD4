# Visita El Salvador

Sitio web estático de promoción turística sobre destinos de El Salvador. Incluye galería de lugares, información del país y un formulario de reserva con validación en JavaScript.

## Características

- **Página de inicio (hero)** con llamada a la acción hacia los destinos
- **Galería** con seis destinos destacados (Ruta de las Flores, Suchitoto, El Tunco, Volcán de Santa Ana, Joya de Cerén, Costa del Sol)
- **Información del país** (capital, idioma, moneda, clima)
- **Formulario de reserva** con mensaje de satisfacción y validación en tiempo real
- **Diseño responsive** para escritorio, tablet y móvil
- **Menú adaptable** en pantallas pequeñas (botón hamburguesa)

## Tecnologías

- HTML5
- CSS3 (Flexbox y CSS Grid)
- JavaScript (vanilla, sin frameworks)

## Estructura del proyecto

```
turismo_el_salvador/
├── index.html      # Contenido y estructura de la página
├── styles.css      # Estilos y diseño responsive
├── script.js       # Menú móvil y validación del formulario
├── logo02.png      # Logo del sitio (navbar)
└── README.md
```

## Cómo ejecutar el proyecto

No requiere instalación de dependencias. Opciones:

1. **Abrir directamente:** haz doble clic en `index.html` o ábrelo desde el navegador.
2. **Con un servidor local (recomendado):**
   ```bash
   # Con Python 3
   python -m http.server 8000

   # Con Node.js (si tienes npx)
   npx serve .
   ```
   Luego visita `http://localhost:8000` en tu navegador.

## Formulario de reserva

El formulario valida con JavaScript los siguientes campos:

| Campo | Reglas |
|-------|--------|
| Nombre | Obligatorio, mínimo 2 caracteres |
| Correo | Obligatorio, formato de email válido |
| Teléfono | Opcional; si se ingresa, debe tener formato válido |
| Destino | Obligatorio (lista de destinos de la galería) |
| Fecha | Obligatoria; no puede ser anterior al día actual |
| Personas | Entre 1 y 30 |
| Mensaje de satisfacción | Obligatorio, entre 10 y 500 caracteres |

Al enviar correctamente se muestra un mensaje de confirmación en pantalla. Los datos **no se envían a un servidor**; es una demostración del lado del cliente.

## Secciones de la página

| Enlace del menú | Sección |
|-----------------|---------|
| Inicio | `#inicio` |
| Destinos | `#galeria` |
| País | `#info` |
| Reservar | `#reserva` |
| Contacto | `#contacto` (pie de página) |

## Proyecto educativo

Desarrollado como proyecto educativo **VisitElSalvador — KODIGO**. Por Vidal_Amaya

## Licencia

Proyecto con fines educativos. Consulta al autor o institución para uso y distribución.
