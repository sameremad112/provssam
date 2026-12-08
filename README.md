# Midnight Gray Personal Portfolio

A responsive single-page portfolio built with **HTML, CSS, and vanilla JavaScript**. The visual theme uses a quiet midnight-gray palette.

## Project structure

```text
midnight-gray-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── README.txt
│   └── certificates/
│       ├── certificate.pdf
│       └── README.txt
├── README.md
└── .gitignore
```

## Personalize the portfolio

1. Open `index.html` in a code editor.
2. Replace `[Your Name]` with your name in English.
3. Replace the email placeholder and `your.email@example.com` with your email.
4. Replace the LinkedIn and GitHub placeholder URLs in the Contact section and footer.
5. Keep the education, project descriptions, skill names, and certificate details accurate to your experience.
6. Optional profile image: put your own image in `assets/images/` and add an image element where you want it in `index.html`. No profile photo is required by default.

## Certificate

Your personal **Computer Hardware Basics** certificate is included at
`assets/certificates/certificate.pdf`. The **View Certificate** link opens this PDF
directly in a new tab. Keep the file in that exact location and preserve the filename
unless you also update the link in `index.html` and `index-mobile.html`.

If you publish this portfolio in a public GitHub repository or deploy it publicly,
the certificate PDF—and the personal information printed on it—will be publicly accessible.
Only publish it if you are comfortable with that.

## Run locally

You can double-click `index.html` for a quick visual preview. For reliable certificate file checks and browser behavior, run a local server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub

1. Create a new repository on GitHub.
2. Upload the contents of this folder (not the ZIP file itself), or use Git:
   ```bash
   git init
   git add .
   git commit -m "Add personal portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```
3. Replace the remote URL with your repository URL.

## Deploy on Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import your GitHub repository.
3. Framework preset: **Other**. No build command is needed; leave it blank.
4. Set the output directory to `.` if requested.
5. Click **Deploy**. Vercel will provide a public URL.
6. After future commits are pushed to the connected GitHub repository, Vercel can deploy the updates automatically.

## Testing notes

The package has been checked for expected files, local HTML references, and JavaScript syntax. Responsive behavior is implemented with CSS media queries. A real browser/device test has not been performed in this environment. The certificate PDF is included and the View Certificate link points to its expected relative path. The ZIP archive was checked for integrity and for the certificate file. A real browser/device test has not been performed.


### Personalization applied
- Portfolio name updated to **Samir Emad**.
- Profile photo added at `assets/images/samir-emad.webp` and displayed in the hero section.
