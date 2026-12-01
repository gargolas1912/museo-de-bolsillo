# Museo de bolsillo

Aplicación móvil hecha con Ionic y Angular para explorar obras de arte, conocer a sus artistas y armar una colección personal de favoritas. Todos los datos y las imágenes están guardados dentro del proyecto, así que funciona sin conexión a ninguna API.

## Alumno
- Carlos Ethién Palau Guapi

## Fuente de datos
- Los datos están en un archivo JSON local: `src/assets/data/museo.json`, con una muestra de 40 obras y un grupo de artistas.
- Se copiaron una sola vez, en noviembre de 2026, desde la API pública del Art Institute of Chicago (https://api.artic.edu). Para las obras se usó el filtro de dominio público, así que todas las imágenes son CC0.
- Las imágenes están en `src/assets/img/`, y cada archivo se llama como el `image_id` de su obra. Se descargaron con el script `scripts/descargar-imagenes.mjs`.
- La ruta del JSON está definida en `src/environments/environment.ts` y `src/environments/environment.prod.ts` (propiedad `dataUrl`). En el build de producción, Angular sustituye el primero por el segundo mediante `fileReplacements`.
- Crédito: datos e imágenes del Art Institute of Chicago. En el detalle de cada obra se muestra la línea de crédito con el formato que pide el museo: *Artista. Título, Fecha. The Art Institute of Chicago.*

## Tecnologías
- Ionic 9 y Angular 21 (componentes standalone, con Zone.js activo)
- TypeScript
- Directivas `*ngIf` y `*ngFor`

## Cómo ejecutarlo
Requisitos: Node ^20.19.0, ^22.12.0 o ^24.0.0.

```bash
git clone https://github.com/gargolas1912/museo-de-bolsillo.git
cd museo-de-bolsillo
npm install
npm start
```

Abrir `http://localhost:4200`. Para compilar: `npm run build`.

Nota: durante el desarrollo, la instalación de Ionic (`ng add`) falló con el error `Cannot read properties of null (reading 'edgesOut')` usando npm 10.9.2. Se resolvió actualizando a npm 11.6.2 (`npm install -g npm@11.6.2`). Si `npm install` falla de la misma forma, conviene hacer lo mismo.

## Funcionalidades
| Pestaña | Qué hace | Componentes de Ionic |
|---|---|---|
| Obras | Muestra las obras en una cuadrícula de tarjetas. Permite buscar por título o artista, cargar más de 10 en 10 al bajar, ver el detalle de una obra y marcarla como favorita | `ion-searchbar`, `ion-card`, `ion-infinite-scroll`, `ion-modal`, `ion-toast`, `ion-button`, `ion-icon`, `ion-spinner`, `ion-text` |
| Artistas | Lista los artistas con su año de nacimiento y abre su detalle | `ion-list`, `ion-item`, `ion-modal`, `ion-spinner`, `ion-text` |
| Mi colección | Muestra las obras marcadas como favoritas y permite quitarlas | `ion-card`, `ion-button`, `ion-icon`, `ion-toast`, `ion-text` |

Las tres pestañas muestran un indicador de carga mientras se lee el JSON y un mensaje de error si la carga falla.

## Estructura del proyecto
- `src/app/services/` : `ArtService` (`providedIn: 'root'`), que lee el JSON con `HttpClient` y guarda la lista de favoritos
- `src/app/models/` : interfaces `Obra`, `Artista` y `MuseoData`
- `src/app/obras/`, `src/app/artistas/`, `src/app/coleccion/` : las tres páginas
- `src/app/tabs/` : la barra de pestañas y sus rutas
- `src/environments/` : la ruta del JSON para desarrollo y producción
- `src/assets/data/` y `src/assets/img/` : el JSON y las imágenes
- `capturas/` : capturas de pantalla

## Cómo funciona
- `ArtService` se inyecta por constructor en cada página. Lee `museo.json` y expone las obras y los artistas como `Observable`.
- Cada página pide sus datos en `ngOnInit` y se suscribe con dos casos: `next`, que guarda los datos y apaga el indicador de carga, y `error`, que muestra el mensaje de error.
- Los favoritos viven en `ArtService`, que es una sola instancia para toda la app. Por eso la pestaña Mi colección muestra lo que se marca en Obras.
- Las pestañas se armaron a mano con `ion-tabs`, porque la plantilla `tabs` de Ionic instalaba Angular 22, que no es compatible con la versión de Node usada en el desarrollo (22.16.0).

## Capturas
![Obras](capturas/obras.jpg)
![Artistas](capturas/artistas.jpg)
![Mi colección](capturas/miColeccion.jpg)

## Limitaciones
- Los favoritos se guardan en memoria, así que se pierden al recargar la página.
- Los datos son una muestra pequeña, no el catálogo completo del museo.

## Uso de IA
Usé Claude (Anthropic) como mentor y compañero de programación. Una parte del código la generó la IA (configuración inicial, interfaces, estilos y algunos fragmentos pequeños) y el resto lo escribí yo con su guía. El README también fue redactado por la IA a mi petición y lo revisé. El detalle completo, con los prompts y el porcentaje aproximado, está en [IA.md](IA.md).