# Self-hosting ElNino

A basic guide for hosting **ElNino** (PS5 14.00–14.42) yourself, either on a PC
on your LAN (easiest) or on a public server.

All binaries and the exploit chain belong to their authors; see the credits at
the bottom and the upstream licenses (ElNino and the payloads are GPL-3.0).

---

## 1. LAN host on a PC (Node.js helper)

ElNino includes a small helper (`tools/host.js`) that serves the exploit over
HTTPS and answers DNS for `manuals.playstation.net`.

### Requirements

- A PC/Mac/Linux box on the **same network** as the PS5
- **Node.js 18+** (tested with Node 24)
- A LAN IP for the PC that does not change (DHCP reservation recommended)
- Ports **53/udp** and **443/tcp** reachable from the PS5
- Console on **14.00, 14.10, 14.20, 14.22, 14.23, 14.40 or 14.42**

### Steps

1. Download and enter the ElNino repo (it includes `tools/host.js` and
   `certs/localhost.pem`):

   ```sh
   git clone https://github.com/BreadJS/elnino.git
   cd elnino
   ```

   No Git? Download the ZIP from GitHub and extract it.

2. Run the host with your **PC's LAN IP** and an upstream DNS server. On
   Windows, use an **Administrator PowerShell**; on Linux/macOS use `sudo`:

   ```sh
   # Windows (Administrator PowerShell)
   node .\tools\host.js --ip 192.168.x.x --upstream 1.1.1.1
   ```

   ```sh
   # Linux / macOS (from the elnino folder)
   sudo node tools/host.js --ip 192.168.x.x --upstream 1.1.1.1
   # or: sudo ./start.sh --ip 192.168.x.x --upstream 1.1.1.1
   ```

   Replace `192.168.x.x` with the PC's actual LAN IP. `--upstream` can be your
   router (`192.168.x.1`) or a public resolver like `1.1.1.1`.

   You should see:

   ```text
   dns 192.168.x.x:53 upstream=1.1.1.1
   https 192.168.x.x:443 root=...
   ```

   If Windows prompts, allow Node.js on **Private networks**. Do **not**
   forward ports 53/443 on your router for a LAN-only setup.

3. On the PS5:
   - **Settings → Network → Set Up Internet Connection** → edit your network
     → **Advanced Settings → DNS Settings → Manual**
   - **Primary DNS:** your PC's LAN IP (`192.168.x.x`)
   - **Secondary DNS:** leave blank / `0.0.0.0`
   - Save and reconnect.

4. On the PS5 open **Settings → Guide & Tips, Health & Safety, and Other
   Information → User's Guide**.
   - Accept the self-signed certificate warning for `manuals.playstation.net`.
   - ElNino runs automatically; the logs are shown on the page.
   - When it succeeds, ElNino loads **Payload Manager v0.6.6** through the ELF
     loader on `127.0.0.1:9021`.

5. Open Payload Manager on your PC/phone:

   ```text
   http://<PC_LAN_IP>:8084
   ```

   Use its web GUI:
   - **Get Payloads** → Official Repository, or **Upload ELF Payload** for
     files you downloaded yourself.
   - **Dashboard** → load `kstuff` first, wait for **"FPKG patch installed
     successfully"**, then load `ShadowMountPlus`.
   - **Autoload** → add `kstuff` → **Add Delay** (~90–120 s) →
     `ShadowMountPlus` → optional `ftpsrv`.

6. When done, stop the Node process (`Ctrl+C`) and set the PS5 DNS back to
   **Automatic** if you want normal PSN/internet features. Everything loaded
   into memory is lost on a reboot; rerun the guide when needed.

### What the helper does

- Any DNS name containing `manuals.playstation` resolves to your PC IP.
- DNS names containing `playstation`, `sonyentertainmentnetwork` or `scea`
  return NXDOMAIN (blocks updates/telemetry/PSN).
- All other DNS queries are forwarded to `--upstream`.
- HTTPS files are served uncompressed with the correct `Content-Length`
  (important: the PS5 ELF loader cannot handle gzip-compressed ELFs).
- It serves ElNino at the site root, including `/document/<lang>/ps5/...`.

### If you want to host Payload Manager locally too

By default ElNino downloads Payload Manager from its upstream GitHub URL. For a
fully local setup, edit `src/main.js` in your ElNino copy:

```js
const pmUrl = 'http://192.168.x.x:8080/payloads/pldmgr_v0.6.6.elf';
```

Then serve the repo over HTTP on port 8080 (plain HTTP avoids the self-signed
certificate issue):

```sh
python3 -m http.server 8080 --bind 0.0.0.0
```

`payloads/pldmgr_v0.6.6.elf` is already included in the ElNino repo. Keep the
rest of the chain local as well by serving `elfldr.elf` and `src/` from the
HTTPS helper as usual.

---

## 2. Public / VPS host (internet)

Use this if people should reach your host from anywhere. You need a server
with a **public IPv4**, ports **53/udp+tcp, 80/tcp, 443/tcp** open, and a
domain/DNS setup that can answer for `manuals.playstation.net`.

Basic pieces:

1. **Web root** — copy ElNino to `/var/www/guide/elnino/` (the full repo,
   including `src/`, `elfldr.elf`, `payloads/`). Put your payloads in
   `/var/www/portal/payloads/`.
2. **HTTPS for the guide** — self-signed cert for `manuals.playstation.net`
   (the PS5 shows a certificate warning once):

   ```sh
   sudo mkdir -p /etc/ssl/elnino
   sudo openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days 3650 \
     -keyout /etc/ssl/elnino/guide.key -out /etc/ssl/elnino/guide.crt \
     -subj "/CN=manuals.playstation.net" \
     -addext "subjectAltName=DNS:manuals.playstation.net,DNS:ps5.np.playstation.net"
   sudo chmod 600 /etc/ssl/elnino/guide.key
   ```

3. **nginx** (guide + portal example):

   ```nginx
   server {
       listen 80 default_server;
       server_name _;
       root /var/www/portal;
       index index.html;

       # ELF files must be raw, never gzipped.
       location ~* \.elf$ {
           gzip off;
           default_type application/octet-stream;
           try_files $uri =404;
       }
       location / { try_files $uri $uri/ =404; }
   }

   server {
       listen 443 ssl;
       server_name manuals.playstation.net ps5.np.playstation.net;
       root /var/www/guide;
       index index.html;

       ssl_certificate     /etc/ssl/elnino/guide.crt;
       ssl_certificate_key /etc/ssl/elnino/guide.key;

       location ~ /\. { deny all; }

       location ~* \.elf$ {
           gzip off;
           default_type application/octet-stream;
           try_files $uri =404;
       }
       location /elnino/ { try_files $uri $uri/ =404; }

       # Every User's Guide path opens ElNino.
       location / { return 302 /elnino/; }
   }
   ```

4. **Change `pmUrl`** in `/var/www/guide/elnino/src/main.js` to your own
   hosted Payload Manager:

   ```js
   const pmUrl = 'http://YOUR_SERVER_IP/payloads/pldmgr_v0.6.6.elf';
   ```

   Put `pldmgr_v0.6.6.elf`, `kstuff.elf`, `shadowmountplus.elf` and (optional)
   `ftpsrv-ps5.elf` under `/var/www/portal/payloads/`. You can get ElNino's
   patched Payload Manager from the upstream ElNino repo; the other files are
   upstream releases from the projects listed below.

5. **DNS** — replace any authoritative-only DNS (like NSD) with a recursive
   resolver such as **Unbound**, so the guide names point to your server, Sony
   domains are blocked, and the rest of the internet resolves normally:

   ```conf
   server:
       interface: YOUR_SERVER_IP
       port: 53
       access-control: 0.0.0.0/0 allow
       hide-identity: yes
       hide-version: yes
       deny-any: yes
       ip-ratelimit: 100
       ip-ratelimit-factor: 10

       local-zone: "manuals.playstation.net." redirect
       local-data: "manuals.playstation.net. IN A YOUR_SERVER_IP"
       local-zone: "ps5.np.playstation.net." redirect
       local-data: "ps5.np.playstation.net. IN A YOUR_SERVER_IP"

       local-zone: "playstation.net." always_null
       local-zone: "playstation.com." always_null
       local-zone: "sonyentertainmentnetwork.com." always_null
       local-zone: "playstation.org." always_null
       local-zone: "scea.com." always_null

   forward-zone:
       name: "."
       forward-addr: 1.1.1.1
       forward-addr: 1.0.0.1
   ```

   Test with `unbound-checkconf`, then allow ports 53/80/443 through the
   firewall. This is an **open resolver** if `access-control` is `0.0.0.0/0`;
   keep the rate limit and monitor the server. If you only need a LAN host, use
   the Node helper above instead.

Users set their console DNS to `YOUR_SERVER_IP` and open **User's Guide**.

---

## Payloads and firmware coverage

Use prebuilt upstream files (no compiling needed):

- **ElNino** — BreadJS, Ascend & GK1899 — 14.00, 14.10, 14.20, 14.22, 14.23,
  14.40, 14.42: <https://github.com/BreadJS/elnino>
- **Payload Manager v0.6.6** — itsPLK — <https://github.com/itsPLK/ps5-payload-manager>
  (ElNino ships its 14.40-patched build)
- **ElKerninoStuff / kstuff** — Fenix46, BreadJS and contributors —
  <https://github.com/Fenix46/kstuff-ng-14.23> (v0.1.5 supports 14.00-14.42)
- **ShadowMountPlus** — Fenix46 / drakmor —
  <https://github.com/Fenix46/ShadowMountPlus-14.23>
  (1.7beta11-14.23.2 covers 14.00–14.42)
- **ftpsrv** (optional) — ps5-payload-dev — <https://github.com/ps5-payload-dev/ftpsrv>

No game dumps or piracy files should be hosted. This project is not affiliated
with Sony Interactive Entertainment.

---

## Extra notes

- **Tethered:** the jailbreak is in memory; a reboot clears it. Rest mode may
  keep it, but is not guaranteed.
- **TLS warning:** you cannot get a normal public CA certificate for
  `manuals.playstation.net`; the PS5 warning is expected. Tell users to accept
  it once.
- **Do not gzip `.elf`:** both the WebKit ELF loader and `elfldr` need raw ELF
  bytes with the real `Content-Length`. The helper and nginx snippets above
  handle this.
- **Do not publish private data:** keep access logs, SSH keys, tokens and
  personal files off any public repo/web root.
- **Credits:** ElNino by BreadJS, Ascend & GK1899; Payload Manager by itsPLK;
  kstuff by Fenix46, BreadJS and contributors (rest-mode wake fix by Pyro1992/Zha0yuE,
  fast-race by eymenhuda);
  ShadowMountPlus by drakmor/Fenix46; ftpsrv and elfldr by ps5-payload-dev.
  Keep the upstream GPL-3.0 licenses and notices.

You can also use the public payload copies and hashes hosted at
<http://150.40.96.96/payloads/> as a reference.
