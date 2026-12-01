import { notFound } from "next/navigation";

// The [lang] layout sets dynamicParams = false; allow any path here so unknown
// URLs under /en or /es reach notFound() and render the localized 404 page
// (the proxy already guarantees the [lang] segment is a valid locale).
export const dynamicParams = true;

export default function CatchAll() {
  notFound();
}
