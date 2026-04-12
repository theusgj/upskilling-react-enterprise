export type OrderStatus = 'IN_PROGRESS' | 'PLACED';

export interface OrderItem{
    productId: string;
    quantity: number;
}

export interface Order{
    id: string;
    userId: string;
    status: OrderStatus;

    shippingAddressLine1: string;
    shippingAddressLine2?: string;
    city: string;
    country: string;
    postalCode: string;

    items: OrderItem[];
    createdAtUtc: string;
}