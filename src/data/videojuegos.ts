import { category, realm } from './realm';

export const videojuegos = realm({
  id: 'videojuegos', name: 'Videojuegos', icon: '🎮', tagline: 'Del arcade al online', color: '#5b2bb5',
  categories: [
    category('Nintendo', '🍄', `
      ¿Cómo se llama el protagonista de «The Legend of Zelda»?|Link|Zelda|Ganon|Epona
      ¿Cómo se llama el hermano de Mario?|Luigi|Wario|Toad|Waluigi
      ¿En qué reino gobierna la princesa Peach?|Reino Champiñón|Hyrule|Dream Land|Reino Koopa
      ¿De qué color es Kirby normalmente?|Rosa|Azul|Amarillo|Verde
      ¿Quién es la cazarrecompensas de «Metroid»?|Samus Aran|Zelda|Bayonetta|Jill Valentine
      ¿Qué Pokémon es el número 001 de la Pokédex nacional?|Bulbasaur|Charmander|Squirtle|Pikachu
      ¿A quién le debes dinero por la casa en «Animal Crossing»?|Tom Nook|K. K. Slider|Canela|Kapp'n
      ¿En qué juego debutó Mario, todavía llamado Jumpman?|Donkey Kong|Mario Bros.|Super Mario Bros.|Wrecking Crew
    `),
    category('Aventura y RPG', '🗡️', `
      ¿Quién es el protagonista de «Final Fantasy VII»?|Cloud Strife|Squall Leonhart|Tidus|Zidane Tribal
      ¿Qué arma característica usa Sora en «Kingdom Hearts»?|Llave Espada|Buster Sword|Espada Maestra|Guadaña
      ¿Cómo se llama el brujo protagonista de «The Witcher»?|Geralt de Rivia|Vesemir|Eskel|Lambert
      ¿En qué tierra transcurre «Elden Ring»?|Las Tierras Intermedias|Lordran|Yharnam|Drangleic
      ¿En qué provincia transcurre «The Elder Scrolls V»?|Skyrim|Morrowind|Cyrodiil|Hammerfell
      ¿A qué dios nórdico llaman «Padre de Todo» en «God of War»?|Odín|Loki|Baldur|Tyr
      ¿Quién es el hijo de Kratos en la saga nórdica?|Atreus|Calíope|Deimos|Baldur
      ¿Qué reino de insectos se explora en «Hollow Knight»?|Hallownest|Telalejana|Greenpath|Pharloom
    `),
    category('Shooters y acción', '🎯', `
      ¿Cómo se llama el protagonista de «Halo»?|Jefe Maestro|Marcus Fenix|Gordon Freeman|Doomguy
      ¿Qué heroína londinense de «Overwatch» manipula su propio tiempo?|Tracer|Widowmaker|Mercy|Sombra
      ¿Qué herramienta es el arma icónica de Gordon Freeman?|Una palanca|Un martillo|Una llave inglesa|Un hacha
      ¿Cómo se llama la ciudad submarina de «BioShock»?|Rapture|Columbia|Atlantis|New Eden
      ¿Qué corporación creó el virus T en «Resident Evil»?|Umbrella|Aperture|Abstergo|Shinra
      ¿Cuál es el nombre en clave del protagonista de «Metal Gear Solid»?|Solid Snake|Liquid Snake|Raiden|Gray Fox
      ¿Qué IA controla las pruebas en «Portal»?|GLaDOS|SHODAN|Cortana|HAL 9000
      ¿Quién protagoniza la saga «Uncharted»?|Nathan Drake|Lara Croft|Joel Miller|Indiana Jones
    `),
    category('Online y esports', '🏆', `
      ¿Cuántos jugadores tiene cada equipo en «League of Legends», en la Grieta del Invocador?|5|4|6|10
      ¿Qué estructura hay que destruir para ganar en «League of Legends»?|El Nexo|El Ancestro|El Inhibidor|La Torre
      ¿Qué empresa creó «Fortnite»?|Epic Games|Riot Games|Valve|Activision
      ¿Qué empresa creó «Valorant»?|Riot Games|Valve|Blizzard|Ubisoft
      ¿Cómo se llama el gran torneo anual de «Dota 2»?|The International|Worlds|The Major|Evo
      ¿Qué torneo es el más famoso de juegos de pelea?|Evo|Worlds|The International|DreamHack
      ¿De qué color suele ser el impostor en «Among Us»?|Puede ser cualquiera|Siempre rojo|Siempre negro|Siempre verde
      ¿Qué vehículos juegan al fútbol en «Rocket League»?|Autos|Motos|Tanques|Aviones
    `),
    category('Retro y arcade', '🕹️', `
      ¿Cuántos fantasmas persiguen a Pac-Man en el juego original?|Cuatro|Tres|Cinco|Seis
      ¿Quién creó «Tetris»?|Alekséi Pázhitnov|Shigeru Miyamoto|Toru Iwatani|Nolan Bushnell
      ¿Qué recoge Sonic por el camino?|Anillos|Monedas|Estrellas|Bananas
      ¿Quién es el científico enemigo de Sonic?|Dr. Eggman|Dr. Wily|Dr. Neo Cortex|Dr. Mario
      ¿Quién es el creador y enemigo de los Robot Masters en «Mega Man»?|Dr. Wily|Dr. Light|Dr. Eggman|Sigma
      ¿Qué compañía creó «Street Fighter»?|Capcom|SNK|Namco|Konami
      ¿Qué ninja de «Mortal Kombat» grita «Get over here!»?|Scorpion|Sub-Zero|Reptile|Smoke
      ¿Qué deporte imita «Pong» (1972)?|Tenis de mesa|Hockey|Squash|Voleibol
    `),
    category('Indies y mundo abierto', '🧱', `
      ¿Qué criatura de «Minecraft» explota al acercarse?|Creeper|Zombi|Enderman|Esqueleto
      ¿Quién creó originalmente «Minecraft»?|Markus Persson|Toby Fox|Eric Barone|Gabe Newell
      ¿En qué ciudad está Grove Street en «GTA: San Andreas»?|Los Santos|Liberty City|Vice City|San Fierro
      ¿En qué saga aparece Arthur Morgan?|Red Dead Redemption|Grand Theft Auto|Assassin's Creed|Mafia
      ¿Quién creó «Undertale»?|Toby Fox|Eric Barone|Edmund McMillen|Derek Yu
      ¿Qué se hereda al inicio de «Stardew Valley»?|Una granja|Una mina|Un barco|Un castillo
      ¿Quiénes son los hermanos protagonistas de «Cuphead»?|Cuphead y Mugman|Sans y Papyrus|Mario y Luigi|Jimmy y Dex
      ¿Qué montaña se escala en «Celeste»?|Celeste|Everest|Fuji|Ebott
    `),
  ],
});
