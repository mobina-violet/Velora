
import Link from "next/link";

import {
  ShieldAlert,
  ArrowLeft,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export default function AuthErrorPage() {
  return (
    <main className="
      flex min-h-dvh items-center
      justify-center bg-ivory px-6
    ">
      <div className="
        w-full max-w-md rounded-[32px]
        border border-border bg-white
        p-10 text-center shadow-xl
      ">
        <div className="
          mx-auto mb-6 flex size-16
          items-center justify-center
          rounded-2xl bg-blush text-burgundy
        ">
          <ShieldAlert size={30} />
        </div>

        <h1 className="
          font-display text-4xl text-wine
        ">
          Something went wrong.
        </h1>

        <p className="
          mt-4 text-sm leading-relaxed text-muted
        ">
          We could not complete your authentication.
          Please try signing in again.
        </p>

        <Link
          href="/login"
          className={buttonVariants({
            size: "lg",
            className: "mt-7 w-full",
          })}
        >
          <ArrowLeft size={17} />
          Back to sign in
        </Link>
      </div>
    </main>
  );
}
