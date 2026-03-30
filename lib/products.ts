export interface Product {
  id: string;
  slug: string;
  name: string;
  club: string;
  country: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  sizes: string[];
  colors: string[];
  images: string[];
  category: 'home' | 'away' | 'third';
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
}

export const countries = [
  { code: 'BR', name: 'Brésil', currency: '€' },
  { code: 'AR', name: 'Argentine', currency: '€' },
  { code: 'CO', name: 'Colombie', currency: '€' },
  { code: 'MX', name: 'Mexique', currency: '€' },
  { code: 'UY', name: 'Uruguay', currency: '€' },
  { code: 'CL', name: 'Chili', currency: '€' },
  { code: 'PE', name: 'Pérou', currency: '€' },
  { code: 'EC', name: 'Équateur', currency: '€' },
];

const clubsByCountry: Record<string, string[]> = {
  BR: ['Flamengo', 'São Paulo', 'Santos', 'Palmeiras', 'Corinthians', 'Botafogo', 'Internacional', 'Grêmio'],
  AR: ['Boca Juniors', 'River Plate', 'San Lorenzo', 'Independiente', 'Racing Club', 'Estudiantes', 'Vélez Sarsfield'],
  CO: ['Atlético Nacional', 'Millonarios', 'Deportivo Cali', 'América de Cali', 'Junior', 'Santa Fe'],
  MX: ['Chivas', 'Club América', 'Monterrey', 'Tigres', 'Cruz Azul', 'Pumas UNAM', 'Toluca'],
  UY: ['Peñarol', 'Nacional', 'Defensor Sporting', 'Danubio'],
  CL: ['Colo-Colo', 'Universidad de Chile', 'Universidad Católica', 'Audax Italiano'],
  PE: ['Alianza Lima', 'Universitario', 'Sporting Cristal', 'Melgar'],
  EC: ['Barcelona SC', 'Emelec', 'LDU Quito', 'Independiente del Valle'],
};

const categories = ['home', 'away', 'third'] as const;
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

function generateProduct(
  countryCode: string,
  countryName: string,
  club: string,
  category: 'home' | 'away' | 'third',
  index: number
): Product {
  const baseSlug = `${club.toLowerCase().replace(/ /g, '-')}-${category}-${new Date().getFullYear()}`;
  const slug = `${baseSlug}-${index}`;
  const price = 50 + Math.floor(Math.random() * 100); // 50-150
  const originalPrice = Math.random() > 0.5 ? price + 20 : undefined;
  const colorMap: Record<string, string[]> = {
    home: ['#C8102E', '#000000', '#005CA9', '#006437'],
    away: ['#FFFFFF', '#FFD700', '#00B5E2', '#808080'],
    third: ['#1E293B', '#F59E0B', '#10B981', '#8B5CF6'],
  };
  const colors = colorMap[category];
  const imageName = `${club.toLowerCase().replace(/ /g, '-')}-jersey.svg`;
  const images = [`/products/${imageName}`];

  return {
    id: `${countryCode}-${club.substring(0, 3).toUpperCase()}-${category}-${index}`,
    slug,
    name: `${club} ${category === 'home' ? 'Domicile' : category === 'away' ? 'Extérieur' : 'Third'} ${new Date().getFullYear()} Jersey`,
    club,
    country: countryName,
    price,
    originalPrice,
    description: `Maillot officiel ${category} du ${club} pour la saison ${new Date().getFullYear()}. Conçu avec des matériaux techniques pour une performance optimale.`,
    features: [
      '100% Polyester technique',
      'Respirant et léger',
      'Badge club brodé',
      'Logo sponsor imprimé',
      'Coupe ajustée',
      'Lavable en machine',
    ],
    sizes,
    colors,
    images,
    category,
    stock: Math.floor(Math.random() * 50) + 10,
    rating: 4 + Math.random(),
    reviewCount: Math.floor(Math.random() * 200),
    tags: [countryName, club, category, 'football', 'jersey'],
  };
}

export const allProducts: Product[] = [];

let productIndex = 1;
Object.entries(clubsByCountry).forEach(([countryCode, clubs]) => {
  const countryName = countries.find(c => c.code === countryCode)?.name || countryCode;
  clubs.forEach(club => {
    categories.forEach(category => {
      // Generate at least one product per club per category, but randomize to get variety
      if (Math.random() > 0.3 || category === 'home') {
        allProducts.push(generateProduct(countryCode, countryName, club, category, productIndex));
        productIndex++;
      }
    });
  });
});

// Ensure we have at least 40 products
while (allProducts.length < 40) {
  const randomCountry = countries[Math.floor(Math.random() * countries.length)];
  const clubs = clubsByCountry[randomCountry.code];
  const randomClub = clubs[Math.floor(Math.random() * clubs.length)];
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  allProducts.push(generateProduct(randomCountry.code, randomCountry.name, randomClub, randomCategory, productIndex));
  productIndex++;
}

// Shuffle array
export const products = allProducts.sort(() => Math.random() - 0.5);

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find(p => p.slug === slug);
}

export function getProductsByCountry(country: string): Product[] {
  return allProducts.filter(p => p.country.toLowerCase() === country.toLowerCase());
}

export function getProductsByClub(club: string): Product[] {
  return allProducts.filter(p => p.club.toLowerCase().includes(club.toLowerCase()));
}

export function getProductsByCategory(category: string): Product[] {
  return allProducts.filter(p => p.category === category);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return allProducts.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.club.toLowerCase().includes(q) ||
    p.country.toLowerCase().includes(q) ||
    p.tags.some(tag => tag.toLowerCase().includes(q))
  );
}