/**
 * Creates a reusable card
 * @param {string} imageUrl - Image for the card
 * @param {string} title - Card heading
 * @param {string} subtitle - Optional subheading
 * @param {string} text - Main content/description
 * @param {string} buttonText - Button label
 * @param {string} buttonLink - URL the button should link to
 */
function createCard(imageUrl, title, subtitle, text, buttonText, buttonLink) {
    const card = document.createElement('div');
    card.classList.add('card');
  
    card.innerHTML = `
      <img src="${imageUrl}" alt="${title}" />
      <div class="card-content">
        <div>
          <h3 class="card-title">${title}</h3>
          ${subtitle ? `<p class="card-subtitle">${subtitle}</p>` : ''}
          <p class="card-text">${text}</p>
        </div>
        ${buttonText && buttonLink ? `<a href="${buttonLink}" class="card-btn">${buttonText}</a>` : ''}
      </div>
    `;
  
    document.getElementById('card-container').appendChild(card);
  }
  
  // Example usage: multiple cards
  createCard(
    'https://picsum.photos/300/180?random=1',
    'Basic Plan',
    '$9.99 / month',
    'Perfect for individuals starting out. Includes essential features.',
    'Start Trial',
    '#'
  );
  
  createCard(
    'https://picsum.photos/300/180?random=2',
    'Pro Plan',
    '$29.99 / month',
    'Ideal for teams and businesses needing more features.',
    'Subscribe Now',
    '#'
  );
  
  createCard(
    'https://picsum.photos/300/180?random=3',
    'Enterprise Plan',
    '$99.99 / month',
    'Advanced tools and premium support for large organizations.',
    'Contact Sales',
    '#'
  );
  
  createCard(
    'https://picsum.photos/300/180?random=4',
    'Student Plan',
    '$4.99 / month',
    'Affordable plan with essential tools for students.',
    'Get Started',
    '#'
  );
  