# Proposal

## Why

Los 14 tests actuales pasan aunque se rompa la web. En una copia de prueba se introdujeron 24 fallos, como cambiar un dígito del teléfono, no mostrar los servicios o enviar el formulario sin validar, y no detectaron ninguno. Además usan Karma, para el que Angular ya ofrece una migración oficial a Vitest.

## What Changes

- Pasar los 14 tests a Vitest con el builder `unit-test` de Angular y retirar Karma, Jasmine y sus dependencias.
- Añadir tests de lo que más importa a quien visita la web:
  - **Contacto**: los botones de teléfono y WhatsApp de la portada llevan al 637143694, y la página de contacto muestra ese número.
  - **Portada**: los servicios aparecen al llegar los datos.
  - **Formulario**: validación, envío correcto y error, sin envíos reales.
  - **Navegación**: rutas, redirección inicial, menú móvil y galería.
  - **SEO**: título, descripción y URL canónica de cada página.
- Demostrar que los tests nuevos sirven: romper cada comportamiento en una copia desechable y comprobar que fallan.
- Medir la cobertura antes y después, sin exigir un porcentaje.
- Actualizar `AGENTS.md`, `README.md`, `.claude/agents/developer.md` y `.vscode/launch.json`.

Si un test descubre un error de la web, se informa al usuario y se trata en otro cambio. No se corrige aquí ni se escribe un test que lo dé por bueno.

Fuera de alcance: tests e2e, tests en el despliegue, quitar zone.js, corregir errores conocidos y cualquier cambio en el comportamiento de la web.

## Capabilities

### New Capabilities

Ninguna. Solo cambian los tests y sus herramientas, por lo que el cambio declara `skip_specs: true`.

### Modified Capabilities

Ninguna. El proyecto todavía no tiene specs.

## Impact

- **Dependencias de desarrollo**: entran `vitest`, `jsdom` y `@vitest/coverage-v8`; salen ocho paquetes de Karma, Jasmine e Istanbul.
- **Configuración**: `angular.json`, `tsconfig.spec.json` y `.vscode/launch.json`.
- **Código**: ficheros `*.spec.ts` y una utilidad de test en `src/testing/`. El código de la web no cambia.
- **Comando de tests**: pasa a ser `npm test -- --watch=false`. El anterior, con `--browsers=ChromeHeadless`, deja de funcionar.
- **Producción**: sin efecto. Todo se comprueba en local, y el merge a `main` sigue necesitando permiso explícito.
