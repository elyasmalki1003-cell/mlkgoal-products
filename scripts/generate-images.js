const fs = require('fs');
const path = require('path');

const productsDir = path.join(__dirname, '../public/products');

if (!fs.existsSync(productsDir)) {
  fs.mkdirSync(productsDir, { recursive: true });
}

const clubs = [
  { name: 'Flamengo', country: 'Brazil', color: '#C8102E' },
  { name: 'São Paulo', country: 'Brazil', color: '#FF0000' },
  { name: 'Santos', country: 'Brazil', color: '#000000' },
  { name: 'Palmeiras', country: 'Brazil', color: '#006437' },
  { name: 'Corinthians', country: 'Brazil', color: '#000000' },
  { name: 'Botafogo', country: 'Brazil', color: '#000000' },
  { name: 'Boca Juniors', country: 'Argentina', color: '#005CA9' },
  { name: 'River Plate', country: 'Argentina', color: '#C8102E' },
  { name: 'San Lorenzo', country: 'Argentina', color: '#005CA9' },
  { name: 'Independiente', country: 'Argentina', color: '#C8102E' },
  { name: 'Racing Club', country: 'Argentina', color: '#005CA9' },
  { name: 'Atlético Nacional', country: 'Colombia', color: '#006847' },
  { name: 'Millonarios', country: 'Colombia', color: '#0033A0' },
  { name: 'Deportivo Cali', country: 'Colombia', color: '#FF0000' },
  { name: 'América de Cali', country: 'Colombia', color: '#FF0000' },
  { name: 'Chivas', country: 'Mexico', color: '#C8102E' },
  { name: 'Club América', country: 'Mexico', color: '#FFD700' },
  { name: 'Monterrey', country: 'Mexico', color: '#0047AB' },
  { name: 'Tigres', country: 'Mexico', color: '#FFD700' },
  { name: 'Cruz Azul', country: 'Mexico', color: '#0047AB' },
  { name: 'Peñarol', country: 'Uruguay', color: '#000000' },
  { name: 'Nacional', country: 'Uruguay', color: '#FF0000' },
  { name: 'Defensor Sporting', country: 'Uruguay', color: '#006847' },
  { name: 'Colo-Colo', country: 'Chile', color: '#000000' },
  { name: 'Universidad de Chile', country: 'Chile', color: '#005CA9' },
  { name: 'Universidad Católica', country: 'Chile', color: '#FFD700' },
  { name: 'Alianza Lima', country: 'Peru', color: '#005CA9' },
  { name: 'Universitario', country: 'Peru', color: '#FF0000' },
  { name: 'Sporting Cristal', country: 'Peru', color: '#00B5E2' },
  { name: 'Barcelona SC', country: 'Ecuador', color: '#FFD700' },
  { name: 'Emelec', country: 'Ecuador', color: '#0047AB' },
  { name: 'LDU Quito', country: 'Ecuador', color: '#FF0000' },
];

clubs.forEach((club, index) => {
  const svg = `
<svg width="400" height="500" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="500" fill="${club.color}" />
  <rect x="20" y="20" width="360" height="460" fill="#0f172a" opacity="0.8" />
  <text x="200" y="150" font-family="Arial, sans-serif" font-size="32" fill="white" text-anchor="middle">${club.name}</text>
  <text x="200" y="200" font-family="Arial, sans-serif" font-size="24" fill="#f59e0b" text-anchor="middle">${club.country}</text>
  <rect x="100" y="250" width="200" height="150" fill="#1e293b" stroke="#f97316" stroke-width="4" />
  <text x="200" y="320" font-family="Arial, sans-serif" font-size="20" fill="white" text-anchor="middle">Football Jersey</text>
  <text x="200" y="350" font-family="Arial, sans-serif" font-size="16" fill="#f59e0b" text-anchor="middle">Mockup</text>
</svg>
  `.trim();

  const filename = `${club.name.toLowerCase().replace(/ /g, '-')}-jersey.svg`;
  const filepath = path.join(productsDir, filename);
  fs.writeFileSync(filepath, svg);
  console.log(`Generated ${filename}`);
});

console.log('All images generated.');