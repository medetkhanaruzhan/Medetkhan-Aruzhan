# T3 annotated wireframes

These low-fidelity layouts are proposed. The evidence notes identify reused ideas from the supplied Stitch HTML. All bracketed labels describe component slots. Source HTML is the evidence. The diagrams below are hand-authored wireframes.

## Desktop homepage · 1440 px

Stitch reference: desktop header, asymmetrical hero, alternating editorial sections and accent palette.

```text
┌─ Brand ── About · Education · Projects · Explore · Contact ─ locale · theme ─┐
│                                                                                │
│  Aruzhan Medetkhan                  ┌──────────────────────────────────────┐   │
│  Information Systems at KBTU       │ Approved portrait or CSS illustration │   │
│  Two-line introduction              │ 5 columns, ratio reserved             │   │
│  [Projects]  [About]                └──────────────────────────────────────┘   │
│                                                                                │
├─ Selected projects ── [published project rows or localized empty state] ──────┤
├─ Education and university life ── [summary + links] ───────────────────────────┤
└─ Contact · approved social links · Privacy ───────────────────────────────────┘
```

H1 and study summary come first in reading order. Maximum one accent near the hero image. Paper texture stays below text contrast budget. Skip link precedes header.

## Mobile homepage · 390 px

Stitch reference: compact sticky header and one-column content. Replace fixed-height drawer and move the introduction ahead of imagery.

```text
┌─ Brand ── Language · Theme · Menu ──┐
│ Aruzhan Medetkhan                   │
│ Information Systems at KBTU        │
│ Intro                              │
│ [Projects]       [About]           │
│ [Image or CSS accent]              │
├─ Projects summary ─────────────────┤
├─ Education and university life ────┤
└─ Contact · social · Privacy ───────┘
```

Drawer includes every listed destination via direct links or Explore. Trap focus for a modal, support Escape and restore focus to Menu. At narrow widths actions may stack. Keep drawer vertically scrollable.

## Projects page

Stitch reference: project thumbnails and titles. Proposed layout becomes editorial rows with a detail route.

```text
┌─ Public header ──────────────────────────────────┐
│ Home / Projects                                  │
│ Projects                                         │
│ [Cover or quiet field] | [Title · summary]       │
│                        | [Tech · category]       │
│                        | [View project]          │
│ [Next row, when supplied]                        │
└─ Contact · Privacy ──────────────────────────────┘
```

Use localized empty state with no fabricated projects. Detail presents contribution, description and approved links/gallery. At narrow sizes cover and text stack in DOM order.

## Education page

Stitch reference: education section and semesters. Proposed semantic semester groups replace a tab-only presentation.

```text
┌─ Public header ──────────────────────────────────┐
│ Home / Education                                 │
│ Education                                        │
│ KBTU · Information Systems · Third year         │
│ Specialized Lyceum No. 39 · School research      │
│ [Semester 1]  [Semester 2]  … anchor links        │
│ Semester 1                                      │
│ • Course title    • Course title                 │
│ … Additional courses                            │
└─ Contact · Privacy ──────────────────────────────┘
```

Course groups work with JS off. Show completion only where confirmed. Keep title wrapping and keyboard-visible jumps.

## Contact page

Stitch reference: desktop demonstration form. Proposed server-backed single-column form.

```text
┌─ Public header ──────────────────────────────────┐
│ Contact           [Approved links if supplied]   │
│ [Error summary or localized confirmation]        │
│ Name             [                            ] │
│ Reply email      [                            ] │
│ Message          [                            ] │
│                  [                            ] │
│ [Privacy and retention summary] → Privacy        │
│ [Send message]                                   │
└──────────────────────────────────────────────────┘
```

Field errors associate with the relevant input. Error summary gets focus on validation failure; success message is announced after redirect.

## Administrator login

New proposal with shared colors and minimal composition.

```text
┌─ Portfolio administration ─────── Locale ──┐
│ Sign in                                    │
│ [Generic login feedback]                   │
│ Username [                               ] │
│ Password [                               ] │
│ [Sign in]                                  │
└────────────────────────────────────────────┘
```

Use browser autofill semantics, associated labels and focus summary. Preserve username where appropriate. Password field clears on failure.

## Administrator dashboard

New proposal with functional navigation and status feedback.

```text
┌─ Administration ─────── Locale · Logout ──────────────────────┐
│ Dashboard         │ Dashboard                                 │
│ Profile           │ [Inbox unread count / Open inbox]         │
│ Education        │ [Drafts · Missing translations]           │
│ Projects          │ Recent content                            │
│ Skills            │ Title | Type | Locale status | Edit       │
│ Activities        │ …                                         │
│ Achievements      │                                           │
│ Translations      │                                           │
│ Contact messages  │                                           │
│ Settings          │                                           │
└───────────────────────────────────────────────────────────────┘
```

Sidebar becomes a disclosure at narrow widths. Tables keep accessible headers and actions; dedicated edit views carry confirmation and validation. Dashboard contains no private message previews.
