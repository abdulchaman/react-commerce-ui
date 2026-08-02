import ProductCard from "../components/ProductCard"
import useProductListing from "../hooks/useProductListing";
import Shimmer from "../components/Shimmer";
import { Error } from "../components/Error";
const ProductListing = () => {

    const { products, loading, error } = useProductListing();

    if (loading) return <Shimmer />;
    if (error) return <Error message={error} />;

    return (
        <div className="p-2 bg-gray-200 flex flex-wrap gap-2">

            {
                products.length === 0 ? <h3>Currently we dont have products to show!</h3> : (
                    products.map((product) => {
                        return (
                            <ProductCard key={product.id} product={product} />
                        )
                    })
                )
            }


        </div>
    )
}
export default ProductListing