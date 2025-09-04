
export interface MenuItemType {
  id: number;
  name: string;
  price: number;
  category: 'tea' | 'snack';
}

export interface CartItemType extends MenuItemType {
  quantity: number;
}
