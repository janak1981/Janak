# Admin guide

Sign in at `https://janakbahadur.com.np/admin` with the admin password.

- **Home** edits every section of the home page, the portrait, and contact details.
- **Design** sets the fonts, colours, text size, and paragraph style for the whole site.
  Sizes are in points, as in Word: headings 13, text 12. Nothing can be set above 13.
  The menu is fixed at 14 and the thought for the day at 13.
- Longer text boxes have a formatting toolbar: headings, font, size, colour, bold, lists, links, and alignment.
- **Pages** edits Introduction, CV, Articles, Literature, Reading, and the others. **In the site menu**
  shows or hides a page. Introduction shows the full biography from **Home**,
  with the portrait set there or, if none is set, `public/janak-bc.jpg`. Experience entries also appear on the home page,
  and on the CV unless the CV already has that role. On the CV, **Section heading** groups entries.
- The **Thought for the day** on the home page picks itself. The sayings are in `lib/thoughts.ts`.
- **Save changes** publishes immediately.

## One-time setup in Vercel

1. **Storage**: create a Blob store with **Private** access and connect it to this project.
2. **Settings > Environment Variables**: set `PORTFOLIO_ADMIN_PASSWORD` to a password of at
   least 12 characters.
3. Redeploy.

To change the password, change that variable and redeploy. This signs out every device.

## Earlier Supabase content

Until the first save, the site reads the content saved in Supabase, using
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. The first save copies it
to Vercel storage. After that, these variables can be deleted from Vercel:
everything starting with `NEXT_PUBLIC_SUPABASE_` or `SUPABASE_`, plus `ADMIN_TOKEN_SECRET`,
`PORTFOLIO_ADMIN_EMAIL`, and `PORTFOLIO_ADMIN_SETUP_CODE`.
