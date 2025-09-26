window.addEventListener("DOMContentLoaded", () => {
  // --------------------------
  // Título fade-in
  // --------------------------
  const titulo = document.getElementById("titulo");
  setTimeout(() => { titulo.classList.add("visible"); }, 300);

  // --------------------------
  // Fade-in al hacer scroll
  // --------------------------
  const faders = document.querySelectorAll(".fade-element");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  faders.forEach(el => observer.observe(el));

  // --------------------------
  // Temporizador descendente
  // --------------------------
  const countdownElement = document.getElementById("countdown");
  const eventDate = new Date("Nov 21, 2025 19:30:00").getTime();

  function actualizarTemporizador() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
      countdownElement.innerHTML = "¡El evento ha comenzado!";
      clearInterval(timerInterval);
      return;
    }

    const dias = Math.floor(distance / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
  }

  const timerInterval = setInterval(actualizarTemporizador, 1000);
  actualizarTemporizador();

 // --------------------------
// SoundCloud - reproducir a los 15s solo al cargar
// --------------------------
const iframe = document.getElementById('soundcloud-player');
const widget = SC.Widget(iframe);

function playMusic() {
  widget.seekTo(15000); // saltar a 15 segundos
  widget.play();
}

// Solo se ejecuta cuando el widget está listo
widget.bind(SC.Widget.Events.READY, () => {
  playMusic();
});


  // --------------------------
  // Galería rotatoria
  // --------------------------
  const images = document.querySelectorAll('.galeria-img');
  let index = 0;
  setInterval(() => {
    images.forEach(img => img.classList.remove('visible'));
    index = (index + 1) % images.length;
    images[index].classList.add('visible');
  }, 4000);

  // --------------------------
  // Confirmación de asistencia
  // --------------------------
  const botonConfirmar = document.getElementById('confirmar-btn');
  const inputNombre = document.getElementById('nombre-invitado');
  const mensaje = document.getElementById('mensaje-confirmacion');

  const scriptURL = "https://script.google.com/macros/s/AKfycbxo0eORhWioCMbD5ZCDkrT2AIi6kgd9djqAs3AC0zZzYwL1vaLLfeIpUVsyFmGEEwC6/exec";

  botonConfirmar.addEventListener('click', () => {
    const nombre = inputNombre.value.trim();
    if (!nombre) {
      mensaje.textContent = 'Por favor escribe tu nombre completo.';
      mensaje.style.color = '#FF1A1A';
      return;
    }

    fetch(scriptURL + `?nombre=${encodeURIComponent(nombre)}`)
      .then(response => {
        if (!response.ok) throw new Error('Error en la solicitud');
        return response.text();
      })
      .then(() => {
        mensaje.textContent = `¡Gracias, ${nombre}! Tu asistencia ha sido confirmada.`;
        mensaje.style.color = '#008000';
        inputNombre.value = '';
      })
      .catch(err => {
        mensaje.textContent = 'Ocurrió un error al enviar tu asistencia.';
        mensaje.style.color = '#FF1A1A';
        console.error(err);
      });
  });
});
