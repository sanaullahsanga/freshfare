export const MobileSearch = () => {
  return (
    <div className="relative text-sm box-border caret-transparent leading-[25.2px] mb-2.5 md:text-base md:leading-[28.8px] md:mb-[30px]">
      <div className="relative text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
        <form
          role="search"
          className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]"
        >
          <input
            type="search"
            name="q"
            value=""
            role="combobox"
            placeholder="Search our store"
            className="text-sm box-border caret-transparent h-[45px] leading-[25.2px] max-w-full -outline-offset-2 text-start w-full border-slate-200 pl-5 pr-10 py-2 border-solid font-open_sans md:text-base md:h-[65px] md:leading-[28.8px]"
          />
          <button
            type="submit"
            className="absolute text-neutral-800 text-sm font-bold bg-transparent caret-transparent block h-full leading-[21px] text-center text-nowrap translate-y-[-50.0%] align-middle z-[1] border mr-0 px-[15px] py-0 border-solid border-transparent right-0 top-2/4 font-icomoon md:text-base md:leading-6 md:mr-[15px] after:accent-auto after:box-border after:caret-transparent after:text-neutral-800 after:block after:text-sm after:not-italic after:normal-nums after:font-bold after:tracking-[normal] after:leading-[21px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:normal-case after:text-nowrap after:visible after:z-[-1] after:border-separate after:font-icomoon after:md:text-base after:md:leading-6"
          >
            <span className="text-sm box-border caret-transparent leading-[21px] text-nowrap md:text-base md:leading-6">
              <i className="text-sm font-normal box-border caret-transparent leading-[14px] text-nowrap md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-neutral-800 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-icomoon before:md:text-base before:md:leading-4"></i>
            </span>
          </button>
          <input
            name="options[prefix]"
            type="hidden"
            value="last"
            className="text-black text-sm bg-transparent box-border caret-transparent hidden leading-[25.2px] max-w-full text-start border border-neutral-200 px-2.5 py-2 border-solid font-open_sans md:text-base md:leading-[28.8px]"
          />
          <div className="absolute text-sm bg-white box-border caret-transparent leading-[25.2px] w-full z-[11] left-0 top-[60px] md:text-base md:leading-[28.8px] md:left-auto md:top-auto"></div>
        </form>
      </div>
    </div>
  );
};
