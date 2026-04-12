 "use client";

import {
  arrowKeys,
  firstRowKeys,
  fourRowsKeys,
  lastRowKeys,
} from "@/app/utils/keyboardKeys";
import { Icon } from "@iconify/react";

const ICONS = Array.from(
  new Set(
    [...firstRowKeys, ...fourRowsKeys, ...lastRowKeys, ...arrowKeys]
      .flatMap((key) => [key.icon, key.icon2])
      .filter((icon): icon is string => Boolean(icon)),
  ),
);

export function IconPreload() {
  return (
    <div style={{ display: "none" }} aria-hidden>
      {ICONS.map((icon) => (
        <Icon key={icon} icon={icon} />
      ))}
    </div>
  );
}
