# JP-TACTICS — PWA (install hone wala app) setup

## Is folder me kya hai
index.html (app) · manifest.webmanifest · sw.js (offline engine) · _headers · icons/ (5 PNG)
**Sab files ek hi folder me, isi naam se upload karni hain.**

## Netlify par deploy (2 minute)
1. app.netlify.com → apni site **jp-tactics** → **Deploys** → "Drag and drop your site folder" me **is poore folder** ko (index.html, sw.js, manifest, icons, _headers) daalein.
2. Deploy "Live" hone par site ka https link phone ke **Chrome** me kholein.
3. Ek baar login karke 10–20 second ruken → Chrome menu (⋮) → **Install app** (ya app ke Account menu me **⬇ Install App**).
4. Home screen par JP-TACTICS icon aayega; ab ye apni window me (bina address bar) khulta hai, aur internet na ho tab bhi chalta hai.
iPhone: Safari → Share → Add to Home Screen.

## Ye zaroori hai (data)
- Install wale app ka data **us https link ke browser storage** me rehta hai — file se (content://) kholne wale data se **alag**.
- Purana data lane ke liye: purani file me **Data → Save Full Backup (.json)**, phir naye app me **Data → Load Backup (.json)**. Training Archive files ke liye Health tab ka alag **Archive Backup**.
- Browser ka "Clear site data" / app uninstall karne par data jaa sakta hai — isliye regular backup lein.
- App "persistent storage" maangta hai taaki phone space kam hone par bhi data na mite.

## Update kaise aata hai
Naya index.html + sw.js deploy karein → app khulne par neeche **"Naya version ready — Update"** aayega → dabayein. (Data ko kuch nahi hota.)

## Browser aur installed app me same kya chalta hai
Login, import (xlsx/csv/docx/pdf), offline PDF reader, export/CSV download, print/Save PDF, backup/restore, attendance, archive — sab same code hai. Bas address bar nahi hota.
Android back-gesture installed app ko band kar sakta hai; band karne se pehle data auto-save ho chuka hota hai ("Saved hh:mm").

## Seema
- Service worker sirf https (ya localhost) par chalta hai — file/content:// se install nahi hota.
- Scanned PDF ka OCR aur online PDF engine internet maangte hain; offline me built-in reader chalta hai.
- Maine asli Android/iPhone par install nahi kiya; Chrome (phone-size) me install-layer, offline reload aur sab tabs test hue.
