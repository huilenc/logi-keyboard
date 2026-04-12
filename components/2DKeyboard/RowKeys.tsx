import { arrowKeys, lastRowKeys } from "@/app/utils/keyboardKeys";
import {
  asdfRowKeys,
  numberRowKeys,
  qwertyRowKeys,
  zxcvRowKeys,
} from "@/app/utils/keyLayout3d";
import { Icon } from "@iconify/react";
import { ArrowTile } from "./ArrowTile";

import { KeyCell } from "./KeyCell";

export function RowKeys() {
  return (
    <>
      <div className="flex-1 flex flex-row gap-2 mx-4">
        {numberRowKeys.map((k) => (
          <KeyCell key={k.id} k={k} />
        ))}
      </div>
      <div className="flex-1 flex flex-row gap-2 mx-4">
        {qwertyRowKeys.map((k) => (
          <KeyCell key={k.id} k={k} />
        ))}
      </div>
      <div className="flex-1 flex flex-row gap-2 mx-4">
        {asdfRowKeys.map((k) => (
          <KeyCell key={k.id} k={k} />
        ))}
      </div>
      <div className="flex-1 flex flex-row gap-2 mx-4">
        {zxcvRowKeys.map((k) => (
          <KeyCell key={k.id} k={k} />
        ))}
      </div>
      <div className="flex-1 flex flex-row gap-2 mx-4">
        {lastRowKeys.map((k) => (
          <KeyCell key={k.id} k={k} />
        ))}

        {/* Arrow cluster: up centred above down, left/down/right in bottom row */}
        <div className="flex-[1.5] h-full flex flex-col -mt-1">
          <div className="flex-1 flex flex-row gap-1 mx-4">
            <div className="flex-1" />
            <div className="h-5 w-9 mt-2.5">
              <ArrowTile>
                <Icon
                  icon={arrowKeys[0].icon ?? ""}
                  className="w-[10px] h-[10px]"
                  color="#a8a8a8"
                />
              </ArrowTile>
            </div>
            <div className="flex-1" />
          </div>
          <div className="flex flex-row gap-2">
            {arrowKeys.map((k, i) => {
              if (i === 0) return null;

              return (
                <div key={k.id} className="w-9 h-5">
                  <ArrowTile>
                    <Icon
                      icon={arrowKeys[i].icon ?? ""}
                      className="w-[10px] h-[10px]"
                      color="#a8a8a8"
                    />
                  </ArrowTile>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
