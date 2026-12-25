# Tasks

Nunca se envía el formulario de verdad: toda petición a `formsubmit.co` se intercepta.

## 1. Referencia antes de cambiar nada

- [x] 1.1 Compilar la versión actual y capturar las 7 páginas (`home`, `about-us`, `fleet`, `contact`, `legal-notice`, `privacy-policy`, `cookie-policy`) a 320, 375 y 1440 px, completas y con los mapas ocultos. Verificar que hay 21 imágenes en `/Users/juanluisfragosodelrey/DEV/gm-web-capturas/antes`.
- [x] 1.2 Capturar a 320 y 375 px el menú móvil abierto y el formulario con sus errores visibles. Verificar que hay 4 imágenes más en la misma carpeta.
- [x] 1.3 Guardar fuera del repositorio el CSS compilado de todos los `.scss` y los datos de un envío interceptado del formulario: método, `Content-Type` y cuerpo. Verificar que ambos ficheros tienen contenido.
- [x] 1.4 Ejecutar los tests y el build con Angular 20. Verificar que pasan 14 de 14 y que el build termina sin errores.

## 2. Preparación con Angular 20

- [x] 2.1 En `header.scss` (`.header-desktop`, `.header-mobile` y `.menu`) y `home.scss` (`.main__first-article h1`), mover las declaraciones sueltas encima del `@media` anidado. Verificar que el CSS compilado es idéntico al de 1.3 y que el build ya no muestra avisos `mixed-decls`.
- [x] 2.2 Desinstalar `@angular/cdk`. Verificar que no aparece en `package.json` ni en `src/`, y que el build y los tests pasan.
- [x] 2.3 Quitar `enableTemplateControlFlow` y el bloque `angularCompilerOptions`, que queda vacío, de `tsconfig.app.json`. Verificar que el build pasa.

## 3. Angular 21

- [x] 3.1 Ejecutar `npx ng update @angular/core@21 @angular/cli@21`, con `--allow-dirty` si hay cambios sin guardar en git. Verificar con `npx ng version` que todo Angular está en la versión 21 y TypeScript en la 5.9.
- [x] 3.2 Revisar las plantillas migradas de contacto, portada y flota y corregir solo la sangría y las líneas vacías que deja la migración. Verificar que no quedan `*ngIf` ni `*ngFor` fuera de comentarios y que los textos no han cambiado.
- [x] 3.3 Ejecutar los tests y el build. Verificar que pasan 14 de 14, que no hay errores y que el CSS compilado con el Sass instalado sigue siendo idéntico al de 1.3.

## 4. Angular 22

- [ ] 4.1 Ejecutar `npx ng update @angular/core@22 @angular/cli@22`, con `--allow-dirty` si hace falta y sin migraciones opcionales. Verificar con `npx ng version` que todo Angular está en la versión 22 y TypeScript en la 6.0.
- [ ] 4.2 Revisar los cambios de las migraciones. Verificar que los 11 componentes tienen `ChangeDetectionStrategy.Eager`, que `app.config.ts` usa `provideHttpClient(withXhr())` y que el builder de tests sigue siendo Karma.
- [ ] 4.3 Ejecutar los tests y el build. Verificar que pasan 14 de 14, que no hay errores ni avisos nuevos y que el CSS compilado sigue siendo idéntico al de 1.3.

## 5. Despliegue y documentación

- [ ] 5.1 Cambiar `node-version` a `"^24.15.0"` en `.github/workflows/deploy.yaml`. Verificar en local, con una versión de Node dentro de ese rango, que `npm ci` y `npm run build -- --configuration production` terminan sin errores.
- [ ] 5.2 Actualizar las menciones de versión en `AGENTS.md` (Node y Angular), `.claude/agents/developer.md` (dos menciones a Angular 20), `.claude/agents/reviewer.md` y `README.md`. Mantener las normas sobre Karma y Vitest. Verificar que una búsqueda de "Angular 20", "Node 20" y "20.0.5" en esos ficheros no da resultados.

## 6. Comprobación en el navegador

- [ ] 6.1 Repetir las 25 capturas en `/Users/juanluisfragosodelrey/DEV/gm-web-capturas/despues` y compararlas con las de antes. Verificar que no hay diferencias visibles ni desbordamiento horizontal nuevo; explicar cualquier diferencia al usuario.
- [ ] 6.2 Recorrer la web en el navegador: carga de los servicios, menú móvil, galería, enlaces del pie, mapas y botones de teléfono y WhatsApp. Verificar que funcionan igual que antes y que la consola no muestra errores nuevos.
- [ ] 6.3 Probar el formulario con la petición interceptada: vacío, envío correcto y error del servidor. Verificar que los datos enviados coinciden con los de 1.3, que se vacía tras el envío correcto y que conserva los datos tras el error.
- [ ] 6.4 Recorrer con teclado portada, contacto y flota. Verificar que se llega a los mismos controles que antes.
- [ ] 6.5 Confirmar los navegadores mínimos con la versión instalada de `@angular/build` y comunicar al usuario cuáles quedan fuera, incluidos los iPhone limitados a iOS 16. Verificar que la respuesta del usuario queda anotada en `design.md`.

## Workflow follow-up

- Preparar después la propuesta de migración a Vitest y ampliación de tests.
- Archivar cuando el usuario dé el visto bueno tras su revisión visual.
- Hacer merge a `main` solo con su permiso explícito, porque publica en producción.
