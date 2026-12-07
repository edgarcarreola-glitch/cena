# La mesa familiar · Año Nuevo

## Dos ligas, en dos etapas

1. Comparte `tusitio.netlify.app/proponer`. Cada persona registra dos comidas y puede agregar bebida, postre u otro aporte opcionalmente.
2. Cuando estén listas las propuestas, comparte `tusitio.netlify.app/votar`. Ahí solo se muestran las comidas. Cada nombre tiene un voto y puede cambiarlo.

## Publicar en Netlify

Conecta esta carpeta a un repositorio GitHub e impórtalo en Netlify. Deja vacíos el comando de build y el directorio base; `netlify.toml` configura `public` como directorio publicado y `netlify/functions` como funciones. Netlify instala la dependencia indicada en `package.json` y publica la función que guarda propuestas y votos.
