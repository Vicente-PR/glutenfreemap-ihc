# Cambios de GlutenFreeMap V2

La iteración parte de la versión publicada respaldada. Se trabajó sobre el [HTML](../versiones/v2/fuente/GlutenMap_prototipo.html), el [CSS](../versiones/v2/fuente/estilos.css) y el [JavaScript](../versiones/v2/fuente/app.js) originales. El [catálogo](../versiones/v2/fuente/locales.js) conserva los 30 establecimientos y sus datos.

## M1 — Marcadores y leyenda

- **Problema original.** La V1 agrupaba distintas fuentes bajo dos símbolos de oferta y el visto bueno podía sugerir validación.
- **Origen del hallazgo.** EH-PDF EH01, EH08 y EH12, EH-DOCX EH01 y RC35 T1.
- **Necesidad y heurística.** N1, N3, N7. Reconocimiento, correspondencia con el mundo real y prevención de errores.
- **Solución implementada.** C indica cocina declarada, ≡ carta declarada, + opciones anunciadas e i información de terceros. La leyenda explica los grupos y puntos aproximados. El texto comunica el alcance de los datos y cada marcador tiene un nombre accesible. Los cuatro rótulos se basan en el dato ya registrado para cada local.
- **Archivos modificados.** `GlutenMap_prototipo.html`, `estilos.css` y `app.js`.
- **Evidencia y pruebas.** T1.2 abrió una agrupación con Enter y verificó los cuatro símbolos y la leyenda móvil. [Antes](../evidencias/antes/M1_antes_marcadores.png) · [Después](../evidencias/despues/M1_despues_marcadores.png).
- **Limitación.** Queda por observar cómo interpretan los símbolos los participantes.

## M2 — Preparación y contaminación cruzada

- **Problema original.** La advertencia podía requerir abrir la ficha completa y desplazarse.
- **Origen del hallazgo.** EH-PDF EH02, EH-DOCX EH04, RC35 T2 y RC55 T2.
- **Necesidad y heurística.** N2, N3, N7. Prevención de errores y visibilidad del estado.
- **Solución implementada.** Tarjeta, resumen, ficha y Guardados muestran la preparación conocida. La ficha muestra oferta, preparación, fuentes y contacto antes de las fotografías. Explica la contaminación cruzada y distingue trazas, cocina compartida, mención sin protocolo y dato ausente.
- **Archivos modificados.** `app.js` y `estilos.css`.
- **Evidencia y pruebas.** T2.1 y T3.3 comprobaron trazas en Sapiens, cocina compartida en VOP y ausencia de datos en Área Café. [Tarjeta, antes](../evidencias/antes/M2_antes_tarjeta.png) · [Tarjeta, después](../evidencias/despues/M2_despues_tarjeta.png) · [Comparación de ficha](../evidencias/comparaciones/M2_comparacion_ficha.png).
- **Limitación.** 26 locales carecen de un campo de preparación. VOP aporta un dato de cocina compartida en la descripción, por lo que 25 de los 30 quedan sin señales de preparación en los campos revisados.

## M3 — Filtros y sus estados

- **Problema original.** Era difícil reconocer qué filtros seguían activos y qué datos faltantes excluían resultados. «Todos» ya recuperaba el catálogo en la V1 respaldada.
- **Origen del hallazgo.** EH-PDF EH04 y EH05, EH-DOCX EH02 y RC35 T3.
- **Necesidad y heurística.** N1, N5. Visibilidad, control y consistencia.
- **Solución implementada.** El mapa, la lista y el conteo usan la misma selección. Se pueden quitar filtros uno a uno y previsualizar cuántos resultados dará el borrador. «Todos» quita restricciones y conserva la consulta visible. «Limpiar todo» reinicia búsqueda, filtros y orden. La ubicación voluntaria, favoritos y ajustes se conservan.
- **Archivos modificados.** `GlutenMap_prototipo.html`, `estilos.css` y `app.js`.
- **Evidencia y pruebas.** T1.3 confirmó que el borrador de panaderías y pizza anticipa dos resultados y que cancelar devuelve la selección aplicada. T3.1 registró exclusiones por precio y valoración. [Antes](../evidencias/antes/M3_antes_filtros.png) · [Después](../evidencias/despues/M3_despues_filtros.png).
- **Limitación.** Las exclusiones se calculan sobre los candidatos que cumplen las otras condiciones. El registro explica cuándo falta cada dato.

## M4 — Precios y presupuesto

- **Problema original.** Con un máximo de $10.000, cuatro rangos de V1 excedían el límite. Algunas referencias corresponden a productos individuales.
- **Origen del hallazgo.** EH-PDF EH05 y RC35 T3. RC55 T3 orientó la revisión de la comparación.
- **Necesidad y heurística.** N5. Correspondencia con el mundo real y prevención de errores.
- **Solución implementada.** El rango conocido debe caber completo por defecto. Se pueden incluir cruces parciales con una advertencia explícita sobre qué límite rebasa el rango. Las referencias publicadas conservan sus fuentes, se distinguen los precios por persona y de productos, y el orden usa el mínimo con los desconocidos al final.
- **Archivos modificados.** `app.js` y `estilos.css`.
- **Evidencia y pruebas.** T3.1 y T3.2 confirmaron siete coincidencias completas, once con parciales, y el orden ascendente y descendente. [Antes](../evidencias/antes/M4_antes_presupuesto.png) · [Después](../evidencias/despues/M4_despues_presupuesto.png).
- **Limitación.** Los precios son referencias de las fuentes registradas y pueden variar. Quince locales carecen de un precio comparable.

## M5 — Consulta rápida

- **Problema original.** El mensaje y los canales de contacto estaban dispersos. La V1 respaldada ya incorporaba parte de D4.
- **Origen del hallazgo.** F2 D4, EH-PDF EH03, EH-DOCX EH03, RC35 T2 y RC55 T2.
- **Necesidad y heurística.** N4. Eficiencia, control y ayuda.
- **Solución implementada.** El mensaje editable pregunta por utensilios, superficies y hornos. Puede copiarse con la API, con el mecanismo alternativo o mediante selección manual. El enlace de WhatsApp usa el texto actual donde existe ese canal. Se conservan teléfono, sitio e Instagram registrados.
- **Archivos modificados.** `app.js` y `estilos.css`.
- **Evidencia y pruebas.** T2.2 comprobó el texto del enlace, los canales disponibles, la copia simulada y la recuperación manual. [Antes](../evidencias/antes/M5_antes_contacto.png) · [Después](../evidencias/despues/M5_despues_contacto.png).
- **Limitación.** Los enlaces se verificaron en el navegador sin contactar a comercios. El portapapeles físico queda pendiente.

## M6 — Buscador y recuperación

- **Problema original.** Las simulaciones señalaron dificultades con frases naturales. La V1 respaldada ya devuelve cuatro locales para «pizza sin gluten».
- **Origen del hallazgo.** EH-PDF EH06, RC35 T1 y RC55 T1.
- **Necesidad y heurística.** N1, N2. Flexibilidad, reconocimiento y recuperación.
- **Solución implementada.** La búsqueda cubre tildes, mayúsculas, frases de varias palabras, variantes alimentarias y errores frecuentes seleccionados. Las consultas relacionadas con celiaquía remiten al estado de preparación. Cuando el resultado queda vacío, se puede limpiar la consulta, quitar filtros o restablecer ambos.
- **Archivos modificados.** `app.js`, `GlutenMap_prototipo.html` y `estilos.css`.
- **Evidencia y pruebas.** T1.1 comprobó cuatro locales para pizza y dos para pizza en Providencia, además de tildes, sinónimos, corrección y recuperación. [Antes](../evidencias/antes/M6_antes_busqueda.png) · [Después](../evidencias/despues/M6_despues_busqueda.png).
- **Limitación.** El catálogo y el vocabulario de equivalencias son finitos.

## M7 — Móvil y accesibilidad

- **Problema original.** En pantallas pequeñas el acceso a búsqueda, lista y filtros se alargaba. El recorrido por teclado tenía menos puntos de entrada.
- **Origen del hallazgo.** EH-PDF EH07 y EH13, RC35 T1 y RC55 T1.
- **Necesidad y heurística.** N1, N3, N5, N7. Flexibilidad, consistencia y navegación.
- **Solución implementada.** El buscador y los accesos a mapa y lista tienen prioridad en móvil. Cuatro atajos aparecen al recibir foco. Se conservan el ajuste de texto y la preferencia de movimiento, y el foco vuelve a la acción que abrió el diálogo.
- **Archivos modificados.** `GlutenMap_prototipo.html`, `estilos.css` y `app.js`.
- **Evidencia y pruebas.** A1–A6 abarcan 12 combinaciones de pantalla y texto, zoom nativo de 400 %, acciones con teclado, contraste de colores seleccionados y axe-core. [Antes](../evidencias/antes/M7_antes_texto_200.png) · [Después](../evidencias/despues/M7_despues_texto_200.png).
- **Limitación.** Faltan pruebas con lectores de pantalla y dispositivos físicos. Los resultados se circunscriben a las vistas y estados probados.

El [índice de evidencias](../evidencias/INDICE.md) reúne las 33 imágenes. La [matriz](matriz_trazabilidad.md) conserva los identificadores de cada fuente.
