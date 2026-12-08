# Give & Take — APC Peer Tutoring

WEBPROG take-home activity · Vince Lacuesta

A React + Vite and Tailwind CSS rebuild of the supplied USERDES Bootstrap prototype. The APC navy/gold palette, campus image, logo, tutoring copy, and three sample tutors come from the original ZIP.

## Run locally

Requires Node.js 22.12+ or a supported newer version and npm.

```sh
npm install
npm run dev
```

```sh
npm run build
npm run preview
npm run lint
```

## Assignment requirements

- Vite React scaffold created with `npm create vite@latest ... -- --template react`.
- Tailwind CSS installed with `@tailwindcss/vite`; responsive utilities used throughout.
- Reusable components in `src/components/`: Navbar, Hero, TutorCard, BookingForm, Footer.
- Destructured props deliver tutor objects, state values, and callbacks from parent to child.
- `src/data/tutors.js` holds arrays of objects. Tutors, subjects, departments, steps, and sessions render with `.map()` and stable unique keys.
- `App.jsx` owns shared saved tutor IDs, filters, selected tutor, and sessions (lifting state up).
- Controlled search and school filters update tutor results immediately, including an empty state.
- Bookmark buttons toggle saved tutors; Navbar counts and Saved Tutors use the same state.
- Controlled booking form validates required fields, email, and future date/time before creating a pending request.
- Session cancellation updates the request state. Mobile navigation has its own `useState` toggle.
- Saved tutors and requests persist in localStorage with safe fallback for unavailable storage.
- Git ignores `node_modules/` and `dist/`. All commits use `assignment/react-tailwind`; no commits are made to main.

## Scope

This classroom prototype implements the core browse → profile → request → session management flow. Accounts, messaging, tutor registration, and tutor-side approvals from the source prototype are not implemented. There is no backend, authentication, payment, or real message delivery. Names, rates, ratings, and review counts are sample data carried over from the original. Do not enter sensitive information. Browser storage is local to this browser and device.

## Verify manually

1. Find Tutors: search Programming; only Marco appears. Choose Engineering to see no matches. Clear filters to restore all three.
2. Save Ana; open Saved Tutors; reload to confirm persistence, then unsave her.
3. View a profile and request a session with blank fields to see validation. Enter a valid future session and confirm it appears in My Sessions.
4. Cancel the request and reload to confirm its cancelled status persists.
5. At a phone width, open/close Menu and follow a navigation link. Check that the page has no horizontal overflow.

## References

- [W3Schools React tutorial](https://www.w3schools.com/react/) — components, props, lists, events, and state.
- [Vite guide](https://vite.dev/guide/)
- [Tailwind Vite installation](https://tailwindcss.com/docs/installation/using-vite)
- Original design/assets: `Userdes Bootstrap.zip`, supplied for this assignment.

## GitHub submission

Repository: https://github.com/vince121704/give-and-take-react

Branch: `assignment/react-tailwind`

```sh
git clone --branch assignment/react-tailwind https://github.com/vince121704/give-and-take-react.git
cd give-and-take-react
npm install
npm run dev
```

## Automated browser check

With the dev server running, install a Playwright browser with `npx playwright install chromium`, then run `npm test`. Alternatively, set `BROWSER_EXECUTABLE` to an installed Chromium browser path. Checks cover filtering, empty results, bookmarks, validation, booking, cancellation, persistence, mobile navigation, overflow, and browser errors.
