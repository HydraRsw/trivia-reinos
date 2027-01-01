import { category, realm } from './realm';

export const musica = realm({
  id: 'musica', name: 'Música', icon: '🎧', tagline: 'Pop, rock, latino y K-pop', color: '#14693b',
  categories: [
    category('Pop', '🎤', `
      ¿Quién es conocido como el Rey del Pop?|Michael Jackson|Prince|Elvis Presley|Justin Timberlake
      ¿Quién canta «Bad Romance»?|Lady Gaga|Katy Perry|Madonna|Kesha
      ¿Qué álbum de Taylor Swift lleva por título su año de nacimiento?|1989|22|1991|1987
      ¿Quién canta «Rolling in the Deep»?|Adele|Amy Winehouse|Duffy|Sia
      ¿Quién canta «Blinding Lights»?|The Weeknd|Bruno Mars|Drake|Post Malone
      ¿Quién canta «bad guy»?|Billie Eilish|Dua Lipa|Ariana Grande|Lorde
      ¿De qué grupo formó parte Beyoncé?|Destiny's Child|TLC|Spice Girls|En Vogue
      ¿Quién canta «Shape of You»?|Ed Sheeran|Sam Smith|Shawn Mendes|Harry Styles
    `),
    category('Rock', '🎸', `
      ¿De qué banda es «Bohemian Rhapsody»?|Queen|Led Zeppelin|The Who|Deep Purple
      ¿De qué ciudad eran The Beatles?|Liverpool|Londres|Mánchester|Birmingham
      ¿Quién era el cantante de Nirvana?|Kurt Cobain|Dave Grohl|Eddie Vedder|Chris Cornell
      ¿De qué banda es «Stairway to Heaven»?|Led Zeppelin|Pink Floyd|Black Sabbath|The Doors
      ¿De qué banda es «The Dark Side of the Moon»?|Pink Floyd|Genesis|Yes|King Crimson
      ¿Quién es el guitarrista con uniforme escolar de AC/DC?|Angus Young|Malcolm Young|Slash|Brian May
      ¿De qué país es la banda Soda Stereo?|Argentina|México|Chile|España
      ¿De qué banda es «Smells Like Teen Spirit»?|Nirvana|Pearl Jam|Soundgarden|Green Day
    `),
    category('Latina', '💃', `
      ¿De qué ciudad colombiana es Shakira?|Barranquilla|Medellín|Cali|Cartagena
      ¿Quién canta «La camisa negra»?|Juanes|Carlos Vives|Maluma|Fonseca
      ¿Quién canta «Despacito» junto a Daddy Yankee?|Luis Fonsi|Ricky Martin|Chayanne|Enrique Iglesias
      ¿De qué país es Bad Bunny?|Puerto Rico|Colombia|República Dominicana|Panamá
      ¿Quién era conocida como la Reina de la Salsa?|Celia Cruz|La Lupe|Gloria Estefan|Olga Tañón
      ¿Qué género es típico de Valledupar?|El vallenato|La cumbia|El joropo|La champeta
      ¿Quién canta «La bicicleta» con Shakira?|Carlos Vives|Juanes|J Balvin|Maluma
      ¿Quién era la Reina del Tex-Mex?|Selena Quintanilla|Ana Bárbara|Jenni Rivera|Thalía
    `),
    category('K-pop', '🫰', `
      ¿Cuántos integrantes tiene BTS?|Siete|Cinco|Seis|Nueve
      ¿Quién lanzó «Gangnam Style»?|PSY|Rain|G-Dragon|Taeyang
      ¿Cuántas integrantes tiene BLACKPINK?|Cuatro|Tres|Cinco|Seis
      ¿De qué grupo es «Dynamite»?|BTS|EXO|SEVENTEEN|Stray Kids
      ¿Cómo se llama el fandom de BTS?|ARMY|BLINK|ONCE|STAY
      ¿De qué país es Lisa, de BLACKPINK?|Tailandia|Corea del Sur|Japón|Australia
      ¿Cómo se llama el fandom de TWICE?|ONCE|MIDZY|MY|BLINK
      ¿De qué grupo es «God's Menu»?|Stray Kids|ATEEZ|NCT 127|MONSTA X
    `),
    category('Hip-hop y electrónica', '🎛️', `
      ¿Quién interpreta «Lose Yourself»?|Eminem|50 Cent|Jay-Z|Dr. Dre
      ¿Quién ganó el Pulitzer por el álbum «DAMN.»?|Kendrick Lamar|J. Cole|Kanye West|Drake
      ¿Qué dúo francés usaba cascos de robot?|Daft Punk|Justice|Air|Cassius
      ¿Quién produjo «Wake Me Up» y «Levels»?|Avicii|Calvin Harris|Tiësto|David Guetta
      ¿Quién interpreta «In da Club»?|50 Cent|Nelly|Ja Rule|Snoop Dogg
      ¿Qué DJ actúa con un casco de malvavisco?|Marshmello|deadmau5|Skrillex|Zedd
      ¿Cuál es el nombre de nacimiento de Eminem?|Marshall Mathers|Curtis Jackson|Shawn Carter|Calvin Broadus
      ¿Quién interpreta «Hotline Bling»?|Drake|The Weeknd|Future|Travis Scott
    `),
    category('Teoría y clásica', '🎼', `
      ¿Cuántas cuerdas tiene una guitarra española estándar?|Seis|Cuatro|Cinco|Siete
      ¿Quién compuso «Para Elisa»?|Beethoven|Mozart|Chopin|Bach
      ¿Quién compuso «Las cuatro estaciones»?|Vivaldi|Bach|Händel|Haydn
      ¿Cuántas teclas tiene un piano estándar?|88|76|61|92
      ¿Quién compuso «La flauta mágica»?|Mozart|Verdi|Rossini|Wagner
      ¿Quién compuso «El lago de los cisnes»?|Chaikovski|Stravinski|Prokófiev|Debussy
      ¿Cuántas líneas tiene un pentagrama?|Cinco|Cuatro|Seis|Siete
      ¿A qué familia pertenece el violín?|Cuerda|Viento madera|Viento metal|Percusión
    `),
  ],
});
