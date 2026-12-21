export const CATEGORIES = ['Audio', 'Desk Setup', 'Bags', 'Accessories'];

const make = (id, name, category, price, description, extra = {}) => ({
  id, name, category, price, description,
  image: `/images/${id}.jpg`,
  stockStatus: 'In stock',
  ...extra,
});

export const products = [
  make('wireless-headphones', 'Wireless Headphones', 'Audio', 129, 'Over-ear headphones with a padded headband and a folding frame, made for long listening days.', { originalPrice: 159, featured: true }),
  make('compact-bluetooth-speaker', 'Compact Bluetooth Speaker', 'Audio', 79, 'A small speaker with a wide, even sound that fits on a shelf or in a bag.'),
  make('mechanical-keyboard', 'Mechanical Keyboard', 'Desk Setup', 119, 'A compact keyboard with tactile mechanical switches and a low, quiet profile.', { featured: true }),
  make('minimal-desk-lamp', 'Minimal Desk Lamp', 'Desk Setup', 69, 'An adjustable arm lamp with a warm, focused light for reading and late work.', { featured: true }),
  make('adjustable-laptop-stand', 'Adjustable Laptop Stand', 'Desk Setup', 45, 'A folding stand that raises your screen to eye level and packs flat.', { stockStatus: 'Low stock' }),
  make('desk-organizer', 'Desk Organizer', 'Desk Setup', 34, 'A tidy tray with dividers for pens, cards and the small things on your desk.'),
  make('wireless-mouse', 'Wireless Mouse', 'Accessories', 49, 'A quiet, low-profile mouse that connects wirelessly and fits a relaxed grip.'),
  make('stainless-steel-bottle', 'Stainless Steel Bottle', 'Accessories', 28, 'A durable steel bottle with a screw cap, sized for a desk or a backpack side pocket.', { originalPrice: 34 }),
  make('wireless-charging-pad', 'Wireless Charging Pad', 'Accessories', 39, 'A slim pad that charges compatible phones without a cable.'),
  make('everyday-backpack', 'Everyday Backpack', 'Bags', 98, 'A structured backpack with a padded laptop sleeve and a quick-access front pocket.', { originalPrice: 120, featured: true }),
  make('crossbody-bag', 'Crossbody Bag', 'Bags', 64, 'A small crossbody with an adjustable strap and a secure flap closure.', { stockStatus: 'Low stock' }),
  make('travel-pouch', 'Travel Pouch', 'Bags', 22, 'A zip pouch for cables, chargers and toiletries.'),
];

export const getProduct = (id) => products.find((p) => p.id === id);
