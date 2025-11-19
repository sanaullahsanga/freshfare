import { RecipeCard } from "@/components/RecipeCard";

export const RecipeSlider = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <section className="text-sm box-border caret-transparent leading-[25.2px] py-10 md:text-base md:leading-[28.8px]">
        <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
          <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] md:text-base md:leading-[28.8px]">
            <h2 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both tracking-[-0.72px] leading-[34px] md:text-[28px] md:tracking-[-0.84px] md:leading-[38px]">
              Recipe Ideas
            </h2>
            <a
              href="/blogs/recipes"
              className="text-orange-500 text-[15px] font-semibold box-border caret-transparent block tracking-[-0.75px] leading-[22px] text-right hover:text-green-600 hover:border-green-600"
            >
              Explore All Recipes{" "}
              <span className="box-border caret-transparent align-middle">
                <i className="font-black box-border caret-transparent inline-block leading-[15px] px-0.5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-orange-500 before:text-[15px] before:not-italic before:normal-nums before:font-black before:tracking-[-0.75px] before:leading-[15px] before:list-outside before:list-disc before:pointer-events-auto before:text-right before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
              </span>
            </a>
          </div>
          <ul className="relative text-sm box-border caret-transparent leading-[25.2px] list-none text-nowrap overflow-auto pl-0 pt-[30px] md:text-base md:leading-[28.8px] md:text-wrap md:overflow-visible">
            <button className="static text-black text-[13.3333px] [align-items:normal] bg-zinc-100 caret-black inline-block h-auto justify-normal leading-[normal] text-center transform-none w-auto z-auto rounded-none left-auto top-auto font-arial md:absolute md:text-base md:items-center md:aspect-auto md:bg-white/70 md:caret-transparent md:flex md:h-[34px] md:justify-center md:leading-[28.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-y-[-50.0%] md:w-[34px] md:z-[1] md:[mask-position:0%] md:bg-left-top md:p-0 md:scroll-m-0 md:scroll-p-[auto] md:rounded-[50%] md:left-2.5 md:top-2/4 md:font-open_sans hover:bg-white">
              <i className="md:font-black md:aspect-auto md:box-border md:caret-transparent md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-black before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-4 before:md:list-outside before:md:list-none before:md:pointer-events-auto before:md:text-center before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
            </button>
            <div className="static text-base box-content caret-black leading-[normal] md:relative md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <div
                role="listbox"
                className="static box-content caret-black transform-none w-auto mx-0 left-auto top-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-x-[-3042px] md:w-[10062px] md:[mask-position:0%] md:bg-left-top md:mx-auto md:scroll-m-0 md:scroll-p-[auto] md:left-0 md:top-0 before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:table before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-none before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-manrope after:md:accent-auto after:md:box-border after:md:caret-transparent after:md:clear-both after:md:text-gray-900 after:md:table after:md:text-base after:md:not-italic after:md:normal-nums after:md:font-normal after:md:tracking-[normal] after:md:leading-[28.8px] after:md:list-outside after:md:list-none after:md:pointer-events-auto after:md:text-left after:md:no-underline after:md:indent-[0px] after:md:normal-case after:md:visible after:md:border-separate after:md:font-manrope"
              >
                <RecipeCard />
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/greek-chicken-souvlaki"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/253.jpg"
                        alt="Greek Chicken Souvlaki"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_900] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/greek-chicken-souvlaki"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Greek Chicken Souvlaki
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        38minutes mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/mint-tea-punch-1"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/282.jpg"
                        alt="Mint Tea Punch"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/mint-tea-punch-1"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Mint Tea Punch
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        10 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/greek-couscous-salad"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/288.jpg"
                        alt="Greek Couscous Salad"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_600] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/greek-couscous-salad"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Greek Couscous Salad
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        45 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/spiral-cucumber-salad"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/291.jpg"
                        alt="Spiral Cucumber Salad"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/spiral-cucumber-salad"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Spiral Cucumber Salad
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        30 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/arabic-fattoush-salad"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/255.jpg"
                        alt="Arabic Fattoush Salad"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/arabic-fattoush-salad"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Arabic Fattoush Salad
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        30 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/broccoli-and-chicken-stir-fry"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/272.jpg"
                        alt="Broccoli And Chicken Stir-Fry"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/broccoli-and-chicken-stir-fry"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Broccoli And Chicken Stir-Fry
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        35 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/spicy-thai-basil-chicken-pad-krapow-gai"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/292.jpg"
                        alt="Spicy Thai Basil Chicken (Pad Krapow Gai)"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/spicy-thai-basil-chicken-pad-krapow-gai"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Spicy Thai Basil Chicken (Pad Krapow Gai)
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        25 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/general-tsos-chicken"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/279.jpg"
                        alt="General Tso's Chicken"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/general-tsos-chicken"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          General Tso&#39;s Chicken
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        50 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/orange-chicken-1"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/281.jpg"
                        alt="Orange Chicken"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/orange-chicken-1"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Orange Chicken
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        2 hrs 50 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/worlds-best-lasagna-1"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/256.jpg"
                        alt="World's Best Lasagna"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/worlds-best-lasagna-1"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          World&#39;s Best Lasagna
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        3 hrs 15 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/apple-beetroot-carrot-juice"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/294.jpg"
                        alt="Apple Beetroot Carrot juice"
                        className="text-sm aspect-[auto_600_/_902] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/apple-beetroot-carrot-juice"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Apple Beetroot Carrot juice
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        20 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/black-bean-and-corn-salad"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/56.webp"
                        alt="Black Bean and Corn Salad"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/black-bean-and-corn-salad"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Black Bean and Corn Salad
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        25 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/greek-salad"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/54.webp"
                        alt="Greek Salad"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/greek-salad"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Greek Salad
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        5 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/loaded-breakfast-skillet"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/68.webp"
                        alt="Loaded Breakfast Skillet"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/loaded-breakfast-skillet"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Loaded Breakfast Skillet
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        55 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/avocado-breakfast-sandwich"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/51.webp"
                        alt="Avocado Breakfast Sandwich"
                        className="text-sm aspect-[auto_600_/_600] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/avocado-breakfast-sandwich"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Avocado Breakfast Sandwich
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        16 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/easy-breakfast-tortilla-pizza"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/53.webp"
                        alt="Easy Breakfast Tortilla Pizza"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/easy-breakfast-tortilla-pizza"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Easy Breakfast Tortilla Pizza
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        20 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/croissant-french-toast"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/48.webp"
                        alt="Croissant French Toast"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/croissant-french-toast"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Croissant French Toast
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        20–25 minutes
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/baba-ganoush"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/47.webp"
                        alt="Baba Ganoush"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/baba-ganoush"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Baba Ganoush
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        35minutes mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/shakshuka"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/52.webp"
                        alt="Shakshuka"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/shakshuka"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Shakshuka
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        30 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/classic-hummus"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/49.webp"
                        alt="Classic Hummus"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/classic-hummus"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Classic Hummus
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        3 minutes mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/falafel"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/55.webp"
                        alt="Falafel"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/falafel"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Falafel
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        55 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/homemade-spaghetti-sauce-with-ground-beef"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/50.webp"
                        alt="Homemade Spaghetti Sauce with Ground Beef"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/homemade-spaghetti-sauce-with-ground-beef"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Homemade Spaghetti Sauce with Ground Beef
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        1 hr 15 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/green-papaya-salad"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/306.jpg"
                        alt="Green Papaya Salad"
                        className="text-sm aspect-[auto_600_/_750] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/green-papaya-salad"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Green Papaya Salad
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        20 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/party-lemonade"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/305.jpg"
                        alt="Party Lemonade"
                        className="text-sm aspect-[auto_600_/_600] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/party-lemonade"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Party Lemonade
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        15 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/apple-orchard-punch"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/307.jpg"
                        alt="Apple Orchard Punch"
                        className="text-sm aspect-[auto_600_/_600] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/apple-orchard-punch"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Apple Orchard Punch
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        10 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/cowboy-spaghetti"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/309.jpg"
                        alt="Cowboy Spaghetti"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/cowboy-spaghetti"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Cowboy Spaghetti
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        55 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/tomato-basil-penne-pasta"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/308.jpg"
                        alt="Tomato Basil Penne Pasta"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/tomato-basil-penne-pasta"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Tomato Basil Penne Pasta
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        45 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/watermelon-salad-with-feta"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/304.jpg"
                        alt="Watermelon Salad with Feta"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/watermelon-salad-with-feta"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Watermelon Salad with Feta
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        30-40 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/mediterranean-baked-feta"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/310.jpg"
                        alt="Mediterranean Baked Feta"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/mediterranean-baked-feta"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Mediterranean Baked Feta
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        35 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/orange-chicken"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/316.jpg"
                        alt="Orange Chicken"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/orange-chicken"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Orange Chicken
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        2 hrs 50 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/easy-fried-rice"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/317.jpg"
                        alt="Easy Fried Rice"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/easy-fried-rice"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Easy Fried Rice
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        20 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/mediterranean-ground-beef-stir-fry"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/313.jpg"
                        alt="Mediterranean Ground Beef Stir Fry"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/mediterranean-ground-beef-stir-fry"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Mediterranean Ground Beef Stir Fry
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        25minutes mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/balsamic-chicken-and-brussels-sprouts"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/252.jpg"
                        alt="Balsamic Chicken and Brussels Sprouts"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/balsamic-chicken-and-brussels-sprouts"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Balsamic Chicken and Brussels Sprouts
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        2hours hrs 30minutes mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/greek-chicken-souvlaki"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/253.jpg"
                        alt="Greek Chicken Souvlaki"
                        className="text-sm aspect-[auto_600_/_900] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/greek-chicken-souvlaki"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Greek Chicken Souvlaki
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        38minutes mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/mint-tea-punch-1"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/282.jpg"
                        alt="Mint Tea Punch"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/mint-tea-punch-1"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Mint Tea Punch
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        10 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/greek-couscous-salad"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/288.jpg"
                        alt="Greek Couscous Salad"
                        className="text-sm aspect-[auto_600_/_600] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/greek-couscous-salad"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Greek Couscous Salad
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        45 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li
                  role="option"
                  className="text-sm box-border caret-transparent block float-left h-full leading-[25.2px] min-h-px text-nowrap w-[173px] mt-4 px-2 md:text-base md:leading-[28.8px] md:text-wrap md:w-[234px]"
                >
                  <article className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                    <a
                      href="/blogs/recipes/spiral-cucumber-salad"
                      className="text-sm aspect-square box-border caret-transparent block leading-[25.2px] text-nowrap overflow-hidden rounded-[10px] md:text-base md:leading-[28.8px] md:text-wrap hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/291.jpg"
                        alt="Spiral Cucumber Salad"
                        className="text-sm aspect-[auto_600_/_450] box-border caret-transparent h-full leading-[25.2px] max-w-full object-cover text-nowrap w-[600px] md:text-base md:leading-[28.8px] md:text-wrap"
                      />
                    </a>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap">
                      <h3 className="text-[13px] font-bold box-border caret-transparent clear-both leading-[16.9px] text-nowrap pt-2.5 md:text-wrap">
                        <a
                          href="/blogs/recipes/spiral-cucumber-salad"
                          className="box-border caret-transparent text-nowrap md:text-wrap hover:text-green-600 hover:border-green-600"
                        >
                          Spiral Cucumber Salad
                        </a>
                      </h3>
                      <h4 className="text-xs font-bold box-border caret-transparent clear-both leading-[15.6px] text-nowrap mb-[15px] pt-[5px] md:text-wrap">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-5.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 text-nowrap w-4 md:text-wrap"
                        />
                        30 mins
                      </h4>
                    </div>
                    <div className="text-sm box-border caret-transparent leading-[25.2px] text-nowrap md:text-base md:leading-[28.8px] md:text-wrap"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/arabic-fattoush-salad"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/255.jpg"
                        alt="Arabic Fattoush Salad"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/arabic-fattoush-salad"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Arabic Fattoush Salad
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        30 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/broccoli-and-chicken-stir-fry"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/272.jpg"
                        alt="Broccoli And Chicken Stir-Fry"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/broccoli-and-chicken-stir-fry"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Broccoli And Chicken Stir-Fry
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        35 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/spicy-thai-basil-chicken-pad-krapow-gai"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/292.jpg"
                        alt="Spicy Thai Basil Chicken (Pad Krapow Gai)"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/spicy-thai-basil-chicken-pad-krapow-gai"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Spicy Thai Basil Chicken (Pad Krapow Gai)
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        25 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/general-tsos-chicken"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/279.jpg"
                        alt="General Tso's Chicken"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/general-tsos-chicken"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          General Tso&#39;s Chicken
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        50 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
                <li className="box-content caret-black list-item float-none h-auto min-h-0 w-auto mt-0 px-0 md:aspect-auto md:box-border md:caret-transparent md:block md:float-left md:h-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[234px] md:[mask-position:0%] md:bg-left-top md:mt-4 md:px-2 md:scroll-m-0 md:scroll-p-[auto]">
                  <article className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                    <a
                      href="/blogs/recipes/orange-chicken-1"
                      className="box-content caret-black inline rounded-none md:aspect-square md:box-border md:caret-transparent md:block md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[10px] hover:text-green-600 hover:border-green-600"
                    >
                      <img
                        src="https://c.animaapp.com/mi6czodovCQU8X/assets/281.jpg"
                        alt="Orange Chicken"
                        className="box-content caret-black h-auto max-w-none object-fill w-auto md:aspect-[auto_600_/_450] md:box-border md:caret-transparent md:h-full md:max-w-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[600px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                      />
                    </a>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                      <h3 className="text-[18.72px] font-bold box-content caret-black clear-none leading-[normal] pt-0 md:text-[13px] md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[16.9px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pt-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/recipes/orange-chicken-1"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Orange Chicken
                        </a>
                      </h3>
                      <h4 className="text-base font-bold box-content caret-black clear-none leading-[normal] mb-0 pt-0 md:text-xs md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[15.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:pt-[5px] md:scroll-m-0 md:scroll-p-[auto]">
                        <img
                          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-4.svg"
                          alt="Icon"
                          className="box-content caret-black block h-auto w-auto md:aspect-auto md:box-border md:caret-transparent md:inline md:h-4 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-4 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                        />
                        2 hrs 50 mins
                      </h4>
                    </div>
                    <div className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></div>
                  </article>
                </li>
              </div>
            </div>
            <button className="static text-black text-[13.3333px] [align-items:normal] bg-zinc-100 caret-black inline-block h-auto justify-normal leading-[normal] text-center transform-none w-auto z-auto rounded-none right-auto top-auto font-arial md:absolute md:text-base md:items-center md:aspect-auto md:bg-white/70 md:caret-transparent md:flex md:h-[34px] md:justify-center md:leading-[28.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-y-[-50.0%] md:w-[34px] md:z-[1] md:[mask-position:0%] md:bg-left-top md:p-0 md:scroll-m-0 md:scroll-p-[auto] md:rounded-[50%] md:right-2.5 md:top-2/4 md:font-open_sans hover:bg-white">
              <i className="md:font-black md:aspect-auto md:box-border md:caret-transparent md:block md:leading-4 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-black before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-4 before:md:list-outside before:md:list-none before:md:pointer-events-auto before:md:text-center before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
            </button>
          </ul>
        </div>
      </section>
    </div>
  );
};
