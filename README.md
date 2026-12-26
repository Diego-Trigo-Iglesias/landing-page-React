# landing-page-React

Página de práctica con React 19 y Vite. Consume la API pública
[JSONPlaceholder](https://jsonplaceholder.typicode.com): al abrirla muestra la
lista de usuarios y, con el botón «LLamada a la Api», pasa a mostrar los
comentarios. Mientras espera indica «Cargando» y, si la petición falla, muestra
el error.

## Puesta en marcha

Requiere Node 24 (ver `.nvmrc`).

```sh
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint |
| `npm test` | Tests con Vitest |
| `npm run build` | Compila en `dist/`, la carpeta que publica Netlify |
| `npm run preview` | Sirve la compilación en local |

## Estructura

- `src/UserApp.jsx`: página y endpoint seleccionado.
- `src/components/userList.jsx`: lista y estados de carga y error.
- `src/components/hooks/useFetchData.js`: petición, con cancelación al cambiar de endpoint.
- `src/helpers/fetchData.js`: llamada a la API y comprobación del código HTTP.
