# Design

## Context

La motivación y el alcance están en `proposal.md`.

El 25-12-2026 se ensayó la migración completa en una copia desechable, fuera del repositorio. Resultados:

| Comprobación | Resultado |
| --- | --- |
| Paso a 21 (core 21.2.28, CLI 21.2.34, TypeScript 5.9.3) | Compila y pasan 14 de 14 tests |
| Paso a 22 con `@angular/cdk` instalado | `ng update` se detiene por incompatibilidad |
| Paso a 22 sin cdk (core 22.3.4, CLI 22.3.2, TypeScript 6.0.3) | Compila sin avisos y pasan 14 de 14 tests con Karma |
| Portada a 375 px sin arreglar el SCSS | Se ven las dos cabeceras, el `h1` pasa de 32 a 48 px y el ancho llega a 559 px |
| Portada a 1440 px sin arreglar el SCSS | Aparece también la cabecera móvil |
| Portada con el SCSS arreglado | Mismos valores que en Angular 20 a 375 y 1440 px, y CSS compilado idéntico |
| Servicios de la portada | Se muestran las 6 tarjetas |
| Formulario, con la petición interceptada | Mismo método, tipo de contenido y cuerpo que en Angular 20; el formulario se vacía tras el envío |

El ensayo solo abrió la portada y el contacto. El resto de páginas se comprueba al implementar.

## Goals / Non-Goals

**Goals:**

- Que cada salto de versión compile y pase los tests antes de empezar el siguiente.
- Conservar el comportamiento actual, aunque Angular 22 traiga otros valores por defecto.

**Non-Goals:**

- Adoptar las novedades de Angular 21 y 22.
- Limpiar código antiguo que siga funcionando, como `standalone: true`.

## Decisions

### Arreglar el SCSS antes de actualizar

Angular 20 usa Sass 1.89, que coloca las declaraciones sueltas antes de los `@media` anidados aunque estén escritas después. Sass 1.108 respeta el orden escrito, así que esas declaraciones anulan el `@media`. Los avisos desaparecen ya en Angular 21, de modo que un build limpio no demuestra que el aspecto se conserve.

Hay cuatro bloques afectados: `.header-desktop`, `.header-mobile` y `.menu` en `header.scss`, y `.main__first-article h1` en `home.scss`. El build de Angular 20 solo señala el primero y el último, porque limita los avisos repetidos. La lista completa sale de comparar el CSS de todos los `.scss` compilado con ambas versiones de Sass.

En cada bloque, las declaraciones sueltas se mueven encima del `@media`. Se hace con Angular 20 para comprobar que el CSS compilado no cambia.

Alternativa descartada: envolver las declaraciones en `& {}`, porque adopta el orden nuevo y produce el fallo.

### Subir de versión en dos pasos y quitar cdk antes

`ng update` avanza versión a versión y ejecuta las migraciones de cada una. `@angular/cdk` 20 no admite Angular 22 y ningún fichero de `src/` lo importa, así que se quita al principio.

Alternativa descartada: usar `--force`, porque oculta también otras incompatibilidades.

### Conservar lo que añaden las migraciones

| Migración | Efecto en este proyecto | Motivo para conservarlo |
| --- | --- | --- |
| Control de flujo | `*ngIf` y `*ngFor` pasan a `@if` y `@for` en contacto, portada y flota | Es la norma de `AGENTS.md` para plantillas nuevas |
| `ChangeDetectionStrategy.Eager` | Se añade a los 11 componentes | `home.ts` y `contact.ts` cambian propiedades normales al recibir respuestas HTTP; con OnPush podrían no repintarse |
| `withXhr()` | Se añade en `app.config.ts` y en tres specs | Mantiene el modo de envío actual del formulario |
| Diagnósticos desactivados | Se añaden a `tsconfig.app.json` y `tsconfig.spec.json` | Es el resultado estándar y no afecta a la web |
| `istanbul-lib-instrument` | Se añade a las dependencias de desarrollo | Lo necesita Karma; se podrá retirar en la migración posterior a Vitest |

`safe-optional-chaining` y `strict-templates-default` no modifican nada. La migración a Vitest es opcional y no se ejecuta aquí.

La migración de control de flujo desordena la sangría de `contact.html` y `fleet.html` y deja una línea vacía al principio de tres ficheros `.ts`. Se corrige solo ese formato.

### Revisar tsconfig sin añadir opciones

`enableTemplateControlFlow` no aparece en ningún paquete de Angular instalado, ni en la versión 20 ni en la 22. Se elimina porque no tiene efecto. TypeScript 6 compila las configuraciones de la aplicación y de los tests sin errores ni avisos de opciones obsoletas, así que no hay más cambios.

### Fijar Node con `^24.15.0`

Angular 22 exige Node 24.15 o posterior dentro de la rama 24. Con `node-version: 24`, `setup-node` puede usar una versión 24 anterior que ya esté en la máquina de GitHub. El rango `^24.15.0` lo evita.

### Comparar capturas con el mismo navegador

Las capturas se hacen sobre el build de producción con el Chrome instalado y una herramienta situada fuera del repositorio, sin añadir dependencias. Se guardan en `/Users/juanluisfragosodelrey/DEV/gm-web-capturas/antes` y `/Users/juanluisfragosodelrey/DEV/gm-web-capturas/despues`, porque una carpeta temporal podría borrarse antes de la revisión.

Los mapas de Google se ocultan en las capturas porque su contenido varía. Se comprueban aparte.

### Usar los navegadores por defecto de Angular 22

| Navegador | Mínimo en Angular 20 | Mínimo en Angular 22 |
| --- | --- | --- |
| Chrome y Edge | 107 | 119 |
| Firefox | 104 | 119 |
| Safari en Mac y en iOS | 16 | 17 |

El plan no añade `.browserslistrc`. En el ensayo, pedir los navegadores mínimos de Angular 20 produjo exactamente los mismos ficheros y un aviso de falta de soporte, así que no aporta nada. Queda por saber si la web funciona con Angular 22 en un iPhone con iOS 16, algo que solo se puede confirmar en un dispositivo o simulador.

Confirmado el 25-12-2026 con `@angular/build` 22.3.2 instalado (`baseline widely available on 2026-05-07`): los mínimos son Chrome, Edge y Firefox 119, y Safari en Mac y en iOS 17.

**Decisión del usuario (25-12-2026):** acepta que iOS 16 (iPhone 8, 8 Plus y X) quede sin soporte oficial.

## Risks / Trade-offs

- [El aspecto cambia sin que fallen el build ni los tests] → Comparar el CSS compilado y las capturas de las 7 páginas a 3 anchuras.
- [El formulario deja de enviar] → Comprobar la petición interceptada. Un envío real llegaría al negocio, así que la entrega en FormSubmit no se comprueba.
- [Un visitante con un móvil antiguo no puede usar la web] → Informar al usuario de las versiones excluidas antes de cerrar el cambio. La prueba en un dispositivo con iOS 16 queda pendiente si no hay uno disponible.
- [El despliegue falla con la nueva versión de Node] → Ejecutar en local `npm ci` y el mismo comando de build. El workflow solo se prueba de verdad tras el merge.
- [Se publican versiones nuevas antes de implementar] → `ng update` instala la última de cada rama; anotar las versiones resultantes y repetir las comprobaciones.

## Migration Plan

1. Trabajar en `feature/angular-migration`.
2. Terminar este cambio y seguir en la misma rama con la migración a Vitest, que tendrá su propia propuesta.
3. El usuario revisa la web en la rama.
4. Con su permiso explícito, merge a `main`, que publica en producción.

Para volver atrás antes del merge basta con descartar la rama. Después, se revierte el merge y se vuelve a desplegar, también con permiso del usuario.
