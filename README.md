# inkdoc

inkdoc is an independent, open-source, AI-assisted email client and everyday planner for Linux, macOS, and Windows. Read and organize your mail, then plan around your calendar in the same desktop app.

- **Email** brings your accounts into a three-pane workspace with folders, search, a conversation reader, and a separate composer.
- **Calendar** gives you day, week, and month views for planning around events.
- **Optional AI** can summarize conversations and pull out details. You can run it on your computer, or choose OpenRouter in Settings → AI with your own API key. The OpenRouter option sends the relevant text to that service for processing.

## Install the beta

Download the package for your operating system. For newer betas, use the matching filenames from their release page. [All releases](https://github.com/SabidMahmud/inkdoc/releases)

| Platform | inkdoc 0.1.2 Beta |
| --- | --- |
| Ubuntu or Debian-based Linux, x64 | [DEB package](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/inkdoc-0.1.2-amd64.deb) |
| Fedora, x64 | [RPM package](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/inkdoc-0.1.2-0.1.x86_64.rpm) |
| macOS, Apple silicon | [ARM64 ZIP](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/inkdoc-0.1.2-macos-arm64-unnotarized.zip) |
| macOS, Intel | [x64 ZIP](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/inkdoc-0.1.2-macos-x64-unnotarized.zip) |
| Windows, x64 | [Setup EXE](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/inkdoc-0.1.2-windows-x64-unsigned.exe) |

### Verify your download

From the download folder, run the command for your platform and replace `filename` with the exact name of your download. Compare the result with the entry for that file in the checksum list. For 0.1.2, the Linux packages use `SHA256SUMS`, and the macOS and Windows builds use `SHA256SUMS-desktop`. [Linux checksums](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/SHA256SUMS) · [macOS and Windows checksums](https://github.com/SabidMahmud/inkdoc/releases/download/inkdoc-v0.1.2/SHA256SUMS-desktop)

| Platform | Command |
| --- | --- |
| Linux | `sha256sum "./filename"` |
| macOS | `shasum -a 256 "./filename"` |
| Windows PowerShell | `Get-FileHash -LiteralPath '.\filename' -Algorithm SHA256` |

### Linux

Open a terminal in your download folder. On Ubuntu or Debian-based systems, install the DEB with APT.

```sh
sudo apt install ./inkdoc-0.1.2-amd64.deb
```

On Fedora, install the RPM with DNF.

```sh
sudo dnf install ./inkdoc-0.1.2-0.1.x86_64.rpm
```

Open inkdoc from your applications menu or run `inkdoc` in a terminal. The beta packages were tested on Ubuntu 22.04 and Fedora 44. [Linux release checks](https://github.com/SabidMahmud/inkdoc/actions/runs/48712245043)

### macOS

1. If you’re unsure which ZIP to use, open **About This Mac**. Choose ARM64 for an Apple chip or x64 for an Intel processor.
2. Double-click the ZIP, drag `inkdoc.app` into **Applications**, then open it from there.

The beta uses ad-hoc signing and lacks Apple notarization. If Gatekeeper reports an unidentified developer, verify the download first. After attempting to open the verified app, you can use **System Settings → Privacy & Security → Open Anyway** if your Mac offers that option. [Apple’s Gatekeeper guide](https://support.apple.com/en-us/102445)

### Windows

Run the downloaded setup EXE, then open **inkdoc** from the Start menu. The beta installer is unsigned, so Microsoft Defender SmartScreen may display a warning. If you’ve verified the download and Windows offers **More info → Run anyway**, you can use that option. Managed devices may block unsigned installers. [Microsoft’s SmartScreen guide](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)

## Get started

Use a test mailbox for the beta. Live provider sign-in and mail delivery still need beta testing.

Open inkdoc, choose your email provider, and complete its sign-in or enter your IMAP and SMTP details. The inbox opens as soon as the first mailbox is saved. Add more mailboxes in Settings → Accounts.

The app has no inkdoc account, cloud backup, or premium plan. AI is off by default in a new profile.

To update, quit inkdoc, download the newer package for your platform, and repeat the installation steps. On macOS, replace the previous app in **Applications**. [GitHub Releases](https://github.com/SabidMahmud/inkdoc/releases)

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

Build a desktop bundle under `app/dist` with `npm run build -- --skip-installers`. See the developer guide for tests and packaging and the architecture notes for the upstream integrations and verification history. [Contributing](CONTRIBUTING.md) · [Architecture and verification](docs/fork-development.md) · [Design system](DESIGN.md)

## License and credits

inkdoc builds on Mailspring, maintained by Foundry 376 and its contributors, and the work of the Nylas Mail contributors before them. It inherits Mailspring's Electron and React application, package system, and mail workflows. Mail sync uses the separate Mailspring-Sync engine. [Mailspring](https://github.com/Foundry376/Mailspring) · [Mailspring-Sync](https://github.com/Foundry376/Mailspring-Sync)

inkdoc and the upstream sync engine are licensed under GPLv3. Bundled dependencies retain their respective licenses. The interface uses Adobe’s Source Sans 3 under the SIL Open Font License. [GPLv3](LICENSE.md) · [Third-party notices](app/static/all_licenses.html) · [Source Sans 3 license](app/internal_packages/custom-fonts/fonts/source-sans-3/LICENSE.md)
