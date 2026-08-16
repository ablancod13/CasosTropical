# Traspaso a Google AI Studio

## Flujo recomendado

1. Mantener este proyecto en un repositorio Git accesible al desarrollador original.
2. En Google AI Studio Build mode, importar el repositorio desde **Add files (+) > Import from GitHub**, o aplicar estos cambios sobre el repositorio ya conectado.
3. Abrir **Settings > Integrations > Firebase Firestore & Auth** y seleccionar el proyecto de Google Cloud aprobado por la UAM.
4. Elegir una ubicación europea aprobada antes de confirmar. La primera ubicación queda asociada al resto de servicios y no se puede cambiar desde la integración.
5. Activar Email/Password en Firebase Authentication si se utilizarán códigos y claves aleatorias. La integración automática suele preparar Google Sign-In; los proveedores adicionales se activan en Firebase Console.
6. Activar Cloud Storage en Firebase Console. Actualmente requiere un proyecto Blaze; si no se acepta facturación, usar temporalmente imágenes dentro de `public/` y volver a publicar la app.
7. Conservar o adaptar `src/lib/firebase.ts`, `firestore.rules` y `storage.rules`. Revisar las reglas generadas por AI Studio antes de desplegar.
8. Crear perfiles `users/{uid}` y al menos un usuario docente con `role: faculty`.
9. Publicar desde **Share > Publish**, probar con una cuenta de alumno y otra docente, y confirmar la región/retención con el DPD de la UAM.

## Prompt de continuidad para el agente de AI Studio

Copiar este texto en el proyecto original si el desarrollador prefiere que AI Studio sea quien aplique o reconcilie los cambios:

> Conserva el diseño, los dos casos clínicos y todo su contenido médico. Integra Firebase Authentication, Cloud Firestore y Cloud Storage usando el proyecto seleccionado en Settings > Integrations. Debe existir acceso al inicio con código/contraseña para alumnos y correo/contraseña para profesores, perfiles `users/{uid}` con roles `student` y `faculty`, y una sesión `caseSessions` por intento. Guarda cada razonamiento por fase como documento inmutable `responses/{stageId}` y cada intento de pregunta o señal de copiar/pegar como evento append-only. Cronometra por fase tiempo activo, tiempo fuera de foco y pérdidas de foco. No guardes una copia independiente del contenido del portapapeles. Añade un panel docente con búsqueda, detalle, exportación CSV y carga de imágenes JPG/PNG/WebP/GIF de hasta 10 MB; la imagen publicada debe sustituir la posición correspondiente para todos los usuarios autenticados. Mantén `firestore.rules` y `storage.rules` con denegación por defecto y permisos por rol. No permitas abrir fases futuras. No elimines los visualizadores interactivos existentes. Ejecuta TypeScript y build al terminar.

## Sustituir el frotis del caso 1

Con Firebase y un perfil docente activos:

1. Entrar en **Área docente > Imágenes de los casos**.
2. Elegir `CASO-1-FJD-2026`, `Fase 1`, `Imagen 1`.
3. Seleccionar el archivo del ordenador y, si procede, escribir un nuevo pie.
4. Pulsar **Publicar imagen**.

La aplicación consultará `caseAssets/CASO-1-FJD-2026__1__0` y mostrará la nueva imagen en vez del diagrama SVG codificado. El cambio es inmediato para los usuarios autenticados.

## Privacidad y evaluación

El registro no debe ser oculto. La interfaz informa al inicio de las categorías de datos y registra los eventos sin mostrar alertas durante el caso. Antes de producción, sustituir el texto provisional por el aviso aprobado por la UAM, incluyendo responsable, finalidad, base jurídica, destinatarios, transferencias, conservación y ejercicio de derechos. Las señales de foco y portapapeles deben someterse a revisión humana y no producir sanciones automáticas.
