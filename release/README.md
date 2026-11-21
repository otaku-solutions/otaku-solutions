# Release images

otakusolutions.io runs on the Hostinger VPS under Coolify (app `otaku-solutions`). The server never builds it:

1. `.github/workflows/image-app.yml` builds the image on GitHub. On a pull request it builds it and starts it to check
   it answers on port 3000.
2. On `master` it publishes `ghcr.io/otaku-solutions/otaku-solutions:sha-<commit>` (a private package; the VPS pulls it
   with its `read:packages` login) and moves the branch `release/otaku-solutions` to that commit.
3. Coolify deploys from `release/otaku-solutions` with `release/otaku-solutions.Dockerfile` and "Include source commit
   in build" on, so a deploy only downloads the image that already exists.

Settings live in Infisical `otaku-internal`, `/otaku-solutions` (dev, staging, prod). Coolify holds the runtime keys.
The five `NEXT_PUBLIC_*` values are baked into the image, so they are also GitHub repository variables; change them in
both places and merge any commit to rebuild.
