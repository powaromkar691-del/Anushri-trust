import Gallery from "@/components/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/gallery", "Gallery", "Pictures from Anushri Charitable Trust. Photographs of the Academy, the school and community work will be added as they are approved.");

export default function GalleryPage() {
  return (
    <section className="wrap gallery-page">
      <h1>Gallery</h1>
      <Gallery />
    </section>
  );
}
