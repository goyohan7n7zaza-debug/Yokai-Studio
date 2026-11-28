# Yokai Studio — prototipo de acceso

Incluye la interfaz de inicio de sesión, registro y recuperación basada en las decisiones del proyecto: registro abierto, usuario y contraseña solamente, sin correo ni datos personales; código personal de recuperación y solicitud de restablecimiento al administrador si se pierde.

**No es autenticación real todavía.** No guarda contraseñas, no crea cuentas ni verifica sesiones. Para habilitarlo se necesita un backend seguro, base de datos, almacenamiento de contraseñas con hash, protección contra intentos repetidos y permisos de administrador. Nunca publiques claves privadas ni contraseñas en GitHub o JavaScript del navegador.

Sube estos archivos a la raíz del repositorio y reemplaza `index.html`, `styles.css` y `manifest.json` anteriores. Añade `auth.js`.
