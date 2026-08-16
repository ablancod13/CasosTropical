# Auditoría técnica

Fecha de revisión: 16 de agosto de 2026.

## Hallazgos de la versión recibida

| Área | Comportamiento encontrado | Riesgo |
|---|---|---|
| Respuestas abiertas | Solo estaban en el estado React de `App.tsx` | Se perdían al recargar, cerrar o cambiar de caso |
| Entrega | El alumno escribía nombre/código al final y copiaba o descargaba un TXT | Identidad y contenido fácilmente modificables; no existía entrega centralizada |
| Intentos | Solo se retenía en memoria el número final de intentos | No quedaban opciones elegidas ni marcas temporales |
| Progreso | Solo `uam_completed_cases` en `localStorage` | Dato limitado al navegador y manipulable; el profesorado no podía verlo |
| Tiempo | No existía cronometraje | Imposible diferenciar duración total, actividad y tiempo fuera de la página |
| Copiar/pegar | No existía instrumentación | No había señales para revisión docente |
| Identidad | Se solicitaba al terminar | No vinculaba de forma fiable la sesión con la persona |
| Imágenes | Mezcla de PNG estáticos y dibujos SVG codificados en `InteractiveStudy.tsx` | El frotis del caso 1 no era un archivo sustituible y el componente supera 1.100 líneas |
| Secuencia | `canClick` y `isUnlocked` estaban fijados a `true` | Se podían abrir fases futuras y todos los casos desde el inicio |
| Backend | No había servidor, Firestore, autenticación ni llamadas Gemini | `express`, `dotenv`, `@google/genai` y la capacidad declarada en metadatos no correspondían al funcionamiento real |

## Cambios implementados

1. Identificación al inicio mediante Firebase Authentication. En modo local se usa una identidad de demostración claramente señalizada.
2. Perfil `users/{uid}` con roles `student` y `faculty`.
3. Una sesión centralizada por intento de caso en `caseSessions`.
4. Respuestas por fase en documentos inmutables `responses/{stageId}`; las reglas permiten crear una vez, pero no editar ni borrar.
5. Eventos inmutables por intento de pregunta y por operación de copiar/pegar.
6. Cronometraje por fase con tiempo activo, tiempo fuera de foco, pérdidas de foco y visitas.
7. Panel docente con búsqueda, resumen, detalle de respuestas y exportación CSV.
8. Carga de imágenes con Cloud Storage y referencias en `caseAssets`. Una sustitución prevalece sobre el recurso incluido en el código para todos los usuarios autenticados.
9. Bloqueo real de fases futuras y de casos avanzados hasta completar el anterior.
10. Identidad del informe final procedente del perfil autenticado y no de campos editables.

## Interpretación correcta de las señales

- `activeMs` es tiempo con la pestaña visible y la ventana enfocada.
- `awayMs` es tiempo con la app oculta o desenfocada.
- La diferencia entre marcas de servidor de inicio y envío aporta el tiempo total transcurrido.
- `copy_case_material` registra ámbito y número de caracteres seleccionados.
- `paste_into_answer` registra número de caracteres pegados, no una segunda copia del texto del portapapeles.
- Estas métricas son **indicios para revisión humana**, no detectores de fraude. No permiten saber qué web se visitó, qué se consultó en otro dispositivo, si se usó pantalla dividida ni el origen real del texto pegado. Los tiempos activos también son manipulables por un usuario técnicamente avanzado porque se calculan en el navegador.

Para una evaluación de alto impacto se recomienda integrar el simulador en el LMS institucional o añadir un endpoint servidor que firme los eventos. Aun así, ninguna solución web ordinaria puede demostrar por sí sola que no hubo consulta externa.

El distintivo de casos completados y el desbloqueo visual entre casos siguen usando `localStorage` para dar respuesta inmediata en el dispositivo. La fuente docente autoritativa es `caseSessions`; si el orden entre casos afecta a la nota, conviene derivar también ese desbloqueo desde sesiones completadas en Firestore.

## Mejoras posteriores recomendadas

1. Extraer el contenido de casos y la configuración de visualizadores a un editor docente en Firestore, evitando editar `cases.ts`.
2. Dividir `InteractiveStudy.tsx` en visualizadores pequeños registrados por tipo de estudio.
3. Añadir comparación de similitud entre respuestas de la cohorte como priorización, nunca como decisión automática.
4. Incorporar rúbricas por fase, comentarios docentes y estados `pendiente/revisado`.
5. Ofrecer exportación institucional (CSV completo o integración Moodle/Canvas) y política de borrado automático.
6. Eliminar dependencias actualmente sin uso después de confirmar con el desarrollador que no habrá funciones Gemini ni servidor Express.
