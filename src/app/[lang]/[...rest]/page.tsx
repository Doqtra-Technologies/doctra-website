import { notFound } from "next/navigation";

/** Sends unknown addresses to not-found.tsx, so they keep the navigation and footer. */
export default function UnknownPage() {
  notFound();
}
