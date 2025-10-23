import Link from "next/link"

export function Header() {
    return (

        < header className="bg-green-600 text-white p-4" >
            <nav className="flex justify-between items-center max-w-5xl mx-auto">
                <h1 className="text-xl font-bold">My Next.js Site</h1>
                <ul className="flex space-x-6">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About</Link></li>
                </ul>
            </nav>
        </header >
    )
}