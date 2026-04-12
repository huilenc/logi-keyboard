export function LogoBluetooth() {
  return (
    <>
      <div className="flex-none h-3 mb-5 flex justify-center items-center text-[#DFDFDF] text-2xl font-sofia font-semibold leading-none">
        logi
      </div>

      <div className="flex absolute mt-3 flex-row items-center gap-[45px] ml-22">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={`w-2 h-1 rounded-2xl ${i === 0 ? "bg-[#52b97a]" : "bg-[#d1d7e1]"}`}
          />
        ))}
      </div>
    </>
  );
}
