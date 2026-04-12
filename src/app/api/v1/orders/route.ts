import { requireAuth } from "@/modules/auth/services/authGuard";
import { CreateOrderRequestDTO } from "@/modules/orders/domain/CreateOrderRequestDTO";
import { createOrder } from "@/modules/orders/services/OrderService";

export async function POST(req: Request){
    const user = await requireAuth(); //Defense in depth
    const body = (await req.json()) as CreateOrderRequestDTO;

    const result = await createOrder(user.id, body);

    return Response.json(result, {status: 201});
}