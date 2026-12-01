import Link from "next/link";

export default function RegisterButton() {
  return (
    <Link className="bt p" href="/register">
      Register now
      <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </Link>
  );
}
