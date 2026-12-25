# Revisión de diseño y accesibilidad

- **Fecha:** 25/12/2026
- **Rama revisada:** `feature/improve-seo` (commit `7f57dbf`)
- **Método:** lectura del código y prueba de la web compilada en Chrome a 1440, 375 y 320 px de ancho.
- **Sin probar:** envío real del formulario y uso con lector de pantalla.
- **Estado:** solo detección; no se ha corregido nada todavía.

## 🔴 Crítico

- [ ] **1. El menú no funciona con teclado.** Los enlaces son `<li routerLink>`: reciben el foco, pero Enter no navega (comprobado). Al logo de escritorio, un `<img routerLink>`, le pasa lo mismo. Deberían ser `<a>`. [header.html:3-33](src/app/header/header.html#L3-L33)
- [ ] **2. El menú móvil no se puede abrir con teclado.** La hamburguesa es un `<div>` sin foco, nombre accesible ni `aria-expanded`. El menú tampoco se cierra con Escape ni tocando fuera. [header.html:42](src/app/header/header.html#L42)
- [ ] **3. El formulario no informa del resultado.** Si el envío falla, solo se ve en la consola; si funciona, los campos se vacían sin ningún mensaje. [contact.ts:65-75](src/app/contact/contact.ts#L65-L75)
- [ ] **4. Los datos de contacto se contradicen.** Hay que confirmar cuáles son los correctos.

  | Dato | Valor | Dónde aparece |
  | --- | --- | --- |
  | Teléfono | 637143694 | Portada, contacto, aviso legal y privacidad |
  | Teléfono | 686585494 | Contacto, como segundo número |
  | Teléfono | 666444555 | [Política de cookies](src/app/cookie-policy/cookie-policy.html#L51) |
  | Teléfono | 627313749 | [Datos estructurados para Google](src/app/services/seo.constants.ts#L6) |
  | Dirección | Calle Pozo Nuevo 5 | Contacto y datos estructurados |
  | Dirección | Calle Don Llorente 19 | [Aviso legal](src/app/legal-notice/legal-notice.html#L20), como domicilio social |

## 🟠 Accesibilidad

- [ ] **5. Campo Nombre sin etiqueta asociada.** Falta `id="name"` en el campo. [contact.html:39](src/app/contact/contact.html#L39)
- [ ] **6. Errores del formulario poco accesibles.** No están vinculados a los campos (`aria-invalid`, `aria-describedby`), no se anuncian y el foco no va al primer error. El rojo sobre gris tiene un contraste de 3,54:1 (mínimo 4,5:1).
- [ ] **7. Campos poco visibles.** Son blancos sobre gris y sin borde: contraste de 1,13:1 (mínimo 3:1). [styles.scss:8-24](src/styles.scss#L8-L24)
- [ ] **8. Galería.** Las miniaturas solo funcionan con ratón, las flechas no tienen nombre accesible y los textos alternativos son "Imagen 1", "Imagen 2", etc. [fleet.html](src/app/fleet/fleet.html), [fleet.ts:21-37](src/app/fleet/fleet.ts#L21-L37)
- [ ] **9. Encabezados.** La portada tiene 8 `<h1>`, incluido uno por tarjeta, y Contacto tiene 2. Debería haber uno por página. [card.html:3](src/app/components/card/card.html#L3)
- [ ] **10. Textos alternativos y títulos.** El logo de escritorio y la primera foto de "Sobre nosotros" tienen `alt` vacío, y los mapas no tienen `title`.
- [ ] **11. Estructura de la página.** No hay enlace para saltar al contenido, `<main>` solo existe en la portada y faltan `<header>` y `<footer>`.
- [ ] **12. Movimiento.** No se respeta `prefers-reduced-motion` en las transiciones entre páginas ni en los zooms.

## 🟡 Diseño y experiencia

- [ ] **13. El scroll no vuelve arriba al cambiar de página.** En móvil, al ir desde el final de "Sobre nosotros" a "Aviso legal", la página aparece desplazada 1.503 px. El código busca un `#scrollContainer` que no existe en la plantilla. [app.ts:27](src/app/app.ts#L27)
- [ ] **14. La portada se desborda en móvil.** Sobran 10 px a 375 y 37 px a 320, por los títulos de las tarjetas.
- [ ] **15. "Sobre nosotros" se aprovecha mal en móvil.** Tiene 80 px de margen por lado y fotos de unos 107 px de ancho. [about.scss:8](src/app/about/about.scss#L8)
- [ ] **16. Llamar es difícil fuera de la portada.** Propuesta: botón fijo de llamada y WhatsApp en móvil. En Contacto, los teléfonos y el email deberían ser enlaces.
- [ ] **17. Texto incómodo de leer.** El justificado deja huecos grandes en móvil y las líneas ocupan todo el ancho en escritorio.
- [ ] **18. Títulos de las tarjetas.** Van en mayúsculas a 32 px y compiten con el título "Servicios".
- [ ] **19. Falta de coherencia visual.** Cambian los tamaños de título, márgenes, radios y botones entre páginas, y la galería usa un azul ajeno a la marca.
- [ ] **20. Elementos engañosos.** "ES" parece un selector de idioma, y las tarjetas y fotos se amplían al pasar el ratón sin ser clicables.

## 🔵 Rendimiento, textos y legal

- [ ] **21. La galería descarga unos 11 MB.** Las miniaturas usan las fotos originales, de hasta 3072×4096 px.
- [ ] **22. Enlace de privacidad equivocado.** La casilla del formulario enlaza al aviso legal, no a la política de privacidad. [contact.html:102](src/app/contact/contact.html#L102)
- [ ] **23. Cookies.** La política niega el uso de cookies de terceros, pero se carga Google Maps sin aviso previo. Conviene revisarlo.
- [ ] **24. Textos.** Corregir "Quienes", "Politica", "trabando", "compañias" y "de antemano y coste"; actualizar el año 2025 del pie y quitar el párrafo repetido de "Sobre nosotros".
- [ ] **25. Imagen al compartir.** Apunta a `assets/imgs/1.jpeg`, que no está en el proyecto. [seo.constants.ts:29](src/app/services/seo.constants.ts#L29)

## Orden propuesto

1. **Arreglos rápidos y de mayor impacto:** 1-5, 13, 14 y 22. El 4 depende de confirmar el teléfono y la dirección.
2. **Contacto, galería y formulario:** 6, 7, 8, 16 y 21.
3. **Estilo visual:** 15 y 17-20.
4. **Resto:** 9-12 y 23-25.
