export type CarPart = {
  id: number;
  type: string;
  name: string;
  brand: string;
  origin: string;
  price: number;
  quantity: number;
};

export type Sale = {
    id: number;
    partId: number;
    partName: string;
    quantity: number;
    pricePerUnit: number;
    totalPrice: number;
    date: Date;
}
