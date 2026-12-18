# Admin guide

Sign in at `https://janakbahadur.com.np/admin` with the owner email and password.

- **Home** edits every section of the home page, your contact details, and your password.
- **Pages** edits Experience, Writing, Books, Media, and CV. A page appears in the
  site menu once it has an entry. Experience entries also appear on the home page and the CV.
- **Save changes** publishes immediately.

Forgot the password? Choose **Forgot password?** on the sign-in form. The email link
opens the admin with a form for a new password. Supabase must list
`https://janakbahadur.com.np/admin` under **Authentication > URL Configuration > Redirect URLs**.

First-time setup of the database and owner account is described in `README.md`
and at `/admin/setup`. Variables named `PORTFOLIO_ADMIN_PASSWORD` and
`ADMIN_TOKEN_SECRET` belonged to an older admin and can be deleted from Vercel.
