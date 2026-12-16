export const PRODUCT_INFO = {
  model: 'MOVA 2-in-1 Convertible Jacket',
  price: 'Rp 299.000',
  edition: 'One Product, Two Functions // Jacket ↔ Backpack',
};

export const JACKET_COLORS = [
  {
    id: 'obsidian-black',
    name: 'Obsidian Black',
    code: 'CLR-01',
    tag: 'Best Seller',
    image: '/images/jackets/obsidian-black.png',
    studioBg: '#f2f2f3',
    description:
      'Sleek matte black finish that effortlessly transforms into a versatile black backpack. Built for daily commuting, campus life, and outdoor adventures.',
    palette: {
      base: '#18191e',
      mid: '#252730',
      highlight: '#333642',
      deep: '#0b0c10',
      accent: '#1c1814',
      logoColor: '#f4f5f7',
      glow: 'rgba(154, 93, 50, 0.16)',
      swatch: '#18191e',
    },
  },
  {
    id: 'arctic-white',
    name: 'Arctic White',
    code: 'CLR-02',
    tag: 'Clean Minimal',
    image: '/images/jackets/arctic-white.png',
    studioBg: '#f4f4f6',
    description:
      'Crisp pure white paired with matte black zippers and hood cord-locks, converting into a clean minimalist backpack for modern everyday styling.',
    palette: {
      base: '#e7e9ef',
      mid: '#d5d9e2',
      highlight: '#ffffff',
      deep: '#9aa3b2',
      accent: '#475569',
      logoColor: '#1c1814',
      glow: 'rgba(100, 116, 139, 0.14)',
      swatch: '#f4f5f7',
    },
  },
  {
    id: 'sand-cream',
    name: 'Sand Cream',
    code: 'CLR-03',
    tag: 'Signature Earth',
    image: '/images/jackets/sand-cream.png',
    studioBg: '#f1eee8',
    description:
      'Warm earthy beige-cream tone that transforms into a matching drawstring backpack. Ideal for travel, casual layering, and weekend escapes.',
    palette: {
      base: '#dfd7c7',
      mid: '#cfc5b2',
      highlight: '#eee8dc',
      deep: '#9a8f7b',
      accent: '#9a5d32',
      logoColor: '#1c1814',
      glow: 'rgba(154, 93, 50, 0.2)',
      swatch: '#dfd7c7',
    },
  },
];

export const SIZES = [
  { label: 'S', chest: '52 cm', length: '66 cm', sleeve: '61 cm' },
  { label: 'M', chest: '55 cm', length: '69 cm', sleeve: '63 cm' },
  { label: 'L', chest: '58 cm', length: '72 cm', sleeve: '65 cm' },
  { label: 'XL', chest: '61 cm', length: '74 cm', sleeve: '67 cm' },
  { label: 'XXL', chest: '64 cm', length: '76 cm', sleeve: '68 cm' },
];
