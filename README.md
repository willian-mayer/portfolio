# Portfolio (Next.js 16)

Portfolio sencillo con foto, breve descripción, 8 videos de YouTube, 8 de TikTok y una invitación final para contactarte.

## Cómo usarlo

```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Personalizar (todo en un solo archivo)

Edita **`src/data/portfolio.ts`**:

- `name`, `role`, `bio`: tu nombre, a qué te dedicas y tu breve descripción.
- `photo`: pon tu foto en la carpeta `public/` (ej. `public/profile.jpg`) y escribe `photo: "/profile.jpg"`.
- `youtube`: 8 links (sirven `youtube.com/watch?v=...`, `youtu.be/...` y `youtube.com/shorts/...`).
- `tiktok`: 8 links del tipo `https://www.tiktok.com/@usuario/video/1234567890123456789`.
- `testimonials`: 4 testimonios con `message` (mensaje), `author` (autor) y `role` (opcional, ej. "YouTuber").
- `contact`: título, texto, email del botón y tus redes (deja `url: ""` para ocultar una).

Si un espacio de video queda vacío (`""`), se muestra un recuadro indicando que falta el link.

## Publicarlo

La forma más fácil es subir el proyecto a GitHub e importarlo en https://vercel.com (gratis). 
