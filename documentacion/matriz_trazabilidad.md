# Matriz de trazabilidad de GlutenFreeMap V2

## Fuentes y método

| Clave | Fuente | Alcance |
|---|---|---|
| F2 | *Informe_GlutenFreeMap.pdf* | Documenta tres entrevistas con personas reales. Las necesidades están en la sección 2.5, las decisiones en la tabla 11 y la trazabilidad previa en la tabla 12. |
| EH-PDF | *Evaluación heurística de GlutenMap (v1).pdf* | Evaluación heurística de apoyo. Las referencias conservan sus códigos EH originales. |
| EH-DOCX | *Evaluación heurística de apoyo · GlutenFreeMap.docx* | Segunda evaluación heurística de apoyo. Sus códigos EH son propios de este documento. |
| RC35 | *Simulación 2 – Recorrido cognitivo de GlutenMap* | Recorrido simulado con un perfil de 35 años. El informe distingue los pasos ejecutados en el navegador de las apreciaciones simuladas. T1–T3, pp. 1–4. |
| RC55 | *Informe de Recorrido Cognitivo Simulado - GlutenFreeMap.pdf* | Recorrido simulado con un perfil de 55 años mediante inspección hipotética del HTML, sin navegador interactivo. T1–T3, pp. 2–3. |
| PAUTA | *Evaluacion_HCI_Laboratorio_Fase3.pdf* | Requisitos de la Fase 3, incluidas las sesiones con participantes, el registro por tarea y el cuestionario SUS. |

Los recorridos RC35 y RC55 plantean posibles dificultades. Las comprobaciones técnicas verifican el comportamiento de V1 o V2 en Chrome y se documentan en la [evaluación funcional](evaluacion_funcional.md). Las entrevistas con personas corresponden a Fase 2. Las sesiones de usabilidad de Fase 3 siguen pendientes.

Los códigos de cada fila conservan su significado en la fuente citada. V1 designa el archivo publicado que se respaldó y se ejecutó para esta entrega. El apoyo de las herramientas utilizadas se describe en la [declaración de uso de inteligencia artificial](limitaciones.md#declaración-de-uso-de-inteligencia-artificial).

## Códigos de Fase 2

| Código | Necesidad original |
|---|---|
| N1 | Encontrar lugares con opciones sin gluten sin invertir demasiado tiempo en buscar. |
| N2 | Saber qué tipos de comida y qué variedad ofrece cada lugar antes de ir. |
| N3 | Entender qué se sabe y qué no se sabe sobre la preparación y la contaminación cruzada. |
| N4 | Resolver dudas con el local antes de ir, sin depender de preguntar en persona. |
| N5 | Comparar alternativas según precio, distancia y tipo de comida. |
| N6 | Encontrar lugares que sirvan para salir con personas que comen con gluten. |
| N7 | Saber de dónde viene la información y cuándo se revisó, para decidir cuánto confiar en ella. |

| Código | Decisión original resumida |
|---|---|
| D1 | Mapa, buscador y filtros rápidos a la vista al abrir, sin registro. |
| D2 | Lista de resultados equivalente al mapa. |
| D3 | Separar oferta y preparación, con fuente y fecha. |
| D4 | Contacto y mensaje sugerido para copiar o abrir en WhatsApp. |
| D5 | Filtros, orden y mensajes de estado, incluida recuperación sin resultados. |
| D6 | Texto de 100 % a 200 %, reflujo, foco visible, objetivos táctiles y leyenda. |
| D7 | Búsqueda por comuna si se rechaza la ubicación. |
| D8 | Tipos de comida, opciones y carta, con distinción de carta completa y parcial. |
| D9 | Guardados para reunir candidatos. |

## Mejoras y evidencias

| Necesidad original | Decisión de diseño original | Hallazgo de evaluación | Mejora implementada | Evidencia antes | Evidencia después | Estado |
|---|---|---|---|---|---|---|
| N1, N3, N7 | D1, D3, D6 | EH-PDF EH01, EH08 y EH12 · EH-DOCX EH01 · RC35 T1. El símbolo ✓ sugiere verificación y la agrupación requiere explicación. | M1. Cuatro símbolos, leyenda accesible, grupo numerado y explicación del tipo de fuente. | [Mapa V1](../evidencias/antes/M1_antes_marcadores.png) | [Mapa V2](../evidencias/despues/M1_despues_marcadores.png) | Implementada · T1.2 |
| N2, N3, N7 | D3 | EH-PDF EH02 · EH-DOCX EH04 · RC35 T2 · RC55 T2. La advertencia de preparación se descubre tarde. | M2. Estado temprano de preparación, fuentes visibles en ficha y texto para los datos ausentes. | [Tarjeta V1](../evidencias/antes/M2_antes_tarjeta.png) | [Tarjeta V2](../evidencias/despues/M2_despues_tarjeta.png) | Implementada · T2.1, T3.3 |
| N1, N5 | D1, D2, D5 | EH-PDF EH04 y EH05 · EH-DOCX EH02 · RC35 T3. Difícil reconocer filtros activos y exclusiones. | M3. Etiquetas eliminables, borrador con conteo, cancelación y acciones de restablecimiento. | [Filtros V1](../evidencias/antes/M3_antes_filtros.png) | [Filtros V2](../evidencias/despues/M3_despues_filtros.png) | Implementada · T1.3, T3.1, T3.2 |
| N5 | D5, D9 | EH-PDF EH05 · RC35 T3, p. 3. Rangos que excedían el máximo y precios de producto presentados como gasto por persona. RC55 T3 describe la dificultad hipotética de comparar. | M4. Rango completo por defecto, opción parcial señalizada, tipos de precio y orden por mínimo. | [Presupuesto V1](../evidencias/antes/M4_antes_presupuesto.png) | [Presupuesto V2](../evidencias/despues/M4_despues_presupuesto.png) | Implementada · T3.1–T3.3 |
| N4 | D4 | EH-PDF EH03 · EH-DOCX EH03 · RC35 T2 · RC55 T2. Algunos locales carecen de contacto y los canales estaban dispersos. | M5. Consulta editable, copia, enlace preparado y texto específico cuando faltan canales. | [Consulta V1](../evidencias/antes/M5_antes_contacto.png) | [Consulta V2](../evidencias/despues/M5_despues_contacto.png) | Implementada · T2.2 |
| N1, N2 | D1, D5, D7, D8 | EH-PDF EH06 · RC35 T1 · RC55 T1. Las búsquedas naturales y su recuperación necesitan mejor cobertura. | M6. Tildes, variantes, frases con comuna, correcciones seleccionadas y opciones de recuperación. | [Búsqueda V1](../evidencias/antes/M6_antes_busqueda.png) | [Búsqueda V2](../evidencias/despues/M6_despues_busqueda.png) | Implementada · T1.1 |
| N1, N3, N5, N7 | D2, D3, D6 | EH-PDF EH07 y EH13 · RC35 T1 · RC55 T1. Densidad móvil y acceso por teclado a lista, fichas y ajuste de texto. | M7. Atajos visibles al foco, prioridad del buscador, reflujo y accesos a ambas vistas. | [Móvil V1](../evidencias/antes/M7_antes_texto_200.png) | [Móvil V2](../evidencias/despues/M7_despues_texto_200.png) | Implementada · A1–A6, con verificación asistiva pendiente |

## Diferencias entre fuentes y la V1 respaldada

- **Filtros, EH-PDF EH04 y EH-DOCX EH02.** En la secuencia reproducida, V1 ya vuelve a 30 al pulsar «Todos». V2 conserva ese resultado, añade la retirada individual y explica cuándo sigue activa una búsqueda.
- **Consulta, EH-PDF EH03 y EH-DOCX EH03.** V1 ya abre un panel de mensaje y una acción de WhatsApp. V2 conserva D4 y mejora la edición, la copia y el estado sin canales.
- **Búsqueda, RC35 T1.** El documento registra cero resultados para «pizza sin gluten». La V1 respaldada devuelve cuatro. V2 mantiene esos cuatro y mejora consultas por frase y recuperación.
- **Presupuesto, RC55 T3.** La inspección hipotética describe ausencia de filtro económico. La ejecución de V1 confirma un máximo editable que devuelve once locales, incluidos cuatro rangos que lo superan. En V2 quedan siete con el criterio predeterminado.
- **Leyenda, alcance y guardados.** La línea base ya incluye una leyenda, cartografía de Chile a solicitud y «Deshacer» en Guardados. EH-DOCX EH01, EH06 y EH07 y EH-PDF EH14 reflejan estados de las versiones examinadas por sus fuentes. La V2 ensayada conserva los tres mecanismos.

Los hallazgos sobre datos incompletos, fotografías ilustrativas, cobertura y comparación simultánea se registran en [Alcance y limitaciones](limitaciones.md).
