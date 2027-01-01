import { category, realm } from './realm';

export const musicales = realm({
  id: 'musicales', name: 'Musicales', icon: '🎭', tagline: 'De Broadway a la pantalla', color: '#a3123f',
  categories: [
    category('Broadway clásico', '🎟️', `
      ¿Quién compuso la música de «El fantasma de la ópera»?|Andrew Lloyd Webber|Stephen Sondheim|Leonard Bernstein|Richard Rodgers
      ¿En qué obra de Shakespeare se basa «West Side Story»?|Romeo y Julieta|Hamlet|Otelo|Macbeth
      ¿Cómo se llama el lechero de «El violinista en el tejado»?|Tevye|Motel|Lazar|Perchik
      ¿En qué ciudad se ambienta «Cabaret»?|Berlín|París|Viena|Londres
      ¿Qué florista aprende a hablar con refinamiento en «My Fair Lady»?|Eliza Doolittle|Sally Bowles|Nellie Forbush|Maria Rainer
      ¿Qué dos bandas se enfrentan en «West Side Story»?|Jets y Sharks|T-Birds y Scorpions|Socs y Greasers|Warriors y Rogues
      ¿Cómo se llama el club donde trabaja Sally Bowles en «Cabaret»?|Kit Kat Klub|Moulin Rouge|Copacabana|Hot Box
      ¿Qué ocupación tiene Sweeney Todd?|Barbero|Carnicero|Relojero|Sastre
    `),
    category('Siglo XXI', '✨', `
      ¿Quién creó «Hamilton»?|Lin-Manuel Miranda|Jonathan Larson|Jason Robert Brown|Benj Pasek
      ¿De qué color es la piel de Elphaba en «Wicked»?|Verde|Azul|Morada|Gris
      ¿Qué barrio de Nueva York retrata «In the Heights»?|Washington Heights|Harlem|Brooklyn Heights|Queens
      ¿Cómo se llama el protagonista de «Dear Evan Hansen»?|Evan|Connor|Jared|Larry
      ¿Qué mito griego cuenta «Hadestown»?|Orfeo y Eurídice|Teseo y Ariadna|Eros y Psique|Ícaro y Dédalo
      ¿Las esposas de qué rey protagonizan «Six»?|Enrique VIII|Luis XIV|Carlos I|Ricardo III
      ¿A qué país africano viajan los misioneros de «The Book of Mormon»?|Uganda|Kenia|Nigeria|Ghana
      ¿Qué papel interpretó Lin-Manuel Miranda en el estreno de «Hamilton»?|Alexander Hamilton|Aaron Burr|George Washington|Thomas Jefferson
    `),
    category('Cine musical', '🎞️', `
      ¿Quién interpreta a Mia en «La La Land»?|Emma Stone|Anne Hathaway|Amy Adams|Emily Blunt
      ¿Quiénes protagonizan «Grease» (1978)?|John Travolta y Olivia Newton-John|Patrick Swayze y Jennifer Grey|Kevin Bacon y Lori Singer|Gene Kelly y Debbie Reynolds
      ¿En qué ciudad transcurre «Moulin Rouge!» (2001)?|París|Londres|Nueva York|Roma
      ¿Quién interpreta a P. T. Barnum en «El gran showman»?|Hugh Jackman|Zac Efron|Ewan McGregor|Russell Crowe
      ¿Quién protagoniza «Mary Poppins» (1964)?|Julie Andrews|Audrey Hepburn|Judy Garland|Debbie Reynolds
      ¿Qué actor baila con un paraguas en «Cantando bajo la lluvia»?|Gene Kelly|Fred Astaire|Donald O'Connor|Bing Crosby
      ¿Cómo se llama la escuela de «High School Musical»?|East High|West High|Rydell High|McKinley High
      ¿Qué musical ganó el Óscar a mejor película de 2002?|Chicago|Moulin Rouge!|Los productores|Rent
    `),
    category('Canciones', '🎵', `
      ¿De qué musical es «Defying Gravity»?|Wicked|Hamilton|Rent|Frozen
      ¿De qué musical es «Memory»?|Cats|Evita|Annie|Chess
      ¿De qué musical es «Seasons of Love»?|Rent|Hair|Godspell|Pippin
      ¿De qué musical es «I Dreamed a Dream»?|Los miserables|Miss Saigon|Evita|El fantasma de la ópera
      ¿De qué musical es «My Shot»?|Hamilton|In the Heights|Six|Heathers
      ¿De qué musical es «All That Jazz»?|Chicago|Cabaret|Gypsy|Sweet Charity
      ¿De qué musical es «Don't Cry for Me Argentina»?|Evita|Aída|Carmen Jones|Anything Goes
      ¿Qué canción canta Dorothy al comienzo de «El mago de Oz»?|Over the Rainbow|Tomorrow|Moon River|Maybe
    `),
    category('Disney y animados', '🏰', `
      ¿Quién canta «Let It Go» en «Frozen»?|Elsa|Anna|Olaf|Kristoff
      ¿Qué personaje de «La sirenita» canta «Bajo el mar»?|Sebastián|Flounder|Scuttle|Tritón
      ¿Qué dúo canta «Hakuna Matata» con Simba?|Timón y Pumba|Rafiki y Zazu|Nala y Mufasa|Scar y Shenzi
      ¿Quién compuso la música de «La bella y la bestia» (1991)?|Alan Menken|Hans Zimmer|Randy Newman|Elton John
      ¿De qué personaje no se habla en «Encanto»?|Bruno|Félix|Camilo|Agustín
      ¿Qué película de Disney incluye «How Far I'll Go»?|Moana|Brave|Encanto|Enredados
      ¿Quién compuso con Tim Rice las canciones de «El rey león»?|Elton John|Phil Collins|Sting|Billy Joel
      ¿En qué película cantan «Recuérdame»?|Coco|Encanto|Rio|El libro de la vida
    `),
    category('Detrás del telón', '🌟', `
      ¿Qué premios reconocen lo mejor de Broadway?|Los Tony|Los Emmy|Los Grammy|Los Olivier
      ¿Qué premios reconocen lo mejor del teatro de Londres?|Los Olivier|Los Tony|Los Goya|Los César
      ¿En qué ciudad está Broadway?|Nueva York|Chicago|Los Ángeles|Boston
      ¿Cómo se llama la zona de teatros más famosa de Londres?|West End|Camden|Shoreditch|Greenwich
      ¿Con la música de qué grupo se creó «Mamma Mia!»?|ABBA|Queen|Bee Gees|Boney M.
      ¿Con la música de qué banda se creó «We Will Rock You»?|Queen|The Beatles|Kiss|The Who
      ¿Qué escritor es autor de la novela «Los miserables»?|Victor Hugo|Alejandro Dumas|Émile Zola|Gustave Flaubert
      ¿Quién escribió «Rent» y murió justo antes de su estreno?|Jonathan Larson|Howard Ashman|Bob Fosse|Michael Bennett
    `),
  ],
});
