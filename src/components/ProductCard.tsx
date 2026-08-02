import type { Product } from "../types/product";

interface ProductCardProps {
    product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
    // console.log("product card",product)

    const { images, title, rating, price } = product || {}
    return (
        <div className="p-2 bg-white color-black w-1/4 cursor-pointer">
            <div className="">
                <img src={images[0]} alt="product image" className="w-100" />
            </div>
            <h3 className="text-2xl">{title}</h3>
            <h4 className="text-xl">Product Rating: {rating}</h4>
            <h4 className="text-xl">Product Price: {price}</h4>
        </div>
    )
}

export default ProductCard