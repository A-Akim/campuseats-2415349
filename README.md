
# web link
https://campuseats-2415349.web.app/

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Offline behaviour

| Request | Handled by | Strategy | Why |
|---|---|---|---|
| App shell (HTML, JS, CSS) | Precache | Precache | Opens instantly, offline |
| Page URLs (/, /vendor/:id) | navigateFallback | index.html | CampusEats is a single-page app, every page is index.html and React Router picks the page, so a deep link like /orders still opens offline |
| /__/auth/ (Google sign-in) | Denylist | Network only | These are Firebase's own pages, if the worker answered them with index.html, Google sign-in would break, and signing in needs the network anyway |
| Menu photos (links) | menu-images | CacheFirst | A photo rarely changes, so loading it from the phone saves mobile data and still shows offline, expiration (60 photos, 30 days) stops the cache growing for ever |
| Firestore and Auth | Not the worker | (Week 11) | Firestore and Auth are live data with their own offline cache (switched on in Week 11), caching them in the worker could show old orders or stale login state |
| Firestore and Auth | Not the worker | Firestore local cache (IndexedDB) | Firestore keeps its own copy and queues writes made offline; Auth needs Google's servers, so login is disabled offline |

## Offline checklist
- [x] Visit home and one vendor online, go offline, reload: menus show
- [x] Place an order offline: the cart empties and "Waiting to send" shows
- [x] Reconnect: the label disappears and the order is in the Firestore console
- [x] Offline, Log in and Register are disabled with a message
- [x] Vendor adds a menu item offline: it syncs when back online
- [x] Recently viewed updates offline and syncs when back online (personal feature, Step 5)