<div align="center">

<img src="images/logo.png" alt="Gourmet Haven Logo" width="110" />

# 🍽️ Gourmet Haven

### Where Culinary Artistry Meets Perfect Taste

A luxury fine-dining restaurant website with a live ordering cart, an interactive menu, a photo gallery, a reviews carousel, and a table-reservation system — built with pure **HTML, CSS & Vanilla JavaScript**.

<br />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-6.4-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_First-d4af37?style=for-the-badge)
![No Dependencies](https://img.shields.io/badge/Dependencies-0-success?style=for-the-badge)

<br />

[✨ Features](#-features) •
[📸 Preview](#-preview) •
[🍕 Menu](#-the-menu) •
[🚀 Getting Started](#-getting-started) •
[📁 Structure](#-project-structure) •
[🧠 How It Works](#-how-it-works) •
[🛣️ Roadmap](#%EF%B8%8F-roadmap)

</div>

---

## 📖 About The Project

**Gourmet Haven** is a premium, dark-and-gold restaurant landing page designed to feel like a Michelin-star dining experience. Visitors can browse the menu by category, fill their cart and place an order, explore a photo gallery in a full-screen lightbox, read guest reviews, and reserve a table — all in a single, smooth, responsive page with **zero frameworks and zero dependencies**.

> 💡 **Why this project?** It's a showcase of what you can build with plain JavaScript — state management, `localStorage` persistence, DOM manipulation, carousels, modals, and responsive design — without reaching for React or any library.

---

## 📸 Preview

> 📌 Add your screenshots to the `images/` folder and update the paths below.

<div align="center">

| Hero Section | Menu |
| :---: | :---: |
| ![Hero](images/screenshot-hero.png) | ![Menu](images/screenshot-menu.png) |

| Cart Drawer | Reservation |
| :---: | :---: |
| ![Cart](images/screenshot-cart.png) | ![Booking](images/screenshot-booking.png) |

</div>

🔗 **Live Demo:** `https://your-username.github.io/gourmet-haven/` *(replace with your link)*

---

## ✨ Features

### 🛒 Smart Shopping Cart
- Slide-in **cart drawer** that opens automatically when you add a dish
- Increase / decrease quantity or remove items completely
- Live **subtotal, 10% VAT/service fee, and grand total**
- **Persistent cart** — saved in `localStorage`, so it survives page refreshes
- Animated cart badge and a disabled checkout button when the cart is empty
- "Order Placed" success modal with the final amount

### 🍴 Interactive Menu
- **12 signature dishes** across Main Courses, Desserts and Beverages
- One-click **category filters** (All / Mains / Desserts / Drinks)
- Ratings, review counts, prices and special badges (*Chef's Signature*, *Award Winning*, *Japanese Classic*)

### 🖼️ Gallery & Lightbox
- 6-image culinary gallery with hover overlays and captions
- Full-screen **lightbox** with previous / next navigation
- **Keyboard support** — `←` `→` to navigate, `Esc` to close
- Smooth fade transition between images

### 💬 Reviews Carousel
- Testimonial slider with arrows and clickable dot indicators
- **Auto-play every 6 seconds**, with the timer resetting on manual interaction
- Infinite looping in both directions

### 📅 Table Reservation
- Full booking form: name, phone, date, time slot, guests, purpose and special requests / allergies
- Three service modes: **Fine Dine-In**, **Home Delivery**, **Self-Takeout**
- Personalised **confirmation popup** with a formatted date (e.g. *Friday, December 11, 2026*)

### 🧭 Navigation & UX
- **Sticky header** that changes style on scroll
- **Scrollspy** — the navbar highlights the section you're currently viewing
- **Mobile hamburger menu** with a backdrop overlay
- Floating **Back-to-Top** button
- Smooth scrolling between sections

### 🎨 Design
- Luxury **dark theme with gold accents** driven by CSS custom properties (design tokens)
- Elegant typography: **Playfair Display** (headings) + **Outfit** (body)
- Glassmorphism-style cards, soft glows, and smooth elastic transitions
- Fully responsive with breakpoints at **1200px, 1024px, 768px and 576px**

### 🔍 SEO Ready
- Descriptive `<title>` and meta description / keywords
- **Open Graph** tags for rich link previews on social media
- Semantic HTML5 sections and `aria-label`s on icon-only buttons

---

## 🍕 The Menu

| # | Dish | Category | Price | Rating |
| :-: | --- | :-: | :-: | :-: |
| 1 | Royal Saffron Biryani | Main | $28.00 | ⭐ 4.9 |
| 2 | Golden Truffle Pizza | Main | $32.00 | ⭐ 4.8 |
| 3 | Black Angus Burger | Main | $24.00 | ⭐ 4.9 |
| 4 | Creamy Cavatappi Pasta | Main | $26.00 | ⭐ 4.7 |
| 5 | Classic Bolognese Lasagna | Main | $25.00 | ⭐ 4.8 |
| 6 | Artisanal Club Sandwich | Main | $19.00 | ⭐ 4.6 |
| 7 | Gourmet Jalapeño Hot Dog | Main | $17.00 | ⭐ 4.5 |
| 8 | Spanchi Honey Castella | Dessert | $15.00 | ⭐ 4.8 |
| 9 | Luxury Dark Chocolate Cake | Dessert | $16.00 | ⭐ 4.9 |
| 10 | Tahitian Vanilla Gelato | Dessert | $12.00 | ⭐ 4.7 |
| 11 | Velvet Hot Chocolate | Drink | $10.00 | ⭐ 4.9 |
| 12 | Fresh Cold-Pressed Juice | Drink | $9.00 | ⭐ 4.8 |

---

## 🛠️ Built With

| Technology | Purpose |
| --- | --- |
| **HTML5** | Semantic structure and SEO meta tags |
| **CSS3** | Custom properties, Grid, Flexbox, animations, media queries |
| **JavaScript (ES6+)** | Cart logic, filtering, carousel, lightbox, forms, scrollspy |
| **[Font Awesome 6.4](https://fontawesome.com/)** | Icons (via CDN) |
| **[Google Fonts](https://fonts.google.com/)** | Playfair Display, Outfit, Inter |
| **localStorage API** | Cart persistence between sessions |

---

## 🚀 Getting Started

No build tools, no `npm install` — just open and run.

### Prerequisites
- Any modern browser (Chrome, Edge, Firefox, Safari)
- An internet connection for the icon and font CDNs
- *(Optional)* [VS Code](https://code.visualstudio.com/) with the **Live Server** extension

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/MohamedAtefShehata3/gourmet-haven.git

# 2. Enter the project folder
cd gourmet-haven

# 3. Open it in your browser
# Option A: double-click index.html
# Option B: use Live Server in VS Code → "Go Live"
```

### Deploy on GitHub Pages

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Branch**, choose `main` and `/ (root)`, then click **Save**
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`

---

## 📁 Project Structure

```
gourmet-haven/
│
├── 📄 index.html        # Page structure, sections & SEO meta tags
├── 🎨 style.css         # Design tokens, layout, components, responsive rules
├── ⚙️ main.js           # All interactivity (cart, filters, carousel, lightbox, forms)
├── 📖 README.md
│
└── 🖼️ images/           # Logo, hero plate, dishes, chefs, gallery & review avatars
```

---

## 🧠 How It Works

**State & persistence** — The cart is a simple array of `{ id, name, price, img, qty }` objects. Every change runs through `updateCartUI()`, which re-renders the drawer, recalculates totals, and syncs the array to `localStorage` under the key `gourmet_haven_cart`.

**Pricing** — `Total = Subtotal + (Subtotal × 0.10)`. The tax rate lives in a single `taxRate` constant at the top of `main.js`, so it's easy to change.

**Overlay system** — One shared backdrop (`#main-overlay`) powers the mobile menu, cart drawer, lightbox and success modal. A single `closeOverlay()` function resets all of them at once.

**Scrollspy** — On every scroll event, the script compares the scroll position (plus a 120px header offset) against each section's bounds and toggles the `active` class on the matching nav link.

**Design tokens** — Colors, fonts, shadows, radii and transitions are all defined as CSS variables in `:root`, so re-theming the whole site means editing a handful of values:

```css
:root {
    --bg-dark: #0a0a0c;
    --primary-gold: #d4af37;
    --font-serif: 'Playfair Display', Georgia, serif;
    --font-sans: 'Outfit', 'Inter', system-ui, sans-serif;
}
```

---

## 🎛️ Customization

| I want to… | Where to change it |
| --- | --- |
| Change the gold accent color | `--primary-gold` in `style.css` |
| Change the VAT / service fee | `taxRate` in `main.js` |
| Add a new dish | Copy a `.menu-item` block in `index.html` and give its button a unique `data-id` |
| Add a new menu category | Add a `.filter-btn` with `data-filter="..."` and use the same value in `data-category` |
| Change carousel speed | The `6000` ms value in `startAutoplay()` |
| Update contact info & hours | The `<footer>` section in `index.html` |

---

## 🛣️ Roadmap

- [x] Responsive layout for mobile, tablet and desktop
- [x] Persistent shopping cart
- [x] Gallery lightbox with keyboard navigation
- [x] Reservation form with confirmation modal
- [ ] Connect the reservation & order forms to a real backend / API
- [ ] Online payment integration
- [ ] Light / dark theme toggle
- [ ] Multi-language support (English / Arabic with RTL)
- [ ] Order history & user accounts
- [ ] Lazy-loading and WebP conversion for faster image loading

---

## ⚠️ Notes

- This is a **front-end only** project. Reservations and orders are simulated — no data is sent to a server.
- The restaurant, chefs, reviews, address and phone numbers are **fictional** and used for demonstration purposes only.
- Make sure every file name in `images/` matches the paths used in `index.html` (file names are case-sensitive on GitHub Pages / Linux servers).

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 👨‍💻 Author

<div align="center">

**Mohamed Atef AbdelGayed Shehata**

[![GitHub](https://img.shields.io/badge/GitHub-MohamedAtefShehata3-181717?style=for-the-badge&logo=github)](https://github.com/MohamedAtefShehata3)

</div>

---

<div align="center">

### ⭐ If you like this project, give it a star!

*Crafted with absolute culinary passion* 🍷

</div>
