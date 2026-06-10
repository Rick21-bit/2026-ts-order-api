import express from 'express';
import { orderRouter } from './routes/order';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/orders', orderRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { app };
