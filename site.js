const services = {
  makeup: ['maquillaje y cejas', 'Elegí un maquillaje natural, social o blindado según la ocasión. Para tus cejas, consultá por perfilado con hilo, henna o laminado.', 'Maquillaje con delineado, cejas definidas y labios en tono neutro', 'Débora Krauss', 'https://www.instagram.com/deborakrauss_makeup/p/Dgnw687yLmE/'],
  peinado: ['peluquería y peinados', 'Si te gustan las ondas sueltas, podés pedir un brushing con movimiento. Para un evento, consultá por semirrecogidos y recogidos.', 'Peinado con ondas sueltas y volumen', 'Carmelitas', 'https://www.instagram.com/carmelitas.spa/p/DfDN32Un8ho/'],
  salon: ['color y cortes', 'Consultá por mechas, tonos rubios, retoque de raíz o un corte nuevo. Si tenés una foto del color que te gusta, compartila al consultar.', 'Resultado de color con mechas claras sobre una base castaña', 'Color · Mariana Pradeichuk', 'https://www.instagram.com/carmelitas.spa/reel/DgQfi0vhDqN/'],
  unas: ['uñas', 'Elegí un acabado natural o un diseño con color. Consultá por manicura convencional, semipermanente o Soft Gel.', 'Manicura perlada con reflejos rosados y celestes', 'Nice Glam Nails · Vivi Acu', 'https://www.instagram.com/viviacu_peralta/reel/Dez2rwhhUgB/'],
  facial: ['spa y faciales', 'Si buscás una limpieza facial como la de la imagen, consultá por las opciones express, profunda o con aparatología. También hay masajes relajantes.', 'Aplicación de un tratamiento de hidratación facial', 'Carmelitas', 'https://www.instagram.com/carmelitas.spa/reel/DgYb-GzBQCZ/'],
  corporal: ['estética corporal', 'Consultá por una sesión de Hybrius, como la de la imagen, o por las opciones de maderoterapia del catálogo.', 'Aplicación de Hybrius durante un tratamiento corporal', 'Carmelitas', 'https://www.instagram.com/carmelitas.spa/reel/Df5oCGvtOSU/'],
  bronceado: ['preparación y bronceado', 'Podés consultar por exfoliación e hidratación corporal, sauna seco o sesiones de ducha solar.', 'Personas en el sauna seco del catálogo de Carmelitas', 'Catálogo Carmelitas', 'https://canva.link/xun4c08ode3jay4'],
};

const serviceGrid = document.querySelector('.service-grid');
const serviceImage = document.querySelector('#service-image');
const serviceCredit = document.querySelector('#service-credit');
const serviceDescription = document.querySelector('#service-description');
const serviceBook = document.querySelector('#service-book');
const floatBook = document.querySelector('#float-book');
const bookingWhatsApp = document.querySelector('#booking-whatsapp');
const footerWhatsApp = document.querySelector('#footer-whatsapp');
const footerContactWhatsApp = document.querySelector('#footer-contact-whatsapp');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let activeTrace;

function drawTrace(button) {
  activeTrace?.remove();
  if (reducedMotion.matches) return;

  const grid = serviceGrid.getBoundingClientRect();
  const option = button.getBoundingClientRect();
  const photo = serviceImage.getBoundingClientRect();
  const mobile = matchMedia('(max-width: 700px)').matches;
  const startX = mobile ? option.left + option.width / 2 : option.right;
  const startY = mobile ? option.bottom : option.top + option.height / 2;
  const endX = mobile ? photo.left + 20 : photo.left;
  const endY = photo.top;
  const middle = (startX + endX) / 2;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const line = document.createElementNS(svg.namespaceURI, 'path');
  svg.classList.add('trace');
  svg.setAttribute('width', grid.width);
  svg.setAttribute('height', grid.height);
  svg.setAttribute('viewBox', `${grid.left} ${grid.top} ${grid.width} ${grid.height}`);
  svg.setAttribute('aria-hidden', 'true');
  line.setAttribute('d', `M ${startX} ${startY} H ${middle} V ${endY} H ${endX} h 32`);
  line.setAttribute('stroke', '#986748');
  line.setAttribute('stroke-width', '1.4');
  line.setAttribute('fill', 'none');
  svg.append(line);
  serviceGrid.append(svg);
  activeTrace = svg;
  const length = line.getTotalLength();
  line.style.strokeDasharray = length;
  const animation = line.animate(
    [{strokeDashoffset: length}, {strokeDashoffset: 0, opacity: 1, offset: .78}, {strokeDashoffset: 0, opacity: 0}],
    {duration: 630, easing: 'ease-out'},
  );
  animation.onfinish = () => svg.remove();
}

function selectService(button) {
  if (button.getAttribute('aria-pressed') === 'true') return;

  serviceGrid.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  const key = button.dataset.service;
  const [name, description, alt, credit, source] = services[key];
  serviceImage.src = `media/servicios/${key}.webp`;
  serviceImage.alt = alt;
  serviceCredit.textContent = key === 'salon' ? credit : `Imagen · ${credit}`;
  serviceCredit.href = source;
  serviceDescription.textContent = description;
  const message = `Hola, Carmelitas. Quisiera consultar por un turno para ${name}.`;
  const url = `https://wa.me/595985245644?text=${encodeURIComponent(message)}`;
  serviceBook.href = url;
  serviceBook.textContent = `Consultar por ${name}`;
  floatBook.href = url;
  bookingWhatsApp.href = url;
  footerWhatsApp.href = url;
  footerContactWhatsApp.href = url;
  drawTrace(button);
}

for (const button of serviceGrid.querySelectorAll('[data-service]')) {
  button.addEventListener('click', () => selectService(button));
}

const questions = [
  ['Consultá por disponibilidad', 'Elegí el servicio que te interesa y escribinos por WhatsApp para consultar por un turno.', 'Elegir un servicio', '#servicios'],
  ['Contanos qué tenés en mente', 'Podés indicar el servicio, el día y el horario que te quedan bien. Si tenés una foto de referencia, podés adjuntarla en el chat.', 'Abrir WhatsApp', 'https://wa.me/595985245644'],
  ['Empezá por lo que estás buscando', 'Si tenés dudas entre dos servicios, contanos qué resultado querés. Para el color o el peinado, una foto de referencia puede ayudar. Si buscás un facial, contanos si te interesa una limpieza o una hidratación.', 'Ver los servicios', '#servicios'],
  ['Prepará tu look para el evento', 'Podés preguntar por maquillaje social y peinado en el mismo mensaje. Pasanos la fecha, a qué hora necesitás estar lista y, si ya tenés una idea del look, mandanos una foto para consultar disponibilidad.', 'Consultar por mi evento', 'https://wa.me/595985245644?text=Hola%2C%20Carmelitas.%20Quisiera%20consultar%20por%20maquillaje%20y%20peinado%20para%20un%20evento.'],
  ['Confirmá los detalles antes de agendar', 'Al escribir, indicá qué servicio te interesa y preguntá cuánto cuesta y cuánto tiempo conviene reservar. Para color o uñas, podés adjuntar una foto del tono o diseño que querés.', 'Consultar por WhatsApp', 'https://wa.me/595985245644?text=Hola%2C%20Carmelitas.%20Quisiera%20consultar%20el%20precio%20y%20la%20duraci%C3%B3n%20de%20un%20servicio.'],
  ['Te esperamos en Encarnación', 'El salón queda sobre 14 de Mayo. Abrí la ficha de Google Maps para ver la ubicación y armar tu recorrido.', 'Ver en Google Maps', document.querySelector('#maps').href],
];
const faqButtons = document.querySelectorAll('[data-faq]');
const faqLink = document.querySelector('#faq-link');
for (const button of faqButtons) {
  button.addEventListener('click', () => {
    for (const option of faqButtons) option.setAttribute('aria-pressed', String(option === button));
    const [title, answer, label, url] = questions[Number(button.dataset.faq)];
    document.querySelector('#faq-title').textContent = title;
    document.querySelector('#faq-text').textContent = answer;
    faqLink.textContent = label;
    faqLink.href = url;
  });
}

const bookingDialog = document.querySelector('#booking-dialog');
function openBooking(event) {
  if (typeof bookingDialog.showModal !== 'function') return;
  event.preventDefault();
  bookingDialog.showModal();
}

for (const link of [document.querySelector('#open-booking'), floatBook]) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', openBooking);
}


document.querySelector('#home-logo').addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.replaceState(null, '', event.currentTarget.href);
  window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  location.reload();
});
