export const LocationModal = () => {
  return (
    <div className="fixed text-sm bg-zinc-100 shadow-[rgba(0,0,0,0.3)_1px_1px_20px_10px] box-border caret-transparent hidden leading-[25.2px] w-[calc(100%_-_24px)] z-[999] p-5 rounded-[15px] left-2/4 top-2/4 md:text-base md:leading-[28.8px]">
      <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
        <a
          href="javascript://;"
          className="absolute text-sm items-center box-border caret-transparent flex h-6 justify-center leading-[25.2px] w-6 border border-stone-300 rounded-[50%] border-solid right-0.5 top-0.5 md:text-base md:leading-[28.8px] hover:text-green-600"
        >
          <i className="text-sm font-black box-border caret-transparent block leading-[14px] px-0.5 font-font_awesome_5_free md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free before:md:text-base before:md:leading-4"></i>
        </a>
        <h3 className="text-[22px] font-semibold box-border caret-transparent clear-both leading-[31px] mb-[15px]">
          Change Delivery Location
        </h3>
        <div className="text-sm items-center border-b-gray-900 border-l-gray-900 border-r-gray-900 border-t-zinc-300 box-border caret-transparent gap-x-2.5 flex justify-between leading-[25.2px] gap-y-2.5 pt-2.5 border-t md:text-base md:leading-[28.8px]">
          <h6 className="text-xs font-bold box-border caret-transparent clear-both shrink-0 leading-[15.6px]">
            Shipping to:{" "}
          </h6>
          <select className="text-black text-sm bg-transparent bg-[url('https://ontest1.myshopify.com/services/assets/120552259644/editor_asset/ico-select.svg')] bg-no-repeat caret-transparent block leading-[25.2px] max-w-full text-start indent-[0.01px] w-full border-zinc-300 bg-[position:calc(100%_-_10px)_50%] px-2.5 py-[5px] rounded-[9px] font-open_sans md:text-base md:leading-[28.8px]">
            <option
              value="khi"
              className="text-sm items-center bg-white box-border caret-transparent gap-x-[7px] leading-[25.2px] min-h-6 min-w-6 gap-y-[7px] md:text-base md:gap-x-2 md:leading-[28.8px] md:gap-y-2"
            >
              Karachi
            </option>
            <option
              value="nw"
              className="text-sm items-center bg-white box-border caret-transparent gap-x-[7px] leading-[25.2px] min-h-6 min-w-6 gap-y-[7px] md:text-base md:gap-x-2 md:leading-[28.8px] md:gap-y-2"
            >
              Nationwide
            </option>
          </select>
          <button className="text-black text-sm items-center bg-transparent caret-transparent flex shrink-0 justify-between leading-[25.2px] min-w-[110px] text-center border border-zinc-300 px-2.5 py-[5px] rounded-[9px] border-solid font-open_sans md:text-base md:leading-[28.8px]">
            Confirm{" "}
            <i className="text-sm font-black box-border caret-transparent block leading-[14px] font-font_awesome_5_free md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-black before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free before:md:text-base before:md:leading-4"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
