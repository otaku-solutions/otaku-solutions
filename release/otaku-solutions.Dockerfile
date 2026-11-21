# What Coolify deploys for otaku-solutions: the image GitHub Actions built for this commit (README.md).
ARG SOURCE_COMMIT
FROM ghcr.io/otaku-solutions/otaku-solutions:sha-${SOURCE_COMMIT}
