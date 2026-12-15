# CreditBridge – AI Academic Credit Automation for MOOCs

React (Vite) version of the single-file CreditBridge app.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Demo accounts
- admin@uni.edu / Admin@12345
- meera@uni.edu / Faculty@123
- arun@uni.edu / Student@123

## Notes
- Data is stored in the browser (localStorage). No backend.
- `src/legacy/engine.js` holds the original app logic and screens; `src/App.jsx` mounts it.
- The optional AI features need Claude's runtime, so outside it the app uses its built-in rule-based checks.
- Report downloads now use a normal browser file download.
