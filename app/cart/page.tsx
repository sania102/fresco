import Link from "next/link";

export default function CartPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Your Cart</h1>

      <div className="mt-8">
        <p>ABC Juice × 1</p>
        <p className="mt-2">Total: ₹150</p>

        <Link
          href="/checkout"
          className="mt-6 inline-block rounded-lg bg-black px-5 py-3 text-white"
        >
          Proceed to Checkout
        </Link>
      </div>
    </main>
  );
}