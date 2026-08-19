# Eyob Tigistu — Full-Stack Developer Portfolio

Premium immersive 3D portfolio built with React, Vite, Three.js / React Three Fiber, Framer Motion, and Tailwind CSS.

## Features

- Immersive WebGL hero with interactive 3D geometry, floating code fragments, and particle fields
- Smooth scroll-triggered animations and page transitions
- Glassmorphism UI, custom cursor, magnetic-feel buttons
- Fully responsive (desktop → mobile) with reduced 3D complexity on small devices
- Respects `prefers-reduced-motion`
- Clean, modular component architecture

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for fast builds
- **@react-three/fiber** + **@react-three/drei** + **Three.js**
- **Framer Motion** for UI animation
- **Tailwind CSS** for styling

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

1. **Contact details** — Replace placeholder email, GitHub, and LinkedIn links in:
   - `src/components/Footer.tsx`
   - `src/sections/Contact.tsx`
   - `src/sections/Github.tsx`

2. **Projects** — Update project data and links in `src/sections/Projects.tsx`.

3. **GitHub / Live demos** — Point the `#` placeholders to real repository and deployment URLs.

## Performance Notes

- 3D scenes use limited geometry and lower `dpr` on constrained devices
- Heavy components are lazy-loaded
- Manual chunks for Three.js and Framer Motion
- Animations are GPU-friendly and can be disabled via system preference

## License

Personal portfolio of Eyob Tigistu. All rights reserved.
