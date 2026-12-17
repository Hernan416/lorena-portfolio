# Portafolio de Lorena Ruiz — Editora de Video

Sitio web de portafolio editorial para **Lorena Ruiz**, diseñado en paleta blanco cálido, amarillo dorado y marrón espresso, con animaciones físicas fluidas inspiradas en Apple (`motion/react`).

## Cómo ejecutar en local

```bash
npm install
npm run dev
```

## Cómo agregar tus 2 o 3 videos del portafolio

1. Copia tus archivos `.mp4` finales dentro de la carpeta `public/videos/`:
   - `public/videos/proyecto-1.mp4` (pieza principal y showreel del inicio)
   - `public/videos/proyecto-2.mp4`
   - `public/videos/proyecto-3.mp4`
2. Edita los títulos, clientes, descripciones y redes sociales en `src/data/portfolio.ts`.
3. Sube los cambios a Git normalmente: **Git LFS** ya está configurado en `.gitattributes` para rastrear `public/videos/*.mp4`, `*.webm` y `*.mov` sin saturar el repositorio.

```bash
git add .
git commit -m "Agregar videos del portafolio"
git push
```
