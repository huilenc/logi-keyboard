import { firstRowKeys } from "@/app/utils/keyboardKeys";
import { Icon } from "@iconify/react";

export function FunctionKeys() {
  return (
    <div className="flex-none mx-4 flex flex-row gap-2 font-gothic">
      {firstRowKeys.map((k) => {
        const isDark = k.id === "f1" || k.id === "f2" || k.id === "f3";
        return (
          <div
            key={k.id}
            className="flex-1 rounded-xl shadow-[1.2px_1.2px_1.2px_1.2px_rgba(78,77,78,1)]"
          >
            <div
              className={`relative h-6 flex flex-col justify-center items-center p-1 rounded-2xl ${
                isDark
                  ? "bg-[#A4A4A4] shadow-[2px_2px_2px_0_rgba(131,131,131,1)]"
                  : "bg-[#f9f9f9] shadow-[2px_2px_2px_0_rgba(249,247,247,1)]"
              }`}
            >
              {k.id === "f5" ? (
                <div className="relative shrink-0 w-[14px] h-[11px]">
                  <div className="absolute top-[1.5px] right-[2px] w-[10px] h-[6px] rounded-[1.5px] border-[1.5px] border-[#a8a8a8]" />
                  <div className="absolute bottom-[0.6px] left-0 w-[10px] h-[6px] rounded-[1.5px] border-[1.5px] border-[#a8a8a8] bg-[#f9f9f9]" />
                </div>
              ) : k.id === "f6" ? (
                <div className="shrink-0 w-[13px] h-[10px] border border-[#a8a8a8] rounded-[1.5px] flex flex-col justify-center items-center gap-[1.5px] px-[2px]">
                  <div className="w-full h-px bg-[#a8a8a8] rounded-full" />
                  <div className="w-full h-px bg-[#a8a8a8] rounded-full" />
                  <div className="w-full h-px bg-[#a8a8a8] rounded-full" />
                </div>
              ) : k.id === "f11" ? (
                <div className="relative shrink-0 flex items-center justify-center w-[14px] h-[14px]">
                  <Icon
                    icon="material-symbols:volume-mute"
                    className="w-[14px] h-[14px]"
                    color="#a8a8a8"
                  />
                  <span className="absolute text-[13px] leading-none text-[#a8a8a8] font-thin rotate-15 translate-x-px">
                    /
                  </span>
                </div>
              ) : isDark || k.id === "delete" ? (
                <div
                  className={`flex flex-row items-center justify-center ${k.id === "delete" && "gap-1"}`}
                >
                  {k.icon && (
                    <Icon
                      icon={k.icon}
                      className="w-[10px] h-[10px] shrink-0"
                      color={k.id === "delete" ? "#a8a8a8" : "#E9E9E9"}
                    />
                  )}
                  {k.title && (
                    <span
                      className={`text-[9.5px] leading-none ${k.id === "delete" ? "text-[#a8a8a8]" : "text-[#E9E9E9]"} font-medium`}
                    >
                      {k.title}
                    </span>
                  )}
                </div>
              ) : k.icon ? (
                <Icon
                  icon={k.icon}
                  className={`${k.id === "delete" ? "w-[10px] h-[10px]" : "w-[14px] h-[14px]"} shrink-0`}
                  color="#a8a8a8"
                />
              ) : k.title ? (
                <span
                  className={`text-[10px] leading-none ${isDark ? "text-[#E9E9E9]" : "text-[#a8a8a8]"}`}
                >
                  {k.title}
                </span>
              ) : null}

              {/* subtitle — always pinned to the same bottom-right position, except insert */}
              {k.subtitle && (
                <span
                  className={`absolute bottom-[2px] ${k.id === "insert" ? "left-[12px]" : "right-[9px]"} text-[6px] font-medium leading-none ${isDark ? "text-[#E9E9E9]" : "text-[#a8a8a8]"}`}
                >
                  {k.subtitle}
                </span>
              )}

              {k.id === "insert" && k.icon && (
                <Icon
                  icon={k.icon2 ?? ""}
                  className="absolute bottom-[2px] right-[6px] text-[9px] font-medium leading-none"
                  color="#A8A8A8"
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
