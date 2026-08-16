import "server-only";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/firebase-admin";

export async function createOrUpdateCustomer() {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  const customerRef = db.collection("customers").doc(user.id);

  const customerData = {
    clerkUserId: user.id,
    name: [user.firstName, user.lastName].filter(Boolean).join(" "),
    email: user.emailAddresses[0]?.emailAddress ?? "",
    updatedAt: new Date(),
  };

  const existingCustomer = await customerRef.get();

  if (!existingCustomer.exists) {
    await customerRef.set({
      ...customerData,
      phone: "",
      address: "",
      area: "",
      createdAt: new Date(),
    });
  } else {
    await customerRef.update(customerData);
  }

  return {
    id: user.id,
    ...customerData,
  };
}