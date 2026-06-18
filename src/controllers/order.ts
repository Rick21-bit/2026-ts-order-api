import type { Request, Response } from 'express';
import { store } from '../models/order';

export function index(_req: Request, res: Response) {
  res.json(store.all());
}

export function show(req: Request, res: Response) {
  const item = store.find(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
}

export function create(req: Request, res: Response) {
  const item = store.create(req.body);
  res.status(201).json(item);
}

export function update(req: Request, res: Response) {
  const item = store.update(req.params.id, req.body);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
}

export function remove(req: Request, res: Response) {
  const ok = store.remove(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Not found' });
  res.status(204).send();
}
