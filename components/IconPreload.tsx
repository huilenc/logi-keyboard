import { Icon } from "@iconify/react";

const ICONS = [
  "tabler:bluetooth",
  "majesticons:home-simple-line",
  "tabler:rectangle",
  "tabler:arrow-back-up",
  "ion:ios-rewind",
  "lets-icons:stop-and-play-fill",
  "ion:ios-fastforward",
  "material-symbols:volume-mute",
  "ic:baseline-volume-down",
  "ic:sharp-volume-up",
  "ion:ios-world-outline",
  "f7:delete-right-fill",
  "octicon:device-camera-24",
  "f7:command",
  "bx:bxs-up-arrow",
  "bx:bxs-left-arrow",
  "bx:bxs-down-arrow",
  "bx:bxs-right-arrow",
];

export function IconPreload() {
  return (
    <div style={{ display: "none" }} aria-hidden>
      {ICONS.map((icon) => (
        <Icon key={icon} icon={icon} />
      ))}
    </div>
  );
}
