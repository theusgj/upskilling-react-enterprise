import { ProductDTO } from "../domain/ProductDTO";

const mockProducts: ProductDTO[] = [
    {
        id: 'prod-001',
        name: 'Laptop Pro 14"',
        description: 'Laptop de alto rendimiento para desarrollo y diseño.',
        price: 1899.99,
        stock: 10,
        imageURL: 'https://picsum.photos/id/189/400/300',
        isActive: true,
    },
    {
        id: 'prod-002',
        name: 'Mouse Inalámbrico',
        description: 'Mouse ergonómico con conexión Bluetooth.',
        price: 29.99,
        stock: 50,
        imageURL: 'https://picsum.photos/id/215/400/300',
        isActive: true,
    },
    {
        id: 'prod-003',
        name: 'Teclado Mecánico',
        description: 'Teclado mecánico con retroiluminación RGB.',
        price: 89.5,
        stock: 25,
        imageURL: 'https://picsum.photos/id/34/400/300',
        isActive: true,
    },
    {
        id: 'prod-004',
        name: 'Monitor 27" 4K',
        description: 'Monitor 4K UHD ideal para productividad y multimedia.',
        price: 399.99,
        stock: 8,
        imageURL: 'https://picsum.photos/id/333/400/300',
        isActive: false,
    },
    {
        id: 'prod-005',
        name: 'Audífonos Over‑Ear',
        description: 'Audífonos con cancelación activa de ruido.',
        price: 149.0,
        stock: 15,
        imageURL: 'https://picsum.photos/id/56/400/300',
        isActive: true,
    },
];

export async function getAllProducts(): Promise<ProductDTO[]> {
    return mockProducts;
}

export async function getProductByID(id: string): Promise<ProductDTO | null> {
    const found = mockProducts.find(p => p.id === id);

    return found ?? null;
}