import Gallery from "@/components/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/gallery", "Picture gallery | Anushri Charitable Trust, Shahuwadi", "The gallery of Anushri Charitable Trust, Shahuwadi. Photographs of the Academy, the school and community work are added once the Trust has approved them.");

export default function GalleryPage() {
  return <Gallery />;
}
