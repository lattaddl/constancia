# RedOwn

PWA para organizar entrenamiento, hábitos, estudio y diario.

## Estructura
- `public/web/` código de la app
  - `js/nucleo/` estado, registros y sincronización
  - `js/ui/` componentes, calendario y vistas
  - `js/cuenta/` sesión y notificaciones
  - `img/` logo, icono y portada
- `public/estilos/app.css` estilos con Tailwind
- `supabase/` base de datos y función de avisos

Los archivos JS son scripts clásicos que comparten variables: respetá el orden de `index.html`. Pasarlos a módulos ES es una mejora pendiente.

## Comandos (dentro de `public/`)
- `npm install` una vez
- `npm run dev` compila y abre la app en localhost
- `npm run format` ordena el código

Vercel compila solo en cada `git push` (`public/vercel.json`).
