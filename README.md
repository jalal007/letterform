# Letterform

A modern, multilingual email inbox application built with Next.js,
featuring a clean interface and email details modal.

---

## Badges

![Next.js](https://img.shields.io/badge/Next.js-14.2.35-black?logo=next.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript)
![Tailwind
CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![License](https://img.shields.io/badge/License-Not%20Specified-lightgrey)

---

## About the Project

**Letterform** is a modern email inbox interface designed to provide a
clean, organized, and user-friendly email browsing experience.

The project focuses on presenting email information in a structured
layout while providing convenient navigation between the email list and
individual email details.

It also supports English and Bangla languages, allowing users to switch
between languages easily.

## Key Features

- **Modern Inbox Interface:** Clean and responsive email inbox layout.
- **Email Listing:** Displays sender information, subject, preview,
  date, and avatar.
- **Email Details:** View complete email content and attachments.
- **Modal Navigation:** Open email details inside a modal using
  Next.js Intercepting Routes.
- **Direct Email Access:** Open individual email details through their
  dedicated URLs.
- **Multilingual Support:** Switch between English and Bangla.
- **Browser Language Detection:** Automatically detects the browser's
  preferred language.
- **Email Status Indicators:** Displays unread and starred email
  indicators.
- **Dynamic Data Rendering:** Loads email information from a local
  JSON file.
- **REST API:** Provides endpoints to retrieve, update, and delete
  email data.
- **Custom Not Found Pages:** Displays appropriate error messages for
  unavailable pages and emails.

## Built With

- [Next.js 14](https://nextjs.org/) React framework and App Router
- [React 18](https://react.dev/) UI development
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) Application logic
- [Tailwind CSS v4](https://tailwindcss.com/) Styling and responsive layouts
- [Node.js](https://nodejs.org/) JavaScript runtime
- [Negotiator](https://www.npmjs.com/package/negotiator) Browser language detection
- [Intl Locale matching Localematcher](https://www.npmjs.com/package/@formatjs/intl-localematcher)

---

## Project Structure

```text
letterform/
├── app/
│   ├── [lang]/
│   │   ├── @modal/
│   │   │   ├── default.js
│   │   │   └── (.)emails/
│   │   ├── dictionaries/
│   │   │   ├── en.json
│   │   │   └── bn.json
│   │   ├── emails/
│   │   │   └── [id]/
│   │   ├── dictionaries.js
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   └── page.js
│   ├── api/
│   │   └── emails/
│   │       ├── [id]/
│   │       │   └── route.js
│   │       └── route.js
│   ├── globals.css
│   └── layout.js
├── components/
├── data/
│   └── emails.json
├── lib/
│   └── emailData.js
├── public/
│   └── avatar/
├── middleware.js
├── package.json
└── README.md
```

---

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS version recommended)
- npm
- Git

Check your installed versions:

```bash
node -v
npm -v
git --version
```

### Installation

**1. Clone the repository**

Replace the repository URL with your GitHub repository URL.

```bash
git clone https://github.com/jalal007/letterform.git
```

**2. Navigate to the project directory**

```bash
cd letterform
```

**3. Install dependencies**

```bash
npm install
```

### Environment Variables

The current project does not require any environment variables for local
development.

No `.env` file is required.

### Running the App

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

### Production Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Usage

### 1. Browse Emails

Open the application to view the email inbox. The email list displays
sender information, subject, preview, date, and other relevant details.

### 2. View Email Details

Click an email to open its details in a modal.

You can also access an individual email directly using its URL:

```text
http://localhost:3000/en/emails/1
```

### 3. Switch Language

Use the language switcher to change between:

- English (`/en`)
- Bangla (`/bn`)

The interface text changes according to the selected language. Email
content remains unchanged.

### 4. Explore API Endpoints

The API endpoints can be tested independently using Postman or another
API testing tool.

See the API Documentation section below.

## API Documentation

The project includes REST API endpoints for managing email data.

All API endpoints use JSON for request and response data.

**Base URL (local development):**

```text
http://localhost:3000/api
```

### Available Endpoints

GET `/emails` Retrieve all emails
GET `/emails/{id}` Retrieve a single email by ID
PATCH `/emails/{id}` Update an email's subject or body
DELETE `/emails/{id}` Delete an email by ID

---

## 🌐 Live Demo

Live URL: https://letterform-jalal007.vercel.app

## 📸 Screenshots

![Homepage](./screenshots/homepage.png)
![Email Details](./screenshots/email-details.png)

---

## Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1.  Fork the repository.

2.  Create a new feature branch:

    ```bash
    git checkout -b feature/your-feature-name
    ```

3.  Make your changes.

4.  Commit your changes:

    ```bash
    git commit -m "Add: your feature description"
    ```

5.  Push your branch:

    ```bash
    git push origin feature/your-feature-name
    ```

6.  Open a Pull Request.

Please keep the code clean, maintain consistent naming conventions, and
test your changes before submitting a pull request.

## 📄 License

This project is developed for learning and portfolio purposes.

---

## Acknowledgements

Special thanks to the developers and communities behind the technologies used in this project.

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## Author

**Jalal Ahamad**

Senior Software Engineer (Frontend)

- GitHub: [@jalal007](https://github.com/jalal007)

---

⭐ If you find CareerHub useful, consider giving this repository a star!
