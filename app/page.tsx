import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Fresho</h1>

        <div className="flex items-center gap-4">
          <Link href="/sign-in">Login</Link>

          <Link href="/sign-up">Sign Up</Link>

          <UserButton />
        </div>
      </header>

      <section className="mt-20">
        <h2 className="text-4xl font-bold">
          Fresh juice, made today.
        </h2>

        <p className="mt-4">
          Freshly prepared juices, locally delivered in Mumbai.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/products"
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            Explore Juices
          </Link>

          <Link
            href="/cart"
            className="rounded-lg border px-5 py-3"
          >
            View Cart
          </Link>
        </div>
      </section>
    </main>
  );
}