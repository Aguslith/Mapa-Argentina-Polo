var simplemaps_countrymap_mapdata={
  main_settings: {
   //General settings
    width: "responsive", //'700' or 'responsive'
    background_color: "#FFFFFF",
    background_transparent: "yes",
    border_color: "#ffffff",
    
    //State defaults
    state_description: "State description",
    state_color: "#88A4BC",
    state_hover_color: "#3B729F",
    state_url: "",
    border_size: 1.5,
    all_states_inactive: "no",
    all_states_zoomable: "yes",
    
    //Location defaults
    location_description: "Location description",
    location_url: "",
    location_color: "#FF0067",
    location_opacity: 0.8,
    location_hover_opacity: 1,
    location_size: 25,
    location_type: "square",
    location_image_source: "frog.png",
    location_border_color: "#FFFFFF",
    location_border: 2,
    location_hover_border: 2.5,
    all_locations_inactive: "no",
    all_locations_hidden: "no",
    
    //Label defaults
    label_color: "#ffffff",
    label_hover_color: "#ffffff",
    label_size: 16,
    label_font: "Arial",
    label_display: "auto",
    label_scale: "yes",
    hide_labels: "no",
    hide_eastern_labels: "no",
   
    //Zoom settings
    zoom: "yes",
    manual_zoom: "yes",
    back_image: "no",
    initial_back: "no",
    initial_zoom: "-1",
    initial_zoom_solo: "no",
    region_opacity: 1,
    region_hover_opacity: 0.6,
    zoom_out_incrementally: "yes",
    zoom_percentage: 0.99,
    zoom_time: 0.5,
    
    //Popup settings
    popup_color: "white",
    popup_opacity: 0.9,
    popup_shadow: 1,
    popup_corners: 5,
    popup_font: "12px/1.5 Verdana, Arial, Helvetica, sans-serif",
    popup_nocss: "no",
    
    //Advanced settings
    div: "map",
    auto_load: "yes",
    url_new_tab: "no",
    images_directory: "default",
    fade_time: 0.1,
    link_text: "View Website",
    popups: "detect",
    state_image_url: "",
    state_image_position: "",
    location_image_url: ""
  },
  state_specific: {
    ARA: {
      name: "Salta"
    },
    ARB: {
      name: "Buenos Aires"
    },
    ARC: {
      name: "Ciudad de Buenos Aires"
    },
    ARD: {
      name: "San Luis"
    },
    ARE: {
      name: "Entre Ríos"
    },
    ARF: {
      name: "La Rioja",
      color: "#8B0000",
      hover_color: "#8B0000"
    },
    ARG: {
      name: "Santiago del Estero"
    },
    ARH: {
      name: "Chaco"
    },
    ARJ: {
      name: "San Juan"
    },
    ARK: {
      name: "Catamarca"
    },
    ARL: {
      name: "La Pampa"
    },
    ARM: {
      name: "Mendoza"
    },
    ARN: {
      name: "Misiones"
    },
    ARP: {
      name: "Formosa"
    },
    ARQ: {
      name: "Neuquén"
    },
    ARR: {
      name: "Río Negro"
    },
    ARS: {
      name: "Santa Fe"
    },
    ART: {
      name: "Tucumán"
    },
    ARU: {
      name: "Chubut"
    },
    ARV: {
      name: "Tierra del Fuego"
    },
    ARW: {
      name: "Corrientes"
    },
    ARX: {
      name: "Córdoba"
    },
    ARY: {
      name: "Jujuy"
    },
    ARZ: {
      name: "Santa Cruz"
    }
  },
  locations: {
    "0": {
      name: "Buenos Aires",
      lat: "-34.606389",
      lng: "-58.435278"
    }
  },
  labels: {
    ARA: {
      name: "Salta",
      parent_id: "ARA"
    },
    ARB: {
      name: "Buenos Aires",
      parent_id: "ARB"
    },
    ARC: {
      name: "Ciudad de Buenos Aires",
      parent_id: "ARC"
    },
    ARD: {
      name: "San Luis",
      parent_id: "ARD"
    },
    ARE: {
      name: "Entre Ríos",
      parent_id: "ARE"
    },
    ARF: {
      name: "La Rioja",
      parent_id: "ARF",
      color: "#8B0000"
    },
    ARG: {
      name: "Santiago del Estero",
      parent_id: "ARG"
    },
    ARH: {
      name: "Chaco",
      parent_id: "ARH"
    },
    ARJ: {
      name: "San Juan",
      parent_id: "ARJ"
    },
    ARK: {
      name: "Catamarca",
      parent_id: "ARK"
    },
    ARL: {
      name: "La Pampa",
      parent_id: "ARL"
    },
    ARM: {
      name: "Mendoza",
      parent_id: "ARM"
    },
    ARN: {
      name: "Misiones",
      parent_id: "ARN"
    },
    ARP: {
      name: "Formosa",
      parent_id: "ARP"
    },
    ARQ: {
      name: "Neuquén",
      parent_id: "ARQ"
    },
    ARR: {
      name: "Río Negro",
      parent_id: "ARR"
    },
    ARS: {
      name: "Santa Fe",
      parent_id: "ARS"
    },
    ART: {
      name: "Tucumán",
      parent_id: "ART"
    },
    ARU: {
      name: "Chubut",
      parent_id: "ARU"
    },
    ARV: {
      name: "Tierra del Fuego",
      parent_id: "ARV"
    },
    ARW: {
      name: "Corrientes",
      parent_id: "ARW"
    },
    ARX: {
      name: "Córdoba",
      parent_id: "ARX"
    },
    ARY: {
      name: "Jujuy",
      parent_id: "ARY"
    },
    ARZ: {
      name: "Santa Cruz",
      parent_id: "ARZ"
    }
  },
  legend: {
    entries: []
  },
  regions: {}
};