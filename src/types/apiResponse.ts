import type { Product } from "./product";

export interface ProductResponse {
    products: Product[],
    limit: number,
    skip: number,
    total: number
}