import { Router, Request, Response } from 'express';
import { resetProducts, Product } from '../data/mock';
import * as mock from '../data/mock';
import { verifyToken } from '../auth/auth';

const router = Router();

// Every product route requires a valid JWT.
router.use(verifyToken);

// GET /api/products
router.get('/', (_req: Request, res: Response) => {
  res.json({ success: true, message: 'OK', data: mock.products, total: mock.products.length });
});

// GET /api/products/stats
router.get('/stats', (_req: Request, res: Response) => {
  const totalValue  = mock.products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStock    = mock.products.filter(p => p.stock < 10).length;
  const categories  = new Set(mock.products.map(p => p.category)).size;

  res.json({
    success: true,
    message: 'OK',
    data: { total: mock.products.length, totalValue: +totalValue.toFixed(2), lowStock, categories },
  });
});

// GET /api/products/:id
router.get('/:id', (req: Request, res: Response) => {
  const product = mock.products.find(p => p.id === +req.params['id']);
  if (!product) { res.status(404).json({ success: false, message: 'Product not found', data: null }); return; }
  res.json({ success: true, message: 'OK', data: product });
});

// POST /api/products
router.post('/', (req: Request, res: Response) => {
  const { name, category, price, stock, description } = req.body ?? {};
  const missing = ['name', 'category', 'price', 'stock', 'description'].filter(f => req.body[f] == null);

  if (missing.length) {
    res.status(400).json({ success: false, message: `Missing fields: ${missing.join(', ')}`, data: null });
    return;
  }

  const product: Product = {
    id: Math.max(0, ...mock.products.map(p => p.id)) + 1,
    name: String(name),
    category: String(category),
    price: Number(price),
    stock: Number(stock),
    description: String(description),
    createdAt: new Date().toISOString().split('T')[0]!,
  };

  mock.products.push(product);
  res.status(201).json({ success: true, message: 'Product created', data: product });
});

// PUT /api/products/:id
router.put('/:id', (req: Request, res: Response) => {
  const idx = mock.products.findIndex(p => p.id === +req.params['id']);
  if (idx === -1) { res.status(404).json({ success: false, message: 'Product not found', data: null }); return; }

  const allowed: (keyof Product)[] = ['name', 'category', 'price', 'stock', 'description'];
  allowed.forEach(key => { if (req.body[key] != null) (mock.products[idx] as any)[key] = req.body[key]; });

  res.json({ success: true, message: 'Product updated', data: mock.products[idx] });
});

// DELETE /api/products/:id
router.delete('/:id', (req: Request, res: Response) => {
  const idx = mock.products.findIndex(p => p.id === +req.params['id']);
  if (idx === -1) { res.status(404).json({ success: false, message: 'Product not found', data: null }); return; }

  mock.products.splice(idx, 1);
  res.json({ success: true, message: 'Product deleted', data: null });
});

// POST /api/products/reset  (útil para demos)
router.post('/reset', (_req: Request, res: Response) => {
  resetProducts();
  res.json({ success: true, message: 'Products reset to initial state', data: null });
});

export default router;
