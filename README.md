# 🎂 Birthday Website — Setup Guide

## Files
- `index.html` — Main HTML structure
- `style.css`  — All styles, animations, colors
- `script.js`  — All interactions and game logic

---

## ⚡ Quick Setup (VS Code)

1. Put all 3 files in the **same folder**
2. Add your **photos and video** to that folder:
   - `photo1.jpg` through `photo6.jpg`
   - `friendship-photo.jpg`
   - `video.mp4`
3. Open with **Live Server** extension in VS Code (right-click `index.html` → "Open with Live Server")

---

## 🎨 Customization

### Change her name
In `script.js`, line 10:
```js
const HER_NAME = "Her Name"; // ← Put her actual name here
```

### Change the egg letters
In `script.js`, the `LETTERS` and `LETTER_MESSAGES` arrays.  
Currently spells **HAPPY!** with 6 messages (one per egg).

### Change memory photos & captions
Edit the `MEMORIES` array in `script.js`:
```js
{ emoji: "📷", label: "Photo 1", src: "photo1.jpg", caption: "Your funny caption here" },
```

### Change the final message
Edit the `FINAL_MESSAGE` string in `script.js`.

### Change quiz questions
Edit the `QUIZ` array — each question has:
- `q` — the question text
- `options` — array of 4 answers
- `correct` — index (0–3) of the right answer
- `fun` — text shown after answering

---

## 🖼️ Photo Tips
- Keep photos under 1MB each for fast loading
- Resize to ~800px wide max
- JPG or PNG both work

## 🎥 Video Tips
- Use MP4 format (H.264 codec)
- Keep under 50MB for best performance
- Can also use a YouTube embed instead (ask if needed)

---

## 📱 Mobile
Fully responsive! Works on phones — test by resizing the browser.

---

## 🔒 Privacy
This runs 100% locally — no data leaves your computer.  
To share online: upload to **Netlify Drop** (drag & drop the folder at netlify.com/drop) — free!
