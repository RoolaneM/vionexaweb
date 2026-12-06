# Website BUDGETDEVELOP

Site institucional da BUDGETDEVELOP Lda, feito com Vite, React e TypeScript.

## Como correr

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # gera a versão final na pasta dist/
npm run preview  # pré-visualiza a versão final
```

## Onde editar o conteúdo

Todo o texto do site (serviços, produtos, FAQ, contactos) está em **`src/data/content.ts`**.

Antes de publicar, substitua os valores marcados com `TODO`:

- `company.phone`: telefone
- `company.whatsapp`: número WhatsApp no formato `258XXXXXXXXX`
- `company.address`: morada
- `company.nuit`: NUIT
- `products[].status`: estado real de cada produto (`'Disponível'`, `'Piloto'` ou `'Em desenvolvimento'`)

## Formulário de contacto

Sem backend, o formulário abre o programa de e-mail do visitante com a mensagem já preenchida para `comercial@budgetdevelop.co.mz`.
Para receber pedidos directamente, ligue o `onSubmit` em `src/components/Contact.tsx` a uma API própria ou a um serviço de formulários.

## Publicar

A pasta `dist/` gerada por `npm run build` pode ser alojada em qualquer servidor web (Nginx, Apache, cPanel) ou em serviços como Netlify, Vercel ou Cloudflare Pages.

## Estrutura

```
src/
  data/content.ts      # conteúdo do site
  components/          # secções (Navbar, Hero, Serviços, Produtos, ...)
  styles.css           # estilos e cores da marca
  App.tsx
```
