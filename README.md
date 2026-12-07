# mdr — Personal Portfolio

A bilingual software engineering portfolio covering projects, work experience,
education, and skills. English and Russian CVs are available on the contact page.

The production site is hosted at [meidori.tech](https://meidori.tech).

## Deployment

Production uses the existing server Nginx, without Caddy or Docker port bindings.
Run `pnpm install --frozen-lockfile` and `bash deploy/deploy.sh` to build and deploy
over SSH (defaults to `root@185.74.47.121`). Each upload creates a separate release
under `/var/www/mdr/releases`; `/var/www/mdr/current` switches atomically when ready.
Previous releases remain available for rollback.

The server configuration is in `deploy/nginx.conf`, installed as
`/etc/nginx/conf.d/mdr.conf`. The existing SNI map in
`/etc/nginx/kit-stream.conf` routes `meidori.tech` to `127.0.0.1:10450`.
Certificates in `/root/cert/mdr` renew through the server's existing acme.sh cron.
The 3x-ui installer can regenerate the SNI map; preserve this route when rerunning it.

The GitHub workflow uses `SSH_HOST`, `SSH_USER`, `SSH_KEY`, and `SSH_KNOWN_HOSTS`
repository secrets. Set `SSH_KNOWN_HOSTS` to the verified server host key entry.
Do not run the legacy `docker compose up` on this shared server: it binds ports 80/443.
