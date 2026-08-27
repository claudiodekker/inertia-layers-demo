# Inertia Layers Demo

A deployable snapshot of the [Inertia kitchen sink](https://github.com/inertiajs/demo-v3) `layers` branch, so people can try the new Layers feature in a browser without installing anything.

The Layers packages aren't published yet, so this repo wires in the work-in-progress branches directly:

- `inertiajs/inertia-laravel` comes from the [`claudiodekker/inertia-laravel#layers`](https://github.com/claudiodekker/inertia-laravel/tree/layers) branch via a Composer VCS repository.
- `@inertiajs/vue3` and `@inertiajs/core` are prebuilt tarballs from [`claudiodekker/inertia#layers`](https://github.com/claudiodekker/inertia/tree/layers), committed in `vendor-js/` and wired up through pnpm overrides.
- The compiled frontend assets are committed in `public/build/`, so the server never needs to build any JavaScript.

Once the real packages ship, none of this is needed: point Composer and npm at the released versions and delete `vendor-js/`.

## Try it

Log in with `test@example.com` / `password`, then head to the **Layers** section in the sidebar. The database reseeds itself on every deploy and every wake from sleep, so feel free to break things.

## Deploying to Laravel Cloud

The setup is deliberately as static and cheap as possible: no database resource, no cache resource, no workers, no JS build. The seeded SQLite database is baked into the image at build time, and sessions live in cookies so logins survive restarts.

1. Create a new app from this repository (branch `main`).
2. **Build commands** (replace the defaults; there is no npm step):

    ```shell
    composer install --no-dev --no-interaction
    touch database/database.sqlite
    php artisan migrate --force --seed
    php artisan optimize
    ```

3. **Deploy commands**: none. Leave them empty; deploy-command filesystem changes are discarded anyway.
4. **Environment variables**:

    ```ini
    APP_ENV=production
    APP_DEBUG=false
    DB_CONNECTION=sqlite
    SESSION_DRIVER=cookie
    QUEUE_CONNECTION=sync
    CACHE_STORE=file
    ```

5. **Compute**: smallest Flex size, autoscaling "None", **Scale to Zero** enabled.
6. Deploy. The free `*.laravel.cloud` domain it gets is the demo URL.

Because the filesystem is ephemeral and the database is baked at build time, every redeploy and every wake from hibernation starts from a freshly seeded database. For a public demo that's a feature: it cleans up after itself.

## Running locally

```shell
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
php artisan serve
```

The frontend is prebuilt, so `npm`/`pnpm` are only needed if you change frontend code (then: `pnpm install && pnpm build`; the Inertia packages resolve to the committed tarballs automatically).
