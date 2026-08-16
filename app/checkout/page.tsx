import { auth } from "@clerk/nextjs/server";

export default async function CheckoutPage() {
  await auth.protect();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <p className="mt-4">
        You are authenticated and can continue placing your Fresho order.
      </p>

      <div className="mt-8">
        <p>Payment method: Cash on Delivery</p>
      </div>
    </main>
  );
}