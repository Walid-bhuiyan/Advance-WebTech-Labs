import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className={styles.card}>
            <p className={styles.name}>
                {product.name}
            </p>

            <p className={styles.muted}>
                Category: {product.category}
            </p>

            <p>
                Price: ${product.price}
            </p>

            <p>
                Stock: {product.stock}
            </p>

            <p>
                Description: {(product.description) ? product.description : "No description"}
            </p>

            <p>
                Status: {(product.isActive) ? "Active" : "Inactive"}
            </p>

            <Link href={"/products/" + product.id} prefetch={false} className={styles.link}>View details</Link>
        </div>
    )
}
