import { fourRowsKeys } from "./keyboardKeys";

// ── Slice fourRowsKeys into individual rows ───────────────────────────────────
export const numberRowKeys = fourRowsKeys.slice(0, 14); // ` 1 2 3 4 5 6 7 8 9 0 - = back
export const qwertyRowKeys = fourRowsKeys.slice(14, 28); // tab Q W E R T Y U I O P [ ] \
export const asdfRowKeys = fourRowsKeys.slice(28, 41); // caps A S D F G H J K L ; ' enter
export const zxcvRowKeys = fourRowsKeys.slice(41, 53); // shift Z X C V B N M , . / shift

// ── Flex-grow overrides for wider keys ───────────────────────────────────────
export const KEY_FLEX: Record<string, string> = {
  backspace: "flex-[1.75]",
  tab: "flex-[1.5]",
  "caps-lock": "flex-[1.7]",
  enter: "flex-[2.10]",
  "shift-left": "flex-[2.25]",
  "shift-right": "flex-[2.3]",
  space: "flex-[6]",
};

// ── Font size scaled by label length ─────────────────────────────────────────
export function labelSize(text: string): string {
  if (text.length === 1) return "text-xs";
  return "text-[10px]";
}
