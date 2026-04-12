import { CreateOrderRequestDTO } from "../domain/CreateOrderRequestDTO";
import { CreateOrderResponseDTO } from "../domain/CreateOrderResponseDTO";

export async function placeOrder(dto: CreateOrderRequestDTO): Promise<CreateOrderResponseDTO>{
    const res = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: {  
                    'Content-type': 'application/json' 
                },
        body: JSON.stringify(dto),
    });

    if (!res.ok){
        throw new Error('Failed to place the order');
    }

    return res.json();

}