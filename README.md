# TasteVille - Online Menu & Customer Feedback

A static restaurant website featuring TasteVille's food menu and an interactive customer feedback form with client-side validation.

## Project Structure

- `index.html` — Page markup for the header, menu table, feedback form, and review list
- `styles.css` — Styling, food-themed background pattern, card layout, and form styles
- `script.js` — Form validation and dynamic customer review rendering

## Publishing to GitHub & GitHub Pages

### Option 1: Upload directly via GitHub.com (no Git installation required)
1. Sign in to [GitHub](https://github.com) and click **New** to create a new repository (e.g. `tasteville-website`).
2. Click **uploading an existing file** on the empty repository page (or **Add file → Upload files**).
3. Drag and drop `index.html`, `styles.css`, `script.js`, and `README.md`, then click **Commit changes**.
4. To host it live, go to **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

### Option 2: Push using Git CLI
```bash
git init
git add .
git commit -m "Initial TasteVille website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
