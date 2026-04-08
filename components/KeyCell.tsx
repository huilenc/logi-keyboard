import { KEY_FLEX, labelSize } from "@/app/utils/keyFunc";
import { Keys } from "@/app/utils/keyboardKeys";
import { Icon } from "@iconify/react";

export function KeyCell({ k }: { k: Keys }) {
  const flexClass = KEY_FLEX[k.id] ?? "flex-1";

  if (k.id === "ctrl-right" || k.id === "start-alt-opt") {
    return (
      <div
        className={`${flexClass} h-11 shadow-[1.2px_1.2px_1.2px_1.2px_rgba(78,77,78,1)] rounded-full mt-2 font-gothic`}
      >
        <div className="h-full bg-[#f9f9f9] rounded-full shadow-[2px_2px_2px_0_rgba(249,247,247,1)] flex flex-col justify-center items-center gap-[3px] px-1 overflow-hidden">
          <span className="text-[9px] leading-none text-[#A8A8A8] font-medium">
            {k.title}
          </span>
          <div className="w-3/5 h-px bg-[#D0D0D0]" />
          <span className="text-[9px] leading-none text-[#D0D0D0]">
            {k.subtitle}
          </span>
        </div>
      </div>
    );
  }

  if (k.id === "alt-cmd-left" || k.id === "alt-cmd-right") {
    return (
      <div
        className={`${flexClass} h-11 shadow-[1.2px_1.2px_1.2px_1.2px_rgba(78,77,78,1)] rounded-full mt-2 font-gothic`}
      >
        <div className="relative h-full bg-[#f9f9f9] rounded-full shadow-[2px_2px_2px_0_rgba(249,247,247,1)] flex flex-col justify-center items-center gap-[2px] px-1 overflow-hidden">
          <span className="text-[10px] leading-none text-[#A8A8A8] font-medium">
            {k.title}
          </span>
          <div className="w-3/5 h-px bg-[#D0D0D0]" />
          <div className="flex flex-row items-center justify-center gap-1">
            <span className="text-[9px] leading-none text-[#D0D0D0]">
              {k.subtitle}
            </span>
            {k.icon && (
              <Icon
                icon={k.icon}
                className="w-[7px] h-[7px] shrink-0"
                color="#D0D0D0"
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  const textAlign =
    k.id === "backspace" || k.id === "enter" || k.id === "shift-right"
      ? "items-end"
      : k.id === "shift-left" || k.id === "tab" || k.id === "caps-lock"
        ? "items-start"
        : "items-center";
  const margin =
    k.id === "backspace" || k.id === "enter" || k.id === "shift-right"
      ? "mr-2"
      : k.id === "shift-left" || k.id === "tab" || k.id === "caps-lock"
        ? "ml-2"
        : "mx-auto";
  const isDark = k.id === "f1" || k.id === "f2" || k.id === "f3";

  return (
    <div
      className={`${flexClass} h-11 shadow-[1.2px_1.2px_1.2px_1.2px_rgba(78,77,78,1)] rounded-full mt-2 font-gothic`}
    >
      <div
        className={`relative h-full bg-[#f9f9f9] font-medium rounded-full shadow-[2px_2px_2px_0_rgba(249,247,247,1)] flex flex-col ${textAlign} justify-center ${k.id === "backtick-tilde" ? "gap-2" : "gap-1"} px-1 overflow-hidden`}
      >
        {k.icon && k.id !== "tab" && (
          <Icon
            icon={k.icon}
            width={10}
            height={10}
            color={isDark ? "#E9E9E9" : "#A8A8A8"}
            className="shrink-0"
          />
        )}
        {k.icon && k.id === "tab" && (
          <>
            <div className="absolute bottom-3 right-2.5 w-[10px] h-[6px] rounded-[1.5px] border-[1.5px] border-[#a8a8a8] border-b-[#f9f9f9]" />
            <div className="absolute bottom-3 right-2.5 w-[3px] h-px border border-[#a8a8a8] border-b-[#a8a8a8]" />
            <Icon
              icon={k.icon}
              className="absolute bottom-1.5 right-3 w-3 h-3 shrink-0"
              color="#A8A8A8"
            />
          </>
        )}
        {k.subtitle && (
          <span className={`text-[10px] leading-none text-[#A8A8A8] ${margin}`}>
            {k.subtitle}
          </span>
        )}
        {k.title && (
          <span
            className={`leading-none text-[#A8A8A8] font-medium ${labelSize(k.title)} ${margin} ${k.id === "minus-underscore" ? "-translate-y-1.5 translate-x-[1px]" : ""}`}
          >
            {k.title}
          </span>
        )}
      </div>
    </div>
  );
}
