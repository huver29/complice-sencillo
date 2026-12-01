# Cómplice sencillo · Para aprender y exponer

Esta versión tiene **3 lugares, 1 formulario y 1 invitación**. Conserva el estilo de Cómplice y reduce el trabajo a tres archivos de código:

| Archivo | Qué explica | Líneas, incluidos comentarios y espacios |
|---|---|---|
| `index.html` | Contenido, tarjetas, campos y botones | 113 |
| `estilos.css` | Colores, letras, columnas y móvil | 151 |
| `script.js` | Leer el formulario y mostrar la invitación | 48 |

La carpeta `assets` contiene imágenes y tipografías. Son recursos, no más lógica que debas programar.

## Abrir la página

Extrae todo el ZIP. Abre `index.html` con tu navegador mediante doble clic. Esta versión no utiliza `fetch`, JSON ni módulos, por lo que no necesita un servidor local. Para editarla, en VS Code elige **Archivo → Abrir carpeta → complice-sencillo**. Guarda con Ctrl+S y actualiza el navegador. También puedes usar el Live Server que ya conozcas.

## Qué hace

1. Muestra tres lugares escritos directamente en HTML.
2. Permite escoger uno en una lista y completar fecha, hora y una dedicatoria opcional.
3. Crea una carta y un enlace para abrir WhatsApp con ese texto.
4. Oculta la carta si cambias los datos. Empezar de nuevo limpia el formulario.

Los campos obligatorios se comprueban con `required` en HTML. La fecha no se limita a días futuros. La dedicatoria admite hasta 250 caracteres y tiene un texto predeterminado si se deja vacía. La hora elegida se interpreta como hora de Colombia.

## Cómo explicar el JavaScript

Lee `script.js` en este orden:

- **Líneas 1–10:** `getElementById` encuentra cada elemento por el `id` que aparece en HTML. `const` guarda la referencia para utilizarla después.
- **Líneas 13–17:** empieza `crearInvitacion`. `preventDefault()` evita recargar la página. `.value` lee lo que escribió la persona. `split` separa año, mes y día para mostrarlos en otro orden. `trim()` quita espacios de los extremos; `||` utiliza la frase predeterminada si no hay dedicatoria.
- **Líneas 20–31:** la plantilla de texto combina frases con valores, utilizando `${...}`.
- **Líneas 33–36:** `textContent` muestra la carta; `href` cambia el destino del enlace; `hidden = false` hace visible el resultado. `encodeURIComponent` codifica tildes, espacios y emojis para incluirlos en la URL.
- **Líneas 40–43:** `ocultarInvitacion` es la segunda y última función. Oculta la carta cuando se edita o se limpia el formulario.
- **Líneas 46–48:** `addEventListener` conecta los eventos `submit`, `input` y `reset` con esas funciones.

La validación normal del navegador ocurre antes de `submit`: si falta un campo obligatorio, no se genera la carta. El DOM es el conjunto de elementos de la página que JavaScript consulta y modifica.

## Guion para una exposición de cinco minutos

**Minuto 1:** «Cómplice propone lugares para una cita y permite escribir una invitación. Separé estructura, diseño y comportamiento en HTML, CSS y JavaScript». Muestra los tres archivos.

**Minuto 2:** abre `index.html`. Señala una tarjeta, un `label`, un campo con `required` y el botón `type="submit"`.

**Minuto 3:** abre `estilos.css`. Explica que `.tarjetas` organiza tres columnas con Grid. Al final, `@media` las convierte en una columna cuando la ventana tiene 760 px o menos. Los colores y los tamaños también se cambian aquí.

**Minuto 4:** intenta generar la invitación con el formulario vacío. Después completa los datos y genera una carta. Muestra que el navegador valida los campos obligatorios.

**Minuto 5:** en `script.js`, sigue este recorrido:

```text
Pulsar Preparar invitación
        ↓
Evento submit → crearInvitacion()
        ↓
Leer los campos → construir texto
        ↓
Mostrar carta → preparar enlace de WhatsApp
```

No necesitas enviar un mensaje real durante la exposición: WhatsApp requiere elegir el destinatario y pulsar enviar. No es una API ni un envío automático.

## Tres ejercicios para comprenderlo

1. Cambia el título de la portada en HTML y observa el resultado.
2. Cambia el color del botón en la regla `.boton` del CSS.
3. Cambia la frase predeterminada de la línea 17 del JavaScript y genera una carta sin dedicatoria.

Explica qué cambiaste y por qué se refleja en la página. No hace falta memorizar cada regla de estilo.

## Alcance y créditos

Se verificaron el formulario, la carta, el enlace codificado de WhatsApp, la edición y el reinicio en navegador mediante HTTP local, incluyendo una vista móvil de 390 px. No se envió un mensaje real. La apertura por doble clic no se comprobó en la vista integrada de Codex, que solo permite direcciones HTTP/HTTPS; puedes abrir el archivo desde el Explorador con tu navegador habitual.

Esta es una copia simplificada; la versión completa se conserva en otra carpeta. No tiene búsqueda, filtros, ventanas modales, bot, presupuesto, descarga de cartas ni base de datos. Tampoco guarda datos en el navegador. Las imágenes y las fuentes están incluidas localmente; WhatsApp y los enlaces a los lugares requieren internet.

La información de estos tres lugares proviene de las fuentes del proyecto consultadas el **24/11/2026**. Los enlaces están en las tarjetas. Confirma con cada lugar sus condiciones actuales: la página no reserva ni garantiza disponibilidad.

La ilustración se generó para Cómplice y el logo de Mi Niño Café fue proporcionado por el usuario; no se atribuye esa marca al estudiante. Las licencias SIL OFL de Cormorant Garamond y Nunito Sans están incluidas en `assets/fonts`.

Esta adaptación se preparó con asistencia de IA. Explica el apoyo recibido conforme a las reglas de tu curso y presenta lo que realmente comprendes y hayas realizado.
