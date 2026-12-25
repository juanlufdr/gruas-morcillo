# Design

## Context

La motivación y el alcance están en `proposal.md`. Se parte de Angular 22.3.4, TypeScript 6.0.3, zone.js 0.15.1 y Karma.

El 25-12-2026 se ensayó el cambio en una copia desechable de `38edd60`:

| Comprobación | Resultado |
| --- | --- |
| 14 tests actuales con Vitest 5.1.2 y jsdom 31.3.0 | Pasan sin modificar ningún spec |
| Build de producción tras retirar Karma | Correcto |
| 24 fallos introducidos a mano, con los 14 tests actuales | No detectan ninguno |
| Los mismos 24 fallos, con un prototipo de 18 tests nuevos | Detecta 22 |
| Prototipo tras convertir botones y elementos `<li>` en enlaces y cambiar un encabezado | Los 32 tests siguen pasando |
| Tres ejecuciones seguidas de los 32 tests | Pasan siempre |

Los dos fallos que el prototipo no detectó tienen explicación:

- **Descripción de una página**: el prototipo solo comprobaba que existiera. El plan exige comparar el texto completo.
- **`OnPush` en el formulario**: el prototipo no encontró ninguna diferencia observable, así que no se exige detectarlo. En la portada, `OnPush` sí impide mostrar los servicios y el test lo detecta.

## Goals / Non-Goals

**Goals:**

- Tests que fallen cuando se rompa un comportamiento importante para el visitante.
- Tests que sigan siendo válidos cuando se corrija la accesibilidad.

**Non-Goals:**

- Alcanzar un porcentaje de cobertura.
- Comprobar el aspecto o el diseño adaptable, porque jsdom no calcula la maquetación.
- Probar `app.config.ts`: las rutas con hash se siguen comprobando en el navegador.

## Decisions

### Usar jsdom como entorno

Angular ejecuta Vitest en Node con jsdom o happy-dom, o en un navegador real. Se elige jsdom porque es el DOM simulado más completo de los dos y permite probar todos los comportamientos previstos.

Alternativas descartadas:

- **happy-dom**: su ventaja es la velocidad, pero la suite de 32 tests ya termina en 1,2 segundos con jsdom.
- **Navegador real**: exige instalar Playwright o WebdriverIO y no aporta nada a estas comprobaciones.

### Usar la migración oficial y completar lo que falta

`migrate-karma-to-vitest` cambia el builder, crea la configuración `testing` con `zone.js` y `zone.js/testing`, actualiza `tsconfig.spec.json` y añade `vitest`. No instala un entorno DOM ni desinstala Karma, así que se completa a mano:

| Acción | Paquetes |
| --- | --- |
| Añade el esquema | `vitest` |
| Añadir | `jsdom`, `@vitest/coverage-v8` |
| Quitar | `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-jasmine`, `karma-jasmine-html-reporter`, `jasmine-core`, `@types/jasmine`, `istanbul-lib-instrument` |

`istanbul-lib-instrument` se añadió en la migración a Angular 22 solo para Karma. La cobertura usa V8, que no lo necesita.

No se ejecuta `refactor-jasmine-vitest`, porque los specs actuales no usan espías ni otras funciones exclusivas de Jasmine.

### Migrar primero y ampliar después

Los 14 tests deben pasar con Vitest antes de añadir otros. Así, un fallo posterior no se confunde con un problema de la migración.

La cobertura se mide en ese punto y al final con el mismo comando, que incluye también los ficheros que ningún test carga:

```bash
npm test -- --watch=false --coverage --coverage-include "src/app/**/*.ts"
```

En el ensayo, la medida inicial fue 71 % de sentencias, 64 % de ramas, 30,95 % de funciones y 71,81 % de líneas.

### Comprobar lo que percibe el visitante

`REVISION-DISENO-ACCESIBILIDAD.md` prevé cambiar botones y elementos `<li>` por enlaces y revisar encabezados y etiquetas. Para no depender de esa estructura:

- Los elementos se localizan por su texto visible, sin depender de la etiqueta HTML ni de clases BEM.
- Los campos se localizan por `formControlName`.
- El destino de un contacto se obtiene del `href` si es un enlace, o de la navegación simulada si es un botón. Se comparan el tipo de destino y los dígitos del número.
- La galería se comprueba por el cambio de foto, no por el texto alternativo.
- La hamburguesa no tiene texto ni nombre accesible y necesita un selector de clase. Se escribe en un solo lugar para cambiarlo con facilidad.

La búsqueda por texto y por campo se comparte en `src/testing/dom.ts`. No hacen falta más utilidades.

### Escribir los datos esperados en los tests

El teléfono, el email de destino y los textos de SEO se escriben literalmente. Si se importaran de `seo.constants.ts`, un valor equivocado se compararía consigo mismo. Los datos del negocio salen de la tabla de `AGENTS.md`.

### Impedir envíos reales

Todo test que pueda hacer peticiones usa `provideHttpClientTesting()` y termina con `HttpTestingController.verify()`. Las respuestas y los errores de FormSubmit se simulan.

### Comprobar los tests rompiendo el código

Cada fallo se introduce por separado en una copia desechable, nunca en el repositorio. El test correspondiente debe fallar por la comprobación prevista, no por un error de compilación.

| Grupo | Fallos que deben detectarse |
| --- | --- |
| Contacto | Cambiar un dígito en el botón de teléfono, en el de WhatsApp y en la página de contacto |
| Portada | No asignar `services`, usar `OnPush` y pedir otro fichero JSON |
| Formulario | Quitar cada una de las cuatro validaciones obligatorias y la de formato del email; enviar sin validar; omitir el mensaje; cambiar el email de destino; no vaciar tras el envío; vaciar tras un error |
| Navegación | Cambiar la redirección y una ruta; que el menú no se abra o no se cierre; quitar el paso circular de la galería; ignorar las miniaturas |
| SEO | Cambiar el título, la descripción y la URL canónica de una página |

Alternativa descartada: Stryker, porque añade una dependencia y configuración para una comprobación puntual.

### No dar por buenos los errores conocidos

| Error conocido | Cómo lo evitan los tests |
| --- | --- |
| El 627313749 de `seo.constants.ts` | No comprueban el teléfono de los datos estructurados |
| `console.log` en `contact.ts`: la línea 58 registra los datos del formulario y la 67, la respuesta de FormSubmit | Silencian la consola, sin comprobar qué se escribe |
| Desbordamiento de la portada en móvil | No comprueban medidas; jsdom no las calcula |
| Menú y miniaturas sin teclado | Prueban el resultado de activar cada elemento, sin exigir que sea un `<li>`, `<div>` o `<img>` ni que carezca de foco |
| Campo Nombre sin `id` | Lo localizan por `formControlName`, sin comprobar que falte el `id` |
| Aviso de menos de 60 caracteres sin validador | Usan mensajes de más de 60 caracteres y no comprueban qué ocurre con uno corto |
| La casilla de privacidad enlaza al aviso legal | No comprueban ese destino |
| El formulario no avisa del resultado del envío | Comprueban que se vacía o conserva los datos, sin exigir que falte un aviso |

La página de contacto muestra el teléfono como texto y no tiene WhatsApp. Allí solo se comprueba que aparece el 637143694.

## Risks / Trade-offs

- [Un test pasa aunque el comportamiento esté roto] → Comprobar todos los fallos de la tabla antes de cerrar el cambio.
- [Los tests comparten `document`, `window` y consola, y uno altera a otro] → Restaurar lo modificado tras cada test y ejecutar la suite tres veces.
- [jsdom no se comporta igual que un navegador] → Mantener la comprobación manual que exige `AGENTS.md` y la revisión visual del usuario.
- [Cambia un texto visible y falla un test] → Usar solo los textos necesarios para identificar cada elemento. En SEO, el fallo es intencionado.
- [`fakeAsync` puede no funcionar igual con Vitest] → Usar `async`/`await` y `fixture.whenStable()`.
