# Proposal

## Why

La web usa Angular 20 y se despliega con Node 20, que ya no recibe mantenimiento. El usuario quiere pasar a Angular 22 antes de migrar los tests a Vitest y ampliar la cobertura, sin que cambie nada para quien visita la web.

## What Changes

- Actualizar Angular de 20 a 21 y de 21 a 22, con sus migraciones obligatorias. TypeScript pasa de 5.8 a 6.0.
- Reordenar declaraciones en `header.scss` y `home.scss` para que la nueva versión de Sass no altere el aspecto. Sin este arreglo, la cabecera de escritorio aparece en el móvil y la portada se desborda en horizontal.
- Quitar `@angular/cdk`, que no se usa y bloquea el paso a Angular 22.
- Quitar `enableTemplateControlFlow` de `tsconfig.app.json`, porque el compilador no reconoce esa opción.
- Compilar con Node 24.15 o posterior en el despliegue.
- Actualizar las menciones a Angular 20 y Node 20 en `AGENTS.md`, `README.md` y `.claude/agents/`.
- Comparar capturas de todas las páginas antes y después. Servirán también para la revisión visual del usuario.
- **BREAKING**: Angular 22 deja de dar soporte oficial a navegadores que Angular 20 sí cubría, entre ellos Safari en iOS 16. Afecta a los iPhone 8, 8 Plus y X, que no pueden pasar de esa versión. No implica que la web deje de funcionar en ellos, pero no se ha comprobado.

Fuera de alcance: Vitest, quitar zone.js, signals, rediseño, accesibilidad, corregir el teléfono 627313749 de `seo.constants.ts` y ejecutar tests en el despliegue.

## Capabilities

### New Capabilities

Ninguna. El comportamiento de la web no cambia, por lo que el cambio declara `skip_specs: true`.

### Modified Capabilities

Ninguna. El proyecto todavía no tiene specs.

## Impact

- **Dependencias**: `package.json` y `package-lock.json`.
- **Configuración**: `tsconfig.app.json`, `tsconfig.spec.json` y `.github/workflows/deploy.yaml`.
- **Código**: los 11 componentes, `app.config.ts`, las plantillas de portada, contacto y flota, dos ficheros SCSS y tres specs.
- **Documentación**: `AGENTS.md`, `README.md`, `.claude/agents/developer.md` y `.claude/agents/reviewer.md`.
- **Entorno local**: hace falta Node 24.15 o posterior. El equipo actual tiene 24.22.1.
- **Producción**: no cambia hasta que el usuario autorice el merge a `main`.
