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

## Screenshots
<img width="878" height="829" alt="Screenshot 2026-08-26 at 01 25 24" src="https://github.com/user-attachments/assets/5436874a-9800-45c6-a65d-e3e28078bf75" />
<img width="1296" height="814" alt="Screenshot 2026-08-26 at 01 27 02" src="https://github.com/user-attachments/assets/83b8988b-38b4-4137-9837-f81b789663a4" />
<img width="1296" height="814" alt="Screenshot 2026-08-26 at 01 27 37" src="https://github.com/user-attachments/assets/f378831e-d290-4e59-9178-d7c03dd22684" />
<img width="1296" height="814" alt="Screenshot 2026-08-26 at 01 28 05" src="https://github.com/user-attachments/assets/db2f0ec8-decc-4c88-8ab2-b29fb90c3ea8" />
<img width="1296" height="634" alt="Screenshot 2026-08-26 at 01 28 29" src="https://github.com/user-attachments/assets/ea068052-eb94-4d94-94a3-18381c8815e6" />


## Author

Akshay Raut
