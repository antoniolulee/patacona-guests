# La Patacona · Guest manuals and València guide

Sitio estático en Astro y Tailwind CSS. El contenido para huéspedes está en inglés, como en los documentos originales.

| Página | Ruta |
| --- | --- |
| Manual Patacona 1 | `/manuales/patacona-1/` |
| Manual Patacona 9 | `/manuales/patacona-9/` |
| Guía compartida | `/guia/` |
| Preguntas frecuentes | `/guia/preguntas-frecuentes/` |

Las rutas de esta tabla son relativas a la raíz del proyecto. En GitHub Pages comienzan por `/patacona-guests`. Comparte con cada huésped el enlace de su manual. Los manuales enlazan a la guía y a las preguntas frecuentes. Las páginas compartidas solo enlazan a otras páginas de la guía y a recursos externos.

## Editar el contenido

- **Restaurantes y barrios.** Edita `src/data/restaurants.json` y `src/data/neighbourhoods.json`. Usa el mismo identificador de barrio en el campo `zone`. Astro genera las páginas de barrio a partir de esos datos. Un script pequeño activa los filtros del directorio. La lista completa y las páginas de barrio funcionan sin JavaScript.
- **Manuales.** Las puertas 1 y 9 comparten el contenido y los horarios de `src/data/manuals.js`. Cada página muestra su número de puerta y los datos de su propia red Wi-Fi.
- **Guía compartida.** Los archivos de `src/data/` contienen las fichas, los planes, el transporte, las preguntas y los eventos. Revisa horarios, precios y fechas con los enlaces oficiales antes de compartir. En los fragmentos HTML, usa `@/ruta/` para enlazar dentro de la guía y `#id` para saltos dentro de la página.

Todas las páginas incluyen `noindex,nofollow`. Se permite rastrear el HTML para que los buscadores puedan leer la etiqueta. GitHub Pages publica HTML accesible desde cualquier enlace directo. Los nombres de red y las contraseñas de Wi-Fi son públicos en los manuales. Envía las instrucciones privadas de acceso al apartamento y el contacto privado mediante Airbnb. Los saltos internos y los enlaces de teléfono conservan su comportamiento habitual. Los enlaces a otras páginas se abren en otra pestaña.

La foto de la portada es [Panorámica la Patacona Alboraya 1](https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_la_Patacona_Alboraya_1.jpg), de JaGa9480, con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Desarrollo y publicación

Usa Node 24. Ejecuta `npm ci` y `npm run dev` para trabajar en local. Antes de abrir un PR, ejecuta `npm run build` y `npm run verify`. La verificación comprueba las rutas, los enlaces internos, la separación de los manuales y `noindex`.

1. Crea una rama desde `main` para cada cambio.
2. Haz commit en la rama y abre un pull request hacia `main`.
3. Espera al resultado del build y revisa el contenido que has cambiado.
4. Fusiona el pull request. GitHub Actions construye y publica el sitio después del merge.

En **Settings → Pages**, el origen debe ser **GitHub Actions**. La acción indica la URL del despliegue. El workflow configura el prefijo del repositorio al compilar.
