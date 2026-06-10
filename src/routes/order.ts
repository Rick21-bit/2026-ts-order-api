import { Router } from 'express';
import { index, show, create, update, remove } from '../controllers/order';

export const orderRouter = Router();

orderRouter.get('/', index);
orderRouter.get('/:id', show);
orderRouter.post('/', create);
orderRouter.put('/:id', update);
orderRouter.delete('/:id', remove);
