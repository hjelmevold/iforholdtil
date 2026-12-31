# syntax=docker/dockerfile:1
FROM node:22-alpine AS build
RUN apk add --no-cache git openssh-client
WORKDIR /site
COPY package.json package-lock.json ./
RUN --mount=type=ssh,required=true \
    --mount=type=secret,id=known_hosts,target=/root/.ssh/known_hosts,required=true \
    GIT_SSH_COMMAND="ssh -o HostName=ssh.github.com -p 443 -o StrictHostKeyChecking=yes" \
    npm ci --ignore-scripts --no-audit --no-fund

COPY site.config.mjs ./
COPY src/ ./src/
COPY static/ ./static/
COPY scripts/ ./scripts/
COPY test/ ./test/
ARG SITE_DEPLOYMENT_ENV=development
ARG SITE_URL
ARG SITE_BUILD_REF=local
RUN npm run verify

FROM httpd:2.4-alpine
COPY deployment/apache/site.conf /usr/local/apache2/conf/extra/iforholdtil.conf
RUN sed -i 's/^#LoadModule headers_module/LoadModule headers_module/' /usr/local/apache2/conf/httpd.conf \
    && printf '\nInclude conf/extra/iforholdtil.conf\n' >> /usr/local/apache2/conf/httpd.conf
COPY --from=build /site/html/ /usr/local/apache2/htdocs/
RUN httpd -t
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
    CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
