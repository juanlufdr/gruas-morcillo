# Tasks

Ningún test hace peticiones reales. Los fallos de prueba se introducen solo en una copia desechable, fuera del repositorio.

## 1. Migración a Vitest

- [x] 1.1 Ejecutar `npx ng update @angular/cli --name migrate-karma-to-vitest`, con `--allow-dirty` si hay cambios sin guardar en git. Verificar que `angular.json` usa `@angular/build:unit-test` con `runner: vitest`, que la configuración `testing` conserva `zone.js` y `zone.js/testing`, y que `tsconfig.spec.json` usa `vitest/globals`.
- [x] 1.2 Añadir `jsdom` y `@vitest/coverage-v8` y quitar los ocho paquetes indicados en `design.md`. Verificar que `npm ls --depth=0` no muestra incompatibilidades y que ni `package.json` ni `package-lock.json` contienen paquetes de Karma o Jasmine.
- [x] 1.3 Ejecutar `npm test -- --watch=false` y `npm run build`. Verificar que pasan los 14 tests sin haber modificado ningún spec y que el build termina sin errores.
- [x] 1.4 Medir la cobertura con el comando de `design.md` y anotar los cuatro porcentajes. Verificar que la carpeta `coverage` no aparece en `git status`. Medida inicial: 71 % de sentencias, 64 % de ramas, 30,95 % de funciones y 71,81 % de líneas.
- [ ] 1.5 Actualizar el comando de tests en `AGENTS.md` y `.claude/agents/developer.md`, la norma de `developer.md` que impone Karma y prohíbe Vitest, y la sección de tests de `README.md`. Quitar de `.vscode/launch.json` la configuración `ng test`, que abre la página de Karma. Verificar que una búsqueda de "karma", "jasmine", "ChromeHeadless" y "9876" no da resultados fuera de `openspec/`, `docs/`, `node_modules/` y las skills.

## 2. Contacto y portada

- [x] 2.1 Crear `src/testing/dom.ts` con la búsqueda por texto visible y por campo. Verificar que los tests de 2.2 la usan y que el build de producción no la incluye.
- [x] 2.2 Probar en `home.spec.ts` que los controles de teléfono y WhatsApp llevan al 34637143694, sean botones o enlaces. Verificar en la copia que cada test falla al cambiar un dígito.
- [x] 2.3 Probar en `home.spec.ts` que la portada pide `services.json` y muestra el título y la descripción de cada servicio al llegar la respuesta. Verificar en la copia los tres fallos de portada de `design.md`, incluido no asignar `services`.
- [x] 2.4 Probar en `contact.spec.ts` que la página muestra el 637143694, sin exigir WhatsApp. Verificar en la copia que el test falla al cambiar un dígito.

## 3. Formulario

- [x] 3.1 Probar la validación: el formulario vacío muestra los cuatro errores y no envía; un email mal escrito muestra su error y tampoco envía. Verificar en la copia que falla al quitar cada validación y al enviar sin validar.
- [x] 3.2 Probar el envío correcto: una sola petición POST a FormSubmit, con el email de `AGENTS.md` como destino y los datos escritos; después, los campos quedan vacíos y sin errores. Verificar en la copia que falla al omitir el mensaje, al cambiar el destino y al no vaciar.
- [x] 3.3 Probar el error de envío: los datos se conservan y se puede volver a enviar. Verificar en la copia que falla si el formulario se vacía tras el error.

## 4. Navegación

- [x] 4.1 Probar en `app.routes.spec.ts`, con las rutas reales, que las 7 direcciones muestran su página y que la dirección vacía lleva a `/home`. Verificar en la copia que falla al cambiar la redirección y una ruta.
- [x] 4.2 Probar el menú móvil: se abre, muestra "Sobre nosotros", "Flota" y "Contacto", y al elegir una opción navega y se cierra. Verificar en la copia que falla si no se abre y si no se cierra.
- [x] 4.3 Probar la galería en `fleet.spec.ts`: siguiente, anterior, paso de la última foto a la primera y al revés, y selección de una miniatura. Verificar en la copia los dos fallos de galería de `design.md`.

## 5. SEO

- [x] 5.1 Probar en `app.routes.spec.ts` el título, la descripción completa y la URL canónica de las 7 páginas, con los valores escritos en el test. Verificar en la copia que falla al cambiar cada uno de los tres.

## 6. Comprobación final

- [ ] 6.1 Actualizar en `AGENTS.md` la descripción de los tests y las pautas para los specs: qué cubren, cómo simular HTTP y cómo localizar elementos sin depender de la estructura. Verificar que coincide con los specs reales.
- [x] 6.2 Ejecutar `npm ci`, los tests tres veces y el build. Verificar que pasan siempre y que el build termina sin errores.
- [x] 6.3 Repetir en una copia desechable del resultado final todos los fallos de la tabla de `design.md`, uno a uno. Verificar que se detectan todos y entregar la lista con el test que detecta cada uno.
- [x] 6.4 Medir la cobertura con el mismo comando que en 1.4. Verificar que el informe al usuario incluye ambas medidas y lo que queda sin cubrir. Medida final: 95,88 % de sentencias, 76 % de ramas, 92,85 % de funciones y 95,3 % de líneas.
- [x] 6.5 Revisar todos los cambios desde el inicio. Verificar que en `src/` solo hay cambios en ficheros `*.spec.ts` y en `src/testing/`, y que ningún test da por bueno un error de la lista de `design.md`.
- [x] 6.6 Informar al usuario de cualquier error nuevo de la web descubierto por los tests. Verificar que no se ha corregido ni fijado como correcto.

## Workflow follow-up

- El usuario revisa la web en local, con las capturas de `migrate-angular-22` como apoyo.
- Archivar este cambio cuando dé el visto bueno.
- Hacer push o merge a `main` solo con su permiso explícito, porque el merge publica en producción.
