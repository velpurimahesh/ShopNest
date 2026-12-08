// Sample catalogue. Replace with real data or an API call later.
export const products = [
  { id: 1,  name: 'Pulse Wireless Earbuds',  category: 'Audio',     price: 2499, rating: 4.5, emoji: '🎧', tint: '#DDE4FF', desc: '24-hour battery, noise reduction and a pocket-sized case.' },
  { id: 2,  name: 'Studio Over-Ear Headphones', category: 'Audio',  price: 5999, rating: 4.7, emoji: '🎵', tint: '#FFE9A8', desc: 'Warm, detailed sound with soft memory-foam ear cups.' },
  { id: 3,  name: 'Bar Bluetooth Speaker',   category: 'Audio',     price: 3299, rating: 4.3, emoji: '🔊', tint: '#D5F5E3', desc: 'Splash-proof speaker with 12 hours of playtime.' },
  { id: 4,  name: 'Oak Laptop Stand',        category: 'Desk',      price: 1799, rating: 4.6, emoji: '💻', tint: '#FFD9C7', desc: 'Raises your screen to eye level. Folds flat for travel.' },
  { id: 5,  name: 'Glow Desk Lamp',          category: 'Desk',      price: 1299, rating: 4.4, emoji: '💡', tint: '#FFF3B0', desc: 'Three colour temperatures and touch dimming.' },
  { id: 6,  name: 'Click Mechanical Keyboard', category: 'Desk',    price: 4599, rating: 4.8, emoji: '⌨️', tint: '#E4DDFF', desc: 'Hot-swappable switches with a compact 75% layout.' },
  { id: 7,  name: 'Trail Daypack 20L',       category: 'Bags',      price: 2199, rating: 4.5, emoji: '🎒', tint: '#D5F5E3', desc: 'Water-resistant fabric and a padded laptop sleeve.' },
  { id: 8,  name: 'Courier Sling Bag',       category: 'Bags',      price: 1599, rating: 4.2, emoji: '👜', tint: '#FFD9C7', desc: 'Slim crossbody bag for phone, wallet and keys.' },
  { id: 9,  name: 'Weekender Duffel',        category: 'Bags',      price: 3499, rating: 4.6, emoji: '🧳', tint: '#DDE4FF', desc: 'Roomy 40L duffel with a separate shoe compartment.' },
  { id: 10, name: 'Beat Fitness Band',       category: 'Wearables', price: 1999, rating: 4.1, emoji: '⌚', tint: '#FFE9A8', desc: 'Heart-rate, sleep and step tracking for 10 days per charge.' },
  { id: 11, name: 'Orbit Smartwatch',        category: 'Wearables', price: 7499, rating: 4.6, emoji: '⏱️', tint: '#E4DDFF', desc: 'AMOLED display, GPS and 100+ workout modes.' },
  { id: 12, name: 'Lens Smart Glasses',      category: 'Wearables', price: 8999, rating: 4.0, emoji: '🕶️', tint: '#D5F5E3', desc: 'Open-ear audio and blue-light filtering lenses.' },
];

export const categories = ['All', ...new Set(products.map((p) => p.category))];
