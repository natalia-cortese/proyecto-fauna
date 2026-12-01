# proyecto-fauna

Juego educativo en Construct 3 para conocer la fauna argentina, región a región: sus vulnerabilidades y las especies en peligro.

## Jugar

**[Probá el juego en itch.io →](https://faunathegame.itch.io/fauna)**

Se juega en el navegador, sin instalar nada: en la computadora con el teclado y en el celular con los botones en pantalla. Regiones disponibles: **Puna** y **Patagonia** (océano y tierra).

## Cómo está armado

Proyecto de carpeta de Construct 3 (`project.c3proj`). Abrilo con el editor (*Open local project*).

| Carpeta | Contenido |
|---|---|
| `layouts/` | `Home`, `Inicio`, un laberinto por región o etapa (`LaberintoPuna`, `LaberintoPatagoniaOceano`, `LaberintoPatagonia`), `EndGame`, `Creditos`; `Layout 1` es molde: no borrar |
| `eventSheets/` | hojas de eventos (`LaberintoPuna`, `Event sheet 1` compartida, …) |
| `objectTypes/` | objetos por carpeta (`personajes`, `interfaz`, `inicio`, `cinematica`, …) |
| `scripts/` | lógica; regiones en `scripts/regiones.js`; guía en `scripts/construct_laberinto/GUIA_CONSTRUCT3.md` |
| `images/` | sprites (planos; prefijo `region_animal` en fichas/slots) |
| `sounds/` | efectos por región: `comun/`, `puna/`, `patagonia/`, `patagonia_oceano/`, `pampeana/` (WebM Opus) |
| `music/` | música de historia y títulos |
| `assets/pendientes/` | cartas y sonidos pendientes, por región |

## Controles (resumen)

- **Home**: historia; **CONTINUAR** → mapa · **CRÉDITOS** → créditos
- En **Inicio**: escribir el **nombre** (guarda el álbum), elegir zona en el mapa y tocar **JUGAR**
- **Flechas** mover · **Espacio** cambiar Mafalda/Dieguito · **X** honda (Dieguito)
- En el **celular**: cruz de flechas abajo a la izquierda; abajo a la derecha, cambiar de personaje y la **X** de la honda (con Dieguito). Tocar la pantalla cierra la ficha del animal
- **Pokédex**: álbum de cartas; flechas debajo del álbum (o ← →) para cambiar de región; flecha atrás / Esc / tocar fuera para cerrar
- **Parlante**: apaga/enciende el sonido del juego
- Solo **Mafalda** junta llaves y abre jaulas; arriba se ve cuántas llaves hay
- Tras liberar a los animales, **entrar a la cueva** para el siguiente laberinto (cartel **NIVEL N — REGIÓN**)
- Al completar una región se vuelve al mapa (con un check verde en la región); con todas las regiones completas: **EndGame** → **Creditos** → **INICIO**
- Al perder las 3 vidas: **DESAFÍO PERDIDO**

Detalle completo: `scripts/construct_laberinto/GUIA_CONSTRUCT3.md` (incluye cómo sumar una región y sus sprites).

## Tests

`npm test` comprueba que sonidos y sprites no pierdan archivo ni referencia en Construct. En GitHub corre en cada PR (`.github/workflows/test.yml`).

## Contribuir

`main` está protegida por dos reglas en `.github/rulesets/`:

- No se puede pushear directo a `main`: todo cambio entra por **pull request**.
- El check **todos los tests** tiene que pasar antes de mergear, sin excepciones (`proteger-main.json`).
- El PR necesita **1 aprobación** de otra persona; si se pushean commits nuevos, hay que volver a aprobar. Los admins del repo pueden mergear sus PRs sin aprobación (`aprobacion-main.json`).

Para aplicar las reglas (requiere ser admin del repo), importarlas en Settings → Rules → Rulesets, o:

```sh
gh api -X POST repos/natalia-cortese/proyecto-fauna/rulesets --input .github/rulesets/proteger-main.json
gh api -X POST repos/natalia-cortese/proyecto-fauna/rulesets --input .github/rulesets/aprobacion-main.json
```
