# SuaMarca – site institucional (Next.js + Tailwind)

## Rodar
```bash
cp .env.example .env.local   # ajuste o WhatsApp
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
```

## Onde mexer
- `src/lib/site.ts`: todos os textos, números, menu, soluções, posts e o WhatsApp.
- `tailwind.config.ts`: cores (`ink`, `brand`, `signal`, `paper`) e fontes.
- `src/app/layout.tsx`: fontes (next/font) e metadados globais.
- `src/components/`: Header, Footer, Hero, SolutionCard, Differentials, Coverage, ClientLogos, BlogCard, ContactForm.

## Próximos passos
1. Trocar placeholders por textos, logos e fotos reais (`public/`).
2. Enviar leads do `ContactForm` para CRM/e-mail (rota `src/app/api/lead/route.ts`).
3. Blog real com MDX ou CMS (Sanity, Contentful) e rota `blog/[slug]`.
4. Páginas: Parcerias, Programa de indicação, Política de privacidade.
5. Analytics, banner de cookies (LGPD) e deploy na Vercel.
