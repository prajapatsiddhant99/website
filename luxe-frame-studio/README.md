# Luxe Frame Studio — Angular Photography Website

A responsive photography studio website built with Angular standalone components, TypeScript, HTML, CSS and Bootstrap 5.

## Included
- Premium white / ivory / gold visual theme
- Responsive navigation and hero section
- Services, About, portfolio gallery with category filters
- Contact form with client-side validation
- Admin login and dashboard
- Add/delete services and gallery items
- View/delete contact enquiries
- LocalStorage persistence in the current browser

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm start
```
Open `http://localhost:4200`.

## Production build
```bash
npm run build
```

## Admin demo login
- URL: `http://localhost:4200/admin/login`
- Username: `admin`
- Password: `Luxe@123`

Change these demo credentials before publishing.

## Important production notes
This is a complete front-end demo, not a secure multi-user production backend:
- Admin authentication is a browser-side demonstration. Do not use it to protect real customer data.
- Services, gallery and contact submissions are stored in LocalStorage on the visitor's device. They are not shared across browsers or devices.
- For production, connect an API and database (for example, FastAPI/Node + MySQL/PostgreSQL), implement server-side authentication, validate uploads, and send contact submissions to a secure backend.
- Replace the demo email, phone number, social links and sample Unsplash photos with your studio's real details and licensed images.
- External Google Fonts and Unsplash images require an internet connection.

## Project structure
```text
luxe-frame-studio/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── README.md
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.component.ts
        ├── app.routes.ts
        ├── core/
        │   ├── admin.guard.ts
        │   └── studio.service.ts
        └── pages/
            ├── home/
            │   ├── home.component.ts
            │   ├── home.component.html
            │   └── home.component.css
            ├── admin-login/
            │   ├── admin-login.component.ts
            │   ├── admin-login.component.html
            │   └── admin-login.component.css
            └── admin/
                ├── admin.component.ts
                ├── admin.component.html
                └── admin.component.css
```
