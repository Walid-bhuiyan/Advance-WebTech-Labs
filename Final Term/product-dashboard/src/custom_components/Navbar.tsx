"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

    const pathname = usePathname()

    return (
        <nav className="navbar">
            <Link href="/" prefetch={false} className={(pathname == "/") ? "active-link" : ""}>Home</Link>
            <Link href="/products" prefetch={false} className={(pathname.startsWith("/products")) ? "active-link" : ""}>Products</Link>
            <Link href="/about" prefetch={false} className={(pathname == "/about") ? "active-link" : ""}>About</Link>
            <Link href="/help" prefetch={false} className={(pathname == "/help") ? "active-link" : ""}>Help</Link>
        </nav>
    )
}
