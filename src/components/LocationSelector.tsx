export const LocationSelector = () => {
  return (
    <div className="text-sm items-center bg-lime-300 box-border caret-transparent hidden shrink-0 h-8 justify-center leading-[25.2px] max-w-[165px] min-h-0 min-w-0 text-center w-full py-1 rounded-[90px] md:text-base md:flex md:leading-[28.8px] md:min-h-[auto] md:min-w-[auto]">
      <span className="text-teal-950 text-xs font-bold box-border caret-transparent inline tracking-[-0.24px] leading-[17px] min-h-0 min-w-0 mr-[5px] md:block md:min-h-[auto] md:min-w-[auto]">
        Deliver to
      </span>
      <select className="text-neutral-100 text-xs font-bold bg-lime-700 caret-transparent inline-block h-[25px] tracking-[-0.24px] leading-[17px] max-w-full min-h-0 min-w-0 text-start indent-[0.01px] w-[84px] border-neutral-200 px-2.5 rounded-[13px] font-open_sans md:block md:min-h-[auto] md:min-w-[auto]">
        <option
          value="kh"
          className="text-black font-normal items-center bg-white box-border caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
        >
          Karachi
        </option>
        <option
          value="na"
          className="text-black font-normal items-center bg-white box-border caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
        >
          Nationwide{" "}
        </option>
      </select>
    </div>
  );
};
