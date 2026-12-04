# Contributing to inkdoc

inkdoc combines an email workspace, calendar, and optional AI tools in an Electron desktop app. The application and Mailsync engine are based on Mailspring. The architecture notes map the renderer, built-in packages, and native sync process. [Architecture](docs/fork-development.md) · [Mailspring upstream](https://github.com/Foundry376/Mailspring)

## Installing prerequisites

Use Git, the Node.js 22 release in `.nvmrc`, and npm 10. If you use nvm, run `nvm install` and `nvm use` from the checkout. npm 12 blocks this checkout's pinned Git dependencies by default. [Pinned Node version](.nvmrc)

| Platform | Native prerequisites |
| --- | --- |
| Linux | Python 3, make, a C/C++ toolchain, Electron desktop libraries, and the Mailsync runtime libraries. Fedora may need `gcc-c++` and `libtidy`. |
| macOS | Python 3 and Xcode Command Line Tools. The Apple silicon release helper also uses Xcode with Swift. |
| Windows | Python 3 and Visual Studio Build Tools with the Desktop development with C++ workload. |

The build workflows document the target toolchains and packaging jobs. [Linux x64](.github/workflows/build-linux.yaml) · [Linux arm64](.github/workflows/build-linux-arm64.yaml) · [macOS](.github/workflows/build-macos.yaml) · [Windows](.github/workflows/build-windows.yaml)

## Run and test

From the repository root, install dependencies and launch inkdoc.

```sh
npm ci
npm start
```

Leave the `mailsync` submodule uninitialized for the standard development setup. Postinstall downloads the platform binary for the pinned Mailspring-Sync commit. If you initialize the submodule to work on the engine, build the engine separately and place the native bundle files in `app/mailspring-sync/`. The upstream prebuilt binary requires the Mailspring name in its executable path, so this folder keeps the engine runnable from the renamed checkout. [Postinstall](scripts/postinstall.js) · [Mailspring-Sync source](https://github.com/Foundry376/Mailspring-Sync)

`npm start` uses the `inkdoc-dev` profile. To test first-run setup, pass `--config-dir-path` and a fresh directory. To check a locale, pass an argument such as `--lang=de`. [Localization guide](LOCALIZATION.md)

```sh
npm run lint:check
npm run typecheck
npm test
```

On Linux, `npm test -- --ozone-platform=x11` selects X11 for the Electron test window. This is useful when reproducing the calendar resize tests on a Wayland host. For mail changes, test with a disposable profile and a synthetic fixture or a dedicated test mailbox. Report the platform, launch command, and workflows exercised along with failures and reproduction steps.

## Build a desktop bundle

```sh
npm run build -- --skip-installers
```

The bundle is written to `app/dist`. On Linux x64 the current executable is `app/dist/mailspring-linux-x64/mailspring`. The bundle uses upstream package identifiers during development. Installer builds have additional tool and signing requirements. [Build script](app/build/build.js) · [Distribution notes](docs/fork-development.md)

## Work on the app

- Keep mailbox logic in the existing stores, actions, and sync tasks. Use the built-in package registration points for UI changes. [Package architecture](PLUGIN_SYSTEM_ARCHITECTURE.md)
- Use the shared workspace tokens for inkdoc surfaces. Check keyboard focus, small windows, and the applicable themes. [Design system](DESIGN.md)
- Keep existing copyright and license notices when changing or importing upstream files. Include any required notices for new dependencies or assets. [GPLv3](LICENSE.md) · [Third-party notices](app/static/all_licenses.html)

Participation follows the project code of conduct. [Code of conduct](CODE_OF_CONDUCT.md)
