import Link from "next/link";
import { CallButton, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl font-bold">We can’t find that page</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        It may have moved when we updated our website. Go to the{" "}
        <Link href="/" className="font-bold text-blue underline underline-offset-4">
          home page
        </Link>{" "}
        or give us a call.
      </p>
      <div className="mt-6">
        <CallButton />
      </div>
    </Container>
  );
}
