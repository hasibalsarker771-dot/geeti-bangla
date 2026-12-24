# Put গীতি online with log-in, for everyone

You need a rented Linux server (VPS, 1 GB memory is enough to start) and a domain name.

1. At your domain provider, point a name such as `app.yourdomain.com` to the server's IP address (an A record).
2. On the server, install Docker: https://docs.docker.com/engine/install/
3. Copy this whole folder to the server, then in it run `cp .env.example .env` and fill in `.env`.
4. Run `docker compose up -d --build`. HTTPS is set up by itself.
5. Open `https://app.yourdomain.com`, create an account with the ADMIN_EMAIL address. That account gets the Review page.

Update: copy the new files over and run step 4 again. Accounts and uploads stay in the `geeti-data` volume.
Back up: `docker compose cp geeti:/data ./geeti-backup` copies everything, including people's e-mail addresses. Keep it private.

This address is also what the phone apps need: put it in `server.txt` in the Geeti-mobile folder.
