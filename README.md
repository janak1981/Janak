# Janak BC academic portfolio

The site at [janakbahadur.com.np](https://janakbahadur.com.np), built with Next.js and hosted on Vercel.
Content is edited at `/admin` and stored in a private Vercel Blob store.
See [ADMIN_SETUP.md](ADMIN_SETUP.md) for setup and everyday use.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Without storage connected, the public site shows the starter content in `lib/content.ts`
and the admin opens with saving turned off.
