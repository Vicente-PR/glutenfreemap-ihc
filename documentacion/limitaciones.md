# Alcance y limitaciones

## Alcance del proyecto

GlutenFreeMap V2 es un prototipo universitario para explorar y comparar 30 establecimientos con opciones sin gluten en Santiago. La cartografía de respaldo abarca Chile y el título del mapa cambia con la escala (EH-DOCX EH06 y EH-PDF EH16). Las fichas se consultan de a una (RC55 T3). Los filtros, el orden por precio y Guardados ayudan a reunir y comparar alternativas. [Cobertura y comparación en la matriz](matriz_trazabilidad.md)

## Evaluación realizada

La síntesis de las tres entrevistas de Fase 2 aportó las necesidades y decisiones de diseño. Las evaluaciones heurísticas y los recorridos cognitivos simulados RC35 y RC55 orientaron la revisión de la interfaz. [Fuentes y método](matriz_trazabilidad.md#fuentes-y-método)

La verificación de V2 incluyó comprobaciones funcionales y de accesibilidad en Chrome. En R1 se simularon las respuestas de geolocalización. En T2.2 se simuló la API del portapapeles y se comprobó la selección manual del mensaje. La revisión de los enlaces de contacto se limitó a su construcción en el navegador. [Evaluación funcional](evaluacion_funcional.md)

Los comparativos usan capturas de V1 y V2 tomadas directamente en Chrome. Los títulos y las notas se añadieron fuera de los marcos originales. [Índice de evidencias](../evidencias/INDICE.md)

## Limitaciones de los datos

- **Preparación y fuentes.** Cuatro locales tienen un campo de preparación. La descripción de VOP aporta un dato adicional sobre cocina compartida. En los campos revisados, 25 locales carecen de información sobre preparación. Las fuentes y fechas registradas sirven de referencia para consultar a cada local.
- **Contacto.** Algunos locales carecen de canales registrados. El mensaje editable se puede usar para consultar por otros medios.
- **Precios y valoraciones.** Quince locales carecen de un precio comparable y 28 carecen de valoración. Los filtros usan los valores disponibles. Las referencias de productos describen el precio de esos productos.
- **Imágenes.** Las tarjetas y fichas identifican las imágenes como ilustraciones. Incorporar fotografías auténticas de cada local quedó fuera de esta iteración (EH-DOCX EH05).

## Limitaciones técnicas

- El mapa detallado de calles requiere conexión a internet y depende del servicio cartográfico.
- La persistencia de Guardados y preferencias depende del almacenamiento local y de cómo el navegador maneje los archivos HTML abiertos desde el disco.

## Validaciones pendientes

- **Usabilidad con participantes.** La pauta de Fase 3 exige observar a personas mientras buscan un local (T1), revisan la preparación y localizan un canal de consulta (T2), y comparan y guardan una alternativa (T3). Falta registrar éxito, tiempos y errores por tarea y aplicar el cuestionario SUS. El protocolo existente se preparó para V1. [Anexo A. Guion y protocolo](../protocolo/Anexo_A_Guion_y_protocolo.docx)
- **Accesibilidad.** Quedan por probar NVDA, VoiceOver y TalkBack, revisar manualmente los casos que dejó axe-core y ampliar la cobertura a otros navegadores y estados de la interfaz.
- **Dispositivos físicos.** Quedan por comprobar la interacción táctil, el GPS del dispositivo y la copia y el pegado en el portapapeles del sistema.

## Declaración de uso de inteligencia artificial

Durante el desarrollo de GlutenFreeMap se utilizaron herramientas de inteligencia artificial para organizar la información, sintetizar las entrevistas previas y revisar la redacción. También se usaron como apoyo para analizar la interfaz, elaborar las evaluaciones heurísticas EH-PDF y EH-DOCX y generar los recorridos cognitivos simulados RC35 y RC55.

Se utilizó Codex para cotejar las evaluaciones, apoyar la implementación de las mejoras de V2, ejecutar y documentar comprobaciones técnicas y preparar las comparaciones del antes y el después.

Las entrevistas de Fase 2 se realizaron con personas reales. Los recorridos simulados sirvieron para explorar posibles dificultades y las comprobaciones en Chrome verificaron el comportamiento del software. Las sesiones con participantes humanos que exige la pauta de Fase 3 siguen pendientes.
