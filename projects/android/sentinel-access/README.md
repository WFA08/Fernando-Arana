
# Sentinel Access

Aplicación Android de control de acceso para registrar y consultar entradas y salidas de personas y vehículos. Desarrollé el proyecto con **React Native, Expo y TypeScript**.

## Flujos de la aplicación

- **Registro de accesos.** Formularios diferenciados para personas y vehículos, con validación de identificadores y patentes.
- **Entradas y salidas.** Registro de movimientos para consultar el historial y revisar los accesos abiertos.
- **Búsqueda.** Consulta de registros previos desde el dispositivo.

## Decisiones de desarrollo

- Organicé las pantallas con Expo Router y reutilicé componentes de formulario para mantener una experiencia consistente entre flujos.
- Separé la interfaz, las reglas de registro y las consultas de datos para poder cambiar cada parte de forma independiente.
- Usé SQLite para persistir y consultar los movimientos en el dispositivo.

Esta ficha es una muestra de portafolio. La aplicación y su código fuente se mantienen privados.

## Demo de portafolio

La sección Proyectos del portafolio permite probar un flujo web simplificado de entradas y salidas con registros ficticios. La demo mantiene esos registros en memoria durante la sesión.
