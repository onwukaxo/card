 Responsive Parameterized Card Builder

A reusable, responsive, and animated card grid built with **HTML**, **CSS**, and **JavaScript**.  
Cards are generated dynamically using a JavaScript function, allowing you to easily create pricing plans, testimonials, product showcases, and more.

---

Features
- **Responsive Grid Layout** — Adapts to all screen sizes using CSS Grid.
- **Parameterized Card Builder** — Create cards by passing parameters (title, subtitle, image, text, button).
- **Hover Animation** — Smooth scaling and shadow effects.
- **Reusable Design** — Works for multiple card types (pricing, products, testimonials).
- **Clean Code Structure** — HTML, CSS, and JS separated for maintainability.

---

 File Structure
/project-folder
│── index.html     # Main HTML file
│── style.css      # CSS styling and animations
│── script.js      # JavaScript card generator
│── README.md      # Documentation


 Getting Started

Clone or Download
```bash
git clone https://github.com/yourusername/responsive-card-builder.git
```
Or download as a ZIP and extract.

 Open in Browser
Simply open the `index.html` file in your web browser.


 Usage
The card builder is controlled via the `createCard()` function in **`script.js`**:

```javascript
createCard(
  'https://picsum.photos/300/180?random=1', // Image URL
  'Basic Plan',                             // Title
  '$9.99 / month',                          // Subtitle
  'Perfect for individuals starting out.',  // Description text
  'Start Trial',                            // Button text
  '#'                                       // Button link
);
```

You can call this function multiple times with different parameters to generate more cards.


Responsive Design
The grid automatically adjusts:
- **Desktop:** Multiple cards per row.
- **Tablet:** 2–3 cards per row.
- **Mobile:** 1 card per row.


 Customization
- Change the **colors**, **fonts**, and **animations** in `style.css`.
- Adjust **grid breakpoints** in the CSS to suit your needs.
- Replace **hover animations** with your own effects.


 License
This project is open-source under the **MIT License**. You can use, modify, and distribute it freely.

