# React authentication with Back4App

Add your Back4App Application ID as `VITE_APP_KEY` and JavaScript Key as
`VITE_JS_KEY` in the root `.env` file. Vite exposes these values to the
browser, so use the Back4App client keys for this configuration.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Signup is at `/signup` and login is at
`/login`. After either succeeds, the app opens the main page at `/`.
The main page displays the account email and has a Log out button.

The app stores the name and email on the Back4App user and uses the email
as the Parse username. To host the production build, serve `dist/index.html`
for the app routes so direct visits to `/login` and `/signup` work.

See the [Back4App React quickstart](https://www.back4app.com/docs/react/quickstart)
for help finding the client keys.
