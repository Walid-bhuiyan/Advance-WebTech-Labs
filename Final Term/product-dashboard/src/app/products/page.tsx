import { products } from "@/data/products";
import ProductCard from "@/custom_components/ProductCard";

export default function Products() {
    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Products</h1>

            <div className="grid grid-cols-3 gap-4">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </>
    )
}
