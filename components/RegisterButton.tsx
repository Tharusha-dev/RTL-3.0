"use client";

import { toast } from "@/lib/fx";

export default function RegisterButton() {
  return (
    <a className="bt p" href="#roadmap" onClick={() => toast("Delegate registration opens soon. Dates will be shared on our channels")}>
      Registration opens soon
    </a>
  );
}
