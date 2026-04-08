export type Keys = {
  id: string;
  title?: string;
  icon?: string;
  icon2?: string;
  subtitle?: string;
};

export const firstRowKeys: Keys[] = [
  {
    id: "esc",
    title: "esc",
  },
  {
    id: "f1",
    title: "1",
    icon: "tabler:bluetooth",
    subtitle: "F1",
  },
  {
    id: "f2",
    title: "2",
    icon: "tabler:bluetooth",
    subtitle: "F2",
  },
  {
    id: "f3",
    title: "3",
    icon: "tabler:bluetooth",
    subtitle: "F3",
  },
  {
    id: "f4",
    subtitle: "F4",
    icon: "majesticons:home-simple-line",
  },
  {
    id: "f5",
    subtitle: "F5",
    icon: "tabler:rectangle",
  },
  {
    id: "f6",
    subtitle: "F6",
    icon: "settings",
  },
  {
    id: "f7",
    subtitle: "F7",
    icon: "tabler:arrow-back-up",
  },
  {
    id: "f8",
    subtitle: "F8",
    icon: "ion:ios-rewind",
  },
  {
    id: "f9",
    subtitle: "F9",
    icon: "lets-icons:stop-and-play-fill",
  },
  {
    id: "f10",
    subtitle: "F10",
    icon: "ion:ios-fastforward",
  },
  {
    id: "f11",
    subtitle: "F11",
    icon: "material-symbols:volume-mute",
  },
  {
    id: "f12",
    subtitle: "F12",
    icon: "ic:baseline-volume-down",
  },
  {
    id: "insert",
    subtitle: "ins",
    icon: "ic:sharp-volume-up",
    icon2: "ion:ios-world-outline",
  },
  {
    id: "delete",
    icon: "f7:delete-right-fill",
    title: "del",
  },
];

export const fourRowsKeys: Keys[] = [
  {
    id: "backtick-tilde",
    title: "`",
    subtitle: "~",
  },
  {
    id: "1-exclamation mark",
    title: "1",
    subtitle: "!",
  },
  {
    id: "2-at sign",
    title: "2",
    subtitle: "@",
  },
  {
    id: "3-hash",
    title: "3",
    subtitle: "#",
  },
  {
    id: "4-dollar sign",
    title: "4",
    subtitle: "$",
  },
  {
    id: "5-percent sign",
    title: "5",
    subtitle: "%",
  },
  {
    id: "6-caret",
    title: "6",
    subtitle: "^",
  },
  {
    id: "7-ampersand",
    title: "7",
    subtitle: "&",
  },
  {
    id: "8-asterisk",
    title: "8",
    subtitle: "*",
  },
  {
    id: "9-left parenthesis",
    title: "9",
    subtitle: "(",
  },
  {
    id: "0-right parenthesis",
    title: "0",
    subtitle: ")",
  },
  {
    id: "minus-underscore",
    title: "_",
    subtitle: "—",
  },
  {
    id: "plus-equal sign",
    title: "=",
    subtitle: "+",
  },
  {
    id: "backspace",
    title: "back",
  },
  {
    id: "tab",
    title: "tab",
    icon: "octicon:device-camera-24",
  },
  {
    id: "q",
    title: "Q",
  },
  {
    id: "w",
    title: "W",
  },
  {
    id: "e",
    title: "E",
  },
  {
    id: "r",
    title: "R",
  },
  {
    id: "t",
    title: "T",
  },
  {
    id: "y",
    title: "Y",
  },
  {
    id: "u",
    title: "U",
  },
  {
    id: "i",
    title: "I",
  },
  {
    id: "o",
    title: "O",
  },
  {
    id: "p",
    title: "P",
  },
  {
    id: "left bracket",
    title: "{",
    subtitle: "[",
  },
  {
    id: "right bracket",
    title: "}",
    subtitle: "]",
  },
  {
    id: "backslash-vertical-bar",
    title: "\\",
    subtitle: "|",
  },
  {
    id: "caps-lock",
    title: "caps lock",
  },
  {
    id: "a",
    title: "A",
  },
  {
    id: "s",
    title: "S",
  },
  {
    id: "d",
    title: "D",
  },
  {
    id: "f",
    title: "F",
  },
  {
    id: "g",
    title: "G",
  },
  {
    id: "h",
    title: "H",
  },
  {
    id: "j",
    title: "J",
  },
  {
    id: "k",
    title: "K",
  },
  {
    id: "l",
    title: "L",
  },
  {
    id: "colon-semicolon",
    title: ";",
    subtitle: ":",
  },
  {
    id: "quote-double-quote",
    title: "'",
    subtitle: '"',
  },
  {
    id: "enter",
    title: "enter",
  },
  {
    id: "shift-left",
    title: "shift",
  },
  {
    id: "z",
    title: "Z",
  },
  {
    id: "x",
    title: "X",
  },
  {
    id: "c",
    title: "C",
  },
  {
    id: "v",
    title: "V",
  },
  {
    id: "b",
    title: "B",
  },
  {
    id: "n",
    title: "N",
  },
  {
    id: "m",
    title: "M",
  },
  {
    id: "comma-less-than-sign",
    title: ",",
    subtitle: "<",
  },
  {
    id: "period-greater-than-sign",
    title: ".",
    subtitle: ">",
  },
  {
    id: "slash-question-mark",
    title: "/",
    subtitle: "?",
  },
  {
    id: "shift-right",
    title: "shift",
  },
];

export const lastRowKeys: Keys[] = [
  {
    id: "ctrl-left",
    title: "ctrl",
  },
  {
    id: "fn",
    title: "fn",
  },
  {
    id: "start-alt-opt",
    title: "start",
    subtitle: "alt opt",
  },
  {
    id: "alt-cmd-left",
    title: "alt",
    subtitle: "cmd",
    icon: "f7:command",
  },
  {
    id: "space",
  },
  {
    id: "alt-cmd-right",
    title: "alt",
    subtitle: "cmd",
    icon: "f7:command",
  },
  {
    id: "ctrl-right",
    title: "ctrl",
    subtitle: "alt opt",
  },
];

export const arrowKeys: Keys[] = [
  {
    id: "up-arrow",
    title: "up",
    icon: "bx:bxs-up-arrow",
  },
  {
    id: "left-arrow",
    title: "left",
    icon: "bx:bxs-left-arrow",
  },
  {
    id: "down-arrow",
    title: "down",
    icon: "bx:bxs-down-arrow",
  },
  {
    id: "right-arrow",
    title: "right",
    icon: "bx:bxs-right-arrow",
  },
];
