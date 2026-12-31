import Image from "next/image";
import { pictures } from "@/lib/site-content";

/** One picture seen through a row of arches. The arches hold still while the view drifts behind them. */
export default function Colonnade({ priority = false }: { priority?: boolean }) {
  return (
    <div className="colonnade">
      <div className="colonnade-mask">
        <Image src={pictures.wide.src} width={pictures.wide.width} height={pictures.wide.height} alt={pictures.wide.alt} sizes="110vw" preload={priority} data-drift="" />
      </div>
    </div>
  );
}
