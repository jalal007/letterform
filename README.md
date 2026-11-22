# Letterform

> A quieter inbox for the conversations worth keeping.

A modern, multilingual email inbox application built with Next.js,
featuring a clean interface, email details modal, and RESTful API
endpoints.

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

The main purpose of this project is to demonstrate modern Next.js
development concepts, including App Router, dynamic routing, Parallel
Routes, Intercepting Routes, internationalization, and REST API
development.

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

---

Technology Purpose

---

[Next.js 14](https://nextjs.org/) React framework and App Router

[React 18](https://react.dev/) UI development

[JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) Application logic

[Tailwind CSS v4](https://tailwindcss.com/) Styling and responsive layouts

[Node.js](https://nodejs.org/) JavaScript runtime

[Negotiator](https://www.npmjs.com/package/negotiator) Browser language detection

[Intl Locale matching
Localematcher](https://www.npmjs.com/package/@formatjs/intl-localematcher)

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

Method Endpoint Description

---

GET `/emails` Retrieve all emails
GET `/emails/{id}` Retrieve a single email by ID
PATCH `/emails/{id}` Update an email's subject or body
DELETE `/emails/{id}` Delete an email by ID

### 1. Get All Emails

**Request:**

```http
GET /api/emails
```

Returns all available email objects.

**Success Response:** `200 OK`

### 2. Get Single Email

**Request:**

```http
GET /api/emails/1
```

Returns the email matching the specified ID.

**Success Response:** `200 OK`

If the email does not exist:

**Error Response:** `404 Not Found`

### 3. Update Email

**Request:**

```http
PATCH /api/emails/1
```

**Request Body:**

```json
{
  "subject": "Updated Email Subject",
  "body": "Updated email body content."
}
```

Only the following properties can be updated:

- `subject`
- `body`

The API returns the complete updated email object.

**Success Response:** `200 OK`

Attempting to update other properties returns:

**Error Response:** `400 Bad Request`

### 4. Delete Email

**Request:**

```http
DELETE /api/emails/1
```

Deletes the email matching the specified ID.

**Success Response:** `200 OK`

If the email does not exist:

**Error Response:** `404 Not Found`

### API Error Handling

The API handles common errors, including:

- Email not found (`404`)
- Invalid request body (`400`)
- Unsupported update properties (`400`)
- Server-side errors (`500`)

> **Note:** Email data is stored in a local JSON file. File-based
> updates are suitable for local development, but persistent database
> storage is recommended for production deployments.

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

## License

No license has been specified for this project yet.

If you plan to distribute this project as open source, consider adding
an appropriate license, such as the MIT License, and include a `LICENSE`
file in the repository.

## Acknowledgements / Credits

Special thanks to:

- [Next.js Documentation](https://nextjs.org/docs) for framework
  guidance.
- [React Documentation](https://react.dev/) for React concepts and
  best practices.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) for
  styling utilities.
- [MDN Web Docs](https://developer.mozilla.org/) for JavaScript and
  web development references.

---

**Built with Next.js, React, and Tailwind CSS.**
