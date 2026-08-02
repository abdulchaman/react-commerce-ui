import { useState, useEffect } from "react";
import { API } from "../services/api";
import type { ProductResponse } from "../types/apiResponse";
import type { Product } from "../types/product";
const useProductListing = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchProducts();
    }, [])

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(API.PRODUCTS);
            if (!response.ok) {
                throw new Error("Failed to fetch products")
            }
            const json: ProductResponse = await response.json();
            setProducts(json?.products)
        }
        catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("Something went wrong");
            }
        }
        finally {
            setLoading(false)
        }
    }

    return { products, loading, error }
}

export default useProductListing