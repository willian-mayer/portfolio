# Portfolio (Next.js 16)

Portfolio sencillo con foto, breve descripción, 10 videos de TikTok, testimonios y una invitación final para contactarte.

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
- `work`: tus 10 videos. Cada uno tiene:
  - `video`: link del video (ver abajo cómo subirlo a Cloudinary).
  - `poster` (opcional): imagen de portada. Si lo dejas vacío, se usa un fotograma del video.
  - `tiktok` (opcional): link al TikTok original. Aparece un botón "TikTok".
  - `title` (opcional): texto corto sobre el video.
- `testimonials`: 4 testimonios con `message` (mensaje), `author` (autor) y `role` (opcional, ej. "YouTuber").
- `contact`: título, texto, email del botón y tus redes (deja `url: ""` para ocultar una).

Si un espacio de video queda vacío (`""`), se muestra un recuadro indicando que falta el link.

## Subir los videos a Cloudinary (recomendado)

Así los videos no pesan en tu proyecto y solo se cargan cuando alguien los ve.

1. Crea una cuenta gratis en https://cloudinary.com
2. Ve a **Media Library** y arrastra tus videos (MP4).
3. Haz clic en un video, luego en **Copy URL**. Es un link del tipo
   `https://res.cloudinary.com/TU-CUENTA/video/upload/v1234567/mi-video.mp4`
4. Pégalo en `video: "..."` dentro de `src/data/portfolio.ts`.

Con links de Cloudinary, el portfolio crea solo la vista previa (6 segundos, liviana y sin sonido) y la portada.

**Alternativa:** pon archivos pequeños (idealmente menos de 10 MB, 720p) en `public/videos/` y escribe `video: "/videos/nombre.mp4"`.

## Publicarlo

La forma más fácil es subir el proyecto a GitHub e importarlo en https://vercel.com (gratis). 
