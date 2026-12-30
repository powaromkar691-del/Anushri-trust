"use client";

import dynamic from "next/dynamic";

const BrandScene = dynamic(() => import("./brand-scene"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="scene-loading" />
});

export default function BrandSceneLoader() {
  return <BrandScene />;
}