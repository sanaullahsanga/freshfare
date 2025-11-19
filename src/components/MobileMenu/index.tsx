import { MobileSearch } from "@/components/MobileMenu/components/MobileSearch";
import { MobileNavList } from "@/components/MobileMenu/components/MobileNavList";

export const MobileMenu = () => {
  return (
    <div className="fixed text-sm bg-white box-border caret-transparent h-[1000px] leading-[25.2px] translate-x-[-100.0%] w-[300px] z-[99999] overflow-hidden px-5 py-[30px] left-0 top-0 md:text-base md:leading-[28.8px] md:w-[400px] md:px-10 md:py-[50px]">
      <div className="relative text-sm box-border caret-transparent flex flex-col h-full leading-[25.2px] overflow-x-hidden overflow-y-auto z-[9] pr-5 md:text-base md:leading-[28.8px]">
        <div className="text-sm items-center border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent flex justify-between leading-[25.2px] mb-[25px] pb-[15px] border-b md:text-base md:leading-[28.8px]">
          <div className="text-sm items-center box-border caret-transparent gap-x-[15px] flex h-full leading-[25.2px] min-w-[100px] gap-y-[15px] text-nowrap md:text-base md:leading-[28.8px] md:min-w-[185px]">
            <a
              href="/"
              className="text-2xl font-semibold box-border caret-transparent contents tracking-[1px] leading-[43.2px] text-nowrap md:text-3xl md:leading-[54px]"
            >
              <img
                src="https://c.animaapp.com/mi6czodovCQU8X/assets/91.png"
                alt="Fresh Basket"
                className="text-2xl box-border caret-transparent h-auto leading-[43.2px] max-w-full object-contain text-nowrap md:text-3xl md:h-[75px] md:leading-[54px] md:object-fill"
              />
            </a>
          </div>
          <button className="text-black text-3xl bg-transparent caret-transparent block leading-[54px] text-center px-[15px] py-0 font-open_sans">
            ×
          </button>
        </div>
        <MobileSearch />
        <MobileNavList />
        <div className="text-sm border-b-slate-200 border-l-gray-900 border-r-gray-900 border-t-slate-200 box-border caret-transparent leading-[25.2px] my-[30px] pt-[5px] pb-5 border-b border-t md:text-base md:leading-[28.8px]">
          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
            <li className="text-sm box-border caret-transparent block leading-[25.2px] mt-4 md:text-base md:leading-[28.8px]">
              <a
                href="/account"
                title="My Account"
                className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px] hover:text-green-600 hover:border-green-600"
              >
                <span className="text-sm box-border caret-transparent inline-block h-[50px] leading-[46px] text-center w-[50px] border-slate-200 mr-2.5 border-2 border-solid md:text-base">
                  <i className="text-sm box-border caret-transparent inline-block leading-[14px] px-0.5 font-font_awesome_5_free md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free before:md:text-base before:md:leading-4"></i>
                </span>
                My Account
              </a>
            </li>
            <li className="text-sm box-border caret-transparent block leading-[25.2px] mt-4 md:text-base md:leading-[28.8px]">
              <a
                href=""
                title="Wishlist"
                className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px] hover:text-green-600 hover:border-green-600"
              >
                <span className="text-sm box-border caret-transparent inline-block h-[50px] leading-[46px] text-center w-[50px] border-slate-200 mr-2.5 border-2 border-solid md:text-base">
                  <i className="text-sm box-border caret-transparent inline-block leading-[14px] px-0.5 font-font_awesome_5_free md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free before:md:text-base before:md:leading-4"></i>
                </span>
                Wishlist
              </a>
            </li>
            <li className="text-sm box-border caret-transparent block leading-[25.2px] mt-4 md:text-base md:leading-[28.8px]">
              <a
                href="/cart"
                title="Shoping Cart"
                className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px] hover:text-green-600 hover:border-green-600"
              >
                <span className="text-sm box-border caret-transparent inline-block h-[50px] leading-[46px] text-center w-[50px] border-slate-200 mr-2.5 border-2 border-solid md:text-base">
                  <i className="text-sm font-black box-border caret-transparent inline-block leading-[14px] px-0.5 font-font_awesome_5_free md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free before:md:text-base before:md:leading-4"></i>
                  <sup className="relative text-[10.5px] box-border caret-transparent leading-[0px] top-[-5.25px] md:text-xs md:-top-1.5">
                    <span className="text-[10.5px] box-border caret-transparent md:text-xs">
                      0
                    </span>
                  </sup>
                </span>
                Shopping Cart
              </a>
            </li>
          </ul>
        </div>
        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
            <li className="text-sm box-border caret-transparent inline-block leading-[25.2px] list-none mr-2.5 mt-4 md:text-base md:leading-[28.8px]">
              <a
                title="Facebook-f"
                href="https://www.facebook.com/pkfreshbasket"
                className="text-sm bg-slate-100 box-border caret-transparent block h-10 leading-10 text-center w-10 md:text-base"
              >
                <i className="text-sm box-border caret-transparent inline-block leading-[14px] px-0.5 font-font_awesome_5_brands md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-none before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_brands before:md:text-base before:md:leading-4"></i>
              </a>
            </li>
            <li className="text-sm box-border caret-transparent inline-block leading-[25.2px] list-none mr-2.5 mt-4 md:text-base md:leading-[28.8px]">
              <a
                title="Instagram"
                href="https://www.instagram.com/pkfreshbasket/"
                className="text-sm bg-slate-100 box-border caret-transparent block h-10 leading-10 text-center w-10 md:text-base"
              >
                <i className="text-sm box-border caret-transparent inline-block leading-[14px] px-0.5 font-font_awesome_5_brands md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-none before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_brands before:md:text-base before:md:leading-4"></i>
              </a>
            </li>
            <li className="text-sm box-border caret-transparent inline-block leading-[25.2px] list-none mt-4 md:text-base md:leading-[28.8px]">
              <a
                title="Whatsapp"
                href="https://wa.me/+923458537374?text="
                className="text-sm bg-slate-100 box-border caret-transparent block h-10 leading-10 text-center w-10 md:text-base"
              >
                <i className="text-sm box-border caret-transparent inline-block leading-[14px] px-0.5 font-font_awesome_5_brands md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-gray-900 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-none before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_brands before:md:text-base before:md:leading-4"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
