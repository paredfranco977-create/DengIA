let map;
let marker;

// Coordenadas de Lomas de Zamora como foco central
const LOMAS_COORD = [-34.7573, -58.4022];

function initMap() {
    try {
        if (typeof L === 'undefined') {
            console.warn("Leaflet no se cargó correctamente.");
            return;
        }

        map = L.map('map').setView(LOMAS_COORD, 14); 
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        const hospitalIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34]
        });

        const hospitales = [
            { nombre: "Hospital Interzonal Gandulfo", lat: -34.7577, lng: -58.3965 },
            { nombre: "Clínica Boedo", lat: -34.7610, lng: -58.4010 },
            { nombre: "Dispensario de Temperley", lat: -34.7700, lng: -58.3950 }
        ];

        hospitales.forEach(h => {
            L.marker([h.lat, h.lng], {icon: hospitalIcon}).addTo(map)
             .bindPopup(`<b>🏥 ${h.nombre}</b><br>Centro de Salud de Lomas de Zamora.`);
        });

        map.on('click', function(e) {
            if(marker) map.removeLayer(marker);
            marker = L.marker(e.latlng).addTo(map);
            document.getElementById('lat').value = e.latlng.lat;
            document.getElementById('lng').value = e.latlng.lng;
            document.getElementById('ubicacion-status').innerText = "📍 Ubicación seleccionada en el mapa.";
        });
        
        cargarReportes();
    } catch (err) {
        console.error("Error iniciando el mapa:", err);
    }
}

function cargarReportes() {
    try {
        const reportesStr = localStorage.getItem('dengia_reportes');
        const reportes = reportesStr ? JSON.parse(reportesStr) : [];
        
        const criaderoIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34]
        });

        reportes.forEach(reporte => {
            if (reporte.lat && reporte.lng) {
                const m = L.marker([reporte.lat, reporte.lng], {icon: criaderoIcon}).addTo(map);
                m.bindPopup(`<b>⚠️ Posible Criadero</b><br>${reporte.desc || 'Sin descripción adicional.'}`);
            }
        });
    } catch (e) {
        console.warn("LocalStorage no disponible.", e);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const btnGps = document.getElementById('btn-gps');
    if (btnGps) {
        btnGps.addEventListener('click', () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        if (map) map.setView([lat, lng], 15);
                        if(marker) map.removeLayer(marker);
                        if (map) marker = L.marker([lat, lng]).addTo(map);
                        document.getElementById('lat').value = lat;
                        document.getElementById('lng').value = lng;
                        document.getElementById('ubicacion-status').innerText = "📍 Ubicación GPS obtenida.";
                    },
                    (err) => alert("No se pudo obtener la ubicación GPS. Seleccioná manualmente en el mapa.")
                );
            } else {
                alert("Geolocalización no soportada.");
            }
        });
    }

    const formReporte = document.getElementById('form-reporte');
    if (formReporte) {
        formReporte.addEventListener('submit', (e) => {
            e.preventDefault();
            const lat = document.getElementById('lat').value;
            const lng = document.getElementById('lng').value;
            const desc = document.getElementById('descripcion').value;

            if (!lat || !lng) { alert("Por favor seleccioná una ubicación en el mapa o usá tu GPS."); return; }

            try {
                const nuevoReporte = { lat: parseFloat(lat), lng: parseFloat(lng), desc: desc };
                const reportesGuardados = JSON.parse(localStorage.getItem('dengia_reportes')) || [];
                reportesGuardados.push(nuevoReporte);
                localStorage.setItem('dengia_reportes', JSON.stringify(reportesGuardados));

                alert("✅ Reporte enviado con éxito. El marcador ha sido añadido al mapa.");
                
                document.getElementById('form-reporte').reset();
                document.getElementById('ubicacion-status').innerText = "O seleccioná un punto en el mapa.";
                
                if(marker && map) map.removeLayer(marker);
                cargarReportes();
            } catch (err) {
                alert("Hubo un problema guardando el reporte de manera local.");
            }
        });
    }
});

window.addEventListener('load', () => {
    initMap();
    setTimeout(() => { if (map) map.invalidateSize(); }, 500);
});

// ESCENCIAL PARA RESPONSIVE: Recalcular tamaño del mapa al girar el celular o cambiar tamaño de ventana
window.addEventListener('resize', () => {
    if (map) {
        map.invalidateSize();
    }
});
