# Sourav Pramod: Portfolio

This is my personal portfolio site. I built it as a MERN app instead of a static page because I wanted one project that shows how I work end to end: a React frontend, an Express API, MongoDB Atlas for storage, and a contact form that actually reaches my inbox.

I'm a full-stack engineer. Before that I spent six months as an AI/ML intern at Ignitarium working on computer vision, so I'm comfortable on the AI side too, and that background shapes the projects on the site.

**Resume:** [`client/public/resume/resume_sourav-pramod.pdf`](client/public/resume/resume_sourav-pramod.pdf)
**GitHub:** [Link](https://github.com/Souravpramod)
**LinkedIn:** [Link](https://linkedin.com/in/sourav-pramod-068aa3286/)
**Email:** souravpramod2003@gmail.com

---

## What the site does

- Shows my projects as short case studies (problem, approach, result) with a page for each one
- Lists my experience, skills, education and certifications
- Has a contact form: the message is validated on the server, saved to MongoDB, and emailed to me
- Dark and light theme, remembered between visits
- Still shows my content if the API or database is down (more on that below)

## Tech stack

| Part | What I used |
|---|---|
| Frontend | React 18, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB Atlas with Mongoose |
| Email | Nodemailer (Gmail) |
| Security | helmet, CORS allow-list, server-side validation, secrets in `.env` |
| Styling | Plain CSS with custom properties, no UI library |

I deliberately avoided animation and UI libraries. The scroll reveals use `IntersectionObserver`, the hero is a small canvas animation, and `prefers-reduced-motion` is respected.

## How it fits together

```
React (Vite)  ──  /api/*  ──▶  Express  ──  Mongoose  ──▶  MongoDB Atlas
                                  │
                                  └──▶ Nodemailer ──▶ my inbox
```

The client calls the API through one small fetch layer (`client/src/services/api.js`). If a request fails, that layer returns the bundled data from `client/src/data/content.js`, so the site never shows a blank page.

Some things are worth knowing about how data is split:

- **Projects, experience, skills, education, certifications** come from MongoDB, with `content.js` as the fallback.
- **Hero, about, footer and contact details** are read straight from `content.js` and never touch the database.
- **Contact messages** are written to the `messages` collection in MongoDB.

## Projects shown on the site

| Project | Type | Stack |
|---|---|---|
| Comizon, a comic book store | Full-stack e-commerce | Node.js, Express, MongoDB, Mongoose, EJS, Cloudinary, Razorpay |
| Water Body Mapping & Depth Classification | Computer vision | Python, YOLOv8, OpenCV, Streamlit, Google Earth Engine |
| Football Position & Skill Prediction | Machine learning | Python, Scikit-learn, KNN |
| Smart Water Management System | Full-stack | HTML, CSS, JavaScript, PHP, MySQL |

Each project has its own case-study page on the site with the details.

## Folder structure

```
client/
  public/            images, resume PDF, favicons
  src/
    components/      shared pieces and layout (Navbar, Footer, etc.)
    sections/        Hero, Work, Experience, Arsenal, About, Contact...
    pages/           Home, ProjectDetail
    hooks/           useReveal, useReducedMotion, useCollection
    services/        api.js (fetch layer + fallback)
    context/         ThemeContext
    data/            content.js (fallback content)
    styles/          tokens.css, global.css, sections.css
server/
  config/            env.js, db.js
  models/            Project, Experience, SkillGroup, Education, Certification, Message
  controllers/       portfolioController.js
  routes/            portfolioRoutes.js
  middleware/        validation and error handling
  services/          mailService.js
  seed/              seed.js
  utils/             apiUtils.js
  app.js
```

## API

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | All projects |
| GET | `/api/projects/:idOrSlug` | One project |
| GET | `/api/experience` | Work experience |
| GET | `/api/skills` | Skill groups |
| GET | `/api/education` | Education |
| GET | `/api/certifications` | Certifications |
| POST | `/api/contact` | Validate, save and email a message |

A failed contact request returns field-level errors, for example:
`{ "success": false, "error": { "message": "Validation failed", "details": { "email": "A valid email is required." } } }`

## Running it locally

You need Node 18 or newer and a MongoDB database (a free Atlas cluster works).

**1. Set up the environment file**

```bash
cp .env.example server/.env
```

| Variable | Required | Notes |
|---|---|---|
| `MONGODB_URI` | yes | Your Atlas connection string, ending in `/portfolio` |
| `PORT` | no | Defaults to `5000` |
| `CLIENT_ORIGIN` | no | Allowed frontend origin, defaults to `http://localhost:5173` |
| `MAIL_USER` | no | Gmail address that sends the email |
| `MAIL_PASS` | no | Gmail **App Password**, not your normal password |
| `MAIL_TO` | no | Where contact messages are delivered |

If the `MAIL_*` values are missing, the contact form still works and saves to the database. It just doesn't send an email.

**2. Install and seed the database**

```bash
cd server
npm install
npm run seed
```

`npm run seed` wipes those collections and re-inserts my content, so only run it on a fresh database.

**3. Start both servers**

```bash
# terminal 1
cd server && npm run dev

# terminal 2
cd client && npm install && npm run dev
```

Then open http://localhost:5173. In the server terminal you should see a line like `[db] connected: ...mongodb.net/portfolio`.

## Things I ran into

- **Switching from local MongoDB to Atlas.** The only code change was the connection string in `.env`, but I had to add `/portfolio` to the URI or the data ended up in the default `test` database. I also had to allow my IP in Atlas Network Access.
- **Contact form errors.** Validation failures only showed a generic message at first, because the client never received the per-field details. Fixing the error handling in `api.js` made the form point to the exact field.
- **Email in the background.** Sending mail can fail (wrong app password, network), so the message is saved to the database first and the email is sent after, without blocking the response. A failed email never loses a message.

## What I'd add next

- A small admin page to add and edit projects, using JWT-protected write routes. The models, controllers and validation are already separated, so this is mostly adding auth and CRUD endpoints.
- Rate limiting on `/api/contact` to cut down on spam.
- Move the hero, about and expertise content into MongoDB too, so everything is editable from one place.

## About the content

Everything on the site comes from my own resume and projects. Anything I list (companies, tools, accuracy numbers) is something I worked on, and every project links to my GitHub.

---

If you're hiring for a full-stack or backend role, especially one where AI features are part of the product, I'd like to hear from you.