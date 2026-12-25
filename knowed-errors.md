# Errores conocidos

Errores que la web ya tenía antes de migrar a Angular 22 y que siguen sin corregir. Anotados el 25/12/2026. Marca la casilla al resolver cada uno.

La lista completa de diseño y accesibilidad está en [REVISION-DISENO-ACCESIBILIDAD.md](REVISION-DISENO-ACCESIBILIDAD.md). Si un error aparece en los dos ficheros, márcalo en ambos.

## Prioritarios: corregir antes de publicar

- [ ] **Teléfono no válido en los datos para buscadores.** Aparece el 627313749 en lugar del 637143694, y podría llevar llamadas a un número equivocado. [seo.constants.ts:6](src/app/services/seo.constants.ts#L6) (relacionado con el punto 4 de la revisión)
- [ ] **Datos personales en la consola.** Cada envío válido del formulario escribe el nombre, el email y el mensaje en la consola del navegador del visitante. [contact.ts:58](src/app/contact/contact.ts#L58). También se escribe la respuesta del envío. [contact.ts:67](src/app/contact/contact.ts#L67)

## Resto

- [ ] **La portada se desborda en el móvil.** Sobran 37 px a 320 de ancho y 10 px a 375. (Punto 14)
- [ ] **Menú y miniaturas de la flota sin teclado.** El menú móvil no se puede abrir con teclado, sus enlaces no responden a Enter y las miniaturas solo funcionan con ratón o toque. [header.html](src/app/header/header.html), [fleet.html](src/app/fleet/fleet.html) (puntos 1, 2 y 8)
- [ ] **Campo "Nombre" sin etiqueta asociada.** Falta `id="name"`, así que un lector de pantalla puede no anunciar qué hay que escribir. [contact.html:39](src/app/contact/contact.html#L39) (punto 5)
- [ ] **Aviso de 60 caracteres que nunca aparece.** El mensaje existe en la plantilla, pero ningún validador comprueba esa longitud. Hay que decidir si se exige o se quita el aviso. [contact.html:89](src/app/contact/contact.html#L89), [contact.ts](src/app/contact/contact.ts)
