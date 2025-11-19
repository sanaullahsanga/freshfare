import { ProductCard } from "@/components/ProductCard";

export const ProductSection = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <section className="text-sm box-border caret-transparent leading-[25.2px] py-5 md:text-base md:leading-[28.8px] md:py-10">
        <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
          <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] md:text-base md:leading-[28.8px]">
            <h2 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both tracking-[-0.72px] leading-[34px] md:text-[28px] md:tracking-[-0.84px] md:leading-[38px]">
              New Arrivals
            </h2>
            <a
              href="/collections/new-arrival"
              className="text-orange-500 text-[15px] font-semibold box-border caret-transparent block tracking-[-0.75px] leading-[22px] text-right hover:text-green-600 hover:border-green-600"
            >
              See more{" "}
              <span className="box-border caret-transparent align-middle">
                <i className="font-black box-border caret-transparent inline-block leading-[15px] px-0.5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-orange-500 before:text-[15px] before:not-italic before:normal-nums before:font-black before:tracking-[-0.75px] before:leading-[15px] before:list-outside before:list-disc before:pointer-events-auto before:text-right before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
              </span>
            </a>
          </div>
          <ul className="text-[0px] items-start box-border caret-transparent flex leading-[0px] text-nowrap overflow-auto mt-0 pl-0 pb-[5px] md:[align-items:normal] md:block md:text-wrap md:overflow-visible md:mt-[25px] md:pb-0">
            <ProductCard
              href="/products/china-pear"
              imageUrl="https://c.animaapp.com/mi6czodovCQU8X/assets/186.jpg"
              imageAlt="Pear  China (1Kg)"
              title="Pear  China (1Kg)"
              subtitle=""
              price="Rs.1,380"
            />
            <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-h-[auto] min-w-[150px] text-nowrap align-top w-auto pt-[15px] px-[5px] md:inline-block md:shrink md:max-w-none md:min-h-0 md:min-w-0 md:text-wrap md:w-[16.6667%]">
              <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                  <a
                    href="/products/fb-bakes-whole-wheat-sourdough"
                    className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                  >
                    <img
                      src="https://c.animaapp.com/mi6czodovCQU8X/assets/187.jpg"
                      sizes="100vw"
                      alt="FB Bakes - Whole Wheat Sourdough"
                      className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                    />
                  </a>
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                    FB Bakes - Whole Wheat Sourdough
                  </h3>
                  <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                  <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                    Be the first to review
                  </span>
                  <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                    Rs.785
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
            <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-h-[auto] min-w-[150px] text-nowrap align-top w-auto pt-[15px] px-[5px] md:inline-block md:shrink md:max-w-none md:min-h-0 md:min-w-0 md:text-wrap md:w-[16.6667%]">
              <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                  <a
                    href="/products/islanders-classic-burger-sauce-250g"
                    className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                  >
                    <img
                      src="https://c.animaapp.com/mi6czodovCQU8X/assets/190.jpg"
                      sizes="100vw"
                      alt="Islanders - Classic Burger Sauce (250g)"
                      className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                    />
                  </a>
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                    Islanders - Classic Burger Sauce (250g)
                  </h3>
                  <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                  <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                    Be the first to review
                  </span>
                  <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                    Rs.600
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
            <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-h-[auto] min-w-[150px] text-nowrap align-top w-auto pt-[15px] px-[5px] md:inline-block md:shrink md:max-w-none md:min-h-0 md:min-w-0 md:text-wrap md:w-[16.6667%]">
              <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                  <a
                    href="/products/tvc-spicy-jalapeno-cream-cheese-200g"
                    className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                  >
                    <img
                      src="https://c.animaapp.com/mi6czodovCQU8X/assets/192.jpg"
                      sizes="100vw"
                      alt="TVC - Spicy Jalapeno Cream Cheese (200g)"
                      className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                    />
                  </a>
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                    TVC - Spicy Jalapeno Cream Cheese (200g)
                  </h3>
                  <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                  <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                    Be the first to review
                  </span>
                  <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                    Rs.590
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
            <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-h-[auto] min-w-[150px] text-nowrap align-top w-auto pt-[15px] px-[5px] md:inline-block md:shrink md:max-w-none md:min-h-0 md:min-w-0 md:text-wrap md:w-[16.6667%]">
              <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                  <a
                    href="/products/islanders-jalapino-cheddar-chicken-burger-patties-480-gm"
                    className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                  >
                    <img
                      src="https://c.animaapp.com/mi6czodovCQU8X/assets/191.jpg"
                      sizes="100vw"
                      alt="Islanders - Jalapino Cheddar Chicken Burger Patties (460 gm)"
                      className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                    />
                  </a>
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                    Islanders - Jalapino Cheddar Chicken Burger Patties (460 gm)
                  </h3>
                  <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                  <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                    Be the first to review
                  </span>
                  <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                    Rs.1,650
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
            <li className="box-border caret-transparent block shrink-0 max-w-[150px] min-h-[auto] min-w-[150px] text-nowrap align-top w-auto pt-[15px] px-[5px] md:inline-block md:shrink md:max-w-none md:min-h-0 md:min-w-0 md:text-wrap md:w-[16.6667%]">
              <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
                <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
                  <a
                    href="/products/fb-bakes-raisin-bread"
                    className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
                  >
                    <img
                      src="https://c.animaapp.com/mi6czodovCQU8X/assets/195.jpg"
                      sizes="100vw"
                      alt="FB Bakes - Raisin Bread"
                      className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
                    />
                  </a>
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
                    FB Bakes - Raisin Bread
                  </h3>
                  <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]"></h4>
                  <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
                    Be the first to review
                  </span>
                  <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
                    Rs.385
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
      </section>
    </div>
  );
};
