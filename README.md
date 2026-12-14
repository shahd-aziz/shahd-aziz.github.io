# Shahd Aziz — Personal Website

My personal portfolio website, in **English** and **Arabic**. Built with [Astro](https://astro.build) and published for free on **GitHub Pages** at:

**https://shahd-aziz.github.io/**

This guide assumes you've never used Git or deployed a website before. Follow it from top to bottom the first time. After that, you'll only need [Part 6](#part-6--everyday-routine-make-a-change-and-publish-it).

---

## Contents

1. [What's in this folder](#part-1--whats-in-this-folder)
2. [Install the tools (once)](#part-2--install-the-tools-once)
3. [Run the website on your computer](#part-3--run-the-website-on-your-computer)
4. [Put the project on GitHub (once)](#part-4--put-the-project-on-github-once)
5. [Turn on GitHub Pages (once)](#part-5--turn-on-github-pages-once)
6. [Everyday routine: make a change and publish it](#part-6--everyday-routine-make-a-change-and-publish-it)
7. [How to edit content](#part-7--how-to-edit-content)
8. [Troubleshooting](#part-8--troubleshooting)

---

## Part 1 — What's in this folder

```
shahd-personal-website/
├─ src/
│  ├─ content/              ← YOUR CONTENT (you'll edit these most)
│  │  ├─ projects/          ← one .md file per project
│  │  ├─ certificates.json  ← list of certificates and courses
│  │  ├─ skills.json        ← skill groups
│  │  └─ services.json      ← the services you offer
│  ├─ data/
│  │  ├─ site.ts            ← your name, email and social links
│  │  └─ about.ts           ← the text of the About page
│  ├─ i18n/ui.ts            ← menu labels, buttons and page titles in both languages
│  ├─ styles/global.css     ← colours, fonts and sizes (the design "tokens")
│  ├─ components/           ← reusable building blocks (header, footer, cards…)
│  ├─ views/                ← the layout of each page
│  ├─ pages/                ← the website's addresses (English) and pages/ar/ (Arabic)
│  └─ layouts/              ← the frame shared by every page
├─ public/                  ← files copied as they are (favicon, images)
│  └─ images/projects/      ← put project photos here
├─ .github/workflows/deploy.yml ← tells GitHub how to build and publish the site
├─ astro.config.mjs         ← Astro settings (site address, languages)
└─ package.json             ← the list of tools the project needs
```

**Content is separate from design.** To add a project, certificate or skill, you only edit files in `src/content/`. You never need to touch the design files.

---

## Part 2 — Install the tools (once)

You need two free programs:

| Tool | What it does | Download |
|---|---|---|
| **Node.js** (LTS version) | Runs Astro, which builds the website | https://nodejs.org → click the **LTS** button |
| **Git** | Keeps the history of your files and uploads them to GitHub | https://git-scm.com/download/win |

Install both with the default options, then **close and reopen** any terminal windows.

> **Already done on this computer:** Node.js was installed with Windows' package manager (`winget`), and Git was already installed.

**Check that they work.** Open **PowerShell** (press the Windows key, type `PowerShell`, press Enter) and type:

```powershell
node --version
```

```powershell
git --version
```

Each one should print a version number, like `v24.x.x` or `git version 2.x`. If you see "not recognized", restart your computer and try again.

**Tell Git who you are** (once). Use the name and email you want on your work history:

```powershell
git config --global user.name "Shahd Aziz"
```

```powershell
git config --global user.email "shahdaziz44@gmail.com"
```

---

## Part 3 — Run the website on your computer

**1. Open PowerShell in the project folder.** In File Explorer, open the `shahd-personal-website` folder, click the address bar, type `powershell` and press Enter. A PowerShell window opens already inside the folder.

**2. Install the project's dependencies** (first time only, or after `package.json` changes):

```powershell
npm install
```

`npm` comes with Node.js. This downloads Astro and the fonts into a folder called `node_modules`. It can take a minute or two.

> If PowerShell says *"running scripts is disabled on this system"*, type `npm.cmd` instead of `npm` in every command (for example `npm.cmd install`). [Part 8](#part-8--troubleshooting) has a permanent fix.

**3. Start the local preview:**

```powershell
npm run dev
```

You'll see a line like `Local  http://localhost:4321/`. Open that address in your browser.
- English: `http://localhost:4321/`
- Arabic: `http://localhost:4321/ar/`

While it's running, every time you save a file the browser updates by itself. To stop it, click the PowerShell window and press **Ctrl + C**.

**4. (Optional) Test the final version** exactly as it will be published:

```powershell
npm run build
```

```powershell
npm run preview
```

`build` creates the finished website in the `dist` folder. If any content file has a mistake (for example a missing title), it stops and tells you which file and which field.

---

## Part 4 — Put the project on GitHub (once)

**Some vocabulary first:**
- **Repository (repo):** a project folder that Git tracks, including its full history.
- **Commit:** a saved snapshot of your files, with a short message describing the change.
- **Remote:** the online copy of your repository on GitHub.
- **Push:** upload your commits from your computer to GitHub.

### 4.1 Create the repository on GitHub

1. Sign in at https://github.com (your account is `shahd-aziz`).
2. Click the **+** at the top right → **New repository**.
3. **Repository name:** type exactly **`shahd-aziz.github.io`**.
   This special name gives you the address `https://shahd-aziz.github.io/` with nothing extra after it.
4. Choose **Public**. GitHub Pages is free for public repositories.
5. **Don't** tick "Add a README", ".gitignore" or "license". The project already has them, and an empty repository is easier to connect.
6. Click **Create repository**. Keep that page open; you'll need its address.

### 4.2 Turn your folder into a Git repository and make the first commit

In PowerShell, inside the project folder, run these one at a time:

```powershell
git init -b main
```
Starts tracking this folder with Git, on a branch called `main`.

```powershell
git add .
```
Selects all files for the next snapshot. The `.gitignore` file automatically skips things that shouldn't be uploaded, like `node_modules`, `dist` and the private `content-research` notes.

```powershell
git commit -m "First version of my website"
```
Saves the snapshot with a message.

### 4.3 Connect your folder to GitHub (the "remote")

```powershell
git remote add origin https://github.com/shahd-aziz/shahd-aziz.github.io.git
```
This tells Git where your online copy lives. `origin` is just the usual nickname for it.

Check it worked:

```powershell
git remote -v
```
You should see the GitHub address twice (fetch and push).

### 4.4 Upload (push) your code

```powershell
git push -u origin main
```

The first time, a window asks you to sign in to GitHub. Choose **Sign in with your browser** and approve it. `-u` remembers the connection, so next time you only type `git push`.

Refresh the repository page on GitHub. Your files are now there.

---

## Part 5 — Turn on GitHub Pages (once)

1. On your repository page, open **Settings** → **Pages** (in the left menu).
2. Under **Build and deployment** → **Source**, choose **GitHub Actions**.
3. Open the **Actions** tab at the top of the repository. You'll see a run called **Deploy to GitHub Pages**:
   - If it's already running (yellow), wait for it to finish.
   - If nothing is running, click **Deploy to GitHub Pages** → **Run workflow**.
4. When it shows a **green tick** (usually 1–3 minutes), open **https://shahd-aziz.github.io/**. Your site is live.

From now on, **every push to `main` publishes the site automatically**. The instructions for this are in `.github/workflows/deploy.yml`.

---

## Part 6 — Everyday routine: make a change and publish it

1. Edit your files (see Part 7).
2. Preview with `npm run dev` and check both languages.
3. Save a snapshot and upload it:

```powershell
git add .
```

```powershell
git commit -m "Add photos to the power supply project"
```

```powershell
git push
```

4. Wait 1–3 minutes, then refresh your live site. You can follow progress in the **Actions** tab.

Useful extra commands:

```powershell
git status
```
Shows which files changed since your last commit.

```powershell
git log --oneline
```
Shows the list of your previous commits.

---

## Part 7 — How to edit content

### Add a new project

1. Copy an existing file in `src/content/projects/` (for example `power-supply.md`) and rename it. Use lowercase words joined by hyphens, like `my-new-robot.md`. The file name becomes the web address: `/engineering/my-new-robot/`.
2. Edit the fields between the `---` lines. Every text field has an `en:` and an `ar:` version.
3. Set `direction: engineering` or `direction: web` to choose the section.
4. Set `featured: true` if it should appear on the home page.
5. Lower `order` numbers appear first.

The allowed values for each field are defined in `src/content.config.ts`:

| Field | Allowed values |
|---|---|
| `status` | `completed`, `simulation`, `prototype`, `in-progress` |
| `team` | `individual` or `team` (or leave it out) |

### Add photos and video to a project

1. Create a folder `public/images/projects/<project-file-name>/` and put your photos in it. Use JPG or WebP, ideally under 300 KB each.
2. In the project's `.md` file, fill in `media`:

```yaml
media:
  cover: /images/projects/power-supply/cover.jpg
  coverAlt:
    en: The finished charger soldered on perfboard
    ar: الشاحن بعد لحامه على لوحة التثقيب
  gallery:
    - src: /images/projects/power-supply/charging.jpg
      alt:
        en: The charger charging a phone
        ar: الشاحن وهو يشحن جوالًا
  video: https://youtu.be/XXXXXXXXXXX
```

Until a cover photo is added, the site shows a designed cover with the project number. The "photos coming soon" note disappears by itself once you add gallery images or a video.

> **Privacy:** don't upload university reports or photos that show academic ID numbers or classmates' names.

### Add a certificate

Add an entry to `src/content/certificates.json`. Each entry needs a unique `id`. Certificates are grouped by `year` automatically. To link a scan, put the image in `public/images/certificates/` and add `"image": "/images/certificates/name.jpg"`.

### Change skills, services, About text, or links

| What to change | File |
|---|---|
| Skills | `src/content/skills.json`. `projects` lists the project file names (without `.md`) that show the skill. |
| Services | `src/content/services.json` |
| About page text | `src/data/about.ts` |
| Email and social links | `src/data/site.ts` |
| Menu labels, buttons, page titles | `src/i18n/ui.ts` |
| Colours and fonts | the top of `src/styles/global.css` |

---

## Part 8 — Troubleshooting

| Problem | What to do |
|---|---|
| `npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system` | Windows PowerShell blocks script files by default. Either type **`npm.cmd`** instead of `npm` (for example `npm.cmd install`, `npm.cmd run dev`), or allow scripts for your user account once with `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` and answer **Y**. This only lets scripts you create locally, or signed downloaded scripts, run. |
| `npm` or `node` "is not recognized" | Restart the computer. If it still fails, reinstall Node.js (LTS). |
| `Cannot find native binding` when running `npm run build` or `npm run dev` | The install was interrupted. Delete the `node_modules` folder and the `package-lock.json` file, then run `npm install` again. |
| `npm run build` shows an error about a content file | Read the message. It names the file and the field. Often it's a missing `ar:` translation or a wrong `status` value. |
| `git push` is rejected | Run `git pull` first, then `git push` again. |
| The live site didn't update | Open the **Actions** tab. A red ✗ means the build failed; click it to read the error. |
| The site shows a 404 right after setup | Check that **Settings → Pages → Source** is set to **GitHub Actions** and that the repository is named exactly `shahd-aziz.github.io`. |

### Using your own domain later

If you buy a domain (for example `shahd.tech`):
1. Change `site` in `astro.config.mjs` to the new address.
2. Change the address in `public/robots.txt` to match.
3. Add the domain under **Settings → Pages → Custom domain**, and follow GitHub's instructions for the DNS records.

---

Built with [Astro](https://astro.build). Fonts: Bricolage Grotesque, Alexandria and JetBrains Mono (self-hosted through Fontsource).
