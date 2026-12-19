import { products } from "@/data/products";

export default function Home() {

  const totalProducts = products.length
  const activeProducts = products.filter((p) => p.isActive).length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

  return (
    <>
      <h1 className="text-3xl font-bold">Product Inventory</h1>
      <p className="mb-4">Keep track of every product in one place.</p>

      <p>
        Total products: {totalProducts}
      </p>

      <p>
        Active products: {activeProducts}
      </p>

      <p>
        Total stock: {totalStock}
      </p>
    </>
  );
}
