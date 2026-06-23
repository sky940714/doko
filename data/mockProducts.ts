import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Earbuds',
    description: '高品質無線藍牙耳機，主動降噪，續航 30 小時，IPX5 防水。',
    price: 2490,
    image: 'https://picsum.photos/seed/earbuds/400/400',
    category: '3C',
    tags: ['耳機', '藍牙', '降噪', '無線'],
  },
  {
    id: '2',
    name: 'Minimalist Canvas Backpack',
    description: '極簡帆布後背包，15 吋筆電隔層，防潑水材質。',
    price: 1280,
    image: 'https://picsum.photos/seed/backpack/400/400',
    category: '配件',
    tags: ['背包', '極簡', '帆布', '筆電包'],
  },
  {
    id: '3',
    name: 'Organic Green Tea Set',
    description: '有機綠茶禮盒組，嚴選高山茶葉，附精美茶具。',
    price: 890,
    image: 'https://picsum.photos/seed/tea/400/400',
    category: '食品',
    tags: ['茶', '有機', '禮盒', '綠茶'],
  },
  {
    id: '4',
    name: 'Running Shoes Ultra Lite',
    description: '超輕量跑鞋，緩震科技，透氣網面，適合日常慢跑。',
    price: 3200,
    image: 'https://picsum.photos/seed/shoes/400/400',
    category: '運動',
    tags: ['跑鞋', '運動', '慢跑', '輕量'],
  },
  {
    id: '5',
    name: 'Ceramic Aroma Diffuser',
    description: '陶瓷香氛擴香器，超音波霧化，七彩夜燈模式。',
    price: 680,
    image: 'https://picsum.photos/seed/diffuser/400/400',
    category: '居家',
    tags: ['香氛', '擴香', '居家', '陶瓷'],
  },
  {
    id: '6',
    name: 'Smart Desk Lamp',
    description: '智能檯燈，色溫亮度可調，無線充電底座，護眼模式。',
    price: 1580,
    image: 'https://picsum.photos/seed/lamp/400/400',
    category: '居家',
    tags: ['檯燈', '智能', '護眼', '無線充電'],
  },
  {
    id: '7',
    name: 'Stainless Steel Water Bottle',
    description: '316 不鏽鋼保溫瓶，500ml，保溫 12 小時，真空雙層。',
    price: 450,
    image: 'https://picsum.photos/seed/bottle/400/400',
    category: '生活',
    tags: ['保溫瓶', '不鏽鋼', '水瓶'],
  },
  {
    id: '8',
    name: 'Wooden Bluetooth Speaker',
    description: '木質藍牙喇叭，復古設計，高清音質，續航 8 小時。',
    price: 1890,
    image: 'https://picsum.photos/seed/speaker/400/400',
    category: '3C',
    tags: ['喇叭', '藍牙', '音響', '木質'],
  },
  {
    id: '9',
    name: 'Yoga Mat Premium',
    description: '高密度 TPE 瑜珈墊，6mm 厚度，雙面防滑，附收納帶。',
    price: 780,
    image: 'https://picsum.photos/seed/yoga/400/400',
    category: '運動',
    tags: ['瑜珈', '運動', '健身', '瑜珈墊'],
  },
  {
    id: '10',
    name: 'Leather Card Holder',
    description: '真皮名片夾，極簡設計，可放 6 張卡片，RFID 防盜。',
    price: 590,
    image: 'https://picsum.photos/seed/wallet/400/400',
    category: '配件',
    tags: ['皮夾', '名片夾', '真皮', '極簡'],
  },
];

export const categories = ['全部', '3C', '配件', '食品', '運動', '居家', '生活'];

export const searchSuggestions = [
  '找一副好耳機',
  '送朋友的禮物',
  '運動用品',
  '居家好物推薦',
  '辦公桌上需要什麼',
];

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      p.category.includes(q)
  );
}
