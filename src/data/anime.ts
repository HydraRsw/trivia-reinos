import { category, realm } from './realm';

export const anime = realm({
  id: 'anime', name: 'Anime', icon: '🍥', tagline: 'Shonen, clásicos y Ghibli', color: '#b8420a',
  categories: [
    category('Dragon Ball', '🐉', `
      ¿Cuántas Esferas del Dragón hay que reunir?|Siete|Cinco|Seis|Nueve
      ¿Cuál es el nombre saiyajin de Goku?|Kakarotto|Raditz|Bardock|Broly
      ¿Quién es el príncipe de los saiyajin?|Vegeta|Nappa|Trunks|Gohan
      ¿Cómo se llama el dragón que concede deseos en la Tierra?|Shenlong|Porunga|Haku|Smaug
      ¿Qué villano destruyó el planeta Vegeta?|Freezer|Cell|Majin Buu|Jiren
      ¿Quién es el hijo mayor de Goku?|Gohan|Goten|Trunks|Pan
      ¿Quién creó «Dragon Ball»?|Akira Toriyama|Eiichiro Oda|Masashi Kishimoto|Rumiko Takahashi
      ¿Cómo se llama el maestro que enseñó el Kamehameha a Goku?|Maestro Roshi|Karin|Kaiosama|Mr. Popo
    `),
    category('Naruto', '🦊', `
      ¿Qué criatura está sellada dentro de Naruto?|Un zorro de nueve colas|Un tanuki de una cola|Un toro de ocho colas|Un gato de dos colas
      ¿Cómo se llama el maestro del Equipo 7?|Kakashi Hatake|Might Guy|Asuma Sarutobi|Iruka Umino
      ¿Qué clan posee el Sharingan?|Uchiha|Hyuga|Uzumaki|Nara
      ¿Cuál es el sueño de Naruto al inicio de la serie?|Ser Hokage|Ser Kazekage|Vengar a su clan|Ser cocinero de ramen
      ¿De qué aldea es Gaara?|La Arena|La Niebla|La Nube|La Roca
      ¿Quién es el hermano mayor de Sasuke?|Itachi|Obito|Madara|Shisui
      ¿Qué organización viste capas negras con nubes rojas?|Akatsuki|ANBU|La Raíz|Los Siete Espadachines
      ¿Quién es el padre de Naruto?|Minato Namikaze|Jiraiya|Hiruzen Sarutobi|Kakashi Hatake
    `),
    category('One Piece', '🏴‍☠️', `
      ¿Qué fruta comió Luffy, según se creía al principio?|Goma Goma|Mera Mera|Hana Hana|Hito Hito
      ¿Cuántas espadas usa Zoro en su estilo característico?|Tres|Una|Dos|Cuatro
      ¿Cuál es el oficio de Sanji en la tripulación?|Cocinero|Navegante|Médico|Músico
      ¿Qué animal es Chopper?|Un reno|Un mapache|Un oso|Un perro
      ¿Quién le dio a Luffy su sombrero de paja?|Shanks|Gol D. Roger|Ace|Garp
      ¿Quién creó «One Piece»?|Eiichiro Oda|Tite Kubo|Hiro Mashima|Yoshihiro Togashi
      ¿Cómo se llama el primer barco de los Sombrero de Paja?|Going Merry|Thousand Sunny|Red Force|Moby Dick
      ¿Qué quiere encontrar Sanji?|El All Blue|El One Piece|El Rio Poneglyph|Raftel
    `),
    category('Shonen moderno', '⚔️', `
      ¿Cómo se llama el protagonista de «Demon Slayer»?|Tanjiro Kamado|Zenitsu Agatsuma|Giyu Tomioka|Inosuke Hashibira
      ¿Qué sostiene Nezuko en la boca?|Un trozo de bambú|Una flor|Una daga|Un pergamino
      ¿Qué hay fuera de las murallas en «Attack on Titan»?|Titanes|Demonios|Maldiciones|Hollows
      ¿Qué superhéroe da su poder a Izuku Midoriya?|All Might|Endeavor|Hawks|Eraser Head
      ¿De quién son los dedos que come Yuji Itadori?|Ryomen Sukuna|Suguru Geto|Mahito|Satoru Gojo
      ¿Qué motosierra viviente se fusiona con Denji?|Pochita|Power|Makima|Kon
      ¿Qué se escribe en la «Death Note» para matar a alguien?|Su nombre|Su edad|Su dirección|Su apodo
      ¿Cuál es el apodo de Edward Elric?|Alquimista de Acero|Alquimista de Fuego|Alquimista de Hielo|Alquimista de Plata
    `),
    category('Clásicos', '📼', `
      ¿Cuál es la identidad civil de Sailor Moon?|Usagi Tsukino|Ami Mizuno|Rei Hino|Minako Aino
      ¿Cuál es el primer Pokémon de Ash?|Pikachu|Charmander|Bulbasaur|Squirtle
      ¿Cómo se llama el robot biomecánico que pilota Shinji?|EVA-01|EVA-00|EVA-02|Gundam RX-78
      ¿De qué constelación es la armadura de Seiya?|Pegaso|Dragón|Cisne|Andrómeda
      ¿Cómo se llama la nave de «Cowboy Bebop»?|Bebop|Swordfish II|Serenity|Nautilus
      ¿Qué deporte practica Oliver Atom (Tsubasa Ozora)?|Fútbol|Béisbol|Baloncesto|Voleibol
      ¿Qué atrapa Sakura Kinomoto en su serie?|Cartas|Espíritus|Insectos|Estrellas
      ¿En qué se convierte Ranma con agua fría?|En chica|En panda|En gato|En cerdo
    `),
    category('Ghibli y películas', '🎏', `
      ¿Quién dirigió «El viaje de Chihiro»?|Hayao Miyazaki|Isao Takahata|Makoto Shinkai|Satoshi Kon
      ¿Qué nombre le da Yubaba a Chihiro?|Sen|Rin|Haku|Lin
      ¿Qué vehículo peculiar aparece en «Mi vecino Totoro»?|Un gatobús|Un tren volador|Una casa con patas|Un dragón
      ¿Quién dirigió «Your Name»?|Makoto Shinkai|Hayao Miyazaki|Mamoru Hosoda|Katsuhiro Otomo
      ¿Qué reparte Kiki con su escoba?|Paquetes|Periódicos|Pan|Leche
      ¿Qué demonio de fuego mueve el castillo de Howl?|Calcifer|Ponyo|Jiji|Kodama
      ¿En qué ciudad futurista ocurre «Akira»?|Neo-Tokio|Tokio-3|Ciudad Zafiro|Nueva Osaka
      ¿Qué película de Satoshi Kon sigue a una cantante que se vuelve actriz?|Perfect Blue|Paprika|Millennium Actress|Tokyo Godfathers
    `),
  ],
});
