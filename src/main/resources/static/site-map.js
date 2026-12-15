/* ========================================================
   UNESCO Heritage Sites - In-Page Map Initializer
   ======================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const mapElement = document.getElementById("site-map");
    if (!mapElement) return;

    const lat = parseFloat(mapElement.getAttribute("data-lat"));
    const lng = parseFloat(mapElement.getAttribute("data-lng"));
    const name = mapElement.getAttribute("data-name") || "UNESCO Heritage Site";
    const location = mapElement.getAttribute("data-location") || "India";
    const slug = mapElement.getAttribute("data-slug") || "";

    if (isNaN(lat) || isNaN(lng)) {
        console.warn("Invalid coordinates provided for site-map:", lat, lng);
        return;
    }

    // Initialize Leaflet Map
    const map = L.map("site-map", {
        center: [lat, lng],
        zoom: 13,
        scrollWheelZoom: false, // Prevents accidental scrolling when browsing page
        zoomControl: true
    });

    // Base Layers: OpenStreetMap and Satellite Imagery
    const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    // Add Layer Control
    const baseMaps = {
        "🗺️ Street Map": osmLayer,
        "🛰️ Satellite View": satelliteLayer
    };
    L.control.layers(baseMaps, null, { position: "topright" }).addTo(map);

    // Custom Icon with Heritage Red Color
    const heritageIcon = L.divIcon({
        className: "custom-leaflet-marker",
        html: `
            <div style="
                background: #8B0000;
                color: white;
                width: 32px;
                height: 32px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 3px 10px rgba(0,0,0,0.35);
                border: 2px solid #ffffff;
            ">
                <span style="transform: rotate(45deg); font-size: 15px;">🏛️</span>
            </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
    });

    // Add Marker
    const marker = L.marker([lat, lng], { icon: heritageIcon }).addTo(map);

    // Popup Content
    const popupContent = `
        <div class="custom-map-popup">
            <h4>${name}</h4>
            <p><strong>📍 Location:</strong> ${location}<br>
               <strong>🌐 Coordinates:</strong> ${lat.toFixed(4)}°, ${lng.toFixed(4)}°</p>
            <div style="margin-top: 6px;">
                <a href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" target="_blank" style="color: #8B0000; text-decoration: underline;">
                    Get Directions ➔
                </a>
            </div>
        </div>
    `;

    marker.bindPopup(popupContent).openPopup();

    // Auto-refresh layout when tab or accordion becomes active
    setTimeout(function () {
        map.invalidateSize();
    }, 400);

    window.addEventListener("resize", function () {
        map.invalidateSize();
    });
});
