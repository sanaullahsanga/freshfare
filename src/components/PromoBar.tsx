export const PromoBar = () => {
  return (
    <div className="fixed text-sm items-center bg-zinc-800 shadow-[rgba(103,103,103,0.5)_0px_-1px_10px_1px] box-border caret-transparent hidden h-full justify-center leading-[25.2px] max-h-[55px] w-full z-[11] overflow-hidden bottom-[90px] md:text-base md:leading-[28.8px] md:max-h-[76px] md:bottom-0">
      <div className="text-sm items-center box-border caret-transparent gap-x-[5px] flex justify-center leading-[25.2px] gap-y-[5px] px-2.5 md:text-base md:gap-x-[30px] md:leading-[28.8px] md:gap-y-[30px] md:px-0">
        <h6 className="text-white text-base font-bold box-border caret-transparent clear-both leading-[20.8px] md:text-[22px] md:leading-[28.6px]">
          New Customers: Get{" "}
          <span className="text-base border-b-green-600 box-border caret-transparent leading-[20.8px] border-t-white border-b-[3px] border-x-white md:text-[22px] md:leading-[28.6px]">
            10% off
          </span>
          on your first order.
        </h6>
        <button className="text-white text-sm font-bold bg-green-600 caret-transparent block shrink-0 leading-[25.2px] text-center px-2.5 py-2 rounded-[35px] font-open_sans md:text-base md:shrink md:leading-[28.8px] md:px-[35px] md:py-[5px]">
          Redeem Offer
        </button>
        <button className="text-white text-base bg-transparent caret-transparent block leading-[28.8px] mt-[-15px] text-center p-0 font-open_sans">
          <i className="font-black box-border caret-transparent inline-block leading-4 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-white before:text-base before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-4 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
        </button>
      </div>
    </div>
  );
};
