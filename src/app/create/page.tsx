import { Suspense } from "react";
import { InvitationBuilder } from "@/components/builder/InvitationBuilder";

export default function CreatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] text-sm text-stone-500">
          Konstruktor yuklanmoqda...
        </div>
      }
    >
      <InvitationBuilder />
    </Suspense>
  );
}
