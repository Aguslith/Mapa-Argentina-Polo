// Initialize Map
// Center roughly on Argentina. Zoom level will be adjusted by fitBounds.
const map = L.map("map", {
  center: [-40, -64],
  zoom: 4,
  zoomControl: false, // We'll add it elsewhere or let user scroll
  attributionControl: false,
});

let gl_geojsonLayer; // country layer
let gl_laRiojaLayer; // departments layer
let gl_isDrillDown = false;

// Neon/Dark Styles
// Theme Management
const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Check LocalStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  body.classList.add("light-theme");
  themeToggleBtn.innerText = "☀️";
}

// styles factory to get current theme colors
function getStyles() {
  const isLight = body.classList.contains("light-theme");
  if (isLight) {
    return {
      default: {
        color: "#0066cc",
        weight: 1,
        opacity: 1,
        fillColor: "#ffffff",
        fillOpacity: 0.6,
      },
      highlight: {
        weight: 3,
        color: "#d63384",
        fillColor: "#ffffff",
        fillOpacity: 0.8,
        dashArray: "",
      },
      laRioja: {
        color: "#d63384", // Pinkish for light mode La Rioja
        weight: 2,
        fillColor: "#ffffff",
        fillOpacity: 0.8,
      },
    };
  } else {
    // Dark / Neon Defaults
    return {
      default: {
        color: "#286188ff",
        weight: 2,
        opacity: 1,
        fillColor: "#3f4147ff",
        fillOpacity: 0.7,
      },
      highlight: {
        weight: 3,
        color: "#66d9ef",
        fillColor: "rgba(51, 51, 51, 1)",
        fillOpacity: 0.9,
        dashArray: "",
      },
      laRioja: {
        color: "#b10000ff",
        weight: 2,
        fillColor: "rgba(51, 51, 51, 1)",
        fillOpacity: 0.7,
      },
    };
  }
}

let currentStyles = getStyles();

// Neon/Dark Styles (Variables replaced by getters)
const defaultStyle = (feature) => currentStyles.default;

const highlightStyle = currentStyles.highlight; // This needs to be dynamic in reset/highlight

// Theme Toggle Action
themeToggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-theme");
  const isLight = body.classList.contains("light-theme");
  themeToggleBtn.innerText = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");

  // Refresh Styles
  currentStyles = getStyles();

  // Re-apply styles to GeoJSON
  if (gl_geojsonLayer) {
    gl_geojsonLayer.setStyle((feature) => {
      // Preserver La Rioja special style if needed, but for general update:
      if (feature.properties.name === "La Rioja") {
        return currentStyles.laRioja;
      }
      return currentStyles.default;
    });
  }
});

// ... style definitions replaced by dynamic logic ...

// Load National Map
fetch("ar.json")
  .then((response) => response.json())
  .then((data) => {
    // Add GeoJSON layer
    gl_geojsonLayer = L.geoJson(data, {
      style: function (feature) {
        // Check if it's La Rioja (ID: ARF) to give it special initial styling if desired
        if (feature.properties.id === "ARF") {
          return currentStyles.laRioja;
        }
        return currentStyles.default;
      },
      onEachFeature: onEachFeature,
    }).addTo(map);

    // Fit map to Argentina bounds
    map.fitBounds(gl_geojsonLayer.getBounds());
  })
  .catch((err) => {
    console.error("Error loading ar.json:", err);
    document.getElementById("panel-content").innerHTML =
      "<p style='color:red;'>Error cargando el mapa. Asegúrate de ejecutar esto en un servidor local (http-server, live server) para evitar bloqueos de CORS.</p>";
  });

function onEachFeature(feature, layer) {
  // Tooltip
  // Mapdata.js integration: Use the ID to find the name if possible, or use feature.properties.name
  let name = feature.properties.name;
  const id = feature.properties.id;

  // Check mapdata.js for overriding name or settings (optional)
  if (simplemaps_countrymap_mapdata.state_specific[id]) {
    // name = simplemaps_countrymap_mapdata.state_specific[id].name; // Use if needed
  }

  layer.bindTooltip(name, {
    permanent: false,
    direction: "center",
    className: "custom-tooltip",
  });

  layer.on({
    mouseover: highlightFeature,
    mouseout: resetHighlight,
    click: zoomToFeature,
  });
}

function highlightFeature(e) {
  if (gl_isDrillDown) return; // Don't highlight national provinces if we are drilled down

  const layer = e.target;

  layer.setStyle(currentStyles.highlight);

  if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
    layer.bringToFront();
  }
}

function resetHighlight(e) {
  if (gl_isDrillDown) return;
  const layer = e.target;
  // Check if it's La Rioja to keep its special style
  if (layer.feature.properties.name === "La Rioja") {
    gl_geojsonLayer.resetStyle(e.target); // Reset style handles "default" or whatever was initialized
    layer.setStyle(currentStyles.laRioja);
  } else {
    layer.setStyle(currentStyles.default);
  }
}

function zoomToFeature(e) {
  const layer = e.target;
  // const feature = layer.feature;
  const id = layer.feature.properties.id;
  const name = layer.feature.properties.name;

  // Update Panel
  updateInfoPanel(name, id);

  // If click on La Rioja (ARF), Drill Down
  if (id === "ARF") {
    drillDownLaRioja(layer);
  } else {
    // Just fit bounds for other provinces (optional, maybe just highlight)
    // map.fitBounds(layer.getBounds()); // Optional: zooms to province
  }
}

function updateInfoPanel(name, id) {
  const titleEl = document.getElementById("panel-title");
  const contentEl = document.getElementById("panel-content");

  titleEl.innerText = name;

  // Get deputies
  let deputies = DEPUTIES_DATA[id] || [];

  if (deputies.length === 0) {
    contentEl.innerHTML =
      "<p>No hay información de diputados para esta provincia.</p>";
    return;
  }

  let html = "<h2>Diputados Nacionales</h2><ul class='deputy-list'>";

  deputies.forEach((dep) => {
    if (typeof dep === "string") {
      html += `<li class='deputy-item'>${dep}</li>`;
    } else {
      html += `<li class='deputy-item'><strong>${dep.name}</strong><br><small>${dep.party}</small></li>`;
    }
  });

  html += "</ul>";
  contentEl.innerHTML = html;
}

// ------ Drill Down Logic ------

function drillDownLaRioja(layer) {
  if (gl_isDrillDown) return; // Already drilled down

  gl_isDrillDown = true;

  // Zoom to La Rioja
  map.fitBounds(layer.getBounds());

  // Hide National Map Opacity or Remove?
  // Let's fade it out to focus attention
  gl_geojsonLayer.setStyle({ opacity: 0.1, fillOpacity: 0.1 });

  // Show Back Button
  document.getElementById("back-button").style.display = "block";

  // Fetch La Rioja Departments
  // Using an official API or a known raw github gist for departments
  // URL: https://infra.datos.gob.ar/catalog/modernizacion/dataset/7/distribution/7.3/download/departamentos.json
  // Filtering for La Rioja (provincia_id: "46") might be needed if the file is huge (it is national).
  // Alternative: A specific geojson for La Rioja.
  // Let's use a dynamic filter on the national departments file or a constrained query.
  // Since we can't easily query the huge file in browser without downloading 20MB+,
  // I will use a GeoRef API call which gives exactly what we need.

  const georefUrl =
    "https://apis.datos.gob.ar/georef/api/departamentos?provincia=La%20Rioja&aplanar=true&formato=json&max=100";

  fetch(georefUrl)
    .then((res) => res.json())
    .then((data) => {
      // GeoRef returns a custom JSON structure, we need to convert it to GeoJSON or it might *be* GeoJSON if format=geojson?
      // Let's try format=geojson in valid GeoRef API.
      // Correct API: https://apis.datos.gob.ar/georef/api/departamentos?provincia=50&formato=json (50 is Mendoza? No, La Rioja is 46)
      // Actually let's use the `geojson` parameter.
    })
    .catch((e) => console.error(e));

  // Trying clearer URL that returns GeoJSON directly
  const geoJsonUrl =
    "https://apis.datos.gob.ar/georef/api/departamentos?provincia=46&formato=geojson&max=50";

  fetch(geoJsonUrl)
    .then((res) => res.json())
    .then((geojsonData) => {
      if (gl_laRiojaLayer) map.removeLayer(gl_laRiojaLayer);

      gl_laRiojaLayer = L.geoJson(geojsonData, {
        style: {
          color: "#00ffcc", // neon cyan for departments
          weight: 1,
          fillColor: "#004d40",
          fillOpacity: 0.6,
        },
        onEachFeature: onEachDepartment,
      }).addTo(map);
    })
    .catch((err) => {
      console.error("Could not fetch departments", err);
      document.getElementById("panel-content").innerHTML +=
        "<br><small style='color:red'>Error cargando departamentos.</small>";
    });
}

function onEachDepartment(feature, layer) {
  const name = feature.properties.nombre; // GeoRef standard
  layer.bindTooltip(name, { direction: "center", className: "custom-tooltip" });

  layer.on("click", (e) => {
    L.DomEvent.stopPropagation(e); // Prevent click bubbling to province
    document.getElementById("panel-title").innerText = "Depto: " + name;

    // Get deputies from global object
    const deputies = LA_RIOJA_DEPARTMENTS_DATA[name] || [
      "Sin datos disponibles",
    ];

    const contentEl = document.getElementById("panel-content");
    let html = "<h2>Diputados Departamentales</h2><ul class='deputy-list'>";

    deputies.forEach((dep) => {
      if (typeof dep === "string") {
        html += `<li class='deputy-item'>${dep}</li>`;
      } else {
        const imgHtml = dep.image
          ? `<img src='${dep.image}' class='deputy-image' alt='${dep.name}'>`
          : "";
        html += `<li class='deputy-item'>${imgHtml}<div><strong>${dep.name}</strong><br><small>${dep.party}</small></div></li>`;
      }
    });

    html += "</ul>";
    contentEl.innerHTML = html;
  });

  layer.on("mouseover", (e) => {
    // Check if the layer supports setStyle (Markers do not)
    if (e.target.setStyle) {
      e.target.setStyle({ weight: 3, color: "#fff", fillOpacity: 0.9 });
    }
  });

  layer.on("mouseout", (e) => {
    if (gl_laRiojaLayer && gl_laRiojaLayer.resetStyle && e.target.setStyle) {
      gl_laRiojaLayer.resetStyle(e.target);
    }
  });
}

// Back Button Logic
document.getElementById("back-button").addEventListener("click", () => {
  gl_isDrillDown = false;
  document.getElementById("back-button").style.display = "none";

  // Remove Dept Layer
  if (gl_laRiojaLayer) map.removeLayer(gl_laRiojaLayer);

  // Restore National Map Style
  gl_geojsonLayer.eachLayer((layer) => {
    gl_geojsonLayer.resetStyle(layer);
    // re-apply special arf style
    const name = layer.feature.properties.name;
    if (name === "La Rioja") {
      layer.setStyle(currentStyles.laRioja); // Apply special style
    }
  });

  // Zoom out
  map.fitBounds(gl_geojsonLayer.getBounds());

  // Reset Panel
  document.getElementById("panel-title").innerText = "Argentina";
  document.getElementById("panel-content").innerHTML =
    "<p>Selecciona una provincia para ver sus diputados.</p>";
});
