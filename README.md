# Aborígenes Ethan

Web estática para primer grado sobre los pueblos originarios de Venezuela. Incluye un recorrido visual de cuatro paradas, cuatro historias, ocho juegos (preguntas con imágenes, atrapar alimentos, clasificar por pueblo, memoria, pesca de letras, patrones de la manta wayúu, ordenar la historia y un reto final), un pasaporte de sellos y estrellas, y una guía docente.

## Vercel

Importar este repositorio desde **Add New → Project** y elegir el preset **Other**. El archivo `vercel.json` indica que el sitio está en `public/`. No requiere comando de compilación, variables de entorno ni base de datos.

## Desarrollo

Servir `public/` con un servidor HTTP estático, por ejemplo `python3 -m http.server --directory public 8000`. Las lecciones y el contenido de los juegos están en `public/content.js`; la lógica de cada juego está en `public/juegos.js` y los sonidos y el confeti en `public/efectos.js`. Las escenas de fondo tienen animación sin sonido y respetan la preferencia de movimiento reducido. El progreso se guarda únicamente en el navegador.

Las ilustraciones son recreaciones educativas. La guía docente enlaza las fuentes que respaldan los ejemplos.
