import { category, realm } from './realm';

export const cine = realm({
  id: 'cine', name: 'Cine y series', icon: '🍿', tagline: 'Sagas, series y Óscar', color: '#0b6671',
  categories: [
    category('Grandes sagas', '💫', `
      ¿Quién destruyó la primera Estrella de la Muerte?|Luke Skywalker|Han Solo|Leia Organa|Obi-Wan Kenobi
      ¿Dónde debe destruirse el Anillo Único?|En el Monte del Destino|En Rivendel|En Minas Tirith|En Moria
      ¿En qué casa de Hogwarts está Harry Potter?|Gryffindor|Slytherin|Ravenclaw|Hufflepuff
      ¿De qué distrito es Katniss Everdeen?|12|11|1|13
      ¿De qué planeta es originario Chewbacca?|Kashyyyk|Tatooine|Endor|Hoth
      ¿Qué actor interpretó a Gandalf?|Ian McKellen|Christopher Lee|Michael Gambon|Patrick Stewart
      ¿Qué auto sirve de máquina del tiempo en «Volver al futuro»?|DeLorean|Mustang|Corvette|Camaro
      ¿Cómo se llama el parque que abre John Hammond?|Jurassic Park|Westworld|Dino World|Isla Nublada Park
    `),
    category('Series', '📺', `
      ¿Qué materia enseña Walter White en «Breaking Bad»?|Química|Física|Matemáticas|Biología
      ¿Cómo se llama el mundo oscuro de «Stranger Things»?|El Mundo del Revés|La Zona Negra|El Limbo|La Dimensión Espejo
      ¿Qué empresa de papel aparece en «The Office» (EE. UU.)?|Dunder Mifflin|Initech|Pied Piper|Vandelay
      ¿Cómo se llama la cafetería de «Friends»?|Central Perk|Monk's|MacLaren's|Café Nervosa
      ¿De qué material es el trono de «Juego de tronos»?|Hierro|Oro|Piedra|Hueso
      ¿De qué país es la serie «El juego del calamar»?|Corea del Sur|Japón|China|Tailandia
      ¿En qué serie los ladrones usan nombres de ciudades?|La casa de papel|Élite|Narcos|Vis a vis
      ¿Qué profesión tiene el protagonista de «Dr. House»?|Médico|Abogado|Detective|Psicólogo
    `),
    category('Animación', '🖍️', `
      ¿Cómo se llama el vaquero de «Toy Story»?|Woody|Buzz|Rex|Slinky
      ¿Qué tipo de pez es Nemo?|Pez payaso|Pez globo|Pez cirujano|Pez betta
      ¿Qué especie es Shrek?|Ogro|Troll|Gigante|Duende
      ¿Con qué hace volar Carl su casa en «Up»?|Globos|Cohetes|Alas|Un dragón
      ¿Qué animal es Remy en «Ratatouille»?|Una rata|Un ratón|Un hámster|Una ardilla
      ¿Cómo se llama el dragón de Hipo?|Chimuelo|Mushu|Elliot|Spyro
      ¿Cuál fue el primer largometraje animado de Disney?|Blancanieves|Pinocho|Bambi|Cenicienta
      ¿Cuál es la fruta favorita de los Minions?|Bananas|Manzanas|Piñas|Limones
    `),
    category('Terror y suspenso', '🔪', `
      ¿Quién dirigió «Psicosis» (1960)?|Alfred Hitchcock|Stanley Kubrick|Roman Polanski|John Carpenter
      ¿Cómo se llama el payaso de «It»?|Pennywise|Art|Krusty|Jigsaw
      ¿Qué asesino ataca en los sueños?|Freddy Krueger|Jason Voorhees|Michael Myers|Ghostface
      ¿En qué hotel transcurre «El resplandor»?|Overlook|Bates|Cortez|Budapest
      ¿Quién interpreta a Hannibal Lecter en «El silencio de los inocentes»?|Anthony Hopkins|Jack Nicholson|Gary Oldman|Brian Cox
      ¿Cómo se llama el muñeco diabólico de «Child's Play»?|Chucky|Billy|Slappy|Brahms
      ¿Quién dirigió «¡Huye!» («Get Out»)?|Jordan Peele|Ari Aster|James Wan|M. Night Shyamalan
      ¿Cuántos días de vida quedan tras ver la cinta de «El aro»?|Siete|Tres|Cinco|Diez
    `),
    category('Óscar y directores', '🏅', `
      ¿Qué película surcoreana ganó el Óscar a mejor película?|Parásitos|Oldboy|Minari|Burning
      ¿Quién dirigió «Pulp Fiction»?|Quentin Tarantino|Martin Scorsese|Guy Ritchie|David Fincher
      ¿Quién dirigió «Oppenheimer»?|Christopher Nolan|Denis Villeneuve|Ridley Scott|Sam Mendes
      ¿Por qué película ganó Leonardo DiCaprio su Óscar?|El renacido|Titanic|El lobo de Wall Street|El aviador
      ¿Quién dirigió «La lista de Schindler»?|Steven Spielberg|Roman Polanski|Oliver Stone|Clint Eastwood
      ¿Qué director mexicano ganó el Óscar por «La forma del agua»?|Guillermo del Toro|Alfonso Cuarón|Alejandro G. Iñárritu|Carlos Reygadas
      ¿Quién dirigió «El padrino»?|Francis Ford Coppola|Martin Scorsese|Brian De Palma|Sergio Leone
      ¿Quién dirigió «Barbie» (2023)?|Greta Gerwig|Sofia Coppola|Emerald Fennell|Patty Jenkins
    `),
    category('Personajes y frases', '💬', `
      ¿De qué película es «Hasta la vista, baby»?|Terminator 2|Depredador|Duro de matar|RoboCop
      ¿Quién dice «Mi tesoro» en «El Señor de los Anillos»?|Gollum|Frodo|Sauron|Saruman
      ¿Cómo se llama el pirata que interpreta Johnny Depp?|Jack Sparrow|Will Turner|Barbanegra|Davy Jones
      ¿Qué número tiene el agente James Bond?|007|006|700|001
      ¿Qué personaje dice «¿Por qué tan serio?»?|El Joker|Bane|Dos Caras|El Pingüino
      ¿Qué sombrero y arma caracterizan a Indiana Jones?|Fedora y látigo|Boina y pistola|Casco y espada|Copa y bastón
      Según Forrest Gump, la vida es como una caja de…|Chocolates|Sorpresas|Galletas|Lápices
      ¿Cuál es la primera regla del Club de la pelea?|No hablar del club|No rendirse|No usar camisa|No faltar
    `),
  ],
});
