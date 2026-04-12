"use client";

import dynamic from "next/dynamic";

const KeyboardScene = dynamic(
  () => import("./KeyboardScene"),
  { ssr: false },
);

export default function SceneLoader() {
  return <KeyboardScene />;
}
