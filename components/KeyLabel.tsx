"use client";
import type { Keys } from "@/app/utils/keyboardKeys";
import { Icon } from "@iconify/react";
import { memo } from "react";

// ── Function-key label ──────────────────────────────────────────────────
export const FnKeyLabel = memo(function FnKeyLabel({ k }: { k: Keys }) {
  const isDark = k.id === "f1" || k.id === "f2" || k.id === "f3";

  const f5: React.ReactNode = (
    <div className="relative shrink-0 w-8 h-6 bg-transparent">
      <div className="absolute top-2 left-3.5 w-2 h-1.5 rounded-[1.5px] border bg-[#C6C6C6] border-[#838383]" />
      <div className="absolute top-2.5 left-3 w-2 h-1.5 rounded-[1.5px] border bg-[#C6C6C6] border-[#838383]" />
    </div>
  );

  const f6: React.ReactNode = (
    <div className="shrink-0 w-[10px] h-[7px] border border-[#838383] rounded-[1.5px] flex flex-col justify-center items-center gap-[1px] px-[0.5px]  bg-transparent">
      <div className="w-full h-[0.5px] bg-[#838383] rounded-full" />
      <div className="w-full h-[0.5px] bg-[#838383] rounded-full" />
      <div className="w-full h-[0.5px] bg-[#838383] rounded-full" />
    </div>
  );

  const f11: React.ReactNode = (
    <div className="relative shrink-0 flex items-center justify-center bg-transparent">
      <Icon
        icon="material-symbols:volume-mute"
        width={10}
        height={10}
        color="#838383"
      />
      <span className="absolute text-[10px] leading-none text-[#838383] font-thin rotate-15 translate-x-px">
        /
      </span>
    </div>
  );
  return (
    <div className="relative flex flex-col justify-center items-center gap-1 font-gothic pointer-events-none bg-transparent select-none">
      {k.id === "f5" ? (
        f5
      ) : k.id === "f6" ? (
        f6
      ) : k.id === "f11" ? (
        f11
      ) : isDark || k.id === "delete" ? (
        <div
          className={`flex flex-row items-center justify-center bg-transparent ${k.id === "delete" ? "gap-[3px]" : ""}`}
        >
          {k.icon && (
            <Icon
              icon={k.icon}
              width={`${k.id === "delete" ? "6" : "8"}`}
              height={`${k.id === "delete" ? "6" : "8"}`}
              color={k.id === "delete" ? "#838383" : "#E9E9E9"}
            />
          )}
          {k.title && (
            <span
              className={`text-[6px] leading-none ${k.id === "delete" ? "text-[#838383]" : "text-[#E9E9E9]"} font-medium`}
            >
              {k.title}
            </span>
          )}
        </div>
      ) : k.icon ? (
        <Icon
          icon={k.icon}
          width={`${k.id === "delete" ? "4" : k.id === "f4" ? "10" : "9"}`}
          height={`${k.id === "delete" ? "4" : k.id === "f4" ? "10" : "9"}`}
          className="shrink-0"
          color="#838383"
        />
      ) : k.title ? (
        <span
          className={`text-[6px] leading-none ${isDark ? "text-[#E9E9E9]" : "text-[#838383]"}`}
        >
          {k.title}
        </span>
      ) : null}

      {k.subtitle && (
        <span
          className={`absolute ${k.id === "f5" ? "top-[15px] left-6" : "top-2"} ${k.id === "insert" ? "right-2.5" : k.id === "f10" || k.id === "f11" || k.id === "f12" ? "left-2" : "left-3"} text-[4px] leading-none ${isDark ? "text-[#E9E9E9]" : "text-[#838383]"}`}
        >
          {k.subtitle}
        </span>
      )}
      {k.icon2 && (
        <Icon
          icon={k.icon2}
          width={6}
          height={6}
          className="absolute top-1.5 left-2.5 shrink-0"
          color="#838383"
        />
      )}
    </div>
  );
});

// ── Main-row key label ──────────────────────────────────────────────────────
export const MainKeyLabel = memo(function MainKeyLabel({ k }: { k: Keys }) {
  if (
    ["ctrl-right", "start-alt-opt", "alt-cmd-left", "alt-cmd-right"].includes(
      k.id,
    )
  ) {
    return (
      <div className="relative flex flex-col justify-center items-center gap-[2.5px] font-gothic pointer-events-none bg-transparent">
        <span className="text-[6px] leading-none text-[#838383] font-medium">
          {k.title}
        </span>
        <div className="w-4 h-[0.5px] bg-[#A8A8A8]" />
        <div className="flex flex-row items-center justify-center gap-[1px] bg-transparent">
          <span className="text-[5px] leading-none text-[#A8A8A8]">
            {k.subtitle}
          </span>
          {(k.id === "alt-cmd-left" || k.id === "alt-cmd-right") && (
            <Icon
              icon={k.icon ?? ""}
              className="w-[4px] h-[4px] shrink-0"
              color="#A8A8A8"
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center font-medium font-gothic bg-transparent pointer-events-none p-1`}
    >
      {k.icon && k.id !== "tab" && (
        <Icon
          icon={k.icon}
          width={6}
          height={6}
          color="#838383"
          className="shrink-0"
        />
      )}
      {k.icon && k.id === "tab" && (
        <>
          <div className="absolute -bottom-[1px] left-[16px] w-[7px] h-[5px] rounded-[1.5px] border border-[#838383] border-b-[#C6C6C6]" />
          <div className="absolute -bottom-[1px] left-[20px] w-[3px] h-px border border-transparent border-b-[#838383]" />
          <Icon
            icon={k.icon}
            width={7}
            height={7}
            className="absolute -bottom-1 left-3.5  shrink-0"
            color="#838383"
          />
        </>
      )}
      {k.subtitle && (
        <span className="text-[6px] leading-none text-[#838383] mb-[2px]">
          {k.subtitle}
        </span>
      )}
      {k.title && (
        <span
          className={`text-[6px] leading-none text-[#838383] ${k.id === "tab" && "-ml-5"} ${k.id === "caps-lock" && "-ml-4.5"} ${k.id === "shift-left" && "-ml-[54px]"} ${k.id === "backspace" && "-mr-7"} ${k.id === "enter" && "-mr-9"} ${k.id === "shift-right" && "-mr-12"}`}
        >
          {k.title}
        </span>
      )}
    </div>
  );
});
