# Letters Across the Miles 💌

A simple Django-based digital love letter that opens through a QR code and
gives a soft, emotional mobile experience: scan → welcome screen → tap the
envelope → wax seal opens → letter slides out and unfolds → six pages of
your letter appear one at a time → a final heartfelt message.

No database, login, dashboard, or photo upload is used. The letter text
lives directly inside `letter/templates/letter/index.html`.

## Tech stack
- Python + Django
- HTML, CSS, vanilla JavaScript
- Optional background music (mobile browsers require a tap before audio
  can play, so music starts on the first envelope/seal tap)

## Project structure
```
LettersAcrossTheMiles/
├── manage.py
├── requirements.txt
├── config/                  Django project settings, urls, wsgi/asgi
└── letter/                  The single app that renders the page
    ├── views.py             Renders index.html
    ├── urls.py               "/" → the letter page
    ├── templates/letter/index.html
    └── static/letter/
        ├── css/style.css
        ├── js/script.js
        ├── images/favicon.png
        └── music/forever.mp3   (add your own track here)
```

## Run it locally

```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open http://127.0.0.1:8000/ — resize your browser to a phone width, or
open it on your phone on the same network, to see the intended experience.

## Editing the letter

Open `letter/templates/letter/index.html` and edit the text inside each
`<div class="page" data-page="...">` block. Each `<p class="page-text">`
line animates in on its own, so keep lines short the way the current
letter does.

## Adding music

Drop an mp3 you have the rights to use at:
```
letter/static/letter/music/forever.mp3
```
The music button (top-right ♫) already points to that path.

## Colors, fonts

| Role | Value |
|---|---|
| Background cream | `#fff8f3` |
| Blush pink | `#fce7ec` |
| Envelope pink | `#efb8c4` |
| Deep rose | `#b84c6f` |
| Warm brown | `#6f4b52` |
| Gold accent | `#d4aa65` |
| Paper white | `#fffdf8` |

Heading font: **Playfair Display** · Letter font: **Cormorant Garamond** ·
UI font: **Poppins** (all loaded from Google Fonts, with system-font
fallbacks in `style.css`).

## Deploying (Render is the easiest for this project)

1. Push this project to a GitHub repo.
2. Create a new **Web Service** on [Render](https://render.com), pointing
   at the repo.
3. Build command:
   ```
   pip install -r requirements.txt && python manage.py collectstatic --noinput
   ```
4. Start command:
   ```
   gunicorn config.wsgi:application
   ```
5. Add an environment variable `SECRET_KEY` with a random value, and set
   `DEBUG=False`.
6. Deploy. You'll get a public URL such as
   `https://letters-across-the-miles.onrender.com/`.

PythonAnywhere, Railway, or a small VPS work just as well for a project
this size — pick whichever you're most comfortable with.

## Turning the link into a QR code

Once deployed, paste your public URL into any QR code generator (for
example [qr-code-generator.com](https://www.qr-code-generator.com/) or the
`qrcode` Python package) and you'll have a scannable code you can print on
a card, send as an image, or tuck inside a gift.

## Privacy

The letter text lives only in the template — nothing is saved to a
database, no accounts or tracking are involved. Anyone with the link or
QR code can open the page, so share it only with the person it's meant
for.
