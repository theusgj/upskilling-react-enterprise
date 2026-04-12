/// <reference lib="dom" />
import { CreateOrderRequestDTO } from "../domain/CreateOrderRequestDTO";
import { CreateOrderResponseDTO } from "../domain/CreateOrderResponseDTO";
import { Order } from "../domain/Order";
import { saveOrder } from "./OrderRepository";

export async function createOrder(
    userId: string,
    dto: CreateOrderRequestDTO
): Promise<CreateOrderResponseDTO>{
    
    if(dto.items.length === 0){
        throw new Error('Order must have ate least one item');
    }
    
    const order: Order = {
        id: crypto.randomUUID(),
        userId,
        status: 'PLACED',

        shippingAddressLine1: dto.shippingAddressLine1,
        shippingAddressLine2: dto.shippingAddressLine2,
        city: dto.city,
        country: dto.country,
        postalCode: dto.postalCode,

        items: dto.items,
        createdAtUtc: new Date().toISOString(),
    };

    await saveOrder(order);

    const response: CreateOrderResponseDTO = {
        orderId: order.id,
        status: 'PLACED'
    } 

    return response;
}