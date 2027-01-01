# Trivia Reinos

Trivia multijugador en el navegador, con preguntas en español y partidas por temas.

Hay 39 reinos y más de 1800 preguntas, en seis secciones: **Anime y manga**, **Cómics**, **Cine y series**, **Videojuegos**, **Música y teatro** y **Conocimiento**. Además están el **Clásico** (un poco de todo) y el **Multiverso** (todos los temas en una ruleta).

**Modos**

- **Coronas:** por turnos. Giras la ruleta y respondes. Con tres aciertos seguidos, o si cae la corona, compites por una de las seis coronas del reino. Gana quien junte 3 o 6.
- **Relámpago:** todos responden la misma pregunta a la vez. Cuanto antes aciertes, más puntos.

Se puede jugar solo o en salas de hasta 8 personas con un código o un enlace. No hacen falta cuentas.

## Cómo funciona el multijugador

La página es estática. Quien crea la sala lleva la partida en su navegador y los demás se conectan directamente a él por WebRTC, con [PeerJS](https://peerjs.com). El servidor público de PeerJS solo ayuda a que los navegadores se encuentren.

- Si el anfitrión cierra la página, la partida termina.
- Si se cae un invitado, puede volver a entrar en la misma pestaña y conserva sus puntos.
- Como la conexión es directa, los navegadores de los jugadores intercambian sus direcciones IP. Juega con gente de confianza.
- El navegador del anfitrión conoce las respuestas, así que alguien con conocimientos técnicos podría hacer trampa si es anfitrión.
- Algunas redes de empresas o universidades bloquean este tipo de conexión.

## Publicar en GitHub Pages

En el repositorio: **Settings > Pages > Source > GitHub Actions**. Cada cambio en `main` prueba, compila y publica solo. Si el primer despliegue falló por no tener Pages activado, vuelve a ejecutarlo desde **Actions**.

## Desarrollo

Requiere Node 24.12 o superior.

```sh
npm install
npm run dev
npm test
npm run build
```

En Windows, usa una carpeta con ruta corta: TypeScript falla si la ruta completa supera unos 260 caracteres.

| Carpeta | Qué tiene |
| --- | --- |
| `src/data/reinos` | Preguntas, un archivo de texto por reino |
| `src/game` | Reglas del juego, sin interfaz ni red |
| `src/net` | Salas: anfitrión, invitado y mensajes |
| `src/components` | Interfaz |

### Añadir preguntas o reinos

Cada reino es un archivo de texto en `src/data/reinos`. La respuesta correcta va siempre primero; el juego baraja las opciones.

```
# Nombre|icono|descripción|#color|Sección

## Categoría|icono
¿Pregunta?|Correcta|Incorrecta|Incorrecta|Incorrecta
```

Un reino nuevo necesita seis categorías con al menos ocho preguntas cada una, un color que se lea con texto blanco y una de las seis secciones. Aparece solo en el selector, el buscador y el Multiverso. `npm test` avisa si algo falta.

---

Proyecto de aficionados sin relación con las marcas, obras o juegos mencionados.
