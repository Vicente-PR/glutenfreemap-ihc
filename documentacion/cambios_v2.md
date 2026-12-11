# Cambios de GlutenFreeMap V2

V2 parte de la versión publicada que se conservó como V1. Los cambios se hicieron en el [HTML](../versiones/v2/fuente/GlutenMap_prototipo.html), el [CSS](../versiones/v2/fuente/estilos.css) y el [JavaScript](../versiones/v2/fuente/app.js). El [catálogo](../versiones/v2/fuente/locales.js) conserva los datos de los 30 establecimientos.

## M1 — Marcadores y leyenda

- **Problema.** Dos símbolos agrupaban fuentes distintas y el visto bueno podía interpretarse como una verificación.
- **Origen.** EH-PDF EH01, EH08 y EH12, EH-DOCX EH01 y RC35 T1.
- **Necesidades y heurísticas.** N1, N3 y N7. Reconocimiento, correspondencia con el mundo real y prevención de errores.
- **Solución.** Los marcadores distinguen cocina declarada (C), carta declarada (≡), opciones anunciadas (+) e información de terceros (i). Cada símbolo se asigna según los datos ya registrados y cada marcador tiene un nombre accesible. La leyenda explica cómo leer la información, los grupos y los puntos aproximados.
- **Archivos.** `GlutenMap_prototipo.html`, `estilos.css` y `app.js`.
- **Evidencia.** T1.2 verificó los cuatro símbolos, la leyenda móvil y la apertura de un grupo con Enter. [Antes](../evidencias/antes/M1_antes_marcadores.png) · [Después](../evidencias/despues/M1_despues_marcadores.png)
- **Limitación.** Falta observar cómo interpretan los símbolos los participantes.

## M2 — Preparación y contaminación cruzada

- **Problema.** Para encontrar la advertencia sobre preparación, a veces había que abrir la ficha completa y desplazarse.
- **Origen.** EH-PDF EH02, EH-DOCX EH04, RC35 T2 y RC55 T2.
- **Necesidades y heurísticas.** N2, N3 y N7. Prevención de errores y visibilidad del estado.
- **Solución.** La tarjeta, la vista rápida, la ficha y Guardados muestran la información disponible sobre preparación. La ficha sitúa la oferta, la preparación, las fuentes y el contacto antes de las imágenes. También explica la contaminación cruzada y distingue trazas, cocina compartida, menciones sin protocolo y datos ausentes.
- **Archivos.** `app.js` y `estilos.css`.
- **Evidencia.** T2.1 y T3.3 cubrieron las trazas en Sapiens, la cocina compartida en VOP y la falta de datos en Área Café. [Tarjeta antes](../evidencias/antes/M2_antes_tarjeta.png) · [Tarjeta después](../evidencias/despues/M2_despues_tarjeta.png) · [Comparación de la ficha](../evidencias/comparaciones/M2_comparacion_ficha.png)
- **Limitación.** En 25 locales falta información sobre preparación. [Limitaciones de los datos](limitaciones.md#limitaciones-de-los-datos)

## M3 — Filtros y sus estados

- **Problema.** Costaba identificar los filtros activos y entender qué datos faltantes dejaban fuera algunos resultados. En la secuencia comprobada, «Todos» ya recuperaba los 30 locales en V1.
- **Origen.** EH-PDF EH04 y EH05, EH-DOCX EH02 y RC35 T3.
- **Necesidades y heurísticas.** N1 y N5. Visibilidad, control y consistencia.
- **Solución.** Mapa, lista y contador usan la misma selección. Se pueden quitar filtros por separado y ver el conteo antes de aplicar el borrador. «Todos» quita las restricciones y conserva la búsqueda. «Limpiar todo» reinicia búsqueda, filtros y orden, y conserva la ubicación voluntaria, Guardados y preferencias.
- **Archivos.** `GlutenMap_prototipo.html`, `estilos.css` y `app.js`.
- **Evidencia.** T1.3 verificó que el borrador de panaderías y pizza anticipaba dos resultados y que cancelar recuperaba la selección aplicada. T3.1 registró exclusiones por precio y valoración. [Antes](../evidencias/antes/M3_antes_filtros.png) · [Después](../evidencias/despues/M3_despues_filtros.png)
- **Limitación.** El conteo de exclusiones considera los locales que cumplen las demás condiciones.

## M4 — Precios y presupuesto

- **Problema.** Con un máximo de $10.000, V1 mostraba cuatro rangos que lo superaban. Algunas referencias de precio correspondían a productos individuales.
- **Origen.** EH-PDF EH05 y RC35 T3. RC55 T3 orientó la revisión de la comparación.
- **Necesidad y heurísticas.** N5. Correspondencia con el mundo real y prevención de errores.
- **Solución.** Por defecto, el rango completo debe quedar dentro del presupuesto. Si se permiten coincidencias parciales, se indica el límite que se rebasa. Se conservan las fuentes, se distinguen los precios por persona y por producto, y el orden usa el mínimo de cada rango. Los locales sin precio quedan al final.
- **Archivos.** `app.js` y `estilos.css`.
- **Evidencia.** T3.1 y T3.2 confirmaron siete coincidencias completas, once al incluir las parciales y el orden en ambas direcciones. [Antes](../evidencias/antes/M4_antes_presupuesto.png) · [Después](../evidencias/despues/M4_despues_presupuesto.png)
- **Limitación.** Los precios son referenciales y pueden variar. Quince locales carecen de un precio comparable.

## M5 — Consulta rápida

- **Problema.** El mensaje y los canales de contacto quedaban en distintos lugares. La V1 respaldada ya incluía un panel de mensaje y una acción de WhatsApp.
- **Origen.** F2 D4, EH-PDF EH03, EH-DOCX EH03, RC35 T2 y RC55 T2.
- **Necesidad y heurísticas.** N4. Eficiencia, control y ayuda.
- **Solución.** El mensaje editable pregunta por utensilios, superficies y hornos. Se puede copiar con la API del portapapeles, con el mecanismo alternativo o mediante selección manual. Si hay WhatsApp registrado, el enlace usa el texto editado. Se mantienen los teléfonos, sitios e Instagram del catálogo.
- **Archivos.** `app.js` y `estilos.css`.
- **Evidencia.** T2.2 comprobó el texto del enlace, los canales disponibles, la copia con una API simulada y la selección manual. [Antes](../evidencias/antes/M5_antes_contacto.png) · [Después](../evidencias/despues/M5_despues_contacto.png)
- **Limitación.** La revisión de los enlaces se limitó al navegador. Falta verificar el portapapeles del sistema en dispositivos físicos.

## M6 — Buscador y recuperación

- **Problema.** Los recorridos simulados señalaron dificultades con las frases naturales. La V1 respaldada ya devolvía cuatro locales al buscar «pizza sin gluten».
- **Origen.** EH-PDF EH06, RC35 T1 y RC55 T1.
- **Necesidades y heurísticas.** N1 y N2. Flexibilidad, reconocimiento y recuperación.
- **Solución.** El buscador admite tildes, mayúsculas, frases de varias palabras, variantes alimentarias y algunos errores frecuentes. Las consultas sobre celiaquía remiten a la información de preparación. Cuando la búsqueda queda vacía, se puede borrar la consulta, quitar los filtros o restablecer ambos.
- **Archivos.** `app.js`, `GlutenMap_prototipo.html` y `estilos.css`.
- **Evidencia.** T1.1 comprobó cuatro resultados para «pizza sin gluten» y dos para pizza en Providencia, además de tildes, sinónimos, correcciones y recuperación. [Antes](../evidencias/antes/M6_antes_busqueda.png) · [Después](../evidencias/despues/M6_despues_busqueda.png)
- **Limitación.** La búsqueda cubre el catálogo disponible y un conjunto acotado de equivalencias.

## M7 — Móvil y accesibilidad

- **Problema.** En pantallas pequeñas se necesitaban más pasos para llegar al buscador, la lista y los filtros. El recorrido con teclado tenía menos puntos de entrada.
- **Origen.** EH-PDF EH07 y EH13, RC35 T1 y RC55 T1.
- **Necesidades y heurísticas.** N1, N3, N5 y N7. Flexibilidad, consistencia y navegación.
- **Solución.** En móvil se priorizan el buscador y los accesos a mapa y lista. Cuatro atajos se hacen visibles al recibir el foco. Se mantienen el ajuste de texto y la preferencia de movimiento reducido. Al cerrar un diálogo, el foco vuelve al control que lo abrió.
- **Archivos.** `GlutenMap_prototipo.html`, `estilos.css` y `app.js`.
- **Evidencia.** A1–A6 abarcan 12 combinaciones de pantalla y tamaño de texto, zoom nativo al 400 %, teclado, contraste de colores seleccionados y axe-core. [Antes](../evidencias/antes/M7_antes_texto_200.png) · [Después](../evidencias/despues/M7_despues_texto_200.png)
- **Limitación.** Los resultados cubren las vistas y los estados probados. Faltan pruebas con lectores de pantalla y dispositivos físicos.

El [índice de evidencias](../evidencias/INDICE.md) reúne las 33 imágenes. La [matriz](matriz_trazabilidad.md) conserva los identificadores de cada fuente. Los procedimientos y resultados están en la [evaluación funcional](evaluacion_funcional.md).
