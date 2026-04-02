import { Product } from "../domain/Product";
import { mapProductDtoToDomain } from "../domain/ProductMapper";
import { getAllProducts } from "./ProductRepository";

export async function getProducts(): Promise<Product[]>{
    const productDTOs = await getAllProducts();

    return productDTOs
    .filter(p => p.isActive)
    .map(mapProductDtoToDomain);
}