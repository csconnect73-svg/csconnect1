# CS Connect

A React and TypeScript campus portal for students and administrators at Smt. L.V. Government Polytechnic, Hassan.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Quality checks

```bash
npm run lint
npm run build
```

## Main routes

- `/` — Public campus home page
- `/student-login` — Student portal login
- `/student-register` — Student registration form
- `/student-dashboard` — Protected student dashboard
- `/admin-login` — Administration login
- `/admin-dashboard` — Protected administration dashboard

Protected routes currently use a browser-session demo role. Replace this with server authentication and authorization before storing or exposing real student or administrative data.
