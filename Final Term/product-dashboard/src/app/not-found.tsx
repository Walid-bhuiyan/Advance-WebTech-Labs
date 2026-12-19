import Link from "next/link";

export default function NotFound() {
    return (
        <>
            <p> Your requested product or page is not found</p>
            <Link href="/products" prefetch={false} className="underline">Back to products</Link>
        </>
    )
}
