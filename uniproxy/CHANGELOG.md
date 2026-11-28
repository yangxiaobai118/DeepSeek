# Changelog

## 0.5.0

### Added

- u-ui visual alignment with 3x-ui: grey-blue dark palette, ultra-dark theme,
  animated login background, 76px rail sidebar and a dashboard status/action bar.
- responsive layouts for desktop, tablet and phone, including drawer navigation,
  stacked cards, scrollable tables and full-width form rows.
- dashboard system metrics: swap, TCP/UDP sockets, interface throughput and a
  live 1-second network chart; Xray process stats are cached server-side.
- command palette (Ctrl+K) and sidebar search for pages and quick actions.
- inbound/user add and edit modals with cancel/close paths, dynamic protocol,
  transport, security and Reality fields, plus random UUID/password buttons.
- sing-box inbound options based on s-ui: TFO, multipath, UDP fragment/timeout,
  detour, keepalive, Shadowsocks method/password, Hysteria2 bandwidth/obfs and
  TUIC congestion/zero-RTT/auth fields.
- compact page layouts for inbounds, settings, logs and nodes, with 3x-ui-style
  table density and toolbar/button placement.
- expanded sing-box protocol support: Snell, ShadowTLS, AnyTLS, Naive, Hysteria,
  TUN, Cloudflared and Direct, including protocol-specific inbound fields,
  sing-box/Clash output and the applicable share-link formats.
- complete English UI for the management panel: navigation, command palette,
  tables, metrics, forms, modals, validation messages, help content and
  confirmation dialogs; the language toggle persists across pages.
- u-ui version is shown in the sidebar and login page; a sidebar pin keeps it
  expanded, and the dashboard loads server-side system/network history before
  appending live samples.
- menu update no longer inherits a stale UNIPROXY_VERSION pin, detects the
  installed version and re-opens the new menu binary after updating.
- Reality inbound editing now generates X25519 private/public keys and short
  IDs, exposes fingerprint, SpiderX, max time difference and client version
  bounds, and emits them in the Xray config.
- inbounds can bind an existing user so the user's UUID/password is reused
  instead of creating a separate first client; technical form labels are
  localized in the Chinese UI.
- logs and config editor fill the viewport; settings use an auto-fit multi-column
  grid and checkboxes are normalized to 16px so they no longer dominate rows.
- account creation gets random username/password buttons and a one-time
  password result with copy/dismiss; the password field is cleared after add.
  The account secret field is deliberately `type=text` with CSS masking rather
  than `type=password`, because Chrome runs its breached-password check on every
  password field at form submission and would show a false leak warning when
  saving a generated panel password; the login form keeps normal password
  semantics. Password changes use a modal and no longer silently promote a
  viewer account to administrator.
- inbounds get row action menus (export links/config, clone, clear clients,
  delete), an enable/disable switch, client counts and a richer client panel
  with copy-link, copy-credential, edit-credential and delete actions.
- nginx disables port-in-redirect in addition to absolute-redirect, so
  `/manageruui` can never redirect to the loopback-only `:8443` origin port.
- user rows gain an enable switch and a links/details modal showing
  Base64/sing-box/Clash subscription URLs plus each bound inbound's client
  link; inbound rows show client counts and link to the client manager.
- inbound page shows Xray per-inbound upload/download plus total cards, has a
  refresh-traffic action and export-all-links, and supports attach/detach
  users; client rows show the matching user status, expiry and quota.
- clients get an enable switch and optional note; disabled clients are omitted
  from Xray/sing-box configs and share links; client rows can be toggled and
  edited in place.
- inbound info modal shows the full inbound JSON and generated link count, with
  a copy-JSON action.

## 0.4.6

### Added

- real accounts: `ui.users` stores a username, a scrypt hash and a role. The
  setup wizard now creates exactly one admin (username + password, password
  random on Enter); every other account is added from the new panel tab or the
  menu. Passwords are never stored in plaintext.
- `/api/accounts` (admin only) to list, add, rename-role or delete accounts;
  deleting or demoting the last admin is refused.
- the login form now takes a username and a password; the old single-password
  config keeps working as a fallback when `ui.users` is empty.

## 0.4.5

### Added

- first-run wizard (`uniproxy setup`, menu entry 3): asks only what cannot be
  guessed - the domain (or IP-only mode), the public IP (auto-detected) and the
  ACME e-mail - and randomises the rest. Ports accept `r` for a random value;
  the admin password is random on Enter and printed once. `--yes` plus flags
  makes it scriptable.
- `ui.port` and `subscription.port` in the config are now honoured by `ui` and
  `serve`, so the wizard's port choices actually take effect.
- `install.sh` opens the menu at the end when run from an interactive terminal.

## 0.4.4

### Added

- `install.sh`: one-line installer like 3x-ui. Detects the architecture, fetches
  the latest release, prefers the self-contained binary and falls back to the
  Node bundle, installs `uniproxy` / `u-ui`, seeds `/etc/uniproxy/config.json`,
  writes the systemd units and starts the panel. `UNIPROXY_DRY_RUN=1` prints the
  plan without touching the system; paths and ports are overridable by env.
- the release workflow now runs `sh -n install.sh` plus a dry run, so a broken
  installer cannot ship.

## 0.4.3

### Added

- menu install section: `1. Install to system paths` copies the program to
  `/usr/local/uniproxy`, writes `uniproxy` and `u-ui` launchers into
  `/usr/local/bin`, seeds `/etc/uniproxy/config.json` and installs the systemd
  units - the same layout 3x-ui uses under `/usr/local/x-ui`. `2. Uninstall`
  removes the program and units but keeps the config.
- docs now explain that `/tmp` is only a scratch directory; installing from
  `/root` (or anywhere) is fine.

## 0.4.2

### Added

- `u-ui` command: the terminal menu is now also installed as its own binary, so
  `u-ui` (or `uniproxy menu`) opens it directly; release bundles ship `u-ui` and
  `u-ui.cmd` launchers next to `uniproxy`.
- menu service section: install and remove the `uniproxy-ui` and
  `uniproxy-sub` systemd units from the menu, then start / enable them without
  hand-writing unit files.

## 0.4.1

### Added

- terminal menu: `uniproxy menu` (and a bare `uniproxy` on a TTY) opens the
  3x-ui style boxed menu with panel / service / config / core / extras sections,
  a live status footer and 23 actions covering settings, panel port, passwords,
  service control, logs, validate / doctor / apply, backups, certificates,
  alerts and the node list.

## 0.4.0

### Added

- `u-ui`: `uniproxy ui` starts a management panel on top of the read-only
  dashboard - password login with signed session cookies and CSRF double
  submit, user registry CRUD, raw config editing with validation and backup,
  and validate / doctor / plan / apply actions. Design notes in `docs/U-UI.md`.
- u-ui inbound management: create, edit and delete inbounds for both xray and
  sing-box from one form (protocol, listen, port, network, TLS/Reality, SNI).
- u-ui core control: show the systemd state of xray, sing-box and nginx, start /
  stop / restart them, and toggle whether uniproxy generates each core's config.
- u-ui traffic accounting: collect per-user counters from the Xray stats API and
  the sing-box Clash API, show them per user, and sync them into `users[].usage`.
- generated configs now expose those endpoints: Xray `stats` + `api` on
  `xray.apiPort` (127.0.0.1:10085) and sing-box `experimental.clash_api` on
  `singbox.clashPort` (127.0.0.1:9090). Both appear in the port map and can be
  turned off with `xray.stats: false` / `singbox.clashApi: false`.
- u-ui logs: tail `journalctl` for xray, sing-box, nginx and uniproxy-sub.
- u-ui client management: add and remove clients per inbound; credentials are
  derived from `server.secret` when left blank.
- u-ui settings: edit public IP, domains, certificate paths, ports, nginx mode
  and the two panel domains/ports from a form.
- u-ui nginx: manage static sites and reverse proxies, preview the generated
  nginx.conf and SNI routing, run `nginx -t` and reload from the panel.
- u-ui topology: show how :443 fans out by SNI and list every listener.
- u-ui audit log: append every config write, apply, core action and nginx
  test/reload to `config.json.audit.log` and show the tail in the panel.
- u-ui roles: `ui.password` is admin and `ui.viewerPassword` is read-only;
  viewer sessions get 403 on every mutation.
- one protocol matrix for both cores (`src/protocols.js`): vless/vmess/trojan/
  shadowsocks/socks/http plus sing-box-only hysteria2 and tuic. The panel lists
  each protocol once, picks a core that can serve it, and validation rejects
  impossible core/transport/security combinations.
- multi-node: register remote servers (ssh/scp, no agent), probe their core state
  and deploy the local config with `apply --yes`; results are cached in
  `config.json.nodes-state.json`.
- cluster scheduling: nodes carry a `group`; batch probe and batch deploy (by
  group or explicit ids). Deploys are incremental by default - the remote
  `sha256sum` is compared first and an unchanged target is skipped (`force`
  overrides).
- config backups in the panel: list the automatic `.bak-<stamp>` copies, take a
  labelled one, download, restore (validated first, with a pre-restore safety
  copy) or delete. The config tab also accepts pasted JSON as an import.
- backup retention: `backups.keep` (default 20, `0` keeps everything) prunes the
  oldest copies after every write; manual and automatic backups share the limit
  and colliding timestamps get a numeric suffix instead of overwriting.
- u-ui certificates: read subject/issuer/expiry/SANs, and issue or renew with
  certbot or acme.sh (webroot, standalone or DNS-01, optional staging). The
  command runs as an argv array, so panel input cannot inject shell syntax;
  issued files are copied to `server.cert` and nginx is reloaded.
- alerts: `uniproxy alerts` (and the u-ui alert tab) collects doctor findings,
  port conflicts and inactive cores, then pushes due ones to `alerts.webhook`
  (JSON POST) and/or `alerts.command` (text in `UNIPROXY_ALERT_TEXT`), with a
  per-alert cooldown stored in `config.json.alerts-state.json`.

### Fixed

- Installation steps are now one command per line, so pasting a whole block
  no longer collapses into a single `cd: too many arguments` line. The
  in-block `#` comment that swallowed the following commands when joined was
  moved into prose, and both guides now state that code blocks should be run
  line by line.

## 0.3.3

### Added

- `docs/INSTALL.md` / `docs/INSTALL.zh-CN.md`: a "placeholder conventions"
  table covering every value that must be replaced (domains, server IP,
  version, service names, tokens), with why it matters and what breaks when an
  example is copied verbatim.
- Replacement notes under the DNS check, certificate, subscription token,
  client-link and per-command examples, so every copy-paste block states
  exactly what to change.

### Fixed

- Code blocks in the Chinese manual are English again (they had been
  translated together with the prose), keeping commands and placeholders
  copy-pasteable.

## 0.3.2

### Fixed

- `apply` used each target's **validator** command as its reload command, so
  `--yes` never restarted the services. Reload now uses
  `systemctl restart xray`, `systemctl restart sing-box` and
  `systemctl reload nginx` (or the `apply.reload` overrides).
- The default `apply.nginxConfig` is now `/etc/nginx/nginx.conf`, matching the
  configuration file that `systemctl reload nginx` actually loads.

### Added

- `docs/INSTALL.md`: English end-to-end installation manual; the release
  workflow now renders DOCX/PDF manuals (English and Chinese) and attaches
  them to the release.
- `docs/INSTALL.zh-CN.md`: end-to-end installation manual covering package
  choice, core installation, certificates, configuration, `validate`/`doctor`,
  `generate`, `apply`, subscriptions, acceptance checks, routine operations,
  troubleshooting and uninstall.

## 0.3.1

### Added

- Platform-labelled release bundles: Linux (`x86_64`, `i386`, `arm64`,
  `armv7l`, `armv6l`, `s390x`, `ppc64le`), Windows (`x86_64`, `i386`,
  `arm64`) and macOS (`x86_64`, `arm64`), plus the platform-neutral npm
  tarball.
- `ENVIRONMENT.txt` inside every bundle: target OS/architecture, bitness,
  matching Node.js build, launcher and install commands.
- `PLATFORMS.md` release asset and README matrix mapping each archive to its
  environment.
- Standalone single-file binaries built with Node.js SEA (embedded runtime, no
  Node.js installation) for linux-x64, linux-arm64, linux-ppc64le, linux-s390x,
  linux-musl-x64, win-x64, win-arm64, darwin-x64 and darwin-arm64, each with a
  `.sha256` file and a `BINARIES.md` manifest.
- `scripts/package.mjs` builds the matrix with sh / cmd / ps1 launchers and
  writes per-asset `.sha256` files plus `SHA256SUMS.txt`.
- The release workflow rebuilds everything on every push to
  `feature/uniproxy` (or manual dispatch), verifies the Linux bundle on a
  real filesystem (`--help`, `init`, `validate`, executable launcher, LF),
  refreshes the release and prunes stale assets.

### Notes

- uniproxy is pure JavaScript: every bundle carries the same code and no
  compiled binaries. The OS/architecture suffix identifies the target
  environment and the Node.js >= 18 runtime to install; Linux official Node
  builds need glibc >= 2.28 and no special kernel features are used.
- `uniproxy apply` additionally needs systemd, xray, sing-box, nginx and root.
- Standalone binaries embed the Node.js runtime: macOS builds are ad-hoc signed,
  Linux builds follow the glibc baseline of the embedded Node.js. 32-bit Linux
  and Windows binaries are not built because Node.js no longer ships 32-bit
  runtimes for those targets.

## 0.3.0

Reference upgrade after comparing with [Marzban](https://github.com/Gozargah/Marzban)
and [Hiddify Manager](https://github.com/hiddify/Hiddify-Manager).

### Added

- **User registry** (`users` in `config.json`): one user spans several inbounds
  and both cores, with `expireAt`, `dataLimitBytes`, `usage`, `enabled`,
  `subToken` and `note`.
- Deterministic provisioning: users listed with `inbounds` are materialised into
  those inbounds; credentials derive from `server.secret` and stay stable across
  regenerations.
- Quota / expiry / disabled status; subscription endpoints return **403** with
  `subscription-userinfo` for inactive users.
- Subscription headers `subscription-userinfo`, `profile-web-page-url`,
  `support-url`.
- Routing profiles (`subscription.routing`): bypass LAN, direct domains/CIDRs
  and blocked domains for both sing-box route rules and Clash rules.
- Xray `fallbacks` support (multi-inbound on a single port, Marzban pattern).
- `users` command (table or `--json`); dashboard user table; doctor warnings
  for expired / over-quota / unbound users.
- 10 new tests (44 total).

### Changed

- Registry users share one subscription token across inbounds and cores; the
  subscription identity is the user name instead of name + credential.
- `init` now writes `server.secret`, `users` and `subscription.routing`.
- `subscription.publicBase` validation also covers `webPageUrl` and
  `supportUrl`.

## 0.2.0

Reference upgrade after comparing with [s-ui-x](https://github.com/deposist/s-ui-x).

### Added

- Per-client subscriptions in three formats: base64 link list, sing-box profile
  JSON, Clash/Mihomo YAML, also written to `out/sub/` by `generate`.
- Dashboard subscription endpoints `/sub/<token>`, `/sub/<token>/json`,
  `/sub/<token>/clash` with `no-store` and profile headers.
- `subscribe` command to list subscription URLs.
- `doctor` command: placeholders, certificate expiry, Reality key pairs,
  duplicate SNI / server_name, port conflicts, core binary probes.
- `apply` command: staged validation, timestamped backups, reload commands and
  automatic restore when a reload fails.
- Transports `httpupgrade` (Xray + sing-box) and `xhttp` (Xray).
- s-ui subscription server routing (default `127.0.0.1:2096`, path `/sub/`)
  plus port-planner accounting.
- `nginx.extraSites` for extra proxied hostnames.
- HTTP/2 style switch (`nginx.http2`: `listen` | `directive` | `off`).
- 34 unit tests (`node --test`).

### Changed

- Links are generated per client now; remarks are `<tag>-<client>`.
- `xtls-rprx-vision` is dropped (not emitted) unless VLESS + TCP + TLS/Reality.
- nginx: websocket upgrade map, HSTS/nosniff/no-referrer headers, gzip,
  TLS 1.2+ and session cache; panel proxying uses `$connection_upgrade`.
- Validation rejects unknown protocols/transports/security, duplicate tags and
  duplicate server names; credentials are checked per protocol.
- Config example no longer ships a real private key.

### Fixed

- sing-box trojan inbounds use per-user passwords only (no top-level password).
- H2 ALPN is set for h2 inbounds so clients negotiate correctly.
- s-ui subscription host is added to the 443 stream map and nginx vhosts.

## 0.1.0

- Initial control plane: Xray / sing-box / nginx generation, port planner,
  Reality links, read-only dashboard.