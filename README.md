# Amber Rewards prototypes

## Shopping Bag

`index.html` holds the interactive prototypes of the Amber Rewards section in the Shopping Bag, shown side by side for three scenarios: signed in and linked, signed in but not linked, and guest.

In the signed-in, not-linked scenario, the closed card offers a Link Account action that opens the linking modal at the code step and then the redeem modal.

## Checkout: Payment step

`checkout/index.html` compares two placements for Amber on the checkout Payment step:

- **Option 1:** its own Amber card above Payment Method, in the same style as the bag.
- **Option 2:** a slim Amber strip pinned just above the order summary bar.

Amber only shows in checkout for logged-in shoppers with a linked Amber account. There's no linking or joining in checkout. Each phone switches between Linked, Points applied, No points and Not linked, and uses the bag's redeem modal.

Open either file in a browser, or view them on GitHub Pages.

## Beauty Concierge

`beauty-concierge/index.html` is the clickable app prototype of the Beauty Concierge hub. Open it in a browser and tap through the phone, or jump to a screen from the list beside it.

- **Teaser:** hero banner, tool tiles (Fragrance Finder, Routine Builder, Shopping Assistant) and a Services & Events entry.
- **Fragrance Finder:** chat-style search by notes, occasion, mood or a scent you love, ending in the recommended items carousel.
- **Routine Builder:** a five-step quiz (skin type, concerns, eye area, pregnancy, size and strength) that builds a morning and night routine.
- **Shopping Assistant:** search-style questions with an answer card, products and follow-ups.
- **Services & Events:** category tabs, service cards, store → date → time booking and an FAQ.

Tap markers can be switched off beside the phone. Brand names, product images and prices are placeholders.

## Review in-app messages

`review-in-apps/index.html` is the clickable prototype of the Bazaarvoice review prompts shown over the app homepage. Pick an option from the list on the left of the phone, adjust its settings on the right and switch between the two scenarios with the tabs:

- **Multiple products** (the default, 2 items): the message opens Order Details, where each item has its own Write a Review button.
- **More than 2 products** (5 items): shows two product images and a grey +3 tile, then opens Order Details.
- **Only 1 product:** the message opens the Write a Review form.

Options: A corner mini pill, B animated bottom pill, C bottom sheet, D centre modal, E side slide-in card, F docked bar above the tab bar. For the two pills (A and B), the Pill settings panel switches colour (white or black), transparency (100% or 70% iOS-style glass), image (star or product), shadow (none or on) and, for A, position (bottom left or right). The slide-in card (E) has a shadow setting too. The homepage scrolls under a fixed tab bar. The page address keeps the chosen option, scenario and settings, so a copied link opens that exact variant. Restart replays the current option; after closing a message, tap Home in the tab bar to show it again. Order details and dates are placeholders.

## In-app message use cases

`in-app-use-cases/index.html` is the clickable prototype of the homepage in-app messages for seven use cases: image only, new feature discovery, keep shopping for, delivery timeline updates, abandoned cart, price drop alert and the Bloomingdale's Beauty Box. Pick a use case on the left and a design option on the right, then tap through the message and its destination screen on the phone. Floating designs have settings for colour, transparency, shadow and position; sheets and modals follow the existing component. Tap outside a message to close it, then tap Home in the tab bar to show it again. The Bazaarvoice review in-apps card links to the review prototype. Brand names, prices and dates are placeholders.

## Return Flow

`return-flow/index.html` is the clickable prototype of the new returns and exchanges flow in the Bloomingdale's app. Pick a scenario beside the phone:

- **Happy paths:** Return (watch, refund, pick-up) and Exchange (dress, new size, pick-up), each a guided walkthrough. Tap the button with the blue ring on the phone, or press Next.
- **Other scenarios:** instant store credit, sold-out size, missed pick-up, courier on the way, in-store drop off, guest user, the Returns & Exchanges hub, fit advice on the product page and how returns work.

`return-flow/test.html` is the version to share with stakeholders: six tasks to complete on the phone (exchange a size, return for store credit, drop off in store, check a refund, a missed pick-up, what can be returned), each with an optional hint, an ease rating and a note. At the end, testers copy their feedback to send back. Progress is kept in their browser. `return-flow/screens.html` is the flow map of every screen. Add a scenario to the prototype's address to open it directly, for example `return-flow/#hpx` for the Exchange path or `return-flow/#missed` for a missed pick-up.

When a screen depends on how the customer paid, a "Customer paid with" switch appears under the walkthrough. Customer, order, dates and stock are placeholders.

## Coach sign-in

`coach-sign-in/index.html` shows two clickable phases side by side. Phase 1: OTP verification + password. Phase 2: passwordless (OTP only). Both include the Account Details page. Below them, each place a password appears today is shown next to its passwordless version. Names, emails and codes are made up.

`coach-passwordless/index.html` is a clickable prototype of the passwordless sign-in designs on mobile and desktop: sign in with email, Apple, Amber or Google, create an account, sign in at checkout with the merge bag, and guest checkout. It includes every state of the code screen. Names, emails and codes are made up.

## Coach: View similar products

`coach-view-similar/index.html` is the clickable prototype of the View Similar feature on the Coach UAE product listing page. It opens with desktop and mobile side by side; Desktop and Mobile can also be shown on their own.

View Similar opens a side sheet on desktop and a bottom modal on mobile, with the chosen product on top and similar products below in two columns, each with Add to Bag. Clicking a similar product's image or name opens its product page (a simple stand-in). The panel closes with the close icon, a click outside it, or Escape. Quick View is desktop only. The options differ in where View Similar sits on the product card:

- **A:** pill under the price.
- **B:** pill on the image, with Quick View centred on hover.
- **C:** link under the image, with a rings icon.
- **D:** bar across the foot of the image (desktop only).
- **E:** side tab on the image.
- **F:** split bar on the image, with Quick View and View Similar side by side on hover (desktop only).

Play demo runs through the interaction, and Hold hover state keeps the desktop hover visible. Add `#option-a` to `#option-f` to the page address to open an option directly. The similar products are a stand-in ranking, not a live feed.

## Coach: View Similar final

`view-similar-final/index.html` is the clickable prototype of the chosen design, rebuilt from the Figma screens. It opens with desktop (1440) and mobile (375) side by side; each can also be shown on its own.

A View Similar pill under the product opens a side sheet on both desktop and mobile, with the chosen product on top and six similar products below in two columns. The chosen product shows its image and name only; the similar products have no colour swatches. On the listing, three swatches show at a time and the arrow shows the rest. Add to Bag opens the My Bag dropdown on desktop and a confirmation on mobile. Clicking a similar product's image or name opens its product page (a simple stand-in). The sheet closes with the close icon, a click outside it, or Escape.

Play demo runs through the interaction, and Hold hover state keeps the desktop hover visible. The similar products are the six from the Figma screens, not a live feed.
