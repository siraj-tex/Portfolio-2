# Siraj — MERN Stack Developer Portfolio
Madara Uchiha theme | Dark | Responsive | Working form

---

## 📁 Files
```
siraj-final/
├── index.html          ← Main portfolio
├── thanks.html         ← Shown after form submit
├── css/
│   ├── style.css       ← All styles
│   └── responsive.css  ← Breakpoints
└── js/
    └── main.js         ← All JavaScript
```

---

## ✏️ WHAT TO CHANGE IN index.html

### 1. Contact Form Email
Find this line and replace with YOUR real email:
```
action="https://formsubmit.co/YOUR_EMAIL@gmail.com"
```

### 2. Thank-you page redirect
```
<input type="hidden" name="_next" value="https://YOUR-DOMAIN.com/thanks.html"/>
```

### 3. Project cards — add your URLs
Each card has two data attributes. Replace the placeholders:
```html
<a class="proj-card"
   data-live="https://YOUR-PROJECT-1-LIVE-URL.com"
   data-github="https://github.com/YOUR-USERNAME/mern-todo">
```
- Clicking the card opens `data-live`
- Clicking "GitHub" button opens `data-github`
- Clicking "Live ↗" button opens `data-live`

### 4. Social links
Replace `YOUR-USERNAME` and `YOUR-EMAIL`:
```html
<a href="https://github.com/YOUR-USERNAME" ...>
<a href="https://linkedin.com/in/YOUR-USERNAME" ...>
<a href="https://twitter.com/YOUR-USERNAME" ...>
<a href="mailto:YOUR-EMAIL@gmail.com" ...>
```

---

## 📬 FormSubmit Setup
1. Replace email in form action (step 1 above)
2. Deploy to Netlify / GitHub Pages / Vercel
3. Submit the form once on your live site
4. FormSubmit sends you a confirmation email → click Activate
5. All messages now arrive in your inbox. Done!

---

## 🌐 Free Hosting
**Netlify** (easiest): drag-drop this folder at netlify.com
**GitHub Pages**: push to repo → Settings → Pages → Deploy
**Vercel**: `npm i -g vercel` then run `vercel` in this folder

---

## 🎨 Theme colors (css/style.css top)
```css
--red2:    #e74c3c;   /* main accent red   */
--crimson: #8b0000;   /* deep crimson      */
--gold:    #c9a84c;   /* gold accent       */
```
