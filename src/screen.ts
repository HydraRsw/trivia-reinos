/**
 * Ajusta la página al ancho real de la pantalla.
 *
 * Con «Sitio para ordenador» activado, el navegador del celular finge un ancho de unos
 * 980 px y todo sale diminuto. Ahí se agranda la página hasta el tamaño normal, y el
 * diseño angosto se decide con el ancho real en vez de con media queries.
 */
export function fitScreen() {
  const root = document.documentElement;
  const touch = navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches;
  const portrait = innerHeight > innerWidth;
  // En iOS screen.width no gira con el equipo; en vertical siempre es el lado corto.
  const real = portrait ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height);
  const zoom = touch && real > 0 && innerWidth > real * 1.2 ? innerWidth / real : 1;
  const width = innerWidth / zoom;
  root.style.setProperty('--zoom', String(zoom));
  root.classList.toggle('narrow', width <= 760);
  root.classList.toggle('tiny', width <= 420);
}
