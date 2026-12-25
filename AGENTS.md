# AGENTS.md

Web de presentación de **Grúas Morcillo**, empresa de grúas, transporte de vehículos y auxilio en carretera en Don Benito (Badajoz), con servicio 24 horas en Extremadura y alrededores.

Quien la visita puede estar parado en la carretera, con el móvil y con prisa. **El objetivo principal es que llame o escriba por WhatsApp**; el formulario es secundario. Ante la duda, prioriza el móvil, la carga rápida y que contactar sea inmediato.

## Flujo de trabajo

- **Todo cambio parte de una propuesta de OpenSpec**, también los arreglos pequeños, salvo que el usuario indique otra cosa. Esa excepción vale solo para la petición en la que la indique. Orden: proponer, esperar la aprobación del usuario, implementar y archivar. Los cambios viven en `openspec/changes/`.
- Trabaja en ramas `feature/...`, nunca directamente en `main`.
- **Un push a `main` publica en producción**: GitHub Actions compila y sincroniza con S3 usando `--delete`. No ejecuta tests antes. No hagas push ni merge a `main` sin permiso explícito.
- Los problemas conocidos de diseño y accesibilidad están en `REVISION-DISENO-ACCESIBILIDAD.md`. Consúltalo antes de proponer mejoras y marca la casilla al resolver un punto.

## Subagentes

Están en `.claude/agents/`. Los coordina la sesión principal, que debe pasarles el contexto necesario porque no ven la conversación.

1. **architect** redacta la propuesta de OpenSpec.
2. **designer** da indicaciones solo si cambia algo visible o la forma de usar la web. **architect** las incorpora a la propuesta.
3. **El usuario aprueba.** Sin su aprobación no se implementa.
4. **developer** implementa y comprueba. Es el único que modifica el código de la web.
5. **reviewer** revisa e informa, sin corregir. Los problemas importantes vuelven a developer; tras dos rondas sin resolverlos, decide el usuario.
6. La sesión principal presenta el resultado y archiva el cambio cuando el usuario lo dé por bueno.

Si el usuario pide trabajar sin OpenSpec, se omiten la propuesta, su aprobación y el archivado. Developer y reviewer se mantienen, y designer también si cambia algo visible.

## Datos del negocio

Confirmados por el propietario del proyecto. Si el código no coincide, manda esta tabla. No inventes datos, precios, plazos ni servicios: pregunta.

| Dato | Valor |
| --- | --- |
| Teléfono principal y WhatsApp | 637143694 |
| Otros teléfonos | 686585494, 666444555 |
| Email | manuel_mv@hotmail.es |
| Base y atención al público | Calle Pozo Nuevo 5, 06400 Don Benito (Badajoz) |
| Domicilio social (textos legales) | Calle Don Llorente 19, 06400 Don Benito (Badajoz) |
| Año de fundación | 2010 |

El 627313749 de `src/app/services/seo.constants.ts` **no es válido** y está pendiente de corregir.

Estos datos están repetidos en portada, contacto, textos legales y `seo.constants.ts`. Al cambiar uno, búscalo en todo `src/`.

## Comandos

```bash
npm ci
npm start        # http://localhost:4200
npm run build    # producción, en dist/gm-web/browser
npm test -- --watch=false
```

- El despliegue usa Node 24.15 o posterior.
- Los tests usan Vitest con jsdom (`ng test`). Cubren el teléfono principal y WhatsApp en la portada, ese teléfono en Contacto, los servicios de la portada, la validación y el envío del formulario, las rutas y la redirección inicial, el menú móvil, la galería y el SEO de cada página. Del resto solo comprueban que el componente se crea.
- jsdom no calcula la maquetación ni aplica el diseño adaptable: que los tests pasen no sustituye a probar la web en el navegador.
- En los specs, usa `provideRouter([])` si el componente tiene enlaces (o las rutas reales si pruebas la navegación) y `provideHttpClientTesting()` si puede hacer peticiones. Simula las respuestas con `HttpTestingController` y termina cada test con `verify()`, dentro del propio test: si falla en `afterEach`, arrastra a los tests siguientes.
- Localiza los elementos por su texto visible y los campos por `formControlName`, con `src/testing/dom.ts`, sin depender de etiquetas HTML ni de clases BEM. Las excepciones son la hamburguesa (no tiene texto) y las fotos de la galería (se toman las `<img>` en orden: la grande y luego las miniaturas).
- Escribe en el test los valores esperados (teléfono, email, textos de SEO); no los importes de `seo.constants.ts`.
- Restaura lo que un test modifique (espías, variables globales, `document`), porque se comparten entre tests.
- No hay linter ni tests e2e.
- No uses `npm run deploy`: compila con la ruta base `/gruas-morcillo/`, que no es la de producción.

## Arquitectura

- Angular 22 con componentes standalone, SCSS y TypeScript estricto. No hay SSR.
- Se mantienen **varias páginas**; no las unifiques en una sola con scroll. Cada ruta se carga de forma diferida en `src/app/app.routes.ts`.
- Las rutas usan hash (`/#/contact`). No lo cambies sin preparar también S3 y las URL canónicas.
- Cada página define su SEO en `ngOnInit` con `MetaService.updateSeo()`. Las constantes están en `seo.constants.ts`.
- Los servicios de la portada salen de `src/assets/jsons/services.json`.
- El formulario envía a FormSubmit desde `src/app/services/email.ts`. **No hagas envíos de prueba**: llegan al correo real del negocio.
- `docs/` contiene una compilación antigua que el despliegue actual no usa. No la edites.

## Diseño y código

- Textos visibles en español, claros y con tildes correctas. Código, clases y rutas en inglés.
- Marca: amarillo `#f9e819` y negro. Usa las variables de `src/styles/_colors.scss` con `@use "colors" as *;`, sin introducir otros colores de acento.
- El amarillo no sirve para texto ni bordes sobre fondos claros: no tiene contraste suficiente.
- Clases en estilo BEM, como `footer__advices__link`. El cambio entre móvil y escritorio está en 1023/1024 px.
- En plantillas nuevas usa `@if` y `@for` en vez de `*ngIf` y `*ngFor`.
- Imágenes en WebP, en `src/assets/imgs/webp/`, con un tamaño acorde a como se muestran y `loading="lazy"` si no se ven al entrar.

## Accesibilidad

Objetivo: WCAG 2.2 AA.

- Navegación con `<a routerLink>` y acciones con `<button>`. Nunca `routerLink` ni `(click)` en `<li>`, `<div>` o `<img>`.
- Todo debe poder usarse con teclado y tener el foco visible.
- Un solo `<h1>` por página, sin saltar niveles.
- Texto alternativo descriptivo en las fotos y nombre accesible en botones de icono e iframes.
- Cada campo con su etiqueta; errores vinculados al campo y anunciados.
- Contraste mínimo de 4,5:1 en texto y 3:1 en controles.
- Respeta `prefers-reduced-motion`.

## Antes de terminar

1. `npm run build` termina sin errores y pasan todos los tests.
2. Has comprobado las páginas afectadas a 320, 375 y 1440 px, sin desbordamiento horizontal.
3. Has recorrido con teclado lo que hayas cambiado.
4. Indicas qué has comprobado y qué no.
