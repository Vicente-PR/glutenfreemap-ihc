// Catálogo estático. Se carga como script clásico para funcionar al abrir el HTML desde disco.
// Los IDs son estables y se guardan en localStorage. Véase README.md antes de editar.
// pointSource identifica un punto publicado. Sin él, la posición del prototipo es referencial.
// offer distingue cocina declarada, carta declarada, opciones y descripción de terceros.
// price es un ejemplo puntual de carta en CLP. rating guarda plataforma y enlace a la cifra.
// budget guarda extremos, referencia de consumo y fuente del gasto aproximado.
// Si falta una coordenada individual, el mapa agrupa el local por comuna.
function gastoGlutenMap(min, max, reference, label, url) {
  return { min, max, reference, label, url };
}

function puntoOsm(type, id, label = 'OpenStreetMap · ubicación del local') {
  return { label, url: 'https://www.openstreetmap.org/' + type + '/' + id };
}

const puntosComunalesGlutenMap = {
  'Santiago Centro': [-33.445222, -70.657366],
  'Providencia': [-33.431447, -70.609332],
  'Las Condes': [-33.416101, -70.534092],
  'Ñuñoa': [-33.456761, -70.597859],
  'Vitacura': [-33.390521, -70.572412],
  'Huechuraba': [-33.374213, -70.636742],
  'La Reina': [-33.441127, -70.534059],
  'Peñalolén': [-33.471926, -70.562781]
};

const catalogoGlutenMap = {
  reviewed: '2026-11-09',
  venues: [
    {
      id: 'quimey', name: 'Quimey Fusion & Gluten Free', category: 'restaurant',
      categoryLabel: 'Restaurante', commune: 'Providencia',
      address: 'Guardia Vieja 450, Providencia, Santiago, Chile',
      lat: -33.4263779, lng: -70.6089636, emoji: '🍣', offer: 'kitchen',
      pointSource: puntoOsm('node', 1239170092),
      food: ['Sushi', 'Platos caseros', 'Pastelería'],
      menu: 'El sitio oficial describe sushi, platos caseros y repostería en su oferta.',
      preparation: 'El local menciona la contaminación cruzada al presentar su cocina. La página no detalla el protocolo aplicado.',
      website: 'https://www.quimeysushi.cl/', phone: '+56224619936',
      source: { label: 'Quimey · sitio oficial', url: 'https://www.quimeysushi.cl/' },
      budget: gastoGlutenMap(10000, 20000, 'Rango por persona publicado para Guardia Vieja 450', 'Restaurant Guru', 'https://restaurantguru.com/QUIMEY-SUSHI-FUSION-and-GLUTEN-FREE-Providencia'),
      rating: {
        value: 4.7, label: 'Google, reproducida por Restaurant Guru',
        url: 'https://restaurantguru.com/QUIMEY-SUSHI-FUSION-and-GLUTEN-FREE-Providencia'
      }
    },
    {
      id: 'baritalia', name: 'Bar Italia', category: 'restaurant',
      categoryLabel: 'Restaurante', commune: 'Providencia',
      address: 'Av. Italia 1423, Providencia, Santiago, Chile',
      lat: -33.4476394, lng: -70.6248668, emoji: '🍝', offer: 'kitchen',
      pointSource: { label: 'Mapa enlazado por Bar Italia', url: 'https://maps.app.goo.gl/BHVGxfJm9KyMHprD9' },
      food: ['Cocina italiana', 'Cocina peruana'],
      menu: 'El local presenta una carta que combina cocina italiana y peruana.',
      preparation: 'El sitio oficial describe un ambiente libre de contaminación cruzada. La página no detalla el protocolo aplicado.',
      website: 'https://baritalia.cl/', whatsapp: 'https://wa.me/56932305385',
      source: { label: 'Bar Italia · sitio oficial', url: 'https://baritalia.cl/' },
      budget: gastoGlutenMap(15000, 25000, 'Rango por persona publicado para Av. Italia 1423', 'Restaurant Guru', 'https://restaurantguru.com/Bar-Italia-Santiago'),
      rating: {
        value: 3.8, label: 'Tripadvisor',
        url: 'https://www.tripadvisor.co.uk/Restaurant_Review-g294305-d4593380-Reviews-Bar_Italia-Santiago_Santiago_Metropolitan_Region.html'
      }
    },
    {
      id: 'comarca', name: 'La Comarca Celíaca', category: 'restaurant',
      categoryLabel: 'Restaurante', commune: 'Santiago Centro',
      address: 'Concha y Toro 41, Santiago, Chile',
      lat: -33.4456465, lng: -70.6655676, emoji: '🍔', offer: 'menu',
      pointSource: puntoOsm('node', 5008531422, 'OpenStreetMap · dirección Concha y Toro 41'),
      food: ['Completos', 'Sándwiches', 'Pastelería'],
      menu: 'En su sitio aparecen el completo italiano vegano, el churrasco italiano con papas y el pie de limón.',
      price: { value: 4800, product: 'Completo italiano vegano' },
      budget: gastoGlutenMap(4800, 10990, 'Un plato de referencia, entre el completo italiano vegano y el churrasco italiano con papas', 'Carta de La Comarca', 'https://www.lacomarcaceliaca.cl/'),
      website: 'https://www.lacomarcaceliaca.cl/', phone: '+56964875760',
      source: { label: 'La Comarca Celíaca · carta oficial', url: 'https://www.lacomarcaceliaca.cl/' }
    },
    {
      id: 'puria', name: 'Püria Coffee & Brunch', category: 'cafe',
      categoryLabel: 'Cafetería', commune: 'Las Condes',
      address: 'Av. Las Condes 12751, local 6, Las Condes, Santiago, Chile',
      lat: -33.389, lng: -70.509, emoji: '🥑', offer: 'options',
      food: ['Brunch', 'Tostones', 'Café'],
      menu: 'La cafetería describe casi toda su carta como sin gluten. Publica tostones, ensaladas y dulces veganos. Consulta qué preparaciones corresponden a esa descripción.',
      price: { value: 7900, product: 'Dúo palta-huevo' },
      budget: gastoGlutenMap(7900, 11500, 'Una opción de brunch, entre el dúo palta-huevo y el pastrami benedictino. Consulta los ingredientes', 'Carta de Püria', 'https://www.puriacoffee.com/'),
      website: 'https://www.puriacoffee.com/',
      source: { label: 'Püria · sitio oficial', url: 'https://www.puriacoffee.com/' }
    },
    {
      id: 'megusta', name: 'Me Gusta Cafetería', category: 'cafe',
      categoryLabel: 'Cafetería', commune: 'Santiago Centro',
      address: 'Argomedo 56, Santiago, Chile',
      lat: -33.4492013, lng: -70.6326522, emoji: '☕', offer: 'options',
      pointSource: puntoOsm('node', 13609632832),
      food: ['Café', 'Brunch', 'Almuerzos'],
      menu: 'Santiago Turismo describe una carta con opciones sin gluten y menciona el servicio de brunch y almuerzo.',
      source: { label: 'Santiago Turismo · Me Gusta Cafetería', url: 'https://www.santiagoturismo.cl/es/me-gusta-cafeteria/' }
    },
    {
      id: 'area', name: 'Área Café', category: 'cafe',
      categoryLabel: 'Cafetería', commune: 'Santiago Centro',
      address: 'Miraflores 419, Santiago, Chile',
      lat: -33.4375735, lng: -70.6455787, emoji: '🥐', offer: 'options',
      pointSource: puntoOsm('node', 13276425601),
      instagram: 'https://www.instagram.com/area.stgo/',
      food: ['Café', 'Tostadas', 'Repostería'],
      menu: 'Santiago Turismo informa que el café ofrece productos con y sin gluten. La fuente no identifica cuáles de las tostadas o piezas de repostería son sin gluten.',
      source: { label: 'Santiago Turismo · Área Café', url: 'https://www.santiagoturismo.cl/es/area-cafe/' }
    },
    {
      id: 'mezcla', name: 'Mezcla Cafetería', category: 'cafe',
      categoryLabel: 'Cafetería', commune: 'Providencia',
      address: 'Bellavista 0290, Providencia, Santiago, Chile',
      lat: -33.4332584, lng: -70.6311266, emoji: '🧁', offer: 'options',
      pointSource: puntoOsm('way', 185121678, 'OpenStreetMap · edificio de Bellavista 0290'),
      food: ['Pastelería', 'Café', 'Galletas'],
      menu: 'La carta identifica una galleta vegana, un brownie y algunos queques como preparaciones sin gluten.',
      price: { value: 2300, product: 'Galleta vegana sin gluten' },
      budget: gastoGlutenMap(2300, 4400, 'Una porción dulce, entre la galleta vegana y el brookie sin gluten', 'Carta de Mezcla', 'https://mezclacafeteria.cl/carta/'),
      website: 'https://mezclacafeteria.cl/carta/', phone: '+56951895802',
      source: { label: 'Mezcla Cafetería · carta oficial', url: 'https://mezclacafeteria.cl/carta/' }
    },
    {
      id: 'gatanegra', name: 'Gata Negra Pizza y Pan', category: 'bakery',
      categoryLabel: 'Cafetería y panadería', commune: 'Providencia',
      address: 'Ramón Carnicer 83, Providencia, Santiago, Chile',
      lat: -33.4407838, lng: -70.6326833, emoji: '🍕', offer: 'reported',
      pointSource: { label: 'The Best Coffee Shops Chile · ubicación publicada', url: 'https://www.thebestcoffeeshopschile.cl/the-best/gata-negra/' },
      instagram: 'https://www.instagram.com/gatanegra_scl/',
      food: ['Pizzas', 'Pan artesanal', 'Café'],
      menu: 'El reportaje describe panes artesanales, pizzas, pastelería y café, con preparaciones vegetales y sin gluten.',
      source: {
        label: 'Paula / La Tercera · reportaje del 17/06/2026',
        url: 'https://www.latercera.com/paula/noticia/datos-paula-donde-comer-sin-gluten-en-santiago/'
      }
    },
    {
      id: 'crumbless', name: 'Crumbless Gluten Free Bakery', category: 'bakery',
      categoryLabel: 'Pastelería', commune: 'Providencia',
      address: 'Condell 1145, local 2, Providencia, Santiago, Chile',
      lat: -33.4503, lng: -70.6187, emoji: '🍰', offer: 'reported',
      food: ['Pastelería', 'Panadería'],
      menu: 'FreeFromFinder describe una pastelería dedicada a preparaciones sin gluten. La oferta se muestra como referencia de una guía especializada.',
      budget: gastoGlutenMap(5000, 10000, 'Rango por persona publicado para Condell 1145', 'Restaurant Guru', 'https://es.restaurantguru.com/Crumbless-Gluten-Free-Bakery-Providencia'),
      source: { label: 'FreeFromFinder · guía de Santiago', url: 'https://freefromfinder.com/cl/santiago/gluten-free' },
      addressSource: {
        label: 'La Celíaca · directorio de Santiago',
        url: 'https://www.laceliaca.cl/lugares/chile/regi%C3%B3n-metropolitana-santiago'
      }
    },
    {
      id: 'picando', name: 'Picando Arepas', category: 'restaurant', categoryLabel: 'Restaurante',
      commune: 'Providencia', address: 'Cirujano Guzmán 89, Providencia, Santiago, Chile',
      lat: -33.4271163, lng: -70.6183797, pointSource: puntoOsm('node', 12514829001),
      emoji: '🫓', offer: 'reported', food: ['Arepas', 'Comida venezolana'],
      menu: 'FreeFromFinder identifica arepas sin gluten. La carta oficial incluye rellenos como pollo, palta y queso.',
      website: 'https://www.picandoarepas.cl/',
      source: { label: 'FreeFromFinder · Picando Arepas', url: 'https://freefromfinder.com/cl/santiago/gluten-free' },
      addressSource: { label: 'Dirección oficial de Picando', url: 'https://www.picandoarepas.cl/local' },
      budget: gastoGlutenMap(10990, 10990, 'Una arepa Irlandesa', 'Carta de Picando', 'https://www.picandoarepas.cl/pedir')
    },
    {
      id: 'guff', name: 'Guff Sushi', category: 'restaurant', categoryLabel: 'Restaurante',
      commune: 'Las Condes', address: 'Nueva Las Condes 12251, local 66, Las Condes, Santiago, Chile',
      emoji: '🍣', offer: 'reported', food: ['Sushi', 'Rolls'],
      menu: 'El reportaje de Paula describe una carta de sushi sin gluten. La carta a domicilio incluye rolls calientes y California.',
      instagram: 'https://www.instagram.com/guffsushicl/',
      source: { label: 'Paula / La Tercera · Guff Sushi', url: 'https://www.latercera.com/paula/noticia/datos-paula-donde-comer-sin-gluten-en-santiago/' },
      budget: gastoGlutenMap(7390, 10390, 'Un roll, entre California Kyuuri y Ebi Crispy. Precios de carta a domicilio', 'Carta de Guff Sushi en Rappi', 'https://www.rappi.cl/restaurantes/900103726-guffsushi')
    },
    {
      id: 'gustos', name: 'Gusto’s Keto & Gluten Free', category: 'restaurant', categoryLabel: 'Pizzería y bistró',
      commune: 'Las Condes', address: 'Av. Apoquindo 7110, Las Condes, Santiago, Chile',
      emoji: '🍕', offer: 'reported', food: ['Pizza', 'Panadería', 'Pastelería'],
      menu: 'FreeFromFinder describe pizzas, panes y pasteles sin gluten en esta dirección.',
      source: { label: 'FreeFromFinder · Gusto’s', url: 'https://freefromfinder.com/cl/santiago/gustos-keto-health-gluten-free' },
      budget: gastoGlutenMap(10900, 10900, 'Una pizza individual sin gluten, precio a domicilio', 'Carta de Gusto’s en Uber Eats', 'https://www.ubereats.com/cl/store/gustos-bistro-keto/c21Ze10_XXuzrJUqxbaUCQ')
    },
    {
      id: 'sapiens', name: 'Sapiens', category: 'restaurant', categoryLabel: 'Restaurante vegetal',
      commune: 'Providencia', address: 'Av. Italia 1206, Providencia, Santiago, Chile',
      lat: -33.4456494, lng: -70.6249073, pointSource: puntoOsm('node', 6325397634),
      emoji: '🥗', offer: 'options', food: ['Cocina vegetal', 'Hamburguesas', 'Ensaladas'],
      menu: 'El sitio anuncia opciones sin gluten en una carta vegetal. La carta a domicilio distingue una sección sin gluten.',
      preparation: 'La carta a domicilio indica que las preparaciones de la sección sin gluten pueden contener trazas.',
      website: 'https://sapiensrestaurant.cl/', whatsapp: 'https://wa.me/56932549685',
      source: { label: 'Sapiens · sitio oficial', url: 'https://sapiensrestaurant.cl/' },
      addressSource: { label: 'Carta a domicilio de Sapiens', url: 'https://www.sapiensdelivery.cl/pedir' }
    },
    {
      id: 'elarbol', name: 'El Árbol Restaurant', category: 'restaurant', categoryLabel: 'Restaurante vegetariano',
      commune: 'Providencia', address: 'Huelén 74, Providencia, Santiago, Chile',
      lat: -33.4315981, lng: -70.6228646, pointSource: puntoOsm('node', 4436288495),
      emoji: '🥗', offer: 'reported', food: ['Cocina vegetariana', 'Pizza', 'Ramen'],
      menu: 'FreeFromFinder menciona opciones como pizza y ramen sin gluten en una oferta mixta. Consulta qué preparaciones están disponibles.',
      source: { label: 'FreeFromFinder · El Árbol', url: 'https://freefromfinder.com/cl/santiago/gluten-free' },
      addressSource: { label: 'Dirección publicada en Tripadvisor', url: 'https://www.tripadvisor.es/Restaurant_Review-g294305-d2312051-Reviews-El_Arbol_Restaurant-Santiago_Santiago_Metropolitan_Region.html' }
    },
    {
      id: 'estro', name: 'Estró Santiago', category: 'restaurant', categoryLabel: 'Restaurante',
      commune: 'Las Condes', address: 'El Alcalde 15, Las Condes, Santiago, Chile',
      lat: -33.4160996, lng: -70.5952085, pointSource: puntoOsm('node', 13298258690),
      emoji: '🍽️', offer: 'reported', food: ['Cocina chilena contemporánea'],
      menu: 'FreeFromFinder reporta platos señalados sin gluten. El hotel describe una carta de cocina chilena contemporánea.',
      website: 'https://www.ritzcarlton.com/es/hotels/sclrz-the-ritz-carlton-santiago/dining/',
      source: { label: 'FreeFromFinder · Estró', url: 'https://freefromfinder.com/cl/santiago/estro-santiago' },
      addressSource: { label: 'The Ritz-Carlton Santiago · dirección', url: 'https://www.ritzcarlton.com/es/hotels/sclrz-the-ritz-carlton-santiago/overview/' }
    },
    {
      id: 'verdesazon', name: 'Verde Sazón', category: 'restaurant', categoryLabel: 'Restaurante vegetariano',
      commune: 'Providencia', address: 'Miguel Claro 1873, Providencia, Santiago, Chile',
      lat: -33.446186, lng: -70.6169827, pointSource: puntoOsm('node', 5869242885),
      emoji: '🥑', offer: 'options', food: ['Cocina vegetariana', 'Platos vegetales'],
      menu: 'Su carta marca preparaciones sin gluten dentro de una oferta vegetariana y vegana.',
      preparation: 'La carta advierte que los platos marcados pueden contener trazas.',
      website: 'https://delivery.verdesazon.cl/',
      source: { label: 'Carta de Verde Sazón', url: 'https://verde-sazon.ola.click/' },
      addressSource: { label: 'Verde Sazón · página de pedidos', url: 'https://delivery.verdesazon.cl/' }
    },
    {
      id: 'familia', name: 'Familia Gluten Free', category: 'cafe', categoryLabel: 'Cafetería y cocina',
      commune: 'Huechuraba', address: 'Av. Pedro Fontova 6651, local 17, Huechuraba, Santiago, Chile',
      emoji: '🥧', offer: 'menu', food: ['Sándwiches', 'Empanadas', 'Pastelería'],
      menu: 'El sitio presenta una carta libre de gluten con sándwiches, empanadas y pastelería.',
      website: 'https://www.familiaglutenfree.cl/',
      source: { label: 'Familia Gluten Free · sitio oficial', url: 'https://www.familiaglutenfree.cl/' },
      addressSource: { label: 'Dirección en publicaciones de Familia Gluten Free', url: 'https://www.findglocal.com/CL/Santiago/1570188239971150/Familia-gluten-free' },
      budget: gastoGlutenMap(9990, 9990, 'Un Barros Luco con papas rústicas', 'Carta de Familia Gluten Free', 'https://www.familiaglutenfree.cl/')
    },
    {
      id: 'rutawaffle', name: 'La Ruta del Waffle', category: 'cafe', categoryLabel: 'Cafetería y waffles',
      commune: 'Santiago Centro', address: 'Av. Libertador Bernardo O’Higgins 363, local 1, Santiago, Chile',
      emoji: '🧇', offer: 'reported', food: ['Waffles', 'Bebidas calientes'],
      menu: 'Paula describe waffles dulces y salados. La carta a domicilio identifica alternativas con masa sin gluten.',
      instagram: 'https://www.instagram.com/larutadelwaffle/',
      source: { label: 'Paula / La Tercera · La Ruta del Waffle', url: 'https://www.latercera.com/paula/noticia/datos-paula-donde-comer-sin-gluten-en-santiago/' },
      budget: gastoGlutenMap(10900, 10990, 'Un waffle proteico vegetariano o uno dulce con masa vegana. Precios a domicilio', 'Carta de La Ruta del Waffle en Rappi', 'https://www.rappi.cl/restaurantes/900016452-la-ruta-del-waffle')
    },
    {
      id: 'vop', name: 'VOP Café Bistró', category: 'cafe', categoryLabel: 'Cafetería orgánica',
      commune: 'Las Condes', address: 'Augusto Leguía Norte 224, local 3, Las Condes, Santiago, Chile',
      lat: -33.4134414, lng: -70.5979146,
      pointSource: puntoOsm('way', 257636416, 'OpenStreetMap · edificio de Augusto Leguía Norte 224'),
      emoji: '☕', offer: 'reported', food: ['Café', 'Almuerzos', 'Repostería'],
      menu: 'FreeFromFinder describe opciones de pan, lasaña y postres sin gluten en una cocina compartida.',
      website: 'https://vop.cl/carta/',
      source: { label: 'FreeFromFinder · VOP Cafetería', url: 'https://freefromfinder.com/cl/santiago/gluten-free' },
      addressSource: { label: '800.cl · VOP Café Bistró', url: 'https://www.800.cl/?id=1097&id_Ficha=4312' }
    },
    {
      id: 'k2', name: 'K2 Café', category: 'cafe', categoryLabel: 'Cafetería',
      commune: 'Vitacura', address: 'Av. Presidente Kennedy 6800, local 101-A, Vitacura, Santiago, Chile',
      emoji: '☕', offer: 'reported', food: ['Café', 'Postres'],
      menu: 'FreeFromFinder recoge reportes de opciones sin gluten. La guía no identifica una cocina dedicada.',
      instagram: 'https://www.instagram.com/k2.cafe/',
      source: { label: 'FreeFromFinder · K2 Café', url: 'https://freefromfinder.com/cl/santiago/gluten-free' },
      addressSource: { label: 'Dirección publicada en Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294305-d24973821-Reviews-K2_Cafe-Santiago_Santiago_Metropolitan_Region.html' }
    },
    {
      id: 'turquesa', name: 'Casa Turquesa', category: 'cafe', categoryLabel: 'Cafetería y brunch',
      commune: 'Ñuñoa', address: 'Av. Ortúzar 250, Ñuñoa, Santiago, Chile',
      lat: -33.4519085, lng: -70.5840826, pointSource: puntoOsm('way', 1132376122, 'OpenStreetMap · edificio de Av. Ortúzar 250'),
      emoji: '☕', offer: 'options', food: ['Café de especialidad', 'Brunch', 'Repostería'],
      menu: 'Su carta distingue productos sin gluten. También publica opciones de brunch y café de especialidad.',
      website: 'https://casaturquesa.cl/',
      source: { label: 'Casa Turquesa · menú oficial', url: 'https://casaturquesa.cl/menu' }
    },
    {
      id: 'atrio', name: 'Atrio Café Emporio', category: 'cafe', categoryLabel: 'Cafetería',
      commune: 'La Reina', address: 'Santa Rita 1153, La Reina, Santiago, Chile',
      lat: -33.4435467, lng: -70.5594187, emoji: '☕', offer: 'reported', food: ['Café'],
      menu: 'El directorio La Celíaca incluye Atrio Café Emporio como un lugar con oferta sin gluten. Consulta su carta antes de ir.',
      source: { label: 'La Celíaca · directorio de Santiago', url: 'https://www.laceliaca.cl/lugares/chile/regi%C3%B3n-metropolitana-santiago' },
      pointSource: puntoOsm('node', 12291001426)
    },
    {
      id: 'panart', name: 'Panart', category: 'bakery', categoryLabel: 'Panadería y pastelería',
      commune: 'Ñuñoa', address: 'Presidente José Batlle y Ordóñez 3545, Ñuñoa, Santiago, Chile',
      lat: -33.448104, lng: -70.592638, pointSource: puntoOsm('way', 1122194762),
      emoji: '🥐', offer: 'menu', food: ['Panadería', 'Pasteles', 'Empanadas'],
      menu: 'La página oficial presenta panadería, pastelería y cafetería sin gluten, con productos dulces y salados.',
      website: 'https://www.panart.cl/',
      source: { label: 'Panart · sitio oficial', url: 'https://www.panart.cl/' }
    },
    {
      id: 'saboresalegrar', name: 'Sabores para Alegrar', category: 'bakery', categoryLabel: 'Panadería · retiro con pedido',
      commune: 'Ñuñoa', address: 'Totoral 4980, casa I, Ñuñoa, Santiago, Chile',
      emoji: '🥟', offer: 'menu', food: ['Panadería', 'Empanadas', 'Pizzas'],
      menu: 'La tienda publica productos sin gluten para despacho o retiro agendado. El punto corresponde al retiro de pedidos.',
      website: 'https://www.saboresparaalegrar.cl/',
      source: { label: 'Sabores para Alegrar · tienda y retiro', url: 'https://delivery.saboresparaalegrar.cl/pedir' }
    },
    {
      id: 'elpueblo', name: 'Productos El Pueblo', category: 'bakery', categoryLabel: 'Panadería',
      commune: 'Santiago Centro', address: 'Portugal 1566, Santiago, Chile',
      emoji: '🍞', offer: 'menu', food: ['Panes', 'Galletas', 'Panadería'],
      menu: 'La panadería se especializa en alimentos sin gluten. El sitio ofrece productos de panadería y otros alimentos.',
      website: 'https://www.productoselpueblo.cl/',
      source: { label: 'Productos El Pueblo · sitio oficial', url: 'https://www.productoselpueblo.cl/' }
    },
    {
      id: 'wenger', name: 'Wenger Haus · Tomás Moro', category: 'bakery', categoryLabel: 'Pastelería y cafetería',
      commune: 'Las Condes', address: 'Av. Tomás Moro 1749, Las Condes, Santiago, Chile',
      emoji: '🍰', offer: 'options', food: ['Pastelería', 'Galletas', 'Café'],
      menu: 'La pastelería distingue opciones sin gluten dentro de su oferta. La carta a domicilio incluye cocadas etiquetadas sin gluten.',
      website: 'https://www.wengerhaus.cl/pasteleria-y-cafeteria-tomas-moro/',
      source: { label: 'Wenger Haus · Tomás Moro', url: 'https://www.wengerhaus.cl/pasteleria-y-cafeteria-tomas-moro/' },
      budget: gastoGlutenMap(4000, 4000, 'Una bolsa de cocadas sin gluten (100 g), precio a domicilio', 'Carta de Wenger Haus en Rappi', 'https://www.rappi.cl/restaurantes/900108285-wenger-haus-cafeteria')
    },
    {
      id: 'thani', name: 'Thani · Quilín', category: 'bakery', categoryLabel: 'Panadería y pastelería',
      commune: 'Peñalolén', address: 'Av. Quilín 5305, Peñalolén, Santiago, Chile',
      emoji: '🍞', offer: 'options', food: ['Panes', 'Empanadas', 'Pastelería'],
      menu: 'El sitio lista empanadas, alfajores y otros productos rotulados sin gluten en la tienda de Quilín.',
      website: 'https://www.thani.cl/shop/panaderia/', whatsapp: 'https://wa.me/56978927694',
      source: { label: 'Thani · panadería oficial', url: 'https://www.thani.cl/shop/panaderia/' },
      budget: gastoGlutenMap(8424, 8424, 'Un Pan Molde Thani, precio a domicilio', 'Carta de Thani en Uber Eats', 'https://www.ubereats.com/cl/store/thani-pasteleria-gluten-free/mWbSbNOFU9yIvzIntAIZJg')
    },
    {
      id: 'gout', name: 'Gout Gluten Free', category: 'bakery', categoryLabel: 'Pastelería y café',
      commune: 'Vitacura', address: 'Av. Alonso de Córdova 4098, Vitacura, Santiago, Chile',
      emoji: '🍰', offer: 'reported', food: ['Pastelería', 'Empanadas', 'Café'],
      menu: 'La carta a domicilio identifica el local como Gout Gluten Free y lista medialunas, empanadas y pasteles.',
      source: { label: 'Gout Gluten Free · carta en Uber Eats', url: 'https://www.ubereats.com/cl-en/store/gout-gluten-free/YFwhnNihUpufV4j3jO6zpQ' },
      budget: gastoGlutenMap(3700, 8800, 'Una empanada de carne o un minipastel de limón. Precios a domicilio', 'Carta de Gout en Uber Eats', 'https://www.ubereats.com/cl-en/store/gout-gluten-free/YFwhnNihUpufV4j3jO6zpQ')
    },
    {
      id: 'laceleste', name: 'Pastelería La Celeste', category: 'bakery', categoryLabel: 'Pastelería',
      commune: 'Vitacura', address: 'Gerónimo de Alderete 1380, Vitacura, Santiago, Chile',
      emoji: '🎂', offer: 'menu', food: ['Tortas', 'Postres', 'Pastelería'],
      menu: 'La página oficial se presenta como pastelería artesanal sin gluten y publica tortas y postres.',
      website: 'https://pastelerialaceleste.cl/', phone: '+56229051591',
      source: { label: 'Pastelería La Celeste · sitio oficial', url: 'https://pastelerialaceleste.cl/' }
    },
    {
      id: 'violeta', name: 'Violeta Patisserie', category: 'bakery', categoryLabel: 'Pastelería · retiro con pedido',
      commune: 'La Reina', address: 'Lynch Sur 870, La Reina, Santiago, Chile',
      emoji: '🥖', offer: 'menu', food: ['Panes', 'Brioche', 'Pastelería'],
      menu: 'La tienda se especializa en pastelería y panadería sin gluten y publica el punto de retiro en su planta.',
      website: 'https://violetapatisserie.cl/',
      source: { label: 'Violeta Patisserie · sitio oficial', url: 'https://violetapatisserie.cl/' },
      budget: gastoGlutenMap(5000, 5500, 'Un paquete de cuatro panes brioche o de cinco panes para completos', 'Catálogo de pan de Violeta', 'https://violetapatisserie.cl/categoria-producto/pan/')
    }
  ]
};
