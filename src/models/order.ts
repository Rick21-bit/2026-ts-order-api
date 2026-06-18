export interface Item { id: string; [key: string]: any; }

let items: Item[] = [];

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export const store = {
  all: () => items,
  find: (id: string) => items.find(i => i.id === id),
  create: (data: Omit<Item, 'id'>) => {
    const item: Item = { id: generateId(), ...data };
    items.push(item);
    return item;
  },
  update: (id: string, data: Partial<Item>) => {
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data };
    return items[idx];
  },
  remove: (id: string) => {
    const len = items.length;
    items = items.filter(i => i.id !== id);
    return items.length !== len;
  },
};
