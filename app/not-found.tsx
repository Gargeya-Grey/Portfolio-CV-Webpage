import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <Logo size={56} alt="" />
      <h1>Page not found.</h1>
      <p>The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/">Return to the CV</Link>
    </main>
  );
}
