export const DesktopSearch = () => {
  return (
    <div className="static text-sm box-border caret-transparent hidden basis-0 grow leading-[25.2px] max-w-full min-h-0 min-w-0 w-full pl-0 pr-[5px] md:relative md:text-base md:block md:leading-[28.8px] md:min-h-[auto] md:min-w-[auto] md:px-[15px]">
      <div className="text-sm box-border caret-transparent flex justify-between leading-[25.2px] md:text-base md:leading-[28.8px]">
        <div className="text-sm box-border caret-transparent leading-[25.2px] min-h-0 min-w-[280px] md:text-base md:leading-[28.8px] md:min-h-[auto] md:min-w-[500px]">
          <div className="relative text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
            <form
              role="search"
              className="relative text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]"
            >
              <input
                type="search"
                name="q"
                value=""
                role="combobox"
                placeholder="Search our store"
                className="text-base shadow-[rgba(32,33,36,0.28)_0px_1px_6px_0px] box-border caret-transparent h-[45px] leading-[28.8px] max-w-full -outline-offset-2 text-start w-full pl-5 pr-[50px] py-2 rounded-[50px] font-open_sans"
              />
              <button
                type="submit"
                className="absolute text-black text-sm bg-transparent caret-transparent block h-[45px] leading-[25.2px] text-center px-[15px] py-0 right-0 top-0 font-open_sans md:text-base md:leading-[28.8px]"
              >
                <span className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                  <i className="text-sm box-border caret-transparent leading-[14px] font-icomoon md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-black before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-icomoon before:md:text-base before:md:leading-4"></i>
                </span>
              </button>
              <input
                name="options[prefix]"
                type="hidden"
                value="last"
                className="text-black text-sm bg-transparent shadow-[rgba(32,33,36,0.28)_0px_1px_6px_0px] box-border caret-transparent hidden h-[45px] leading-[25.2px] max-w-full text-start pl-5 pr-[50px] py-2 rounded-[50px] font-open_sans md:text-base md:leading-[28.8px]"
              />
              <div className="absolute text-sm bg-white box-border caret-transparent leading-[25.2px] w-full z-[11] left-0 top-[60px] md:text-base md:leading-[28.8px] md:left-auto md:top-auto"></div>
              <div className="absolute text-sm bg-white shadow-[rgba(0,0,0,0.2)_0px_0px_10px_0px] box-border caret-transparent hidden leading-[25.2px] z-10 p-[15px] rounded-[10px] inset-x-0 md:text-base md:leading-[28.8px]">
                <div className="text-sm box-border caret-transparent hidden leading-[25.2px] pb-2.5 md:text-base md:leading-[28.8px]">
                  <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] md:text-base md:leading-[28.8px]">
                    <h5 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] pb-[5px]">
                      Search History
                    </h5>
                    <button
                      type="button"
                      className="absolute text-black text-xs bg-transparent caret-transparent block h-[45px] leading-[21.6px] text-center px-2 py-1 right-0 top-0 font-open_sans"
                    >
                      Clear
                    </button>
                  </div>
                  <ul className="text-sm items-end box-border caret-transparent gap-x-[5px] flex flex-wrap leading-[25.2px] list-none gap-y-[5px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                </div>
                <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                  <h5 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] pb-[5px]">
                    Trending Searches
                  </h5>
                  <ul className="text-sm items-end box-border caret-transparent gap-x-[5px] flex flex-wrap leading-[25.2px] list-none gap-y-[5px] pl-0 md:text-base md:leading-[28.8px]">
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=cheese"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        cheese
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=honey"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        honey
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=chocolate"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        chocolate
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=yogurt"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        yogurt
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=ramen"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        ramen
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=granola"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        granola
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=greek%20yogurt"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        greek yogurt
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=hummus"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        hummus
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=mushroom"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        mushroom
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=bread"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        bread
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=coffee"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        coffee
                      </a>
                    </li>
                    <li className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                      <a
                        href="https://freshbasket.com.pk/search?q=oats"
                        className="text-xs box-border caret-transparent leading-[21.6px] border border-zinc-100 px-2.5 py-[3px] rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-green-600"
                      >
                        oats
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
