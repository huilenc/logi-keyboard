"use client";

import { FunctionKeys } from "./FunctionKeys";
import { LogoBluetooth } from "./LogoBluetooth";
import { RowKeys } from "./RowKeys";

export const Body = () => (
  <div className="flex-1 flex justify-center items-center bg-gray-300 h-full">
    <div className="w-[65vw] h-[50vh] bg-[#FCFBFC] rounded-2xl shadow-[4px_4px_0_0_rgba(248,248,248,0.4)] flex flex-col pt-2 px-2 pb-5 gap-[3px]">
      <LogoBluetooth />

      <FunctionKeys />

      <RowKeys />
    </div>
  </div>
);
