# Give & Take

[Open the website](https://vince121704.github.io/give-and-take-react/)

A peer tutoring website for Asia Pacific College students, rebuilt from my USERDES Bootstrap project using React, Vite, and Tailwind CSS for Web Programming.

The idea is simple: students can find someone who understands a subject they need help with, check their profile, and request a tutoring session. This version keeps the APC colors and campus images from the original design.

## Features

- Search tutors by name or subject and filter them by department
- Save tutors to a shortlist
- View tutor subjects, rates, and availability
- Request a session with a date, time, and preferred meeting mode
- View and cancel session requests
- Use the site on desktop or mobile

Saved tutors and session requests stay available after refreshing through localStorage.

## Running the project

Install Node.js 22.12 or newer, then run:

```bash
git clone --branch assignment/react-tailwind https://github.com/vince121704/give-and-take-react.git
cd give-and-take-react
npm install
npm run dev
```

Open the local address shown in the terminal.

To build and preview the production version:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── TutorCard.jsx
│   ├── BookingForm.jsx
│   └── Footer.jsx
├── data/
│   └── tutors.js
├── App.jsx
├── index.css
└── main.jsx
```

`App.jsx` holds the shared state for filters, saved tutors, and sessions. It passes data and event handlers to the components through props. Tutor profiles are stored in an array of objects and displayed using `.map()`.

The booking form uses controlled inputs and checks for missing fields, invalid email addresses, and dates or times that have already passed. The mobile menu and bookmark buttons also use `useState`.

## Trying it out

Search for **Programming** to find Marco, or filter by **School of Engineering** to find Ana. Save a tutor, open **Saved Tutors**, and refresh the page to check that the shortlist is still there.

To try booking, open a tutor's profile and submit the form. An empty form should show a validation message. A valid future session should appear under **My Sessions**, where it can also be cancelled.

## Current limitations

This is a frontend class project with sample tutor profiles. Booking requests are stored in the current browser only; they are not sent to real tutors. Login, messaging, payments, and tutor-side approvals are not connected to a backend.

## Checks

```bash
npm run lint
```

For the browser checks, keep the development server running in another terminal:

```bash
npx playwright install chromium
npm test
```

The checks cover search, filtering, bookmarks, booking validation, cancellation, saved state, and the mobile menu. An installed Chromium browser can also be used by setting `BROWSER_EXECUTABLE` to its executable path.

## References

- [W3Schools React Tutorial](https://www.w3schools.com/react/) — class study reference
- [Vite](https://vite.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite)
- Original layout, tutor data, and images from my USERDES Bootstrap project

