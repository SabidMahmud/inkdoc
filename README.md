# inkdoc

inkdoc is an independent, open-source, AI-assisted email client and everyday planner for Linux, macOS, and Windows. Read and organize your mail, then plan around your calendar in the same desktop app.

- **Email** brings your accounts into a three-pane workspace with folders, search, a conversation reader, and a separate composer.
- **Calendar** gives you day, week, and month views for planning around events.
- **Optional AI** can summarize conversations and pull out details. You can run it on your computer, or choose OpenRouter in Settings → AI with your own API key. The OpenRouter option sends the relevant text to that service for processing.

## Get started

Linux x64 beta installers and their source archives are published on [GitHub Releases](https://github.com/SabidMahmud/inkdoc/releases).

Open inkdoc, choose your email provider, and complete its sign-in or enter your IMAP and SMTP details. The inbox opens as soon as the first mailbox is saved. Add more mailboxes in Settings → Accounts.

The app has no inkdoc account, cloud backup, or premium plan. AI is off by default in a new profile.

## Run from source

Use the Node release in `.nvmrc` with npm 10. Install the native build tools for your platform before running these commands from the inkdoc checkout. [Platform prerequisites](CONTRIBUTING.md#installing-prerequisites)

```sh
npm ci
npm start
```

To try first-run setup again, start with a new profile directory.

```sh
npm start -- --config-dir-path /path/to/a/new/inkdoc-profile
```

Build a desktop bundle under `app/dist` with `npm run build -- --skip-installers`. The Linux beta uses manual updates from GitHub Releases. See the developer guide for tests and packaging and the architecture notes for the upstream integrations and verification history. [Contributing](CONTRIBUTING.md) · [Architecture and verification](docs/fork-development.md) · [Design system](DESIGN.md)

## License and credits

inkdoc builds on Mailspring, maintained by Foundry 376 and its contributors, and the work of the Nylas Mail contributors before them. It inherits Mailspring's Electron and React application, package system, and mail workflows. Mail sync uses the separate Mailspring-Sync engine. [Mailspring](https://github.com/Foundry376/Mailspring) · [Mailspring-Sync](https://github.com/Foundry376/Mailspring-Sync)

inkdoc and the upstream sync engine are licensed under GPLv3. Bundled dependencies retain their respective licenses. The interface uses Adobe’s Source Sans 3 under the SIL Open Font License. [GPLv3](LICENSE.md) · [Third-party notices](app/static/all_licenses.html) · [Source Sans 3 license](app/internal_packages/custom-fonts/fonts/source-sans-3/LICENSE.md)
