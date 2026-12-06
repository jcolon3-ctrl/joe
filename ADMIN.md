# Setting up the admin page, prayer points, updates and pledges

Do this with the authorized adult / SEU contact. They should own the accounts, because supporter names and emails are stored.

Until you finish, the site works normally and shows the built-in prayer points and notes from `content/prayer.ts` and `content/updates.ts`.

## 1. Create the database (Supabase, free)
1. Go to supabase.com, sign up, and click **New project**. Pick any name and a strong database password (save it somewhere safe). Wait for it to finish creating.
2. In the left menu click **SQL Editor → New query**. Paste everything from `supabase/schema.sql` and click **Run**. You should see "Success".
3. In the left menu click **Project Settings → API Keys** (or **API**). Copy:
   - the **Project URL** (looks like https://abcd1234.supabase.co)
   - the **service_role** secret key. This one is private. Never post it, put it in the code, or send it in chat.

## 2. Add the settings in Vercel
In Vercel open your project → **Settings → Environment Variables** and add these four (apply to Production):

| Name | Value |
|---|---|
| SUPABASE_URL | the Project URL |
| SUPABASE_SERVICE_ROLE_KEY | the service_role key |
| ADMIN_PASSWORD | a long password only you will use |
| ADMIN_SECRET | any random text, 32+ characters (mash the keyboard) |

Then go to **Deployments → ⋯ on the latest → Redeploy**.

## 3. Use it
Go to **your-site-address/admin**, sign in, and you can:
- **Prayer points:** add, archive, restore or delete. Visitors can tap "I prayed" and you see the counts.
- **Updates:** post a title and message with an optional photo. It appears under Field Notes right away. Hide or delete any time.
- **Pledges:** see every pledge, the total pledged, tick "Verified" once you confirm the gift on the SEU page or in Venmo, and download a CSV.

The admin page isn't linked anywhere on the site and is hidden from search engines. Anyone with the password can use it, so don't share it.

## Good to know
- Pledges are promises, not payments. No card or bank details are ever collected.
- Email sending (newsletters or reminders) is not set up. The pledge form stores an email only if the supporter ticks the reminder box, and you can export it from the CSV.
- Photos are shrunk in your browser before upload (max about 1600 px wide).
