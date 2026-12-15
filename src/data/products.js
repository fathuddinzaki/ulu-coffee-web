export const PRODUCT_CATEGORIES = ['Kopi', 'Non Kopi', 'Makanan', 'Snack'];

export const CATEGORY_CODES = {
  Kopi: 'KOP',
  'Non Kopi': 'NON',
  Makanan: 'MKN',
  Snack: 'SNK'
};

export const initialProducts = [
  {
    id: 1,
    sku: 'ULU-KOP-001',
    name: 'Espresso',
    price: 20000,
    image: '/assets/img/Espresso.jpeg',
    description: 'Kopi espresso murni dari biji arabika pilihan yang diekstrak bertekanan tinggi.',
    category: 'Kopi',
    stock: 50
  },
  {
    id: 2,
    sku: 'ULU-KOP-002',
    name: 'Americano',
    price: 22000,
    image: '/assets/img/americano.jpeg',
    description: 'Americano klasik untuk pecinta kopi hitam dengan rasa bold dan bersih.',
    category: 'Kopi',
    stock: 50
  },
  {
    id: 3,
    sku: 'ULU-KOP-003',
    name: 'Kopi Susu Ulu',
    price: 25000,
    image: '/assets/img/kopsuulu.jpeg',
    description: 'Signature Kopi Susu Ulu dengan house blend premium dan gula aren murni.',
    category: 'Kopi',
    stock: 100
  },
  {
    id: 4,
    sku: 'ULU-KOP-004',
    name: 'Kopi Susu Caramel',
    price: 28000,
    image: '/assets/img/kopsucaramel.jpeg',
    description: 'Kopi susu lembut dengan sentuhan karamel manis gurih.',
    category: 'Kopi',
    stock: 50
  },
  {
    id: 5,
    sku: 'ULU-NON-001',
    name: 'Matcha Latte',
    price: 30000,
    image: '/assets/img/Matcha.jpeg',
    description: 'Matcha Jepang premium dipadu susu segar yang creamy dan harum.',
    category: 'Non Kopi',
    stock: 50
  },
  {
    id: 6,
    sku: 'ULU-NON-002',
    name: 'Es Teh Manis Ulu',
    price: 10000,
    image: '/assets/img/esteh.jpeg',
    description: 'Es teh manis racikan daun teh pilihan yang segar.',
    category: 'Non Kopi',
    stock: 100
  },
  {
    id: 7,
    sku: 'ULU-MKN-001',
    name: 'Mie Goreng Spesial',
    price: 20000,
    image: '/assets/img/MieGoreng.jpeg',
    description: 'Mie goreng hangat dengan telur mata sapi, sayuran segar, dan bumbu khas.',
    category: 'Makanan',
    stock: 40
  },
  {
    id: 8,
    sku: 'ULU-MKN-002',
    name: 'Mie Rebus Spesial',
    price: 20000,
    image: '/assets/img/mierebus.jpeg',
    description: 'Mie rebus berkuah kaldu gurih dengan telur, sawi, dan bawang goreng.',
    category: 'Makanan',
    stock: 40
  },
  {
    id: 9,
    sku: 'ULU-MKN-003',
    name: 'Nasi Ayam Sambal',
    price: 28000,
    image: '/assets/img/nasiay.jpeg',
    description: 'Nasi hangat dengan ayam goreng berbumbu rempah dan sambal pedas.',
    category: 'Makanan',
    stock: 30
  },
  {
    id: 10,
    sku: 'ULU-MKN-004',
    name: 'Nasi Sosis Goreng',
    price: 25000,
    image: '/assets/img/nasisos.jpeg',
    description: 'Nasi putih hangat dengan sosis sapi panggang gurih dan saus spesial.',
    category: 'Makanan',
    stock: 30
  },
  {
    id: 11,
    sku: 'ULU-SNK-001',
    name: 'Risol Mayo Crispy',
    price: 15000,
    image: '/assets/img/Risol.jpeg',
    description: 'Risol isi mayones, smoked beef, dan telur; renyah di luar, lembut di dalam.',
    category: 'Snack',
    stock: 50
  },
  {
    id: 12,
    sku: 'ULU-SNK-002',
    name: 'Kentang Goreng French Fries',
    price: 18000,
    image: '/assets/img/kentang.jpeg',
    description: 'Kentang goreng renyah bertabur garam gurih dengan saus cocolan.',
    category: 'Snack',
    stock: 50
  },
  {
    id: 13,
    sku: 'ULU-SNK-003',
    name: 'Cireng Bumbu Rujak',
    price: 15000,
    image: '/assets/img/cireng.jpeg',
    description: 'Cireng renyah kenyal khas Bandung dengan bumbu rujak pedas manis.',
    category: 'Snack',
    stock: 50
  },
  {
    id: 14,
    sku: 'ULU-NON-003',
    name: 'Red Velvet Latte',
    price: 30000,
    image: '/assets/img/Redvelvet.jpeg',
    description: 'Minuman cokelat manis aroma red velvet dengan susu lembut.',
    category: 'Non Kopi',
    stock: 40
  },
  {
    id: 15,
    sku: 'ULU-NON-004',
    name: 'Fresh Lemon Tea',
    price: 18000,
    image: '/assets/img/lemon.jpeg',
    description: 'Teh segar dengan perasan lemon asli yang kaya vitamin C.',
    category: 'Non Kopi',
    stock: 50
  },
  {
    id: 16,
    sku: 'ULU-NON-005',
    name: 'Strawberry Mojito',
    price: 28000,
    image: '/assets/img/strawberimajito.jpeg',
    description: 'Mocktail sparkling dengan sirup stroberi, daun mint, dan soda dingin.',
    category: 'Non Kopi',
    stock: 40
  },
  {
    id: 17,
    sku: 'ULU-KOP-005',
    name: 'Kopi Susu Pandan',
    price: 28000,
    image: '/assets/img/kopsupandan.jpeg',
    description: 'Kopi susu gurih dengan aroma wangi pandan alami.',
    category: 'Kopi',
    stock: 40
  },
  {
    id: 18,
    sku: 'ULU-KOP-006',
    name: 'Kopi Susu Vanilla',
    price: 28000,
    image: '/assets/img/kopsuvanila.jpeg',
    description: 'Espresso dengan susu segar dan ekstrak vanilla madagascar.',
    category: 'Kopi',
    stock: 40
  }
];
