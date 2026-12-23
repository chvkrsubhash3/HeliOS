# HeliOS website

Website for HeliOS, styled to match https://akashavyomlabs.vercel.app/

## Update the site
Edit `src/data/heliosConfig.ts`:
- `isoUrl`, `sha256`, `date`: turn on the download button and release details
- `github`: turns on online bug reports
- `contactEmail`, `securityEmail`: shown when filled in
- `APPS`: what Interview Studio and AlgoField do
- `VERSIONS`: the version table (status, first released, end of support)
- `RELEASES`: every release and its notes, newest first

Empty values show as "coming soon". Images are in `src/assets/images`; the full wallpaper is in `extras`.

## Run it
    npm install
    npm run dev

## Publish on Vercel
Import the project. Framework: Vite. Build: `npm run build`. Output folder: `dist`.
