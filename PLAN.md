# Museo de bolsillo — Plan del proyecto

**Integrante:** Carlos Ethién Palau Guapi
**Entrega:** miércoles 2 de diciembre de 2026
**Stack:** Ionic 9 + Angular 21 (standalone, con Zone.js)

## Descripción
App para explorar obras de arte, conocer a sus artistas y armar una colección personal.

## Fuente de datos
API pública del Art Institute of Chicago (sin API key).
- Base: `https://api.artic.edu/api/v1`
- Obras: `/artworks?page=&limit=&fields=id,title,artist_title,date_display,image_id,style_title`
- Búsqueda: `/artworks/search?q=`
- Artistas: `/artists`
- Imágenes: `https://www.artic.edu/iiif/2/{image_id}/full/400,/0/default.jpg`
- Paginación: el campo `total_pages` para saber cuándo detener el infinite scroll.
- Artistas: `title` (nombre individual o grupal), `birth_date`, `death_date`.
  Campo calculado: `century` (siglo), derivado de `birth_date` para el filtro.

## Tabs
| Tab | Ícono (Ionicons) |
|---|---|
| Obras | image-outline |
| Artistas | color-palette-outline |
| Mi colección | heart-outline |

## Componentes de Ionic
| Componente | Pantalla | Uso |
|---|---|---|
| ion-searchbar | Obras | buscar por título o artista |
| ion-infinite-scroll | Obras | cargar más páginas |
| ion-segment | Artistas | filtrar por siglo |
| ion-toast | Obras / Colección | confirmar agregar o quitar |
| ion-card | Obras | imagen, título y año |
| ion-modal | Obras / Artistas | detalle completo |
| ion-chip | Modal | estilo o técnica |

## Arquitectura
- Un único `ArtService` (`providedIn: 'root'`), inyectado por constructor.
- URL base en `environment.ts` y `environment.prod.ts`.
- Colección de favoritos en memoria o localStorage (no es otra fuente JSON).
- Carga de datos en `ngOnInit`, con spinner/skeleton y mensaje de error.

## Cronograma
| Fase | Fechas | Objetivo |
|---|---|---|
| 0 | 21–22 nov | Planificación y repositorio |
| 1 | 23–24 nov | Estructura y navegación |
| 2 | 25–27 nov | Servicios y datos |
| 3 | 28–30 nov | Componentes de Ionic |
| 4 | 1 dic | Build, README, IA.md, capturas |
| 5 | 2 dic | Entrega |

## Regla de IA
Máximo 50% del código generado por IA. Todo uso se documenta en `IA.md`.