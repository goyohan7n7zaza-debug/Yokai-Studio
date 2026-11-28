# Yokai Studio — primera versión visual

Esta carpeta contiene una **maqueta navegable / prototipo frontend** de Yokai Studio.

## Cómo probar
1. Descomprime el ZIP.
2. Abre `index.html` en un navegador para revisar la interfaz.
3. Para probar la instalación PWA y el caché sin conexión, publica los archivos en GitHub Pages (requiere HTTPS).

## Importante: qué funciona y qué no
- La navegación entre secciones funciona.
- El cambio de tema claro/oscuro funciona.
- El nombre mostrado se puede cambiar en este navegador.
- La interfaz es adaptable a móvil y escritorio.
- Hay un service worker básico para guardar la estructura visual.

**Todavía no hay autenticación real, registro de estudiantes, contraseñas, base de datos, almacenamiento de entregas, calificaciones persistentes, panel administrativo protegido, certificados PDF ni conexión con un modelo de IA.** Los datos numéricos y las secciones señaladas como demostración son ejemplos visuales, no datos reales.

## Próximas integraciones necesarias
1. Backend seguro y base de datos.
2. Autenticación con nombre de usuario y contraseña, códigos de recuperación y recuperación por administrador.
3. Roles y permisos para la cuenta administradora.
4. Almacenamiento privado para fotos opcionales, entregas y materiales.
5. Integración de IA mediante un backend; nunca guardar claves API en el JavaScript público.
6. Validación de archivos, límites de tamaño, moderación y protección de datos.
7. Generación y verificación de certificados.

## Kiro
La imagen original de Kiro no está incluida porque el archivo disponible en esta conversación era una captura de la comunidad de WhatsApp, no la imagen de la mascota. El marcador temporal se sustituirá por el archivo original sin modificar su apariencia cuando se proporcione.
