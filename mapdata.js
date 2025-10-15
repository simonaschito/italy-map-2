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
    all_states_zoomable: "no",
    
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
    manual_zoom: "no",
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
    IT21: {
      name: "Piedmont",
      description: "Turin, Alba, Asti, Novara, Cuneo"
    },
    IT23: {
      name: "Aosta Valley",
      description: "Aosta, Courmayeur, Saint-Vincent, Cogne"
    },
    IT25: {
      name: "Lombardy",
      description: "Milan, Bergamo, Brescia, Como, Mantua"
    },
    IT32: {
      name: "Trentino-Alto Adige",
      description: "Trento, Bolzano, Merano, Rovereto, Bressanone"
    },
    IT34: {
      name: "Veneto",
      description: "Venice, Verona, Padua, Vicenza, Treviso"
    },
    IT36: {
      name: "Friuli Venezia Giulia",
      description: "Trieste, Udine, Pordenone, Gorizia"
    },
    IT42: {
      name: "Liguria",
      description: "Genoa, La Spezia, Sanremo, Portofino, Cinque Terre"
    },
    IT45: {
      name: "Emilia-Romagna",
      description: "Bologna, Parma, Modena, Ferrara, Ravenna, Rimini"
    },
    IT52: {
      name: "Tuscany",
      description: "Florence, Pisa, Siena, Lucca, Arezzo, Livorno"
    },
    IT55: {
      name: "Umbria",
      description: "Perugia, Assisi, Spoleto, Orvieto, Gubbio"
    },
    IT57: {
      name: "Marche",
      description: "Ancona, Urbino, Ascoli Piceno, Macerata, Loreto"
    },
    IT62: {
      name: "Lazio",
      description: "Rome, Viterbo, Tivoli, Latina, Frosinone"
    },
    IT65: {
      name: "Abruzzo",
      description: "L’Aquila, Pescara, Chieti, Teramo, Sulmona"
    },
    IT67: {
      name: "Molise",
      description: "Campobasso, Isernia, Termoli"
    },
    IT72: {
      name: "Campania",
      description: "Naples, Salerno, Caserta, Benevento, Sorrento, Amalfi, Positano"
    },
    IT75: {
      name: "Puglia",
      description: "Bari, Lecce, Brindisi, Taranto, Trani, Ostuni, Alberobello, Polignano a Mare",
      url: "https://www.mypugliaplanner.online/"
    },
    IT77: {
      name: "Basilicata",
      description: "Potenza, Matera, Maratea"
    },
    IT78: {
      name: "Calabria",
      description: "Catanzaro, Reggio Calabria, Cosenza, Tropea, Scilla"
    },
    IT82: {
      name: "Sicily",
      description: "Palermo, Catania, Taormina, Syracuse, Agrigento, Cefalù"
    },
    IT88: {
      name: "Sardegna",
      description: "Cagliari, Alghero, Sassari, Olbia, Oristano, Costa Smeralda"
    }
  },
  locations: {},
  labels: {
    "0": {
      name: "Piedmont",
      parent_id: "IT21",
      x: 220.4,
      y: 222
    },
    "1": {
      name: "Aosta Valley",
      parent_id: "IT23",
      x: 189,
      y: 163.1
    },
    "2": {
      name: "Lombardy",
      parent_id: "IT25",
      x: 337.1,
      y: 165.2
    },
    "3": {
      name: "Trentino-Alto Adige",
      parent_id: "IT32",
      x: 421.4,
      y: 104.7
    },
    "4": {
      name: "Veneto",
      parent_id: "IT34",
      x: 443.1,
      y: 185.8
    },
    "5": {
      name: "Friuli Venezia Giulia",
      parent_id: "IT36",
      x: 522.6,
      y: 123.5
    },
    "6": {
      name: "Liguria",
      parent_id: "IT42",
      x: 223.2,
      y: 306
    },
    "7": {
      name: "Emilia-Romagna",
      parent_id: "IT45",
      x: 403.4,
      y: 260.8
    },
    "8": {
      name: "Tuscany",
      parent_id: "IT52",
      x: 423.9,
      y: 350.7
    },
    "9": {
      name: "Umbria",
      parent_id: "IT55",
      x: 492.6,
      y: 388.1
    },
    "10": {
      name: "Marche",
      parent_id: "IT57",
      x: 543.5,
      y: 366.9
    },
    "11": {
      name: "Lazio",
      parent_id: "IT62",
      x: 500.4,
      y: 461.2
    },
    "12": {
      name: "Abruzzo",
      parent_id: "IT65",
      x: 578,
      y: 451
    },
    "13": {
      name: "Molise",
      parent_id: "IT67",
      x: 620,
      y: 496
    },
    "14": {
      name: "Campania",
      parent_id: "IT72",
      x: 628.9,
      y: 539.9
    },
    "15": {
      name: "Puglia",
      parent_id: "IT75",
      x: 671.6,
      y: 501.2
    },
    "16": {
      name: "Basilicata",
      parent_id: "IT77",
      x: 711.3,
      y: 587
    },
    "17": {
      name: "Calabria",
      parent_id: "IT78",
      x: 734.4,
      y: 677.1
    },
    "18": {
      name: "Sicily",
      parent_id: "IT82",
      x: 611.6,
      y: 804.8
    },
    "19": {
      name: "Sardegna",
      parent_id: "IT88",
      x: 294.7,
      y: 582.7
    },
    IT21: {
      name: "Piedmont",
      parent_id: "IT21",
      x: 220.4,
      y: 222
    },
    IT23: {
      name: "Valle d'Aosta",
      parent_id: "IT23",
      x: 189,
      y: 163.1
    },
    IT25: {
      name: "Lombardy",
      parent_id: "IT25",
      x: 337.1,
      y: 165.2
    },
    IT32: {
      name: "Trentino-Alto Adige",
      parent_id: "IT32",
      x: 421.4,
      y: 104.7
    },
    IT34: {
      name: "Veneto",
      parent_id: "IT34",
      x: 443.1,
      y: 185.8
    },
    IT36: {
      name: "Friuli Venezia Giulia",
      parent_id: "IT36",
      x: 522.6,
      y: 123.5
    },
    IT42: {
      name: "Liguria",
      parent_id: "IT42",
      x: 223.2,
      y: 306
    },
    IT45: {
      name: "Emilia-Romagna",
      parent_id: "IT45",
      x: 403.4,
      y: 260.8
    },
    IT52: {
      name: "Tuscany",
      parent_id: "IT52",
      x: 423.9,
      y: 350.7
    },
    IT55: {
      name: "Umbria",
      parent_id: "IT55",
      x: 492.6,
      y: 388.1
    },
    IT57: {
      name: "Marche",
      parent_id: "IT57",
      x: 543.5,
      y: 366.9
    },
    IT62: {
      name: "Lazio",
      parent_id: "IT62",
      x: 500.4,
      y: 461.2
    },
    IT65: {
      name: "Abruzzo",
      parent_id: "IT65",
      x: 578,
      y: 451
    },
    IT67: {
      name: "Molise",
      parent_id: "IT67",
      x: 620,
      y: 496
    },
    IT72: {
      name: "Campania",
      parent_id: "IT72",
      x: 628.9,
      y: 539.9
    },
    IT75: {
      name: "Puglia",
      parent_id: "IT75",
      x: 671.6,
      y: 501.2
    },
    IT77: {
      name: "Basilicata",
      parent_id: "IT77",
      x: 711.3,
      y: 587
    },
    IT78: {
      name: "Calabria",
      parent_id: "IT78",
      x: 734.4,
      y: 677.1
    },
    IT82: {
      name: "Sicilia",
      parent_id: "IT82",
      x: 611.6,
      y: 804.8
    },
    IT88: {
      name: "Sardegna",
      parent_id: "IT88",
      x: 294.7,
      y: 582.7
    }
  },
  legend: {
    entries: []
  },
  regions: {}
};