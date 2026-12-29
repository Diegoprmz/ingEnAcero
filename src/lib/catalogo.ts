export type Producto = {
  id: string;
  nombre: string;
  descripcion: string;
  /** Ruta de la foto dentro de /public, por ejemplo "/fotos/fregadero.jpg". */
  foto?: string;
};

export type Categoria = { nombre: string; productos: Producto[] };

export const catalogo: Categoria[] = [
  {
    nombre: "Cocinas y Restaurantes",
    productos: [
      { id: "mesa-de-trabajo", nombre: "Mesa de trabajo industrial", descripcion: "Con entrepaño inferior, reforzada y sin salpicadero" },
      { id: "fregadero", nombre: "Fregadero industrial", descripcion: "Doble tarja profunda con escurridor" },
      { id: "estanteria", nombre: "Estantería de almacenamiento", descripcion: "Cuatro niveles de repisas lisas" },
      { id: "campana", nombre: "Campana de extracción", descripcion: "Con filtros, de tipo mural, sobre estufa" },
      { id: "carro-de-servicio", nombre: "Carro de servicio", descripcion: "Dos o tres niveles, con ruedas" },
      { id: "estufa", nombre: "Estufa industrial", descripcion: "Quemadores de alta potencia, plancha y horno" },
      { id: "mesa-fria", nombre: "Mesa fría para preparación", descripcion: "Con tabla de corte integrada y puertas refrigeradas" },
      { id: "buffet-caliente", nombre: "Barra de buffet caliente (baño María)", descripcion: "Con varios insertos para alimentos y cubierta protectora" },
      { id: "buffet-fria", nombre: "Barra de buffet fría", descripcion: "Con espacio para bandejas con hielo o sistema de frío" },
    ],
  },
  {
    nombre: "Salud y Laboratorios",
    productos: [
      { id: "mesa-quirurgica", nombre: "Mesa quirúrgica o clínica", descripcion: "Lisa, con ruedas y fácil de limpiar" },
      { id: "gabinete-medico", nombre: "Gabinete de instrumental médico", descripcion: "Con puertas de cristal y varios entrepaños" },
      { id: "lavamanos-quirurgico", nombre: "Lavamanos quirúrgico", descripcion: "Grande, con grifo de accionamiento sin manos (pedal o sensor)" },
      { id: "mesa-laboratorio", nombre: "Mesa de laboratorio", descripcion: "Con tarja integrada" },
    ],
  },
  {
    nombre: "Almacenamiento y Uso General",
    productos: [
      { id: "anaquel-marimba", nombre: "Anaquel tipo marimba", descripcion: "Con varillas para permitir la circulación de aire" },
      { id: "repisa-mural", nombre: "Repisa mural", descripcion: "Lisa, de un solo nivel, fijada a la pared" },
      { id: "trompo-pastor", nombre: "Trompo para tacos al pastor", descripcion: "Vertical, con su sistema de cocción y charola inferior" },
      { id: "cesto-pedal", nombre: "Cesto de basura con pedal", descripcion: "De diseño cilíndrico, con tapa y pedal" },
    ],
  },
  {
    nombre: "Hogar y Diseño Residencial",
    productos: [
      { id: "estante-cocina", nombre: "Estante de pared para cocina", descripcion: "Con dos niveles, para utensilios o decoración" },
      { id: "banco-isla", nombre: "Banco de cocina o isla", descripcion: "Asiento y estructura en acero inoxidable" },
      { id: "escalera-barandales", nombre: "Escalera con barandales", descripcion: "Peldaños y barandales pulidos" },
      { id: "escalera-caracol", nombre: "Escalera de caracol", descripcion: "Completamente en acero" },
      { id: "barandales", nombre: "Barandales para balcón o escalera", descripcion: "Diseño minimalista con postes y barras horizontales" },
      { id: "calistenia", nombre: "Equipo para calistenia", descripcion: "Estación de barras paralelas y dominadas" },
      { id: "tubos-apoyo", nombre: "Tubos de apoyo para tercera edad", descripcion: "Barras de sujeción para baño o regadera" },
      { id: "canceles", nombre: "Canceles de baño", descripcion: "Estructura en acero con paneles de cristal templado" },
      { id: "forro-paredes", nombre: "Forro de paredes para cocina", descripcion: "Paneles lisos de acero que cubren una sección de pared" },
    ],
  },
  {
    nombre: "Carnicerías y Procesamiento",
    productos: [
      { id: "ganchos-rieles", nombre: "Ganchos y rieles para carne", descripcion: "Sistema aéreo con ganchos para colgar piezas grandes" },
      { id: "cuarto-frio", nombre: "Cámara refrigerada o cuarto frío", descripcion: "Con estanterías internas de acero y puerta" },
      { id: "mesa-deshuesado", nombre: "Mesa de deshuesado o corte", descripcion: "Con tabla de polietileno y estructura de acero" },
    ],
  },
  {
    nombre: "Vitrinas y Exhibición Comercial",
    productos: [
      { id: "vitrina-expositora", nombre: "Vitrina expositora (refrigerada o caliente)", descripcion: "Con puertas traseras y estantes, para exhibir alimentos" },
      { id: "vitrina-curva", nombre: "Vitrina con cristal curvo", descripcion: "Ideal para pastelerías o heladerías" },
    ],
  },
  {
    nombre: "Equipos de Cocina Industrial",
    productos: [
      { id: "congelador", nombre: "Congelador vertical", descripcion: "Gran capacidad con múltiples puertas" },
      { id: "freidora", nombre: "Freidora de piso", descripcion: "Con una o dos tinas, sistema de drenaje y cestas" },
      { id: "plancha", nombre: "Plancha", descripcion: "Gran superficie, ideal para hamburguesas o tortillas" },
      { id: "asador", nombre: "Asador", descripcion: "De gran tamaño, con parrillas y recolector de grasa" },
      { id: "horno-conveccion", nombre: "Horno de convección", descripcion: "Con varias bandejas, para panadería o grandes volúmenes" },
      { id: "marmita", nombre: "Marmita (olla de vapor)", descripcion: "Para cocción a gran escala, con sistema de volcado" },
    ],
  },
];

export const buscarProducto = (id: string | null) =>
  catalogo.flatMap((c) => c.productos).find((p) => p.id === id);
