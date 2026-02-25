# ROCA Calzados 👟

## Overview
Landing page e-commerce para **ROCA Calzados** — diseño moderno, carrito funcional y experiencia de compra top.

## Features
- ✅ Hero animado con imagen de fondo
- ✅ Stats band (clientes, modelos, años, satisfacción)  
- ✅ Catálogo con filtros (Todos / Mujer / Hombre / Unisex / Ofertas)
- ✅ Carrito drawer con agregar/quitar/modificar cantidades
- ✅ Banner de promo con descuento animado
- ✅ Sección de categorías visuales
- ✅ Sección Nosotros con features
- ✅ Testimonios de clientes
- ✅ Newsletter con descuento 15% OFF
- ✅ Footer completo con redes sociales y métodos de pago
- ✅ Mobile responsive + menú hamburguesa
- ✅ Toast notifications

## Tech Stack
- **Backend**: Hono + TypeScript
- **Deploy**: Cloudflare Pages
- **Frontend**: Vanilla JS + CSS (sin frameworks)

## Run Local
\`\`\`bash
npm run build
pm2 start ecosystem.config.cjs
\`\`\`

## Deploy
\`\`\`bash
npm run build && npx wrangler pages deploy dist --project-name roca-calzados
\`\`\`
