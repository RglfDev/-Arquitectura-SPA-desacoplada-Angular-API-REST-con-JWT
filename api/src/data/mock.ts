export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  createdAt: string;
}

const seed: Product[] = [
  { id: 1, name: 'MacBook Pro M3',   category: 'Electronics', price: 1999.99, stock: 15, description: 'Apple M3 chip, 16GB RAM, 512GB SSD',         createdAt: '2024-01-10' },
  { id: 2, name: 'AirPods Pro',      category: 'Electronics', price:  249.99, stock: 7,  description: 'Active noise cancellation, spatial audio',    createdAt: '2024-01-12' },
  { id: 3, name: 'Running Shoes X9', category: 'Sports',      price:  129.99, stock: 34, description: 'Lightweight trail running shoes',              createdAt: '2024-01-14' },
  { id: 4, name: 'Clean Code',       category: 'Books',       price:   38.99, stock: 60, description: 'Robert C. Martin — software craftsmanship',   createdAt: '2024-01-15' },
  { id: 5, name: 'Merino Wool Tee',  category: 'Clothing',    price:   59.99, stock: 0,  description: 'Premium merino wool, odour resistant',         createdAt: '2024-01-17' },
  { id: 6, name: 'Cold Brew Kit',    category: 'Food',        price:   24.99, stock: 42, description: 'DIY cold brew coffee kit, 1L',                 createdAt: '2024-01-18' },
];

export let products: Product[] = [...seed];

export const resetProducts = () => { products = [...seed]; };
