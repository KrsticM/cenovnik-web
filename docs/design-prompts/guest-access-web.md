# Claude Design prompt — Web guest access (Trello #161)

Paste everything below the line into the eCenovnik design project chat.

---

We're opening the web app to visitors who aren't signed in (guests). Please design the **web** guest experience first; mobile follows later. Work in the existing files and keep the current visual language, palette, type scale and components. Add guest states as new modes or variants next to what exists. Don't create a separate app.

Files to touch:
- `Proizvodi.dc.html`: navbar, grid, product detail dialog, list panel trigger
- `Prijava.dc.html`: the sign-in screen when reached from a guest action, and the Moji marketi mode after sign-in
- `Moji marketi izbor.dc.html`, only if the context line needs its own variant

## Product rules (decided, please don't change)
- Guests can use `/proizvodi` fully: search, filters, sort and product detail.
- Every guest sees prices from **one fixed set of markets**, one store per chain, the same for everyone: Gomex, Idea, Lidl, Maxi, Mega Maxi, Mercator, PerSu, Roda, SuperVero and Univerexport. For each chain it's the store with the most products, so the city varies (mostly Novi Sad and Beograd, Gomex is in Zrenjanin). Guests cannot change this set, and the UI shouldn't present it as "your city".
- These need an account: **choosing your own markets**, **the shopping list** (add, view, share), and Premium.
- There is no guest list and no device-only list.
- Signing in is offered at the moment the user wants one of those, never as a wall in front of the catalog.
- Copy uses informal "ti", like the rest of the app.

## Screens and states to design

### 1. Navbar, guest
- The avatar/account menu is replaced by a **"Prijavi se"** button (primary or secondary, your call; it must read as the main way in).
- The **Lista** button stays visible for guests. Tapping it opens the sign-in prompt (see 3) instead of the panel.
- Show it at desktop (≥1024), tablet (768) and phone (<768) widths, matching how the navbar collapses today.

### 2. Scope hint, guest
A quiet one-line hint near the grid header or filter bar that explains whose prices these are, with a link-style action.
- Proposed copy: **"Prikazane su cene iz po jednog marketa svakog lanca."** plus the action **"Izaberi svoje markete"**, which opens the sign-in prompt.
- It replaces the "Samo moji marketi" toggle for guests. Alternatively, the toggle stays visible and tapping it opens the sign-in prompt; show which you prefer.
- It may be dismissible, but it must come back in the product detail (see 4).

### 3. Sign-in prompt, guest (one component, three triggers)
Opens from: "+" on a product card or in the detail, the Lista button, and "Izaberi svoje markete".
- Format: a compact dialog on desktop and a bottom sheet on phone, consistent with the existing confirm dialogs and sheets.
- Title per trigger:
  - "+": **"Prijavi se da dodaš u listu za kupovinu"**
  - Lista: **"Prijavi se da vidiš svoju listu za kupovinu"**
  - Markets: **"Prijavi se da izabereš svoje markete"**
- One short supporting line about what an account gives: your markets, a list on every device, sharing. Keep it short and honest.
- Actions: the same sign-in options as `Prijava.dc.html` (Google, Apple, email), or one "Prijavi se" button that goes to `/prijava`. Show both options so we can choose.
- Dismiss with "Ne sada" or the close icon.
- When the trigger was "+", show the product's thumbnail and name in the prompt, so it's clear what will be added.

### 4. Product detail, guest
- Store offers list only the fixed-set markets. Add a small note above the offers: **"Cene iz po jednog marketa svakog lanca"**.
- The add control looks the same as today. Tapping it opens prompt 3 with the "+" title.

### 5. After sign-in, coming from "+" on a product
The flow is decided. Please design how each step looks:
1. **New account** (fewer than 2 saved markets): the required Moji marketi picker opens first, as today. Add a context line at the top: **"Izaberi markete u kojima kupuješ — pokazaćemo ti cene baš tamo."** Show it inside the existing picker in `Prijava.dc.html`.
2. After saving, or right away for an existing account, the **product detail opens again** with offers from the user's own markets.
   - A highlighted line above the add control: **"Ovo su cene u tvojim marketima."**
   - The add control has focus. One tap adds the product; nothing is added automatically.
3. Product not sold in any of the user's markets: today's detail state stays as it is, and adding is still allowed. Show this variant too.

### 6. Sign-in page reached from a guest action
`/prijava` keeps its design. When the user came from a guest action, it could show a small "back to products" link and a one-line reason ("Prijavi se da dodaš u listu za kupovinu"). Suggest whether that's worth it or adds noise.

## Constraints
- No new colors or fonts; use the palette in `Paleta.md`.
- No ads in these states. AdSense slots stay where they are designed (grid row + detail) and also show for guests.
- WCAG AA: the prompt is a proper dialog/sheet with focus trap, the Escape key, and labelled actions.
- Keep the number of entry points low (no duplicate "Prijavi se" in five places): the navbar button + the three triggers above are enough.

## Questions for you (designer)
- Should the scope hint live in the filter bar, under the result count, or as a slim banner above the grid?
- A compact dialog with all sign-in methods, or one CTA that goes to `/prijava`?
- Should a guest see any teaser of the list panel (e.g. an empty panel with the prompt inside) instead of a dialog?
