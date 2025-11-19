import { Logo } from "@/components/Logo";
import { DesktopSearch } from "@/components/DesktopSearch";
import { HeaderActions } from "@/sections/Header/components/HeaderActions";

export const HeaderTop = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] z-[999] py-0 md:text-base md:leading-[28.8px] md:py-2.5">
      <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
        <div className="text-sm bg-green-600 box-border caret-transparent leading-[25.2px] px-[30px] py-0 rounded-[20px] md:text-base md:leading-[28.8px] md:px-5 md:py-2.5">
          <div className="text-sm items-center box-border caret-transparent flex flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]">
            <div className="static text-sm box-border caret-transparent basis-0 grow leading-[25.2px] max-w-full w-full pl-0 pr-[5px] md:relative md:text-base md:leading-[28.8px] md:px-[15px]">
              <Logo />
            </div>
            <DesktopSearch />
            <HeaderActions />
          </div>
        </div>
        <section className="relative text-sm box-border caret-transparent hidden leading-[25.2px] md:text-base md:block md:leading-[28.8px]">
          <ul className="text-[0px] bg-stone-100 border-b-gray-200 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent gap-x-2.5 flex justify-start leading-[0px] max-w-[1200px] gap-y-2.5 text-nowrap overflow-auto m-auto pt-0 pb-[5px] px-[5px] rounded-[15px] border-b md:justify-normal md:pt-[5px] md:px-0">
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/fruits"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/12.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Fruits
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/fruits-karachi"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/8.webp"
                            alt="Fruits/Regular Fruits"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Regular Fruits
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-fruits-world-fruits"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/27.webp"
                            alt="Fruits/World Fruits"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          World Fruits
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/fresh-cut-fruits"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/21.webp"
                            alt="Fruits/Fresh Cut Fruits"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Fresh Cut Fruits
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/vegetables"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/15.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Vegetables
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-vegetables-regular-vegetables"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/141.png"
                            alt="Vegetables/Regular Vegetables"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Regular Vegetables
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/imported-vegetables"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/172.png"
                            alt="Vegetables/World Vegetables"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          World Vegetables
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-vegetables-leafy-vegetables"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/149.png"
                            alt="Vegetables/Leafy Vegetables"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Leafy Vegetables
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/fresh-cut-veges"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/89.jpg"
                            alt="Vegetables/Fresh Cut Veges"
                            className="aspect-[auto_1024_/_838] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Fresh Cut Veges
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/salad-essentials"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/158.png"
                            alt="Vegetables/Salad Essentials"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Salad Essentials
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/herbs"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/136.png"
                            alt="Vegetables/Herbs"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Herbs
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/vegetables-planting-seeds"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/138.png"
                            alt="Vegetables/Planting Seeds"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Planting Seeds
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-nuts-and-dates"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/5.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Nuts &amp; Dates
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/nuts"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/112.jpg"
                            alt="Nuts"
                            className="aspect-[auto_1024_/_1470] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Nuts
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/mixed-nuts"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/153.png"
                            alt="Nuts and Dates/Mix Nuts"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Mix Nuts
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/dates"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/152.png"
                            alt="Nuts and Dates/Dates"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Dates
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/dry-fruits"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/140.png"
                            alt="Dry Fruits"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Dried Fruits
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/seeds"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/129.png"
                            alt="Seeds"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Seeds
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-nuts-and-dates-snack-packs"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/143.png"
                            alt="Nuts and Dates/Snack Packs"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Snack Packs
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/bakery-items"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/9.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Bakery
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/bakery-bread-loafs"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/189.png"
                            alt="Bakery/Bread & Loafs"
                            className="aspect-[auto_1024_/_1026] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Bread &amp; Loafs
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/croissants-pastries"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/254.png"
                            alt="Bakery/Croissants & Pastries"
                            className="aspect-[auto_1024_/_635] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Croissants &amp; Pastries
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/bakery-cookies-cakes-muffins"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/202.png"
                            alt="Bakery/Cookies, Cakes & Muffins"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Cookies, Cakes &amp; Muffins
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/bakery-buns-rolls"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/120.jpg"
                            alt="Bakery/Buns & Rolls"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Buns &amp; Rolls
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/dairy"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/17.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Dairy
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/milk"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/188.png"
                            alt="Dairy/Milk & Yogurt"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Milk &amp; Yogurt
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/cheese"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/184.png"
                            alt="Dairy/Cheese"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Cheese
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/dairy-butter-ghee"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/117.jpg"
                            alt="Dairy/Butter & Ghee"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Butter &amp; Ghee
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/greek-yogurt"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/148.png"
                            alt="Dairy/Greek Yogurt"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Greek Yogurt
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/flavoured-milk"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/142.png"
                            alt="Dairy/Flavoured Milk"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Flavored Milk
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/dairy-condensed-and-evaporated-milk"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/121.jpg"
                            alt="Dairy/Condensed and Evaporated Milk"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Condensed and Evaporated Milk
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-pantry"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/16.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Pantry
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-spices-dried-herbs"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/135.png"
                            alt="Pantry/Spices & Dried Herbs"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Spices &amp; Dried Herbs
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/cooking-sauces-ingredients"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/114.jpg"
                            alt="Pantry/Cooking Sauces & Ingredients"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Cooking Sauces &amp; Ingredients
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-sauces"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/137.png"
                            alt="Pantry/Sauces, Dips & Dressings"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Sauces, Dips &amp; Dressings
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-pasta-noodles"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/174.png"
                            alt="Pantry/Pasta, Noodles and Rice"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Pasta, Noodles and Rice
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-honey-jams-and-spreads"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/122.jpg"
                            alt="Pantry/Honey, Jams and Spreads"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Honey, Jams and Spreads
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-ready-to-eat"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/126.png"
                            alt="Pantry/Ready To Eat"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Ready To Eat
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-snacks"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/193.png"
                            alt="Pantry/Crisps & Snacks"
                            className="aspect-[auto_1024_/_549] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Crisps &amp; Snacks
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/gluten-free"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/94.png"
                            alt="Pantry/Gluten Free"
                            className="aspect-[auto_1024_/_819] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Gluten Free
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-breakfast-options"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/249.png"
                            alt="Pantry/BreakFast Options"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Breakfast Options
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-pantry-non-dairy-milk"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/159.png"
                            alt="Pantry/Non Dairy Milk"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Non Dairy Milk
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-crackers-biscuits"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/125.jpg"
                            alt="Pantry/Crackers & Biscuits"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Crackers &amp; Biscuits
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-energy-snacks"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/124.jpg"
                            alt="Pantry/Energy Snacks"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Energy Snacks
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-chocolates"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/127.jpg"
                            alt="Pantry/Chocolates"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Chocolates
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-flours-and-mixes"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/123.jpg"
                            alt="Pantry/Flours and Mixes"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Flours and Mixes
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-flatbreads"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/128.jpg"
                            alt="Pantry/Flatbreads"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Flatbreads
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-oil-vinegar"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/130.jpg"
                            alt="Pantry/Oil & Vinegar"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Oil &amp; Vinegar
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-ramen"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/134.jpg"
                            alt="Pantry/Ramen"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Ramen
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/pantry-achaar-chutney"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/198.png"
                            alt="Pantry/Achaar & Chutney"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Achaar &amp; Chutney
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/vegetables-olives-and-pickles"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/246.png"
                            alt="Pantry/Olives and Pickles"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Olives and Pickles
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-gift-baskets"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/10.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Gift Basket
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/dry-fruit-basket"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/258.png"
                            alt="Gift Baskets/Dry Fruit Basket"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Dry Fruit Basket
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-gift-baskets-fresh-fruit-basket"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/150.png"
                            alt="Gift Baskets/Fresh Fruit Basket"
                            className="aspect-[auto_1024_/_876] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Fresh Fruit Basket
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-gift-baskets"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/132.png"
                            alt="Gift Baskets/Gift Baskets"
                            className="aspect-[auto_1024_/_774] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Gift Baskets
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-gift-baskets-gift-cards"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/157.png"
                            alt="Gift Baskets/Gift Cards"
                            className="aspect-[auto_1024_/_646] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Gift Cards
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-frozen"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/22.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Frozen
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-frozen-chicken"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/185.png"
                            alt="Frozen/Chicken, Seafood & Meat"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Chicken, Seafood &amp; Meat
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-frozen-fruits-veges"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/145.png"
                            alt="Frozen/Fruits & Veges"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Fruits &amp; Veges
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/frozen-breakfast"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/146.png"
                            alt="Frozen/Breakfast Options"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Breakfast Options
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/ice-cream-gelato"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/147.png"
                            alt="Frozen/Gelato & Ice Cream"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Gelato &amp; Ice Cream
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-baby-food"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/7.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Baby Food
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-baby-food-gerber"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/160.png"
                            alt="Baby Food/Gerber"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Gerber
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-baby-food-ellas-kitchen"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/156.png"
                            alt="Baby Food/Ella's Kitchen"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Ella&#39;s Kitchen
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-tea-coffee"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/28.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Tea &amp; Coffee
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/coffee"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/164.png"
                            alt="Tea & Coffee/Coffee"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Coffee
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/tea-coffee-coffee-pods"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/107.jpg"
                            alt="Tea & Coffee/Coffee Pods"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Coffee Pods
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/karachi-tea-coffee-tea"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/163.png"
                            alt="Tea & Coffee/Tea"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Tea
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/tea-coffee-sweetners"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/151.jpg"
                            alt="Tea & Coffee/Sweetners"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Sweetners
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="box-border caret-transparent min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
              <a
                href="/collections/karachi-beverages"
                className="text-neutral-900 text-[15px] font-bold box-border caret-transparent h-[45px] leading-[45px] text-nowrap px-[5px] hover:text-green-600 hover:border-green-600"
              >
                <span className="box-border caret-transparent hidden h-[30px] text-nowrap align-top w-[30px] mr-[5px] md:inline-block">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/6.webp"
                    alt=""
                    className="aspect-[auto_1024_/_1025] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:w-[1024px]"
                  />
                </span>
                Beverages
              </a>
              <div className="absolute bg-zinc-100 border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent hidden text-nowrap z-[9] border-b top-[45px] inset-x-0">
                <ul className="box-border caret-transparent flex flex-nowrap list-[circle] max-w-[1200px] text-nowrap overflow-auto m-auto p-2.5 md:flex-wrap md:text-wrap md:overflow-visible">
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/beverages-water"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/162.jpg"
                            alt="Beverages/Still and Sparkling Water"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Still and Sparkling Water
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/kefir-kombucha"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/166.png"
                            alt="Beverages/Kefir & Kombucha"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Kefir &amp; Kombucha
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/juices"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/161.png"
                            alt="Beverages/Juices"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Juices
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/beverages-iced-teas-cold-coffees"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/167.jpg"
                            alt="Beverages/Iced Teas & Cold Coffees"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Iced Teas &amp; Cold Coffees
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/beverages-coconut-drinks"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/168.jpg"
                            alt="Beverages/Coconut Drinks"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Coconut Drinks
                        </h6>
                      </div>
                    </a>
                  </li>
                  <li className="box-border caret-transparent block shrink-0 text-nowrap align-top w-[93.75px] p-[5px] md:shrink md:text-wrap md:w-[10%]">
                    <a
                      href="/collections/beverages-sherbat"
                      className="box-border caret-transparent block text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <div className="box-border caret-transparent text-nowrap md:text-wrap">
                        <div className="bg-white box-border caret-transparent h-20 text-nowrap p-[5px] md:text-wrap">
                          <img
                            src="https://c.animaapp.com/mi6czodovCQU8X/assets/165.jpg"
                            alt="Beverages/Sherbat"
                            className="aspect-[auto_1024_/_1024] box-border caret-transparent h-full max-w-full object-contain text-nowrap w-[70%] md:text-wrap md:w-full"
                          />
                        </div>
                        <h6 className="text-neutral-700 text-xs font-bold box-border caret-transparent clear-both leading-[15px] text-center mb-[15px] pt-2.5">
                          Sherbat
                        </h6>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};
