# Lochanie & Kivisara – Wedding Invitation

A static website (HTML, CSS, JavaScript). No build step and no server code: upload it and it works.

## Put it on GitHub Pages (free)

1. Sign in to https://github.com and click **New repository**.
   - Name it, for example, `wedding` (the name becomes part of the link).
   - Choose **Public**, then click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Open this folder, select **everything inside it** (including the `assets` folder) and drag it into the browser.
   - Upload the *contents* of the folder, so that `index.html` sits at the top level of the repository.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under **Build and deployment** choose:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**

   Then click **Save**.
6. Wait 1–2 minutes and refresh the page. The link appears at the top:

       https://YOUR-USERNAME.github.io/wedding/

## Better WhatsApp link previews (optional)

Once you know your link, open `index.html` and change

    <meta property="og:image" content="assets/preview.jpg" />

to the full address, for example update

    <meta property="og:image" content="https://YOUR-USERNAME.github.io/wedding/assets/preview.jpg" />

WhatsApp then shows the envelope picture when you share the link.

## Send personal invitations

Open `https://YOUR-USERNAME.github.io/wedding/links.html`, paste your guest list (one name per line) and click **Create links**.
Each guest gets their own link that greets them by name, for example

    https://YOUR-USERNAME.github.io/wedding/?to=Mr%20%26%20Mrs%20Silva   →   "Dear Mr & Mrs Silva"

## Making changes later

All the wording, times, venue, phone numbers and photos are in **config.js**.
On GitHub, open the file, click the pencil icon, edit it and click **Commit changes**. The site updates within a minute or two.

- RSVP section: hidden (`rsvp.show: false`). To turn it on, set `show: true` and put your email in `rsvp.email`.
  The first reply sends you an "Activate form" email from FormSubmit. Click it once, and every reply after that arrives in your inbox.
- Dress code: hidden (`dresscode.value: ""`).
- Music: add an mp3 to `assets/` and set `music: "assets/music.mp3"`.
