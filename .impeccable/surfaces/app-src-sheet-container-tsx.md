---
version: 1
slug: "app-src-sheet-container-tsx"
primary_target: "app/src/sheet-container.tsx"
related_targets: ["app/src/sheet-toolbar.tsx","app/internal_packages/account-sidebar/lib/components/account-sidebar.tsx","app/internal_packages/message-list/lib/message-list.tsx"]
---

# Desktop mail

Mode: Operate. Frequent mail readers switch folders, scan threads, and act on a conversation in the same desktop window. The user selected the familiar mail-client path with a right reading pane.

## Direction contract

THESIS: Three work areas with stable geometry shorten the move from inbox to reply. Keep familiar Compose, search, folder and desktop menu interactions.

FORM: Familiar desktop mail, using the user-selected category standard. seed:4fc148bd836d9bad.

FIRST VIEWPORT: A 48 px toolbar with search, neutral account navigation with Compose, an inbox with layered sender and subject weights, and a ruled reader. All three panes begin at the edge below the toolbar. A saved wide list still gives the preview its own line until the list reaches 720 px.

SIGNATURE INTERACTION: A visible teal edge follows the selected thread. As the window narrows, that thread opens in a dedicated reading view with a clear return action.

CROSS-SURFACE: Source Sans 3 ties mailbox controls, account setup, preferences, the composer, and plain-text reading together. Use teal for Compose, focus, selection and unread mail.

RISK: Direct visual changes can obscure plugin, keyboard, and platform controls. Check that each remains reachable at the widths where the layout changes.
