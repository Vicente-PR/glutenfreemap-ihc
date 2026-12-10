# Alcance y limitaciones

## Evaluación académica

- El informe anterior documenta tres entrevistas con personas reales de la fase previa. Se usó su síntesis de necesidades y decisiones como antecedente de diseño.
- Los dos documentos heurísticos contienen evaluaciones asistidas por IA. RC35 reúne acciones técnicas de navegador y apreciaciones del perfil simulado. RC55 presenta un recorrido hipotético y un SUS simulado. Sus tiempos técnicos y resultados simulados se conservan como antecedentes metodológicos.
- Esta entrega incorpora pruebas funcionales, comprobaciones de accesibilidad y evidencia real de Chrome. La pauta de Fase 3 solicita pruebas de usabilidad con personas, resultados por tarea, tiempos y errores observados, y respuestas SUS reales. Esa evidencia queda pendiente.
- **Declaración de uso de IA.** Se utilizó Codex para cotejar las evaluaciones, implementar la iteración, ejecutar y documentar comprobaciones técnicas, y preparar las comparaciones de las capturas reales. Cada lado de las comparaciones proviene directamente del navegador. Se añadieron títulos y notas fuera de los marcos originales.

## Datos y alcance del producto

| Punto | Estado y alcance |
|---|---|
| Preparación y fuentes | El catálogo registra cuatro campos de preparación. La descripción de VOP añade una referencia a cocina compartida. Quedan 25 locales sin una señal de preparación en los datos examinados. Las fuentes consultadas orientan preguntas al local y las revisiones conservan las fechas registradas. |
| Contacto | Algunos locales carecen de canales registrados. Se ofrece el mensaje editable para consulta por otros medios. La verificación de los enlaces no incluyó mensajes, llamadas ni apertura de servicios de contacto. |
| Precio y valoración | Quince locales carecen de precio comparable y 28 carecen de valoración. Las coincidencias describen el dato disponible y las referencias de productos conservan ese alcance. |
| EH-DOCX EH05 · Fotografías | Se conservan las ilustraciones existentes y la indicación visible en tarjeta y ficha. Incorporar fotografías auténticas de cada local queda fuera de la iteración. |
| EH-DOCX EH06 y EH-PDF EH16 · Cobertura | El catálogo cubre establecimientos de Santiago. La cartografía se extiende a Chile y cambia de título con la escala. El detalle nacional de calles depende del servicio cartográfico. |
| RC55 T3 · Comparación simultánea | Las fichas se consultan una a la vez. El registro de precios, los filtros, el orden y Guardados apoyan la comparación dentro del alcance solicitado. |
| Preferencias y Guardados | Se almacenan en el navegador. La disponibilidad entre visitas depende del almacenamiento local y la forma en que el navegador trata los archivos HTML locales. |

## Validación pendiente

- **Accesibilidad asistiva.** NVDA, VoiceOver y TalkBack quedan por comprobar. Axe-core dejó elementos para revisión manual de contraste. Falta ampliar la inspección a otros navegadores, dispositivos físicos y estados interactivos. La auditoría documenta evidencias parciales frente a WCAG 2.2 AA.
- **Copia, GPS y tacto.** Los resultados técnicos incluyen API de portapapeles simulada, selección manual, respuestas simuladas del GPS y tamaños de pantalla emulados. El portapapeles y la interacción de dispositivos físicos quedan pendientes.
- **Usabilidad.** La V2 está preparada para observar con usuarios reales T1 (encontrar una opción), T2 (comprender la preparación y localizar un canal) y T3 (comparar precios y guardar). Medir éxito, errores, tiempos humanos y SUS corresponde a esas sesiones.
- **Control de versiones.** La carpeta recibida funciona como espacio de trabajo local y el comando `git status` indicó ausencia de repositorio. La preservación se comprobó con hashes y comparación directa de archivos.
