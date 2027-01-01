import { category, realm } from './realm';

export const clasico = realm({
  id: 'clasico', name: 'Clásico', icon: '👑', tagline: 'Un poco de todo', color: '#2b48d8',
  categories: [
    category('Ciencia', '🔬', `
      ¿Cuál es el símbolo químico del oro?|Au|Ag|Or|Go
      ¿Cuál es el planeta más grande del sistema solar?|Júpiter|Saturno|Neptuno|Urano
      ¿Qué gas absorben las plantas durante la fotosíntesis?|Dióxido de carbono|Oxígeno|Nitrógeno|Helio
      ¿Cuántos huesos tiene normalmente un adulto?|206|186|226|306
      ¿Qué partícula tiene carga eléctrica negativa?|El electrón|El protón|El neutrón|El fotón
      ¿Cuál es el órgano más extenso del cuerpo humano?|La piel|El hígado|El cerebro|El intestino
      ¿Quién formuló la teoría de la relatividad general?|Albert Einstein|Isaac Newton|Niels Bohr|Galileo Galilei
      ¿Cuántos corazones tiene un pulpo?|Tres|Uno|Dos|Ocho
      ¿Qué mide la escala de Mohs?|La dureza de los minerales|La fuerza de los sismos|La velocidad del viento|La acidez de un líquido
      ¿Quién ganó un Nobel de Física y otro de Química?|Marie Curie|Rosalind Franklin|Ada Lovelace|Lise Meitner
      ¿Qué células transportan el oxígeno en la sangre?|Los glóbulos rojos|Los glóbulos blancos|Las plaquetas|Las neuronas
      ¿Cuál es el único mamífero capaz de volar activamente?|El murciélago|La ardilla voladora|El colugo|El petauro
    `),
    category('Historia', '🏛️', `
      ¿En qué año llegó Cristóbal Colón a América?|1492|1482|1502|1521
      ¿En qué año cayó el Muro de Berlín?|1989|1979|1985|1991
      ¿Quién fue el primer presidente de Estados Unidos?|George Washington|Thomas Jefferson|Abraham Lincoln|John Adams
      ¿Qué civilización construyó Machu Picchu?|La inca|La maya|La azteca|La olmeca
      ¿En qué año terminó la Segunda Guerra Mundial?|1945|1939|1943|1950
      ¿Quién fue la primera persona en pisar la Luna?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins
      ¿Qué ciudad quedó sepultada por el Vesubio en el año 79?|Pompeya|Cartago|Troya|Esparta
      ¿En qué país comenzó la Revolución Industrial?|Gran Bretaña|Francia|Alemania|Estados Unidos
      ¿Qué muro separaba la Britania romana de las tierras del norte?|El muro de Adriano|La Gran Muralla|El muro de Servio|La muralla de Ávila
      ¿Qué batalla de 1819 selló la independencia de la Nueva Granada?|Boyacá|Ayacucho|Carabobo|Junín
      ¿Qué faraón tenía una tumba casi intacta, hallada en 1922?|Tutankamón|Ramsés II|Keops|Akenatón
      ¿En qué año comenzó la Revolución francesa?|1789|1776|1804|1815
    `),
    category('Geografía', '🌍', `
      ¿Cuál es la capital de Australia?|Canberra|Sídney|Melbourne|Perth
      ¿Cuál es el país más extenso del mundo?|Rusia|Canadá|China|Estados Unidos
      ¿Cuál es el océano más grande?|El Pacífico|El Atlántico|El Índico|El Ártico
      ¿Qué desierto cubre gran parte del norte de África?|El Sahara|El Gobi|El Kalahari|El Atacama
      ¿Cuál es la capital de Canadá?|Ottawa|Toronto|Montreal|Vancouver
      ¿En qué país está el monte Kilimanjaro?|Tanzania|Kenia|Etiopía|Uganda
      ¿Cuál es el país más pequeño del mundo?|Ciudad del Vaticano|Mónaco|San Marino|Nauru
      ¿Qué río atraviesa París?|El Sena|El Rin|El Támesis|El Danubio
      ¿Qué país tiene costas en el Caribe y en el Pacífico?|Colombia|Venezuela|Brasil|Ecuador
      ¿Cuál es la capital de Nueva Zelanda?|Wellington|Auckland|Christchurch|Hamilton
      ¿Entre qué países está el lago Titicaca?|Perú y Bolivia|Chile y Argentina|Ecuador y Perú|Bolivia y Paraguay
      ¿Qué estrecho separa España de Marruecos?|Gibraltar|Bósforo|Magallanes|Ormuz
    `),
    category('Arte y letras', '🎨', `
      ¿Quién pintó «La noche estrellada»?|Vincent van Gogh|Claude Monet|Paul Cézanne|Edvard Munch
      ¿Quién escribió «Cien años de soledad»?|Gabriel García Márquez|Mario Vargas Llosa|Julio Cortázar|Pablo Neruda
      ¿Quién escribió «Don Quijote de la Mancha»?|Miguel de Cervantes|Lope de Vega|Francisco de Quevedo|Garcilaso de la Vega
      ¿En qué museo está «La Gioconda»?|El Louvre|El Prado|Los Uffizi|El MoMA
      ¿Quién pintó el «Guernica»?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco de Goya
      ¿Quién esculpió el «David» que está en Florencia, en la Galería de la Academia?|Miguel Ángel|Donatello|Bernini|Rodin
      ¿Quién escribió «Romeo y Julieta»?|William Shakespeare|Oscar Wilde|Charles Dickens|Christopher Marlowe
      ¿Qué artista colombiano es famoso por sus figuras voluminosas?|Fernando Botero|Alejandro Obregón|Enrique Grau|Omar Rayo
      ¿Quién escribió «1984»?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells
      ¿Quién pintó «Las dos Fridas»?|Frida Kahlo|Diego Rivera|Remedios Varo|Leonora Carrington
      ¿Qué arquitecto proyectó la mayor parte de la Sagrada Familia?|Antoni Gaudí|Le Corbusier|Rafael Moneo|Santiago Calatrava
      ¿Quién escribió «Frankenstein»?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Jane Austen
    `),
    category('Deportes', '⚽', `
      ¿Cuántos jugadores por equipo hay en la cancha en un partido de baloncesto?|5|6|7|11
      ¿Qué selección ganó el Mundial de fútbol masculino de 2022?|Argentina|Francia|Croacia|Brasil
      ¿Cada cuántos años se celebran los Juegos Olímpicos de verano?|4|2|3|5
      ¿Cuántos bolos hay que derribar para hacer un «strike»?|10|9|12|8
      ¿Qué torneo de tenis se juega sobre césped?|Wimbledon|Roland Garros|Abierto de Australia|US Open
      ¿Cuánto mide un maratón, aproximadamente?|42,2 km|40 km|45,5 km|50 km
      ¿De qué país es el atleta Usain Bolt?|Jamaica|Bahamas|Estados Unidos|Trinidad y Tobago
      ¿Qué color de camiseta lleva el líder general del Tour de Francia?|Amarillo|Rosa|Verde|Rojo
      ¿Cuántos puntos vale un «try» en el rugby de quince?|5|3|6|7
      ¿Cuántos anillos tiene el símbolo olímpico?|5|4|6|7
      ¿Quién fue el primer colombiano en ganar el Tour de Francia?|Egan Bernal|Nairo Quintana|Rigoberto Urán|Lucho Herrera
      ¿Cuántos sets hay que ganar en un partido de voleibol?|3|2|4|5
    `),
    category('Entretenimiento', '🎬', `
      ¿Quién dirigió «Titanic» (1997)?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
      ¿Cómo se llama el mago adolescente con una cicatriz en forma de rayo?|Harry Potter|Percy Jackson|Ron Weasley|Merlín
      ¿En qué serie aparece la familia de Homero y Marge?|Los Simpson|Padre de familia|Futurama|Bob's Burgers
      ¿Qué casa tiene como emblema un lobo huargo en «Juego de tronos»?|Stark|Lannister|Targaryen|Baratheon
      ¿Quién canta «Hips Don't Lie» junto a Wyclef Jean?|Shakira|Jennifer Lopez|Beyoncé|Rihanna
      ¿De qué color es la pastilla que toma Neo en «Matrix»?|Roja|Azul|Verde|Blanca
      ¿Qué fontanero es la mascota de Nintendo?|Mario|Sonic|Wario|Crash
      ¿Dónde vive Bob Esponja?|En una piña|En una roca|En una concha|En un ancla
      ¿Qué película de Pixar trata sobre las emociones de Riley?|Intensa-Mente|Soul|Coco|Up
      ¿En qué ciudad transcurre la serie «Friends»?|Nueva York|Los Ángeles|Chicago|Boston
      ¿Qué personaje dice «Yo soy tu padre»?|Darth Vader|Yoda|Han Solo|El Emperador
      ¿Qué fruta aparece en el logo de una famosa marca de computadoras de Cupertino?|Una manzana|Una pera|Una naranja|Una cereza
    `),
  ],
});
