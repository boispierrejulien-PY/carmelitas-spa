const services = {
  makeup: ['maquillaje y cejas', 'Elegí entre maquillaje natural, social o blindado. También podés consultar por perfilado con hilo, henna y laminado de cejas.', 'Retrato con maquillaje en tonos neutros', 'Eliana Villalba'],
  peinado: ['peluquería y peinados', 'Consultá por brushing, ondas, semirrecogidos o un recogido para tu evento.', 'Peinado con ondas y recogido lateral', 'Eliana Villalba'],
  salon: ['color y cortes', 'Consultá por retoque de raíz, color global, mechas, rubios o un corte nuevo.', 'Sector de peluquería del salón Carmelitas', 'Catálogo Carmelitas'],
  unas: ['uñas', 'Encontrá manicura convencional, semipermanente, Soft Gel y opciones para pies.', 'Manicura rosada con detalle brillante', 'Diana G.'],
  facial: ['spa y faciales', 'Consultá por una limpieza facial, un masaje relajante o un masaje con piedras calientes.', 'Aplicación de un tratamiento facial', 'Carmelitas'],
  corporal: ['estética corporal', 'Consultá por maderoterapia y las opciones de estética corporal del catálogo.', 'Sesión de maderoterapia en el salón', 'Carmelitas'],
  bronceado: ['preparación y bronceado', 'Conocé las opciones de exfoliación, hidratación y ducha solar del catálogo.', 'Imagen de la sección de preparación corporal del catálogo', 'Catálogo Carmelitas'],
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
  const [name, description, alt, credit] = services[key];
  serviceImage.src = `media/${key}.webp`;
  serviceImage.alt = alt;
  serviceCredit.textContent = `Imagen · ${credit}`;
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
