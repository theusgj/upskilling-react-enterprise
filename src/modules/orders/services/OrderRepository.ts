import { Order } from "../domain/Order";

const orders: Order[] = [];

export async function saveOrder(order: Order): Promise<void>{
    orders.push(order);
}