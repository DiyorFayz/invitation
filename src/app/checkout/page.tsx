import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] text-sm text-stone-500">
          To‘lov sahifasi yuklanmoqda...
        </div>
      }
    >
      <CheckoutClient />
    </Suspense>
  );
}
