import fs from 'fs';
import path from 'path';

const images = [
    { name: 'pillar-people.svg', text: 'People & Profiles' },
    { name: 'pillar-education.svg', text: 'Education & Leadership' },
    { name: 'pillar-style.svg', text: 'Style & Lifestyle' },
    { name: 'pillar-wellness.svg', text: 'Health & Wellness' },
    { name: 'pillar-tech.svg', text: 'Technology & Innovation' },
    { name: 'pillar-travel.svg', text: 'Travel & Exploration' },
    { name: 'pillar-food.svg', text: 'Food & Nutrition' },
    { name: 'pillar-events.svg', text: 'Events & Trends' },
    { name: 'magazine-cover.svg', text: 'Magazine Cover' },
    { name: 'hero.svg', text: 'Hero Image' },
    { name: 'global-reach.svg', text: 'Global Reach' },
    { name: 'founder-1.svg', text: 'Founder 1' },
    { name: 'founder-2.svg', text: 'Founder 2' },
];

const dir = path.join(process.cwd(), 'public', 'images');

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

images.forEach((img) => {
    const svgContent = `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#09D9C3"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" fill="white">${img.text}</text>
</svg>`;
    fs.writeFileSync(path.join(dir, img.name), svgContent);
    console.log(`Generated ${img.name}`);
});
