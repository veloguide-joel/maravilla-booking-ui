// consumer/i18n.js -- ES1: the Spanish version of the guest site (owner request 2026-12-11, modelled on pilatesbucerias.com).
//
// One site, two languages. English pages keep their addresses; Spanish pages are the same pages under /es
// (/es, /es/property/<id>). On a Spanish page this file swaps each known English text for its Spanish version as it
// appears (also text the page script writes later), and points internal links to their Spanish pages. Home names,
// guest reviews and anything marked translate="no" are never changed. A text with no translation stays in English
// and is listed in window.__mvMissing (for finding gaps), never guessed.
(function () {
  "use strict";
  var path = location.pathname;
  var ES = path === "/es" || path.indexOf("/es/") === 0;
  window.MV_LANG = ES ? "es" : "en";
  window.MV_PREFIX = ES ? "/es" : "";
  // EN | ES switch: the same page in the other language
  function otherHref() {
    var rest = ES ? (path.slice(3) || "/") : path;
    var target = ES ? rest : (rest === "/" ? "/es" : "/es" + rest);
    return target + location.search;
  }
  window.MV_OTHER_LANG_HREF = otherHref;
  document.addEventListener("DOMContentLoaded", function () {
    var nav = document.querySelector(".mv-nav");
    if (nav && !document.getElementById("mvLang")) {
      var a = document.createElement("a");
      a.id = "mvLang"; a.className = "mv-lang"; a.href = otherHref();
      a.setAttribute("hreflang", ES ? "en" : "es"); a.setAttribute("lang", ES ? "en" : "es");
      a.textContent = ES ? "EN" : "ES";
      a.setAttribute("aria-label", ES ? "View this page in English" : "Ver esta página en español");
      a.addEventListener("click", function () { a.href = otherHref(); });
      nav.appendChild(a);
    }
  });
  // Spanish copies of the static pages (consumer/pages/es/, built by tools/i18n/build-es-pages.py) are already written
  // in Spanish (<html lang="es" data-mv-es-static>): they only need the switch above.
  if (!ES || document.documentElement.hasAttribute("data-mv-es-static")) return;
  document.documentElement.lang = "es";
  document.addEventListener("DOMContentLoaded", function () {
    var url = "https://www.micasadirect.com" + path.replace(/\/$/, "");
    var c = document.querySelector('link[rel="canonical"]'); if (c) c.setAttribute("href", url);
    var o = document.querySelector('meta[property="og:url"]'); if (o) o.setAttribute("content", url);
  });

  // ---- exact texts (trimmed) ----
  var D = {
    // header, menu, footer
    "Book": "Reserva", "Stays": "estancias", "Local Guides": "Guías locales", "Bucerías Guide": "Guía de Bucerías", "About Us": "Nosotros",
    "Why MiCasaDirect": "Por qué MiCasaDirect", "Meet the Team": "Conoce al equipo", "Manage booking": "Mi reserva", "Contact Us": "Contacto",
    "List your property": "Anuncia tu propiedad", "For Owners": "Para propietarios", "Property care (CasaSure)": "Cuidado de propiedades (CasaSure)", "Home inspection": "Inspección de vivienda", "Main": "Principal", "MiCasaDirect by maraVilla Nayarit, home": "MiCasaDirect de maraVilla Nayarit, inicio",
    "by": "de",
    // hero, benefits, intro
    "Book your Bucerías stay directly with the owners": "Reserva tu estancia en Bucerías directamente con los dueños",
    "Save up to 20% off the published Airbnb price for the same home and dates. See your full price before you pay.": "Ahorra hasta 20% sobre el precio publicado en Airbnb, misma casa y mismas fechas. Ve el precio total antes de pagar.",
    "Courtyard with two pools, palm trees and sun loungers at one of our homes in Bucerías": "Patio con dos albercas, palmeras y camastros en una de nuestras casas en Bucerías",
    "Search availability": "Buscar disponibilidad", "Dates": "Fechas", "Guests": "Huéspedes", "Add dates": "Agrega fechas", "Add date": "Agregar fecha",
    "Why book direct": "Por qué reservar directo", "Save up to 20% vs Airbnb": "Ahorra hasta 20% vs Airbnb",
    "A minimum of 5% off every home’s published Airbnb price. See the exact saving for your dates.": "Mínimo 5% menos que el precio publicado en Airbnb de cada casa. Ve el ahorro exacto para tus fechas.",
    "Live availability": "Disponibilidad en vivo", "See open dates and your full total before you pay.": "Ve las fechas libres y tu total antes de pagar.",
    "Secure card payment": "Pago seguro con tarjeta", "Pay securely by card and get your confirmation by email.": "Paga con tarjeta de forma segura y recibe tu confirmación por correo.",
    "About MiCasaDirect": "Sobre MiCasaDirect",
    "MiCasaDirect is the direct-booking home of maraVilla Nayarit's vacation rentals in Bucerías, Mexico. You book with the people who own and look after the homes, with no booking-platform fees in between.": "MiCasaDirect es el sitio de reservas directas de las rentas vacacionales de maraVilla Nayarit en Bucerías, México. Reservas con las personas que son dueñas de las casas y las cuidan, sin comisiones de plataformas de por medio.",
    "Choose your dates to see what is available. Questions?": "Elige tus fechas para ver qué hay disponible. ¿Preguntas?",
    // search
    "Check-in": "Llegada", "Check-out": "Salida", "Checkout": "Salida", "Clear dates": "Borrar fechas", "Check availability": "Ver disponibilidad",
    "Flexible dates? Search by month": "¿Fechas flexibles? Busca por mes", "Which months?": "¿Qué meses?", "(up to 3)": "(hasta 3)",
    "Stay at least": "Estancia mínima", "Find homes": "Buscar casas", "Prices are in US dollars.": "Los precios están en dólares estadounidenses.",
    "Saved": "Guardadas", "Show all": "Ver todas", "Select dates": "Elige fechas", "Apply dates": "Aplicar fechas", "Apply (clear dates)": "Aplicar (borrar fechas)",
    "Previous month": "Mes anterior", "Next month": "Mes siguiente", "Close": "Cerrar", "✕ Close": "✕ Cerrar", "Done": "Listo", "Close date editor": "Cerrar calendario",
    "Choose up to 3 months.": "Elige hasta 3 meses.", "No homes match this flexible search.": "Ninguna casa coincide con esta búsqueda flexible.",
    "The flexible search could not be completed right now. Please try again.": "No pudimos completar la búsqueda flexible. Intenta de nuevo.",
    "Dates changed. Check availability to update results.": "Cambiaste las fechas. Revisa la disponibilidad para actualizar los resultados.",
    "Guests changed. Check availability to update results.": "Cambiaste los huéspedes. Revisa la disponibilidad para actualizar los resultados.",
    "Check availability to update results.": "Revisa la disponibilidad para actualizar los resultados.",
    "No properties available for these dates.": "No hay propiedades disponibles para estas fechas.",
    "No saved properties yet": "Aún no tienes propiedades guardadas", "Loading properties…": "Cargando propiedades…",
    "Properties could not be loaded right now.": "No pudimos cargar las propiedades en este momento.",
    "Live prices could not be loaded right now. You can still browse our homes below.": "No pudimos cargar los precios en vivo. Aún puedes ver nuestras casas abajo.",
    "Our homes are still loading. Please try again in a moment.": "Nuestras casas siguen cargando. Intenta de nuevo en un momento.",
    "Select check-in and check-out dates.": "Elige las fechas de llegada y salida.", "Choose a check-in date": "Elige la fecha de llegada",
    "Dates not selected": "Sin fechas", "Retry": "Reintentar", "Not available": "No disponible", "Direct": "Directo",
    "Checking availability…": "Revisando disponibilidad…", "Checking availability and price…": "Revisando disponibilidad y precio…",
    "No availability for these dates": "Sin disponibilidad para estas fechas", "Not available for these dates": "No disponible para estas fechas",
    "Availability could not be confirmed": "No pudimos confirmar la disponibilidad",
    "Availability could not be confirmed for these dates — try again": "No pudimos confirmar la disponibilidad para estas fechas; intenta de nuevo",
    "Availability unknown — try again": "Disponibilidad desconocida; intenta de nuevo", "Price could not be confirmed": "No pudimos confirmar el precio",
    "Book now": "Reservar", "Estimated direct total": "Total directo estimado", "Total before taxes": "Total antes de impuestos",
    "Your direct total, taxes included": "Tu total directo, impuestos incluidos", "Your direct total · taxes included": "Tu total directo · impuestos incluidos",
    "Your direct price": "Tu precio directo", "Standard total": "Total normal", "Total": "Total",
    "Airbnb price": "Precio en Airbnb", "Airbnb": "Airbnb", "Standard": "Normal", "Cleaning and taxes included": "Limpieza e impuestos incluidos", "Airbnb total": "Total en Airbnb", "Airbnb cleaning fee": "Limpieza en Airbnb", "Airbnb taxes (21%)": "Impuestos en Airbnb (21%)",
    "Airbnb total (cleaning and taxes included)": "Total en Airbnb (limpieza e impuestos incluidos)", "Cleaning fee": "Limpieza",
    "Comparing with the Airbnb price…": "Comparando con el precio en Airbnb…", "Applying your Book Direct discount…": "Aplicando tu descuento por reservar directo…",
    "Select dates to see price": "Elige fechas para ver el precio", "Select dates to see price & availability": "Elige fechas para ver precio y disponibilidad",
    "Choose the number of guests to see a price": "Elige el número de huéspedes para ver el precio", "Choose fewer guests to see a price": "Elige menos huéspedes para ver el precio",
    "Choose guests": "Elige huéspedes", "Online booking for this property opens soon.": "Pronto podrás reservar esta propiedad en línea.",
    "The guest count in this link couldn't be used. Choose the number of guests above.": "No pudimos usar el número de huéspedes de este enlace. Elige el número de huéspedes arriba.",
    "The dates in this link couldn't be used. Choose new dates above.": "No pudimos usar las fechas de este enlace. Elige nuevas fechas arriba.",
    "Taxes (16% IVA and 5% lodging tax) are added at checkout. You review the final total before paying.": "Los impuestos (16% de IVA y 5% de impuesto al hospedaje) se suman al pagar. Revisas el total final antes de pagar.",
    "Taxes (16% IVA and 5% lodging tax) are included in the totals above. You review the final total before paying.": "Los impuestos (16% de IVA y 5% de impuesto al hospedaje) ya están incluidos en los totales. Revisas el total final antes de pagar.",
    "A Book Direct savings estimate is not available for this stay; the standard price above applies.": "No hay estimado de ahorro por reservar directo para esta estancia; aplica el precio normal de arriba.",
    "Live availability and pricing are not connected for this property.": "La disponibilidad y los precios en vivo no están conectados para esta propiedad.",
    "Quote only — no inventory is held.": "Solo cotización; no se apartan fechas.",
    "Selected dates are no longer valid": "Las fechas elegidas ya no son válidas",
    "Check-in must be a future date.": "La llegada debe ser una fecha futura.", "Check-out must be after check-in.": "La salida debe ser después de la llegada.",
    "That stay includes an unavailable night": "Esa estancia incluye una noche no disponible", "That stay includes a night that could not be confirmed": "Esa estancia incluye una noche que no pudimos confirmar",
    "Stays longer than 90 nights cannot be requested online.": "Las estancias de más de 90 noches no se pueden pedir en línea.",
    "Some nights could not be confirmed.": "Algunas noches no se pudieron confirmar.",
    "Loading live calendar…": "Cargando calendario en vivo…", "Live calendar": "Calendario en vivo", "Some dates could not be confirmed": "Algunas fechas no se pudieron confirmar",
    "Dates outside the shown months are not confirmed": "Las fechas fuera de los meses mostrados no están confirmadas",
    "Available night": "Noche disponible", "Unavailable night": "Noche no disponible", "Check-out only": "Solo salida", "Not confirmed": "Sin confirmar",
    "check-out only": "solo salida", "not confirmed": "sin confirmar", "just now": "justo ahora",
    "Change check-in": "Cambiar llegada", "Change check-out": "Cambiar salida", "Clear": "Borrar",
    "Choose a check-in night, then a check-out day": "Elige la noche de llegada y luego el día de salida",
    // property page
    "← Back to results": "← Volver a los resultados", "Loading property…": "Cargando propiedad…", "Property not found": "Propiedad no encontrada",
    "This property is not part of our current listings.": "Esta propiedad no forma parte de nuestras casas actuales.", "Property details": "Detalles de la propiedad",
    "Save": "Guardar", "Studio": "Estudio", "Read more": "Leer más", "Show less": "Ver menos", "Amenities": "Comodidades",
    "Show fewer amenities": "Ver menos comodidades", "Check-in and check-out": "Llegada y salida", "Meet your host": "Conoce a tu anfitriona",
    "Where you’ll be": "Dónde te vas a hospedar", "Booking information": "Información de reserva",
    "Bucerías is a relaxed beach town on the Bay of Banderas, about 30 minutes north of Puerto Vallarta airport, with a long sandy beach, cobblestone streets and plenty of local restaurants.": "Bucerías es un pueblo de playa tranquilo en la Bahía de Banderas, a unos 30 minutos al norte del aeropuerto de Puerto Vallarta, con una playa larga de arena, calles empedradas y muchos restaurantes locales.",
    "The exact address and directions are sent after you book.": "La dirección exacta y cómo llegar te los enviamos después de reservar.",
    "In the heart of Bucerías’ Upper East Side.": "En el corazón de la zona alta del este de Bucerías.",
    "One block from the best places to eat on Calle 5 de Mayo.": "A una cuadra de los mejores lugares para comer en la calle 5 de Mayo.",
    "A 10-minute walk straight down to the beach.": "A 10 minutos caminando derecho a la playa.", "Two blocks from the beach.": "A dos cuadras de la playa.",
    "On the south end of Bucerías, a short walk to the beach.": "En el extremo sur de Bucerías, a poca distancia caminando de la playa.",
    "The map could not be loaded.": "No pudimos cargar el mapa.", "Show all photos": "Ver todas las fotos", "Photo unavailable": "Foto no disponible",
    "This photo could not be loaded.": "No pudimos cargar esta foto.", "Close photos": "Cerrar fotos", "Previous photo": "Foto anterior", "Next photo": "Foto siguiente",
    "Airbnb Superhost": "Superanfitriona en Airbnb", "Reviews": "Reseñas", "Rating": "Calificación", "Years hosting": "Años como anfitriona",
    "Email": "Correo", "Email your host": "Escribe a tu anfitriona", "WhatsApp": "WhatsApp", "Message on WhatsApp": "Escribe por WhatsApp",
    // reviews block (quotes stay in English as written by guests)
    "What our guests are saying": "Lo que dicen nuestros huéspedes", "More Airbnb reviews": "Más reseñas en Airbnb", "5 out of 5 stars": "5 de 5 estrellas",
    "Own a vacation rental in the area?": "¿Tienes una renta vacacional en la zona?",
    "MiCasaDirect does not charge a commission on your bookings. Keep Airbnb and add a direct way to book.": "MiCasaDirect no cobra comisión por tus reservas. Conserva Airbnb y agrega una forma directa de reservar.",
    "Zero booking commissions.": "Cero comisiones por reserva.", "See how it works": "Ve cómo funciona",
    // split stays
    "Split your stay": "Divide tu estancia", "Stay together": "Hospédense juntos", "Looking for homes in the same building that are free for your dates…": "Buscando casas en el mismo edificio que estén libres en tus fechas…", "Book all three homes →": "Reservar las tres casas →", "Together:": "Juntas:", "· cleaning and taxes included": "· limpieza e impuestos incluidos", "Book both homes →": "Reservar ambas casas →", "See this home": "Ver esta casa",
    // amenities (Hostaway labels)
    "Air conditioning": "Aire acondicionado", "Baking sheet": "Charola para hornear", "Balcony": "Balcón", "Barbeque utensils": "Utensilios para asador",
    "Beach": "Playa", "Beach essentials": "Artículos de playa", "Blender": "Licuadora", "Board games": "Juegos de mesa", "Body soap": "Jabón corporal",
    "Carbon Monoxide Detector": "Detector de monóxido de carbono", "Ceiling fan": "Ventilador de techo", "Cleaning before checkout": "Limpieza antes de la salida",
    "Clothing storage": "Espacio para guardar ropa", "Coffee": "Café", "Coffee/tea maker": "Cafetera", "Communal swimming pool": "Alberca compartida",
    "Cooking basics": "Básicos de cocina", "Dining table": "Mesa de comedor", "Dryer": "Secadora", "Electric kettle": "Hervidor eléctrico", "Elevator": "Elevador",
    "Essentials": "Básicos", "Extra pillows and blankets": "Almohadas y cobijas extra", "Family": "Familias", "Free WiFi": "WiFi gratis", "Free parking": "Estacionamiento gratis",
    "Freezer": "Congelador", "Hair Dryer": "Secadora de pelo", "Hangers": "Ganchos", "Hot water": "Agua caliente", "Internet": "Internet", "Kitchen": "Cocina",
    "Kitchen utensils": "Utensilios de cocina", "Linens": "Ropa de cama", "Long term stays allowed": "Se permiten estancias largas", "Luggage dropoff allowed": "Se puede dejar equipaje",
    "Microwave": "Microondas", "Mini fridge": "Frigobar", "Ocean view": "Vista al mar", "Outdoor furniture": "Muebles de exterior", "Outdoor grill": "Asador",
    "Oven": "Horno", "Paid parking": "Estacionamiento con costo", "Paid parking on premises": "Estacionamiento con costo en la propiedad", "Pets allowed": "Se aceptan mascotas",
    "Pool": "Alberca", "Private entrance": "Entrada privada", "Private pool": "Alberca privada", "Refrigerator": "Refrigerador", "Room darkening shades": "Cortinas blackout",
    "Single level home": "Casa de un solo nivel", "Stove": "Estufa", "Street parking": "Estacionamiento en la calle", "Suitable for children": "Apto para niños",
    "Suitable for infants": "Apto para bebés", "Swimming pool": "Alberca", "TV": "TV", "Toaster": "Tostador", "Towels": "Toallas", "Washing Machine": "Lavadora",
    "Wine glasses": "Copas de vino", "Wireless": "WiFi",
    // host card and price notes
    "13 years living in our sweet, magical town: Bucerías, Nayarit. Semi-retired and love to travel whenever we can!": "13 años viviendo en nuestro dulce y mágico pueblo: Bucerías, Nayarit. Semirretirados y nos encanta viajar siempre que podemos.",
    "Estimated direct-booking total. Final price confirmed at checkout. Quote only. Prices are calculated by the property management system; no inventory is held until a reservation is confirmed.": "Total estimado por reservar directo. El precio final se confirma al pagar. Solo es una cotización: las fechas no se apartan hasta que se confirma la reserva.",
    "Bucerías, Nayarit, Mexico": "Bucerías, Nayarit, México",
    "Prices are in US dollars (USD). On the secure payment page you can choose to pay in your card's own currency, such as Mexican pesos or Canadian dollars.": "Los precios están en dólares estadounidenses (USD). En la página de pago segura puedes elegir pagar en la moneda de tu tarjeta, por ejemplo en pesos mexicanos.",
    "Prices are in US dollars.": "Los precios están en dólares estadounidenses (USD)."
  };
  var MONTHS = { January: "enero", February: "febrero", March: "marzo", April: "abril", May: "mayo", June: "junio", July: "julio", August: "agosto", September: "septiembre", October: "octubre", November: "noviembre", December: "diciembre" };
  var month = function (m) { return MONTHS[m] || m; };
  // ---- patterns (whole trimmed text); $1… are the captured parts ----
  var R = [
    [/^Save (\d+%) vs Airbnb$/, "Ahorra $1 vs Airbnb"],
    [/^Checking(?:\.\.\.|…)$/, "Revisando…"], [/^Checking availability… (\d+) of (\d+)$/, "Revisando disponibilidad… $1 de $2"],
    [/^Available · from (.+)\/night(.*)$/, function (m, a, rest) { return "Disponible · desde " + a + "/noche" + rest.replace(" · some properties could not be checked", " · no pudimos revisar algunas propiedades"); }],
    [/^(\d+) propert(?:y|ies) could not be checked — try again\.$/, "No pudimos revisar $1 propiedad(es); intenta de nuevo."],
    [/^(Studio|(\d+) BR) • ([\d.]+) Bath • (.+)$/, function (m, a, br, b, c) { return (br ? br + (br === "1" ? " rec." : " rec.") : "Estudio") + " • " + b + (b === "1" ? " baño" : " baños") + " • " + c; }],
    [/^★ ([\d.]+) on Airbnb$/, "★ $1 en Airbnb"], [/^★ New on Airbnb$/, "★ Nuevo en Airbnb"],
    [/^Show all photos \((\d+)\)$/, "Ver todas las fotos ($1)"],
    [/^Guest rating ([\d.]+) out of 5 on Airbnb, as of (\w+) (\d{4})\.$/, function (m, r, mo, y) { return "Calificación de huéspedes " + r + " de 5 en Airbnb, a " + month(mo) + " de " + y + "."; }],
    [/^Reviews, rating, years hosting, Superhost status and response times are from (.+)'s host profile on Airbnb, as of (\w+) (\d{4})\.$/, function (m, n, mo, y) { return "Las reseñas, la calificación, los años como anfitriona, el estatus de Superanfitriona y los tiempos de respuesta vienen del perfil de " + n + " en Airbnb, a " + month(mo) + " de " + y + "."; }],
    [/^(.+) · Response rate (.+) · Usually responds within an hour$/, "$1 · Tasa de respuesta $2 · Suele responder en menos de una hora"],
    [/^Sleeps (\d+)$/, "Hasta $1 huéspedes"],
    [/^(\d+) bedrooms?$/, function (m, n) { return n + (n === "1" ? " recámara" : " recámaras"); }],
    [/^(\d+) beds?$/, function (m, n) { return n + (n === "1" ? " cama" : " camas"); }],
    [/^([\d.]+) baths?$/, function (m, n) { return n + (n === "1" ? " baño" : " baños"); }],
    [/^(\d+) bedrooms?, ([\d.]+) baths?$/, function (m, a, b) { return a + (a === "1" ? " recámara, " : " recámaras, ") + b + (b === "1" ? " baño" : " baños"); }],
    [/^Studio, ([\d.]+) baths?$/, function (m, b) { return "Estudio, " + b + (b === "1" ? " baño" : " baños"); }],
    [/^(\d+) nights?$/, function (m, n) { return n + (n === "1" ? " noche" : " noches"); }],
    [/^(\d+) guests?$/, function (m, n) { return n + (n === "1" ? " huésped" : " huéspedes"); }],
    [/^Show all (\d+) amenities$/, "Ver las $1 comodidades"],
    [/^From (.+)$/, "Desde $1"], [/^By (.+)$/, "Antes de $1"],
    [/^You save (.+) \((.+)\)$/, "Ahorras $1 ($2)"], [/^\+ (.+) cleaning$/, "+ $1 de limpieza"],
    [/^Save (.+) \((.+)\) · Airbnb (.+) · cleaning and taxes included$/, "Ahorras $1 ($2) · Airbnb $3 · limpieza e impuestos incluidos"],
    [/^Save (.+)$/, "Guardar $1"], [/^Remove (.+) from saved$/, "Quitar $1 de guardadas"],
    [/^(.+) \(co-host\)$/, "$1 (coanfitrión)"],
    [/^Check-in (.+) — (?:now )?choose a check-out date\.?$/, "Llegada $1: ahora elige la fecha de salida"],
    [/^Photo (\d+) of (\d+)$/, "Foto $1 de $2"], [/^(.+) — photo (\d+) of (\d+)$/, "$1: foto $2 de $3"],
    [/^Select dates · (.+)$/, "Elige fechas · $1"], [/^Question about (.+)$/, "Pregunta sobre $1"],
    [/^(\d+) of (\d+) properties available for these dates\.$/, "$1 de $2 propiedades disponibles para estas fechas."],
    [/^(.+) · Airbnb guest review( \(translated by Airbnb\))?$/, function (m, a, t) { return a.replace(/Stayed a few nights/, "Se quedó algunas noches").replace(/Stayed over a week/, "Se quedó más de una semana").replace(/Stayed about a week/, "Se quedó cerca de una semana").replace(/Stayed with a pet/, "Viajó con mascota").replace(/Stayed with kids/, "Viajó con niños").replace(/Group trip/, "Viaje en grupo") + " · Reseña de huésped en Airbnb" + (t ? " (traducida por Airbnb)" : ""); }],
    [/^Available for these dates · checked (.+)$/, "Disponible para estas fechas · revisado $1"],
    [/^(.+) direct total$/, "Total directo $1"], [/^(.+) direct price$/, "Precio directo $1"], [/^(.+) est\. direct total$/, "Total directo est. $1"],
    [/^Book Direct savings \((.+)\)$/, "Ahorro por reservar directo ($1)"], [/^Book Direct discount \((.+)\)$/, "Descuento por reservar directo ($1)"],
    [/^Direct total · (.+) · cleaning and taxes included$/, "Total directo · $1 · limpieza e impuestos incluidos"],
    [/^Estimated direct total · (.+)$/, "Total directo estimado · $1"], [/^Airbnb price · (.+)$/, "Precio en Airbnb · $1"],
    [/^This property sleeps up to (\d+) guests?\. Choose fewer guests above\.$/, "Esta propiedad es para máximo $1 huéspedes. Elige menos huéspedes arriba."],
    [/^Together: (.+)$/, "Juntas: $1"],
    [/^No single home sleeps all (\d+) of you for these dates, but these homes are in the same building and free for all (\d+) nights\. Book them together in one go: one form, every home held for you while you pay\. Each home is its own booking with its own terms\.$/, "Ninguna casa sola es para los $1 en estas fechas, pero estas casas están en el mismo edificio y libres las $2 noches. Resérvalas juntas de una vez: un solo formulario y todas las casas quedan apartadas mientras pagas. Cada casa es una reserva aparte con sus propias condiciones."],
    [/^· (\d+) homes · sleeps (\d+)$/, "· $1 casas · para $2 huéspedes"],
    [/^Sleeps (\d+) · (\d+) guests?$/, function (m, a, b) { return "Hasta " + a + " huéspedes · " + b + (b === "1" ? " huésped" : " huéspedes"); }],
    [/^No single home sleeps (\d+)\. Looking for homes you can book together…$/, "Ninguna casa sola es para $1 huéspedes. Buscando casas que puedas reservar juntas…"],
    [/^No single home sleeps (\d+), but you can book homes together below\.$/, "Ninguna casa sola es para $1 huéspedes, pero abajo puedes reservar casas juntas."],
    [/^Saved \((\d+)\)$/, "Guardadas ($1)"]
  ];
  var missing = window.__mvMissing = new Set();
  var SKIP = "script,style,noscript,code,[translate=no],.notranslate,.mv-brand,.mv-review__quote,blockquote";
  // home descriptions: paragraphs from consumer/i18n-desc-es.js; a summary ("first words…") is rebuilt from them
  var DESC = {};
  function summaryEs(k) {
    if (k.slice(-1) !== "…") return null;
    var s = k.slice(0, -1).trim(), out = [], guard = 0, p;
    while (s && guard++ < 12) {
      var hit = null;
      for (p in DESC) if (s.indexOf(p) === 0) { hit = p; break; }
      if (hit) { out.push(DESC[hit]); s = s.slice(hit.length).trim(); continue; }
      for (p in DESC) if (p.indexOf(s) === 0) { hit = p; break; }
      if (!hit) return null;
      out.push(DESC[hit]); break;
    }
    var full = out.join(" "), max = Math.max(160, k.length + 20);
    if (full.length <= max) return full;
    var cut = full.slice(0, max), sp = cut.lastIndexOf(" ");
    return (sp > max * 0.6 ? cut.slice(0, sp) : cut) + "…";
  }
  function fix(t) { return t.replace(/\b1 night\b/g, "1 noche").replace(/\b(\d+) nights\b/g, "$1 noches"); }
  function tr(text) {
    var k = text.replace(/\s+/g, " ").trim();
    if (!k || !/[A-Za-z]{2}/.test(k)) return null;
    if (Object.prototype.hasOwnProperty.call(D, k)) return text.replace(text.trim(), D[k]);
    if (Object.prototype.hasOwnProperty.call(DESC, k)) return DESC[k];
    var sum = summaryEs(k); if (sum) return sum;
    for (var i = 0; i < R.length; i++) if (R[i][0].test(k)) return text.replace(text.trim(), fix(k.replace(R[i][0], R[i][1])));
    return undefined;
  }
  function skip(el) { return !el || (el.closest && el.closest(SKIP)); }
  var ES_VALUES = null;
  function isSpanish(k) { if (!ES_VALUES) { ES_VALUES = new Set(); for (var x in D) ES_VALUES.add(D[x]); } return ES_VALUES.has(k); }
  function textNode(n) {
    if (skip(n.parentElement)) return;
    var t = tr(n.nodeValue);
    if (typeof t === "string") { if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (t === undefined) { var k = n.nodeValue.replace(/\s+/g, " ").trim(); if (/[a-z]{3}/i.test(k) && !isSpanish(k)) missing.add(k); }
  }
  var ATTRS = ["aria-label", "alt", "placeholder", "title"];
  function element(el) {
    if (skip(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) { var t = tr(v); if (typeof t === "string" && t !== v) el.setAttribute(ATTRS[i], t); }
    }
    if (el.tagName === "A") link(el);
  }
  // internal links: pages with a Spanish version point to it; any other page stays English
  var ES_PAGES = { "/contact": 1, "/about/why-micasadirect": 1, "/about/team": 1, "/guides/bucerias": 1, "/hosts": 1, "/gift": 1, "/owners/property-care": 1 };
  function link(a) {
    var h = a.getAttribute("href");
    if (!h || h.charAt(0) !== "/" || h === "/es" || h.indexOf("/es/") === 0 || h.indexOf("/es?") === 0 || h.indexOf("/es#") === 0 || a.id === "mvLang") return;
    if (h === "/") a.setAttribute("href", "/es");
    else if (h.indexOf("/#") === 0 || h.indexOf("/?") === 0) a.setAttribute("href", "/es" + h.slice(1));
    else if (/^\/property\/\d/.test(h)) a.setAttribute("href", "/es" + h);
    else if (ES_PAGES[h.split(/[?#]/)[0]]) a.setAttribute("href", "/es" + h);
    else if (h === "/manage") a.setAttribute("href", "/manage?lang=es");                     // ES3: Manage booking opens in Spanish
  }
  function walk(root) {
    if (root.nodeType === 3) { textNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1) { if (skip(root)) return; element(root); }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n; while ((n = w.nextNode())) { if (n.nodeType === 3) textNode(n); else element(n); }
  }
  var TITLE = { "MiCasaDirect — Book Direct, Save up to 20% vs Airbnb": "MiCasaDirect: reserva directo y ahorra hasta 20% vs Airbnb" };
  function title() {
    var t = document.title, m;
    if (TITLE[t]) document.title = TITLE[t];
    else if ((m = /^(.+) – Book Direct in Bucerías \| MiCasaDirect$/.exec(t))) document.title = m[1] + " – Reserva directo en Bucerías | MiCasaDirect";
    else if (/^Loading property… · /.test(t)) document.title = "Cargando propiedad… · MiCasaDirect";
  }
  var busy = false;
  var mo = new MutationObserver(function (list) {
    if (busy) return; busy = true;
    try {
      for (var i = 0; i < list.length; i++) {
        var r = list[i];
        if (r.type === "characterData") textNode(r.target);
        else if (r.type === "attributes") element(r.target);
        else for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      }
      title();
    } finally { busy = false; }
  });
  function start() {
    walk(document.body); title();
    var sc = document.createElement("script"); sc.src = "/consumer/i18n-desc-es.js"; sc.async = true;
    sc.onload = function () { if (window.MV_ES_DESC) { DESC = window.MV_ES_DESC; ES_VALUES = null; for (var x in DESC) { if (!ES_VALUES) isSpanish(""); ES_VALUES.add(DESC[x]); } walk(document.body); } };
    document.head.appendChild(sc);
    mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat(["href"]) });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
