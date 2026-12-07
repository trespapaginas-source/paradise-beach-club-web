/* ============================================================
   CARTA NIGHTIME — transcrita de «Menú PBC Nightime 2.pdf»
   [PENDIENTE: el cliente debe validar nombres y precios antes de publicar]
   ============================================================ */
window.PBC = window.PBC || {};

PBC.carta = {
  categorias: [
    { id: "entradas", es: "Entradas", en: "Starters" },
    { id: "picadas", es: "Picadas", en: "Sharing platters" },
    { id: "platos-fuertes", es: "Platos Fuertes", en: "Main courses" },
    { id: "bebidas", es: "Bebidas", en: "Drinks" },
    { id: "cocteles", es: "Cócteles", en: "Cocktails" },
    { id: "licores", es: "Licores", en: "Spirits" },
    { id: "cervezas", es: "Cervezas", en: "Beers" }
  ],
  productos: [
    /* ---------- Entradas (página 2) ---------- */
    {
      id: "canasta-platano-camarones",
      categoria: "entradas",
      nombre: "Canasta de plátano con camarones al ajillo",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    {
      id: "brochetas-langostino",
      categoria: "entradas",
      nombre: "Brochetas de langostino",
      descripcion: "",
      precio: 55000,
      foto: "",
      duda: ""
    },
    {
      id: "tartar-atun-palmito",
      categoria: "entradas",
      nombre: "Tartar de atún y palmito",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    {
      id: "ceviche-tradicional-mixto",
      categoria: "entradas",
      nombre: "Ceviche tradicional mixto (róbalo y camarón)",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    {
      id: "coctel-camaron",
      categoria: "entradas",
      nombre: "Coctel de camarón",
      descripcion: "",
      precio: 30000,
      foto: "",
      duda: ""
    },
    {
      id: "coctel-autor",
      categoria: "entradas",
      nombre: "Coctel de Autor",
      descripcion: "",
      precio: 33000,
      foto: "",
      duda: ""
    },
    /* ---------- Picadas (página 3) ---------- */
    {
      id: "hueva",
      categoria: "picadas",
      nombre: "Hueva",
      descripcion: "",
      precio: 55000,
      foto: "",
      duda: ""
    },
    {
      id: "chicharron-pescado",
      categoria: "picadas",
      nombre: "Chicharrón de pescado",
      descripcion: "",
      precio: 59000,
      foto: "",
      duda: ""
    },
    {
      id: "camarones-salsa",
      categoria: "picadas",
      nombre: "Camarones en salsa",
      descripcion: "",
      precio: 50000,
      foto: "",
      duda: ""
    },
    {
      id: "criolla-pechuga-salteada",
      categoria: "picadas",
      nombre: "Criolla de Pechuga salteada",
      descripcion: "",
      precio: 50000,
      foto: "",
      duda: ""
    },
    {
      id: "picada-deep-sea",
      categoria: "picadas",
      nombre: "Deep Sea (Pulpo, anillos de calamar, langostinos y chicharrones de pescado)",
      descripcion: "",
      precio: 100000,
      foto: "",
      duda: ""
    },
    {
      id: "oceanica-duo",
      categoria: "picadas",
      nombre: "Oceánica duo (Combinado)",
      descripcion: "",
      precio: 100000,
      foto: "",
      duda: ""
    },
    /* ---------- Página 4 (página propia sin encabezado de categoría) ---------- */
    {
      id: "mix-mini-hamburguesas",
      categoria: "picadas",
      nombre: "Mix de mini Hamburguesas",
      descripcion: "",
      precio: 55000,
      foto: "",
      duda: "Impreso en página propia (página 4) sin encabezado de categoría, entre «Picadas» y «Platos Fuertes»; se clasificó en «Picadas». No confundir con «Mix de Hamburguesas (Pollo/Carne)» de Platos Fuertes ($ 45.000)."
    },
    /* ---------- Platos Fuertes (página 5) ---------- */
    {
      id: "salmon-salsa-pure",
      categoria: "platos-fuertes",
      nombre: "Salmón en salsa y puré",
      descripcion: "",
      precio: 65000,
      foto: "",
      duda: ""
    },
    {
      id: "alitas-mar-caribe",
      categoria: "platos-fuertes",
      nombre: "Alitas Mar Caribe (Salsa picante)",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    {
      id: "fried-fingers-papas",
      categoria: "platos-fuertes",
      nombre: "Fried Fingers con papas fritas (Pollo / Róbalo)",
      descripcion: "",
      precio: 35000,
      foto: "",
      duda: ""
    },
    {
      id: "mix-hamburguesas",
      categoria: "platos-fuertes",
      nombre: "Mix de Hamburguesas (Pollo/Carne)",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    {
      id: "arroz-cremoso-camarones",
      categoria: "platos-fuertes",
      nombre: "Arroz cremoso con Camarones",
      descripcion: "",
      precio: 55000,
      foto: "",
      duda: ""
    },
    {
      id: "pechuga-grill-pure",
      categoria: "platos-fuertes",
      nombre: "Pechuga Grill Salteada con puré de papas",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    {
      id: "salmon-ahumado-papas",
      categoria: "platos-fuertes",
      nombre: "Salmón Ahumado con papas cascos",
      descripcion: "",
      precio: 45000,
      foto: "",
      duda: ""
    },
    /* ---------- Bebidas (página 6) ---------- */
    {
      id: "limonada-natural",
      categoria: "bebidas",
      nombre: "Limonada natural",
      descripcion: "",
      precio: 12000,
      foto: "",
      duda: ""
    },
    {
      id: "limonada-cerezada",
      categoria: "bebidas",
      nombre: "Limonada cerezada",
      descripcion: "",
      precio: 14000,
      foto: "",
      duda: ""
    },
    {
      id: "limonada-coco",
      categoria: "bebidas",
      nombre: "Limonada de coco",
      descripcion: "",
      precio: 17000,
      foto: "",
      duda: ""
    },
    {
      id: "limonada-hierbabuena",
      categoria: "bebidas",
      nombre: "Limonada de Hierbabuena",
      descripcion: "",
      precio: 17000,
      foto: "",
      duda: ""
    },
    {
      id: "gaseosa-500ml",
      categoria: "bebidas",
      nombre: "Gaseosa 500ml",
      descripcion: "",
      precio: 8000,
      foto: "",
      duda: ""
    },
    {
      id: "agua",
      categoria: "bebidas",
      nombre: "Agua",
      descripcion: "",
      precio: 8000,
      foto: "",
      duda: ""
    },
    {
      id: "soda-hatsu",
      categoria: "bebidas",
      nombre: "Soda Hatsu",
      descripcion: "",
      precio: 10000,
      foto: "",
      duda: ""
    },
    /* ---------- Cócteles (página 6) ---------- */
    {
      id: "margarita-tradicional",
      categoria: "cocteles",
      nombre: "Margarita tradicional",
      descripcion: "",
      precio: 30000,
      foto: "",
      duda: ""
    },
    {
      id: "margarita-beso-atardecer",
      categoria: "cocteles",
      nombre: "Margarita beso al atardecer",
      descripcion: "",
      precio: 35000,
      foto: "",
      duda: ""
    },
    {
      id: "daiquiri",
      categoria: "cocteles",
      nombre: "Daiquirí",
      descripcion: "",
      precio: 28000,
      foto: "",
      duda: ""
    },
    {
      id: "moscow-mule",
      categoria: "cocteles",
      nombre: "Moscow Mule",
      descripcion: "",
      precio: 30000,
      foto: "",
      duda: ""
    },
    {
      id: "tequila-sunrise",
      categoria: "cocteles",
      nombre: "Tequila Sunrise",
      descripcion: "",
      precio: 30000,
      foto: "",
      duda: ""
    },
    {
      id: "sex-on-the-beach",
      categoria: "cocteles",
      nombre: "Sex on the beach",
      descripcion: "",
      precio: 32000,
      foto: "",
      duda: ""
    },
    {
      id: "sangria",
      categoria: "cocteles",
      nombre: "Sangría",
      descripcion: "",
      precio: 75000,
      foto: "",
      duda: ""
    },
    /* ---------- Promoción (página 7) ---------- */
    {
      id: "promo-3x2-margaritas-mojitos",
      categoria: "cocteles",
      nombre: "3x2 Margaritas & Mojitos",
      descripcion: "",
      precio: null,
      foto: "",
      duda: "Es una promoción (3x2) impresa en página propia (página 7), sin precio; se clasificó en «Cócteles» porque aplica a margaritas y mojitos."
    },
    /* ---------- Licores (página 8) ---------- */
    {
      id: "old-parr-750ml",
      categoria: "licores",
      nombre: "Old Parr 750ml",
      descripcion: "",
      precio: 250000,
      foto: "",
      duda: ""
    },
    {
      id: "buchannas-750ml",
      categoria: "licores",
      nombre: "Buchana's 750ml",
      descripcion: "",
      precio: 270000,
      foto: "",
      duda: ""
    },
    {
      id: "ron-medellin-750ml",
      categoria: "licores",
      nombre: "Ron medellín 750ml",
      descripcion: "",
      precio: 135000,
      foto: "",
      duda: ""
    },
    {
      id: "ron-medellin-375ml",
      categoria: "licores",
      nombre: "Ron medellín 375ml",
      descripcion: "",
      precio: 70000,
      foto: "",
      duda: ""
    },
    {
      id: "aguardiente-antioqueno-750ml",
      categoria: "licores",
      nombre: "Aguardiente antioqueño 750ml",
      descripcion: "",
      precio: 130000,
      foto: "",
      duda: ""
    },
    {
      id: "aguardiente-antioqueno-375ml",
      categoria: "licores",
      nombre: "Aguardiente antioqueño 375ml",
      descripcion: "",
      precio: 75000,
      foto: "",
      duda: ""
    },
    {
      id: "vino-tinto",
      categoria: "licores",
      nombre: "Vino Tinto",
      descripcion: "",
      precio: 65000,
      foto: "",
      duda: ""
    },
    /* ---------- Cervezas (página 8) ---------- */
    {
      id: "aguila",
      categoria: "cervezas",
      nombre: "Aguila",
      descripcion: "",
      precio: 8000,
      foto: "",
      duda: ""
    },
    {
      id: "aguila-light",
      categoria: "cervezas",
      nombre: "Aguila light",
      descripcion: "",
      precio: 8000,
      foto: "",
      duda: ""
    },
    {
      id: "club-colombia",
      categoria: "cervezas",
      nombre: "Club Colombia",
      descripcion: "",
      precio: 10000,
      foto: "",
      duda: ""
    },
    {
      id: "corona",
      categoria: "cervezas",
      nombre: "Corona",
      descripcion: "",
      precio: 14000,
      foto: "",
      duda: ""
    },
    {
      id: "heineken",
      categoria: "cervezas",
      nombre: "Heineken",
      descripcion: "",
      precio: 11000,
      foto: "",
      duda: ""
    },
    {
      id: "stella-artois",
      categoria: "cervezas",
      nombre: "Stella Artois",
      descripcion: "",
      precio: 14000,
      foto: "",
      duda: ""
    },
    {
      id: "costenita",
      categoria: "cervezas",
      nombre: "Costeñita",
      descripcion: "",
      precio: 7500,
      foto: "",
      duda: ""
    },
    {
      id: "smirnoff",
      categoria: "cervezas",
      nombre: "Smirnoff",
      descripcion: "",
      precio: 18000,
      foto: "",
      duda: ""
    }
  ]
};
