import { Product } from "../domain/Product";
import { mapProductDtoToDomain } from "../domain/ProductMapper";
import { getAllProducts, getProductByID as repoGetProductByID } from "./ProductRepository";

export async function getProducts(): Promise<Product[]>{
    const productDTOs = await getAllProducts();

    return productDTOs
    .filter(p => p.isActive)
    .map(mapProductDtoToDomain);
}

export async function getProductByID(id:string): Promise<Product | null>{
    const dto = await repoGetProductByID(id);

    if(!dto) return null;
    if(!dto.isActive) return null;

    return mapProductDtoToDomain(dto);
}