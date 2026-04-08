export const ArrowTile = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="shadow-[1.2px_1.2px_1.2px_1.2px_rgba(78,77,78,1)] rounded-full w-9 h-5">
      <div className="h-full bg-[#f9f9f9] rounded-xl shadow-[2px_2px_2px_0_rgba(249,247,247,1)] flex justify-center items-center">
        {children}
      </div>
    </div>
  );
};
