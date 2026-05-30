import express from 'express';
import cors from 'cors';
import productRoutes from './routes/product.routes';
import { authRouter } from './auth/auth';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter); 
app.use('/api/products', productRoutes); 

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`\n  Express API running at http://localhost:${PORT}`);
  console.log(`    GET  /api/auth/token  → get the generic JWT`);
  console.log(`    GET  /api/products    → list products (needs token)`);
  console.log(`    Mock data resets on every restart\n`);
});
