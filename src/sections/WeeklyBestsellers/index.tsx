import { TabList } from "@/sections/WeeklyBestsellers/components/TabList";
import { ProductGrid } from "@/sections/WeeklyBestsellers/components/ProductGrid";

export const WeeklyBestsellers = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <section className="text-sm box-border caret-transparent leading-[25.2px] py-5 md:text-base md:leading-[28.8px] md:py-[50px]">
        <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
          <div className="text-sm items-center box-border caret-transparent flex flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]">
            <div className="relative text-sm box-border caret-transparent basis-auto shrink leading-[25.2px] max-w-none w-full px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full">
              <h4 className="text-teal-950 text-xl font-extrabold box-border caret-transparent clear-both tracking-[-0.6px] leading-[30px] mb-5 md:text-[28px] md:tracking-[-0.84px] md:leading-[38px] md:mb-[30px]">
                Weekly Bestsellers
              </h4>
            </div>
          </div>
          <TabList />
          <ProductGrid />
          <div className="text-sm box-border caret-transparent hidden leading-[25.2px] md:text-base md:leading-[28.8px]">
            <ul className="text-[0px] items-start box-border caret-transparent flex leading-[0px] text-nowrap overflow-auto pl-0 md:[align-items:normal] md:block md:text-wrap md:overflow-visible">
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/tomatoes"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/101.jpg"
                        sizes="100vw"
                        alt="Tomato/Timater"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Tomato/Timater
                    </h3>
                    <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575076004157"
                          value="49151238930749"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-white text-xs font-medium bg-green-600 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px]">
                          0.25 kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575076004157"
                          value="49151238963517"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          0.5 kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575076004157"
                          value="49151238996285"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          1 kg
                        </label>
                      </div>
                    </div>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (7 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.58
                    </h5>
                    <div className="relative box-border caret-transparent h-[59px]">
                      <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/cucumber-kheera"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/108.jpg"
                        sizes="100vw"
                        alt="Cucumber/Kheera"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Cucumber/Kheera
                    </h3>
                    <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575104315709"
                          value="49153179451709"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-white text-xs font-medium bg-green-600 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px]">
                          0.5kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575104315709"
                          value="49153179418941"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          1kg
                        </label>
                      </div>
                    </div>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (3 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.90
                    </h5>
                    <div className="relative box-border caret-transparent h-[59px]">
                      <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/cilantro-dhanya-bunch"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/109.jpg"
                        sizes="100vw"
                        alt="Cilantro/Dhanya - (Bunch)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Cilantro/Dhanya - (Bunch)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.25
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/onions"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/100.jpg"
                        sizes="100vw"
                        alt="Onions - (KG)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Onions - (KG)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.5
                      <em className="italic box-border caret-transparent">
                        (2 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.150
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/lemon-nimbu"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/95.jpg"
                        sizes="100vw"
                        alt="Lemon/Nimbu"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Lemon/Nimbu
                    </h3>
                    <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575108247869"
                          value="49153255145789"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-white text-xs font-medium bg-green-600 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px]">
                          0.250kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575108247869"
                          value="49153255113021"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          0.5kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9575108247869"
                          value="49153255080253"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          1kg
                        </label>
                      </div>
                    </div>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.33
                      <em className="italic box-border caret-transparent">
                        (3 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.94
                    </h5>
                    <div className="relative box-border caret-transparent h-[59px]">
                      <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/carrot-gajjar-1"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/103.jpg"
                        sizes="100vw"
                        alt="Carrot/Gajjar"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Carrot/Gajjar
                    </h3>
                    <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9642510582077"
                          value="49331669467453"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-white text-xs font-medium bg-green-600 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px]">
                          0.5kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9642510582077"
                          value="49331669500221"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          1kg
                        </label>
                      </div>
                    </div>
                    <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      Be the first to review
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.150
                    </h5>
                    <div className="relative box-border caret-transparent h-[59px]">
                      <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div className="text-sm box-border caret-transparent hidden leading-[25.2px] md:text-base md:leading-[28.8px]">
            <ul className="text-[0px] items-start box-border caret-transparent flex leading-[0px] text-nowrap overflow-auto pl-0 md:[align-items:normal] md:block md:text-wrap md:overflow-visible">
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/prunes-200g"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/102.jpg"
                        sizes="100vw"
                        alt="Prunes - (200g)"
                        className="aspect-[auto_2083_/_2083] box-border caret-transparent h-full max-w-full object-cover w-[2083px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Prunes - (200g)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.1,300
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/raisins-250g"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/93.jpg"
                        sizes="100vw"
                        alt="Raisins - (250g)"
                        className="aspect-[auto_2083_/_2083] box-border caret-transparent h-full max-w-full object-cover w-[2083px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Raisins - (250g)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      Be the first to review
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.715
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fig-xl"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/96.jpg"
                        sizes="100vw"
                        alt="Fig Large"
                        className="aspect-[auto_2083_/_2083] box-border caret-transparent h-full max-w-full object-cover w-[2083px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Fig Large
                    </h3>
                    <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9577166995773"
                          value="49157380768061"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-white text-xs font-medium bg-green-600 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px]">
                          0.25kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9577166995773"
                          value="49157380800829"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          0.5kg
                        </label>
                      </div>
                    </div>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      3.5
                      <em className="italic box-border caret-transparent">
                        (2 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.1,250
                    </h5>
                    <div className="relative box-border caret-transparent h-[59px]">
                      <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/black-raisins-250g"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/97.jpg"
                        sizes="100vw"
                        alt="Black Raisins  - (250g)"
                        className="aspect-[auto_2083_/_2083] box-border caret-transparent h-full max-w-full object-cover w-[2083px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Black Raisins - (250g)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      Be the first to review
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.410
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/figs"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/98.jpg"
                        sizes="100vw"
                        alt="Fig Small"
                        className="aspect-[auto_2083_/_2083] box-border caret-transparent h-full max-w-full object-cover w-[2083px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Fig Small
                    </h3>
                    <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9577161916733"
                          value="49157369332029"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-white text-xs font-medium bg-green-600 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px]">
                          0.25Kg
                        </label>
                      </div>
                      <div className="box-border caret-transparent">
                        <input
                          type="radio"
                          name="9577161916733"
                          value="49157369364797"
                          className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                        />
                        <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                          0.5Kg
                        </label>
                      </div>
                    </div>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (3 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.835
                    </h5>
                    <div className="relative box-border caret-transparent h-[59px]">
                      <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                        <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                          <div className="relative items-center box-border caret-transparent flex h-full">
                            <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                              <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/dried-cranberries-200g"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/111.jpg"
                        sizes="100vw"
                        alt="Dried Cranberries - (200g)"
                        className="aspect-[auto_2083_/_2083] box-border caret-transparent h-full max-w-full object-cover w-[2083px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Dried Cranberries - (200g)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.1,460
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div className="text-sm box-border caret-transparent hidden leading-[25.2px] md:text-base md:leading-[28.8px]">
            <ul className="text-[0px] items-start box-border caret-transparent flex leading-[0px] text-nowrap overflow-auto pl-0 md:[align-items:normal] md:block md:text-wrap md:overflow-visible">
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/emma-the-original-greek-yogurt"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/104.jpg"
                        sizes="100vw"
                        alt="Emma's Greek Yogurt - Original 150g"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Emma&#39;s Greek Yogurt - Original 150g
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.75
                      <em className="italic box-border caret-transparent">
                        (4 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.570
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/emma-original-greek-400g-dha-only"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/105.jpg"
                        sizes="100vw"
                        alt="Emma's Greek Yogurt  - Original 400g"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Emma&#39;s Greek Yogurt - Original 400g
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.1,395
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/emma-silky-strawberry-yogurt"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/106.jpg"
                        sizes="100vw"
                        alt="Emma's Greek Yogurt - Silky Strawberry"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Emma&#39;s Greek Yogurt - Silky Strawberry
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      Be the first to review
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.650
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/emma-stevia-vanilla-vibe-yogurt"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/99.jpg"
                        sizes="100vw"
                        alt="Emma's Greek Yogurt - Stevia Vanilla Vibe"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      Emma&#39;s Greek Yogurt - Stevia Vanilla Vibe
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      Be the first to review
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.650
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/tcf-cottage-cheese-plain"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/65.webp"
                        sizes="100vw"
                        alt="TCF - Cottage Cheese Plain"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      TCF - Cottage Cheese Plain
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      Be the first to review
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.540
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/tcf-cottage-cheese-cubes"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/64.webp"
                        sizes="100vw"
                        alt="TCF - Cottage Cheese Cubes"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      TCF - Cottage Cheese Cubes
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.545
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div className="text-sm box-border caret-transparent hidden leading-[25.2px] md:text-base md:leading-[28.8px]">
            <ul className="text-[0px] items-start box-border caret-transparent flex leading-[0px] text-nowrap overflow-auto pl-0 md:[align-items:normal] md:block md:text-wrap md:overflow-visible">
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fb-bakes-sourdough"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/14.webp"
                        sizes="100vw"
                        alt="FB Bakes - Sourdough (Sliced)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      FB Bakes - Sourdough (Sliced)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.5
                      <em className="italic box-border caret-transparent">
                        (10 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.575
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fb-bakes-bran-bread"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/11.webp"
                        sizes="100vw"
                        alt="FB Bakes - Bran Bread (Sliced)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      FB Bakes - Bran Bread (Sliced)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (2 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.195
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fb-bakes-butter-croissant-small"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/35.webp"
                        sizes="100vw"
                        alt="FB Bakes - Butter Croissant (Small)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      FB Bakes - Butter Croissant (Small)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (2 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.240
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fb-bakes-multigrain-sandwich-bread-small"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/13.webp"
                        sizes="100vw"
                        alt="FB Bakes - Multigrain (Sliced) Sandwich Bread (Small)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      FB Bakes - Multigrain (Sliced) Sandwich Bread (Small)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.0
                      <em className="italic box-border caret-transparent">
                        (5 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.495
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fb-bakes-bread-sticks-1"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/29.webp"
                        sizes="100vw"
                        alt="FB Bakes - Breadsticks Pack"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      FB Bakes - Breadsticks Pack
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      5.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.275
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-w-[150px] text-nowrap align-top w-auto mt-4 px-[5px] md:inline-block md:shrink md:max-w-none md:min-w-0 md:text-wrap md:w-[16.6667%]">
                <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                  <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                    <a
                      href="/products/fb-bakes-focaccia-small"
                      className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/30.webp"
                        sizes="100vw"
                        alt="FB Bakes - Focaccia (Small)"
                        className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                      />
                    </a>
                  </div>
                  <div className="box-border caret-transparent">
                    <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                      FB Bakes - Focaccia (Small)
                    </h3>
                    <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                    <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                      <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      4.0
                      <em className="italic box-border caret-transparent">
                        (1 Reviews)
                      </em>
                    </span>
                    <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                      Rs.135
                    </h5>
                    <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                      <div className="relative items-center box-border caret-transparent flex h-full">
                        <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                          <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
