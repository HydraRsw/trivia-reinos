# Trivia Reinos

Trivia multijugador en el navegador, con preguntas en español y partidas por temas.

**Reinos:** Clásico, Musicales, Marvel, Anime, Videojuegos, Cine y series, Música y Multiverso (todos juntos).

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
| `src/data` | Preguntas, un archivo por reino |
| `src/game` | Reglas del juego, sin interfaz ni red |
| `src/net` | Salas: anfitrión, invitado y mensajes |
| `src/components` | Interfaz |

### Añadir preguntas

Una línea por pregunta, con la respuesta correcta primero:

```
¿Pregunta?|Correcta|Incorrecta|Incorrecta|Incorrecta
```

Para un reino nuevo, crea su archivo en `src/data` con seis categorías y súmalo en `src/data/index.ts`.

---

Proyecto de aficionados sin relación con las marcas, obras o juegos mencionados.
