# Deploy Joe’s Mission Trips to a free Vercel address

An authorized adult / SEU campaign contact should own the accounts below.

## Option A — Upload through GitHub (no command line)
1. Create a free GitHub account (or use the organization's) and a new repository named `sent-again`.
2. Upload every file in this folder to the repository (drag and drop on github.com works). Do NOT upload `node_modules`.
3. Go to vercel.com, sign up with GitHub (Hobby/free plan), click **Add New → Project**, and import `sent-again`.
4. Leave the defaults (Framework: Next.js) and click **Deploy**.
5. In **Project → Settings → Domains**, edit the free address. Try `sent-again.vercel.app`; if taken, Vercel will say so, so try `sent-again-2027.vercel.app` or `sentagain-missions.vercel.app`.

## Option B — Command line
```
npm install
npm run build        # confirm it builds
npx vercel           # log in, accept defaults
npx vercel --prod
```

## Check before sharing the link
- [ ] Brazil giving link opens the correct SEU Managed Missions page
- [ ] Spain giving link opens the correct SEU Managed Missions page
- [ ] Venmo handle and wording approved by the campaign contact
- [ ] Sample update cards replaced or clearly marked as placeholders
- [ ] Opens and reads well on a phone; "Add to Home Screen" shows the SA icon
- [ ] Photos: the Norway pictures came from Instagram screenshots and are cropped. Replace them with the original files (same names, in `public/images/`) when you can
- [ ] Read the Norway story once and fix any word the screenshots made me mistype
- [ ] Only publish photos of children or other people you have permission to share

## Turning on the admin page, prayer points, updates and pledge saving
Follow `ADMIN.md`. It covers the database, the four settings to add in Vercel, and how to sign in.
