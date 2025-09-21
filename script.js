// Inicializar el mapa centrado en Huaraz
var map = L.map('map').setView([-9.5278, -77.5278], 14);

// Crear mapa
const map = L.map('map').setView([-9.527, -77.528], 13);

// Capa base con Carto (no te bloquea en la app)
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://www.carto.com/">CARTO</a>',
  subdomains: 'abcd',
  maxZoom: 20
}).addTo(map);


// Ejemplo de paraderos
var paraderos = [
  { nombre: "Paradero Central", coords: [-9.5278, -77.5278] },
  { nombre: "Paradero Norte", coords: [-9.5200, -77.5300] },
  { nombre: "Paradero Sur", coords: [-9.5350, -77.5250] }
];

// Mostrar paraderos en el mapa
paraderos.forEach(p => {
  L.marker(p.coords).addTo(map).bindPopup(p.nombre);
});

// Ejemplo de ruta (línea uniendo paraderos)
var coordsRuta = paraderos.map(p => p.coords);

var ruta = L.polyline(coordsRuta, {
  color: 'blue',
  weight: 4,
  opacity: 0.7
}).addTo(map);

// Ajustar el zoom para mostrar toda la ruta
map.fitBounds(ruta.getBounds());
