# Melo Gestão Administrativa

This is a Next.js application that serves as a client hub for managing documents, invoices, and announcements.

## Getting Started

The main application is built with Next.js and uses ShadCN UI components and Tailwind CSS for styling.

- **Login**: The entry point is the login page at the root URL.
- **Dashboard**: After logging in, users are directed to their dashboard where they can access:
  - **Avisos (Announcements)**
  - **Documentos (Documents)**
  - **Boletos (Invoices)**
- **New Profiles**: Only administrators can create new user profiles.

To run the application locally, use the following command:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.
