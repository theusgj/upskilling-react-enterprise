export interface CreateOrderItemDTO{
    productId: string;
    quantity: number;
}

export interface CreateOrderRequestDTO{
    items: CreateOrderItemDTO[];

    shippingAddressLine1: string;
    shippingAddressLine2?: string;
    city: string;
    country: string;
    postalCode: string;
}