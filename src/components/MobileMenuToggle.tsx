export const MobileMenuToggle = () => {
  return (
    <div className="fixed text-sm bg-green-600 box-border caret-transparent hidden leading-[25.2px] w-full z-[999] mt-[68px] md:static md:text-base md:bg-transparent md:leading-[28.8px] md:w-auto md:z-auto md:mt-0">
      <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
        <div className="text-sm box-border caret-transparent flex flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]">
          <div className="relative text-sm box-border caret-transparent basis-auto shrink leading-[25.2px] max-w-none w-full px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full">
            <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-gray-900 pl-5 pr-0 py-0 border-0 border-none md:text-base md:hidden md:leading-[28.8px] md:border md:border-slate-200 md:pr-5 md:pt-[7px] md:pb-1.5 md:border-solid">
              <span className="text-white text-sm box-border caret-transparent block leading-[25.2px] ml-[30px] md:text-gray-900 md:text-base md:inline md:leading-[28.8px] md:ml-0">
                MENU
              </span>
              <a
                href="#ltn__utilize-mobile-menu"
                className="absolute text-zinc-800 text-sm box-border caret-transparent flex h-8 leading-[25.2px] w-6 ml-auto md:relative md:text-base md:leading-[28.8px]"
              >
                <img
                  src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-2.svg"
                  alt="Icon"
                  className="absolute text-sm box-border caret-transparent h-10 leading-[25.2px] w-[50px] -ml-0.5 -mt-0.5 left-2/4 top-2/4 md:text-base md:h-[60px] md:leading-[28.8px]"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
