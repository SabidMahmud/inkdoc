---
name: inkdoc
description: A desktop mailbox organized around folders, threads, and a reading pane.
colors:
  deep-teal: "#155e54"
  pale-teal: "#8bcbb9"
  deep-ink: "#142622"
  light-paper: "#ffffff"
  dark-paper: "#212121"
  light-ink: "#231f20"
  dark-ink: "#eeeeee"
  light-navigation: "color-mix(in srgb, #ffffff 96%, #414a47)"
  light-canvas: "color-mix(in srgb, #ffffff 98%, #414a47)"
  light-selection: "color-mix(in srgb, #ffffff 90%, #318075)"
  dark-selection: "color-mix(in srgb, #212121 76%, #397868)"
  light-divider: "color-mix(in srgb, #231f20 14%, #ffffff)"
typography:
  wordmark:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "-0.025em"
  conversation-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "23px"
    fontWeight: 650
    lineHeight: 1.23
    letterSpacing: "-0.015em"
  mailbox-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  participant:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  thread-subject:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 550
  unread-thread:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 650
  plain-message:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  metadata:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "12px"
rounded:
  sidebar-item: "4px"
  control: "6px"
  conversation: "0px"
spacing:
  toolbar-gap: "12px"
  reading-placeholder: "24px"
components:
  button-primary:
    backgroundColor: "{colors.deep-teal}"
    textColor: "{colors.light-paper}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "35px"
  button-primary-dark:
    backgroundColor: "{colors.pale-teal}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "35px"
  send-button:
    backgroundColor: "{colors.deep-teal}"
    textColor: "{colors.light-paper}"
  mailbox-search:
    backgroundColor: "{colors.light-paper}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.control}"
    padding: "0 7px"
    height: "32px"
  folder-selected:
    backgroundColor: "{colors.light-selection}"
    textColor: "{colors.deep-teal}"
    rounded: "{rounded.sidebar-item}"
  thread-selected:
    backgroundColor: "{colors.light-selection}"
    textColor: "{colors.light-ink}"
  conversation-message:
    backgroundColor: "{colors.light-paper}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.conversation}"
---

# Design System — inkdoc

## Overview

**Creative North Star: "The Working Mailbox"**

The workspace lets readers find a folder, scan its threads, and read the selected conversation in one window. Flat surfaces let the content divide the screen into distinct work areas. Teal identifies the primary action, the active location, and keyboard focus.

The same hierarchy carries through light and dark themes. The envelope mark and wordmark identify the client in the mailbox toolbar and onboarding.

**Key Characteristics**

- Folder navigation, inbox, and reading pane have distinct surfaces and stable positions.
- Conversation subjects, sender names, and row metadata use visibly different type weights or sizes.
- A tinted row and a thin teal edge locate the selected conversation.

## Colors

### Primary

Deep teal identifies focus, selection, and primary actions in light themes. Pale teal serves the same roles in the dark workspace, with deep ink on filled controls.

### Neutral

Paper and ink inherit the theme’s background and text values. Soft neutral tints distinguish navigation from the inbox. The reader uses the same paper as the inbox. Teal is reserved for the primary controls, focus, unread markers and active selection. Muted ink retains contrast for snippets, timestamps, and reply hints.

**The Visible Selection Rule.** Use the selected surface and a one-pixel accent edge together to locate an open thread. Keep snippets and timestamps at full opacity over that surface.

## Typography

The app bundles Adobe’s Source Sans 3 3.052R with system sans-serif as a fallback. Workspace controls and senders are 14 px, snippets are 13 px, and timestamps use 12 px tabular numerals. Unread rows use a dot and 650 weight. The mailbox heading is 18 px and the reading subject is 23 px. Plain-text mail uses 16 px proportional text at 1.5 line height with a maximum 72-character measure. Sender-authored HTML typography remains available. [Upstream font release](https://github.com/adobe-fonts/source-sans/releases/tag/3.052R)

## Layout

The desktop mailbox opens with navigation on the left, a thread list in the middle, and a reading pane on the right. Search and conversation actions sit on the 48 px toolbar. The three panes start immediately below it. At list widths below 720 px, the sender and timestamp share a line above the subject and preview. These rows use a 70 px height so the scroll model and visible rows stay aligned. Compose sits above the folder list. The navigation and thread columns start at 205 px and 350 px respectively before saved column widths take effect.

At 900 px or narrower, the split layout shows navigation and the inbox until a thread opens. The thread then takes the available width and the toolbar provides a Back action. At 550 px or narrower, the label next to the Back icon and the toolbar wordmark are visually collapsed. When opened at widths up to 1150 px, the optional conversation sidebar overlays the right edge to leave the other columns in place.

A thread opened from a View or from the single-pane mailbox becomes a standalone reader. Its subject, headers, messages, and reply action share one centered column, up to 920 px wide. The reading-width preference reduces it to 760 px. Compact windows keep equal gutters and show an icon-only Back button with an accessible label for its destination.

The mailbox picker pairs a short inkdoc introduction with the supported provider buttons. Onboarding stacks the introduction above the providers at 650 px or narrower and uses a single provider column at 380 px or narrower. Selecting a provider opens its existing connection form. A saving status holds the window until the workspace is ready.

## Elevation & Depth

Tonal surfaces and thin dividers establish pane boundaries. The optional sidebar uses one soft shadow when it overlays the reading pane.

## Shapes

The outer panes use square edges. Search, primary buttons, the envelope mark and the reply field use the shared control radius. Folder items use a tighter radius. Messages are separated by rules.

## Components

### Primary controls

Compose and Send use the filled accent. Compose maintains its icon and label, with a lighter accent on hover. Keyboard focus uses a two-pixel accent outline with a two-pixel offset.

The composer's address header uses the reading surface. The action bar uses the navigation surface and a top divider. The Send action and its adjacent options picker share the accent fill, with a thin divider marking the picker.

### Mailbox search

The search field fills the available toolbar space up to 540 px. It uses a neutral surface, a thin stroke, and an accent border while it contains focus.

### Folder navigation

Selected folders use the tinted selection surface and accent text. The icon rail sits alongside the folder tree and uses the same selected surface for the active section.

The Settings navigation uses the folder sidebar's tinted surface and selected state. Its heading follows the mailbox heading's size, weight, and tracking.

### Conversation

The subject and first message share the reader’s starting edge. The content is capped at 760 px and starts near the list divider. A thin rule separates each message. The reply field remains directly below the thread. The empty reading pane guides the user toward selecting a message.

## Do's and Don'ts

- **Do** use tinted surfaces and slim rules to divide the workspace.
- **Do** retain a clear text hierarchy on neutral and selected rows in both themes.
- **Do** keep the Back control available in the compact reader.
