
"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import {
  Input,
  type InputProps,
} from "@/components/ui/input";

export function PasswordInput({
  className,
  ...props
}: InputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className={`pr-12 ${className ?? ""}`}
      />

      <button
        type="button"
        aria-label={
          visible ? "Hide password" : "Show password"
        }
        onClick={() =>
          setVisible((previous) => !previous)
        }
        className="
          absolute right-2 top-1/2
          flex size-9 -translate-y-1/2
          items-center justify-center
          rounded-lg text-muted
          transition-colors hover:bg-blush
          hover:text-burgundy
        "
      >
        {visible ? (
          <EyeOff size={18} aria-hidden="true" />
        ) : (
          <Eye size={18} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
