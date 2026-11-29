"use client";

import { toast } from "@/lib/fx";

export default function RegisterButton() {
  return (
    <a className="bt o" href="#roadmap" onClick={() => toast("Delegate registration opens soon — stay tuned!")}>
      Register · coming soon
    </a>
  );
}
