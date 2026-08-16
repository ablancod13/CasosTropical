# Modelo de datos y seguridad

## Colecciones

### `users/{uid}`

Documento administrado por el profesorado:

```json
{
  "role": "student",
  "displayName": "Nombre Apellidos",
  "studentCode": "UAM-2026-01"
}
```

El rol puede ser `student` o `faculty`. Para un profesor se recomienda usar su correo institucional como cuenta de Firebase Authentication.

### `caseSessions/{sessionId}`

Contiene identidad, caso, estado, marcas de servidor y resúmenes acumulados por fase. Los resúmenes facilitan el listado docente, pero el registro probatorio principal está en las subcolecciones inmutables.

### `caseSessions/{sessionId}/responses/{stageId}`

Instantánea sellada de la respuesta abierta, tiempos acumulados en el momento del envío y contadores de copiar/pegar. Las reglas admiten `create`, pero deniegan `update` y `delete` para todos.

### `caseSessions/{sessionId}/events/{eventId}`

Eventos append-only:

- `question_attempt`: fase, pregunta, opciones, acierto e intento.
- `copy_case_material`: fase, ámbito y caracteres seleccionados.
- `paste_into_answer`: fase, ámbito y caracteres pegados.
- `copy_from_answer`: fase, ámbito y caracteres copiados.

No se guarda una copia independiente del portapapeles.

### `caseAssets/{caseId__stageId__slotIndex}`

Referencia activa a una imagen de Cloud Storage, con pie, tipo MIME, tamaño y autor de la subida. Al reemplazar una posición se conserva el archivo anterior en Storage para evitar borrados accidentales; puede añadirse después una tarea de limpieza/versionado.

## Reglas incluidas

- `firestore.rules`: alumnos solo ven sus sesiones; profesorado ve todas; respuestas y eventos no pueden modificarse ni borrarse.
- `storage.rules`: todos los autenticados leen imágenes; solo `faculty` puede publicar; formatos JPG, PNG, WebP o GIF; máximo 10 MB.

Las reglas deben desplegarse y probarse con Firebase Emulator o Rules Playground antes de producción. AI Studio puede regenerarlas, por lo que deben mantenerse también en el código canónico.

## Alta de hasta 40 alumnos

Opción recomendada si la UAM no desea usar cuentas Google:

1. Activar el proveedor **Email/Password** en Firebase Authentication.
2. Generar códigos aleatorios y contraseñas únicas de al menos 14 caracteres.
3. Crear cada cuenta con correo técnico `CODIGO@alumnos.casos-uam.invalid`.
4. Crear el documento `users/{uid}` correspondiente con `role: student`, nombre y código.
5. Entregar las credenciales individualmente por un canal institucional y exigir cambio o rotación si se filtran.

La app transforma automáticamente un código sin `@` al dominio definido en `VITE_STUDENT_EMAIL_DOMAIN`. La alternativa con menos administración es el inicio de sesión Google con cuentas institucionales UAM, si la política de identidad lo permite.
