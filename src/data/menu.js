// ─────────────────────────────────────────────────────────────────────────────
//  EDIT HERE — the entire menu (sections, items, prices) lives in this file.
//  Prices below are the REAL menu (Island Delight menu board, Apr 2026).
//
//  IMPORTANT: each item's `image` is the client's fully-designed menu card —
//  the photo, dish name AND price are baked into that graphic. The menu renders
//  these cards directly. The `price` / `name` / `description` fields are kept for
//  accessibility (alt text), SEO and JSON-LD. If a PRICE changes, the client must
//  update BOTH the price here (for SEO) and re-export the card image (public/images).
//
//  Item shape:
//    { name, price, priceLg?, description, image, tags: ['spicy'|'vegan'|'popular'] }
// ─────────────────────────────────────────────────────────────────────────────

export const dietaryNote =
  'Vegan chickpea-based options available on request. Just ask.'

// Aspect ratios of the card art (per section) so grids stay tidy.
export const CARD_ASPECT = {
  'main-eats': '462 / 756',
  'side-vibes': '404 / 498',
  'grab-n-go': '434 / 552',
}

export const menu = [
  {
    id: 'main-eats',
    title: "Yaadie's Main Eats",
    blurb: 'Hearty dinners & plates, served with sides.',
    items: [
      { name: 'Jerk Chicken', price: '$15', priceLg: '$18', description: 'Flame-grilled in scotch bonnet & pimento. Served with rice & peas and coleslaw.', image: '/images/jerk-chicken.avif', tags: ['spicy', 'popular'] },
      { name: 'Fried Chicken', price: '$15', priceLg: '$18', description: 'Golden and seasoned to the bone. Served with rice & peas and coleslaw.', image: '/images/fried-chicken.avif', tags: [] },
      { name: 'Bar-B Fried Chicken', price: '$15', priceLg: '$18', description: 'The house favourite. Crispy with a smoky BBQ kiss. Served with white rice and coleslaw.', image: '/images/bar-b-fried-chicken.avif', tags: ['popular'] },
      { name: 'Jerk Pork', price: '$16.99', priceLg: '$19.99', description: 'Smoky, spicy, slow-cooked jerk pork. Served with rice & peas and coleslaw.', image: '/images/jerk-pork.avif', tags: ['spicy'] },
      { name: 'Escovitch Fish', price: '$29', description: 'Crispy fried fish topped with peppers & tangy vinegar. Served with 2 festivals and coleslaw. Sold in cuts.', image: '/images/escovitch-fish.avif', tags: ['popular'] },
      { name: 'Cow Foot', price: '$18', priceLg: '$22', description: 'Slow-cooked till tender and soulful, a true yaad classic. Served with rice & peas and coleslaw.', image: '/images/cow-foot.avif', tags: [] },
      { name: 'Curry Goat', price: '$18', priceLg: '$22', description: 'Traditional, aromatic curry with deep island spice. Served with white rice and coleslaw.', image: '/images/curry-goat.avif', tags: ['popular'] },
      { name: 'Stew Oxtail', price: '$19', priceLg: '$23', description: 'Slow-braised until rich, tender and falling off the bone. Served with rice & peas and coleslaw.', image: '/images/stew-oxtail.avif', tags: ['popular'] },
    ],
  },
  {
    id: 'side-vibes',
    title: 'Side Vibes',
    blurb: 'The sides that make the plate.',
    items: [
      { name: 'Coleslaw Salad', price: '$3', description: 'Crisp, cooling and fresh.', image: '/images/coleslaw-salad.avif', tags: ['vegan'] },
      { name: 'Macaroni Salad', price: '$5', description: 'Creamy, cooling and moreish.', image: '/images/macaroni-salad.avif', tags: [] },
      { name: 'Steamed Veggies', price: '$5', description: 'Fresh island-seasoned vegetables.', image: '/images/steamed-veggies.avif', tags: ['vegan'] },
      { name: 'Cornmeal Porridge', price: '$7.50', description: 'Warm, spiced and comforting.', image: '/images/cornmeal-porridge.avif', tags: [] },
      { name: 'Rice & Peas', price: '$5', priceLg: '$7', description: 'Coconut-simmered rice with kidney beans.', image: '/images/rice-and-peas.avif', tags: [] },
      { name: 'White Rice', price: '$5', priceLg: '$7', description: 'Steamed and fluffy.', image: '/images/white-rice.avif', tags: ['vegan'] },
      { name: 'Fried Plantain', price: '$5', description: 'Sweet, caramelised ripe plantain.', image: '/images/fried-plantain.avif', tags: ['vegan'] },
      { name: 'Peanut Porridge', price: '$10', description: 'Nutty, creamy and rich.', image: '/images/peanut-porridge.avif', tags: [] },
    ],
  },
  {
    id: 'grab-n-go',
    title: 'Grab-n-Go',
    blurb: 'Quick bites and bakery, patty-wrap portable.',
    items: [
      { name: 'Fried Dumpling', price: '2 for $2', description: 'Golden and pillowy fried dumplings.', image: '/images/fried-dumpling.avif', tags: [] },
      { name: 'Festival', price: '2 for $2', description: 'Sweet fried dumpling, crisp outside, fluffy in.', image: '/images/festival.avif', tags: [] },
      { name: 'Patty', price: '$3', description: 'Flaky golden pastry with a spiced filling.', image: '/images/patty.avif', tags: ['popular'] },
      { name: 'Sweet Potato Pudding', price: '$5', description: 'Dense, moist, spiced island pudding.', image: '/images/sweet-potato-pudding.avif', tags: [] },
      { name: 'Coco Bread', price: '$2.50', description: 'Soft, slightly sweet folded bread.', image: '/images/coco-bread.avif', tags: [] },
      { name: 'Patty & Coco Bread', price: '$5.50', description: 'The classic. A patty tucked in soft coco bread.', image: '/images/patty-coco-bread.avif', tags: ['popular'] },
      { name: 'Saltfish Fritters', price: '$3', description: 'Crispy, savoury saltfish fritters.', image: '/images/saltfish-fritters.avif', tags: [] },
      { name: 'Bun & Cheese', price: '$8.50', description: 'Spiced Jamaican bun with a slice of cheese.', image: '/images/bun-cheese.avif', tags: [] },
    ],
  },
]

// Homepage "popular plates" grid — names must match items above.
export const popularPlateNames = [
  'Jerk Chicken',
  'Stew Oxtail',
  'Curry Goat',
  'Bar-B Fried Chicken',
  'Escovitch Fish',
  'Fried Chicken',
]

export function getItemByName(name) {
  for (const section of menu) {
    const found = section.items.find((i) => i.name === name)
    if (found) return { ...found, section: section.title, sectionId: section.id }
  }
  return null
}

export const popularPlates = popularPlateNames.map(getItemByName).filter(Boolean)
