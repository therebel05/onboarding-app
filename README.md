# User Onboarding Flow

A multi-step onboarding application built with React, TypeScript, Redux Toolkit, Formik, and Material UI.

## Features

- Login page with credential validation
- Multi-step onboarding process
  - Personal Profile
  - Favorite Songs
  - Payment Information
  - Success Screen
- Redux Toolkit state management
- Formik + Yup form validation
- LocalStorage persistence
- Resume onboarding after browser refresh
- Automatic redirection based on onboarding status
- Protected routes

## Demo Credentials

Username:

```txt
user123
```

Password:

```txt
password123
```

## Tech Stack

- React
- TypeScript
- Redux Toolkit
- React Redux
- React Router DOM
- Formik
- Yup
- Material UI

## Installation

```bash
git clone <repository-url>

cd onboarding-app

npm install

npm run dev
```

## Project Structure

```txt
src
├── app
├── components
│   └── onboarding
├── features
│   ├── auth
│   └── onboarding
├── pages
├── routes
├── types
├── utils
└── App.tsx
```

## Persistence

Application state is persisted using localStorage.

The onboarding progress is restored when:

- Browser is refreshed
- Browser is closed and reopened

Completed users are redirected directly to the Home Page on subsequent visits.

## Author

Akshay Raut
