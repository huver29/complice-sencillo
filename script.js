// 1. Buscamos los elementos del HTML por su id.
const formulario = document.getElementById("formulario");
const lugar = document.getElementById("lugar");
const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");
const dedicatoria = document.getElementById("dedicatoria");
const invitacion = document.getElementById("invitacion");
const textoInvitacion = document.getElementById("texto-invitacion");
const whatsapp = document.getElementById("whatsapp");
const estado = document.getElementById("estado");

// 2. Esta función se ejecuta al enviar un formulario válido.
function crearInvitacion(evento) {
  evento.preventDefault(); // Evita que la página se recargue.
  const partes = fecha.value.split("-"); // La fecha llega como año-mes-día.
  const fechaBonita = partes[2] + "/" + partes[1] + "/" + partes[0];
  const mensaje = dedicatoria.value.trim() || "Quiero compartir un momento bonito contigo.";

  // Las comillas invertidas permiten combinar texto y variables con ${...}.
  const texto = `Para mi persona favorita 💕

Te invito a: ${lugar.value}.
Fecha: ${fechaBonita}.
Hora: ${hora.value} (Colombia).

${mensaje}

¿Me regalas este momento contigo? ♡
Acordemos la cita y confirmemos la visita con el lugar.

Con cariño, Cómplice.`;

  textoInvitacion.textContent = texto; // Muestra texto, sin interpretarlo como HTML.
  whatsapp.href = "https://wa.me/?text=" + encodeURIComponent(texto);
  invitacion.hidden = false;
  estado.textContent = "Tu invitación está lista. La encontrarás debajo del formulario.";
}

// 3. Si cambian los datos, ocultamos la carta anterior.
function ocultarInvitacion() {
  invitacion.hidden = true;
  estado.textContent = "";
}

// 4. Los eventos conectan las acciones del usuario con las funciones.
formulario.addEventListener("submit", crearInvitacion);
formulario.addEventListener("input", ocultarInvitacion);
formulario.addEventListener("reset", ocultarInvitacion);
