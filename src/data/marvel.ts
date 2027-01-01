import { category, realm } from './realm';

export const marvel = realm({
  id: 'marvel', name: 'Marvel', icon: '🛡️', tagline: 'Cómics y pantalla', color: '#b3161b',
  categories: [
    category('Vengadores', '🅰️', `
      ¿De qué metal está hecho el escudo del Capitán América en el cine?|Vibranium|Adamantium|Uru|Titanio
      ¿Cómo se llama el martillo clásico de Thor?|Mjolnir|Stormbreaker|Gungnir|Hofund
      ¿Cuál es el nombre real de Viuda Negra?|Natasha Romanoff|Yelena Belova|Wanda Maximoff|Maria Hill
      ¿Qué científico se convierte en Hulk?|Bruce Banner|Hank Pym|Stephen Strange|Reed Richards
      ¿Qué arma usa Ojo de Halcón?|Arco y flechas|Una lanza|Dos espadas|Un látigo
      ¿Cómo se llama la primera inteligencia artificial de Tony Stark?|J.A.R.V.I.S.|F.R.I.D.A.Y.|E.D.I.T.H.|K.A.R.E.N.
      ¿Qué héroe del MCU nace del cuerpo sintético que preparó Ultrón?|Visión|Warlock|Nebula|Máquina de Guerra
      ¿Quién dirige S.H.I.E.L.D. cuando se forman los Vengadores?|Nick Furia|Phil Coulson|Maria Hill|Alexander Pierce
    `),
    category('Spider-Man', '🕷️', `
      ¿Cuál es el nombre civil del Spider-Man original?|Peter Parker|Miles Morales|Ben Reilly|Miguel O'Hara
      ¿En qué periódico vende fotos Peter Parker?|Daily Bugle|Daily Planet|Gotham Gazette|New York Times
      ¿Quién es el Duende Verde original?|Norman Osborn|Harry Osborn|Otto Octavius|Eddie Brock
      ¿Quién es el anfitrión más conocido de Venom?|Eddie Brock|Cletus Kasady|Curt Connors|Max Dillon
      ¿Qué actor fue Spider-Man en la trilogía de Sam Raimi?|Tobey Maguire|Andrew Garfield|Tom Holland|Nicholas Hammond
      ¿Cómo se llaman los tíos de Peter Parker?|Ben y May|John y Martha|Bill y Mary|Joe y Anna
      ¿Qué villano tiene cuatro brazos mecánicos?|Doctor Octopus|El Buitre|Rhino|Mysterio
      ¿Qué película animada de 2018 tiene a Miles Morales de protagonista?|Spider-Man: Un nuevo universo|Spider-Man: Lejos de casa|Spider-Man: Homecoming|Spider-Man: Cruzando el multiverso
    `),
    category('X-Men', '❌', `
      ¿Qué metal recubre los huesos de Wolverine?|Adamantium|Vibranium|Uru|Acero
      ¿Quién fundó a los X-Men?|Charles Xavier|Erik Lehnsherr|Scott Summers|Hank McCoy
      ¿Qué poder tiene Magneto?|Controlar el magnetismo|Leer la mente|Controlar el clima|Cambiar de forma
      ¿Qué mutante controla el clima?|Tormenta|Rogue|Jean Grey|Psylocke
      ¿Cuál es el nombre de Cíclope?|Scott Summers|Bobby Drake|Warren Worthington|Remy LeBeau
      ¿Qué mutante azul puede imitar a cualquier persona?|Mystique|Emma Frost|Kitty Pryde|Jubilee
      ¿Qué lanza Gambito cargado de energía?|Cartas|Monedas|Cuchillos|Dados
      ¿Qué fuerza cósmica está ligada a Jean Grey?|Fénix|Galactus|Eternidad|Infinito
    `),
    category('Cósmico', '🌌', `
      ¿Cuántas Gemas del Infinito hay en el MCU?|Seis|Cinco|Siete|Nueve
      ¿Cuál es la única frase habitual de Groot?|Yo soy Groot|Groot feliz|Somos uno|Hola, Groot
      ¿Cuál es el nombre de Star-Lord?|Peter Quill|Rocket|Yondu Udonta|Richard Rider
      ¿De qué mundo viene Thanos?|Titán|Xandar|Hala|Ego
      ¿Qué gigante cósmico devora planetas?|Galactus|Kang|Ronan|Dormammu
      ¿Qué heraldo de Galactus viaja en una tabla de surf?|Silver Surfer|Nova|Adam Warlock|Quasar
      ¿Qué hija adoptiva de Thanos tiene la piel verde?|Gamora|Nebula|Mantis|Proxima
      ¿Qué gema se guardaba en el Ojo de Agamotto?|La del Tiempo|La del Alma|La del Poder|La de la Mente
    `),
    category('Cine y series', '🎥', `
      ¿Qué película inició el MCU en 2008?|Iron Man|El increíble Hulk|Thor|Capitán América
      ¿Quién interpretó a Tony Stark en el MCU?|Robert Downey Jr.|Chris Evans|Mark Ruffalo|Jeremy Renner
      ¿Quién interpretó a T'Challa en «Pantera Negra»?|Chadwick Boseman|Michael B. Jordan|Daniel Kaluuya|Winston Duke
      ¿Qué serie muestra a Wanda en comedias de distintas décadas?|WandaVision|Loki|Hawkeye|Ms. Marvel
      ¿Qué organización vigila el tiempo en «Loki»?|La TVA|S.H.I.E.L.D.|S.W.O.R.D.|HYDRA
      ¿Quién interpreta a Deadpool en el cine?|Ryan Reynolds|Hugh Jackman|Chris Pratt|Paul Rudd
      ¿Quién dirigió «Thor: Ragnarok»?|Taika Waititi|James Gunn|Jon Favreau|Joss Whedon
      ¿Qué actor interpreta al Daredevil de la serie de Netflix?|Charlie Cox|Ben Affleck|Jon Bernthal|Mike Colter
    `),
    category('Cómics y orígenes', '📚', `
      ¿Quiénes crearon a los Cuatro Fantásticos en 1961?|Stan Lee y Jack Kirby|Bob Kane y Bill Finger|Jerry Siegel y Joe Shuster|Frank Miller y Klaus Janson
      ¿Qué dibujante creó a Spider-Man junto a Stan Lee?|Steve Ditko|John Romita Jr.|Todd McFarlane|Jim Lee
      ¿Qué profesión tenía Stephen Strange antes de ser hechicero?|Cirujano|Abogado|Piloto|Arquitecto
      ¿Cómo se llama el país ficticio de Pantera Negra?|Wakanda|Latveria|Genosha|Sokovia
      ¿Qué país gobierna el Doctor Doom?|Latveria|Wakanda|Sokovia|Madripoor
      ¿Cuál es la profesión de Matt Murdock, Daredevil?|Abogado|Médico|Periodista|Policía
      ¿En qué barrio de Nueva York actúa Daredevil?|Hell's Kitchen|Queens|Harlem|Brooklyn
      ¿Qué nombre tiene la Ms. Marvel de Jersey City?|Kamala Khan|Carol Danvers|Monica Rambeau|Kate Bishop
    `),
  ],
});
