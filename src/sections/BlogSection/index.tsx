import { BlogCard } from "@/components/BlogCard";

export const BlogSection = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <div className="text-sm box-border caret-transparent leading-[25.2px] pb-[30px] md:text-base md:leading-[28.8px] md:pb-[90px]">
        <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
          <div className="text-sm box-border caret-transparent flex flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]">
            <div className="relative text-sm box-border caret-transparent basis-auto shrink leading-[25.2px] max-w-none w-full px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full">
              <div className="text-sm box-border caret-transparent leading-[25.2px] text-center mb-5 md:text-base md:leading-[28.8px]">
                <h1 className="text-xl font-bold box-border caret-transparent clear-both leading-5 mb-[15px] md:text-2xl md:leading-6">
                  Recent Blogs
                </h1>
              </div>
            </div>
          </div>
          <div
            role="toolbar"
            className="relative text-sm box-border caret-transparent flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]"
          >
            <a className="static text-base bg-transparent box-content caret-black inline h-auto leading-[normal] opacity-100 text-start transform-none visible w-auto z-auto rounded-none left-auto top-auto md:absolute md:text-xl md:aspect-auto md:bg-white md:box-border md:caret-transparent md:block md:h-[50px] md:leading-[48px] md:opacity-0 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-center md:decoration-auto md:underline-offset-auto md:translate-y-[-50.0%] md:invisible md:w-[50px] md:z-[1] md:border md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[100%] md:border-solid md:left-[15px] md:top-2/4 hover:text-white hover:bg-green-600 hover:border-green-600">
              <i
                alt="Arrow Icon"
                className="md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-5 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:px-0.5 md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:text-xl before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-5 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-center before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:border-separate before:md:font-font_awesome_5_free"
              ></i>
            </a>
            <div className="static text-base box-content caret-black leading-[normal] md:relative md:aspect-auto md:box-border md:caret-transparent md:leading-[28.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
              <div
                role="listbox"
                className="static box-content caret-black transform-none w-auto mx-0 left-auto top-auto md:relative md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:translate-x-[-1200px] md:w-[4800px] md:[mask-position:0%] md:bg-left-top md:mx-auto md:scroll-m-0 md:scroll-p-[auto] md:left-0 md:top-0 before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:table before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-manrope after:md:accent-auto after:md:box-border after:md:caret-transparent after:md:clear-both after:md:text-gray-900 after:md:table after:md:text-base after:md:not-italic after:md:normal-nums after:md:font-normal after:md:tracking-[normal] after:md:leading-[28.8px] after:md:list-outside after:md:list-disc after:md:pointer-events-auto after:md:text-left after:md:no-underline after:md:indent-[0px] after:md:normal-case after:md:visible after:md:border-separate after:md:font-manrope"
              >
                <BlogCard />
                <div
                  role="option"
                  className="static box-content caret-black basis-auto shrink float-none h-auto max-w-none min-h-0 w-auto px-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-full md:shrink-0 md:float-left md:h-full md:max-w-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[400px] md:[mask-position:0%] md:bg-left-top md:px-[15px] md:scroll-m-0 md:scroll-p-[auto]"
                >
                  <div className="static bg-none bg-repeat bg-auto box-content caret-black my-0 md:relative md:aspect-auto md:bg-[url('https://freshbasket.com.pk/cdn/shop/articles/fresh-pomegranate-dark-surface_large.jpg?v=1763546264')] md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-100 md:[mask-position:0%] md:bg-center md:mt-px md:mb-[30px] md:scroll-m-0 md:scroll-p-[auto] md:border-2 md:border-solid before:md:accent-auto before:md:bg-gray-900 before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:block before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:h-[0%] before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-disc before:md:opacity-0 before:md:pointer-events-auto before:md:absolute before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:w-full before:md:border-separate before:md:left-0 before:md:top-0 before:md:font-manrope">
                    <div className="static bg-transparent box-content caret-black mx-0 md:relative md:aspect-auto md:bg-white md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mx-auto md:p-[30px] md:scroll-m-0 md:scroll-p-[auto]">
                      <div className="box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:scroll-m-0 md:scroll-p-[auto]">
                        <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]"></ul>
                      </div>
                      <h3 className="font-bold box-content caret-black clear-none leading-[normal] mb-0 md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[20.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/news/pomegranate-juice-vs-fresh-pomegranate-which-is-better"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Pomegranate Juice vs Fresh Pomegranate: Which Is
                          Better?
                        </a>
                      </h3>
                      <p className="text-base box-content caret-black leading-[normal] mb-0 md:text-sm md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[21px] md:scroll-m-0 md:scroll-p-[auto]">
                        Understanding Pomegranate and Its Benefits Pomegranate
                        is a nutrient-packed fruit that has gained global
                        popularity. Its bright red seeds are rich ...
                      </p>
                      <div className="[align-items:normal] box-content caret-black block justify-normal pt-0 border-t-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-between md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:pt-5 md:scroll-m-0 md:scroll-p-[auto] md:border-t">
                        <div className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                          <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]">
                            <li className="static text-base box-content caret-black list-item leading-[normal] normal-case font-times md:relative md:text-xs md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[21.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:capitalize md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                              <i className="md:text-green-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-3 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[5px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-green-600 before:md:text-xs before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-3 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:capitalize before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
                              November 13, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 font-times md:text-green-600 md:text-sm md:font-bold md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                          <a
                            href="/blogs/news/pomegranate-juice-vs-fresh-pomegranate-which-is-better"
                            className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="static box-content caret-black basis-auto shrink float-none h-auto max-w-none min-h-0 w-auto px-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-full md:shrink-0 md:float-left md:h-full md:max-w-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[400px] md:[mask-position:0%] md:bg-left-top md:px-[15px] md:scroll-m-0 md:scroll-p-[auto]"
                >
                  <div className="static bg-none bg-repeat bg-auto box-content caret-black my-0 md:relative md:aspect-auto md:bg-[url('https://freshbasket.com.pk/cdn/shop/articles/fresh-pomegranate-wooden-table_large.jpg?v=1763546014')] md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-100 md:[mask-position:0%] md:bg-center md:mt-px md:mb-[30px] md:scroll-m-0 md:scroll-p-[auto] md:border-2 md:border-solid before:md:accent-auto before:md:bg-gray-900 before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:block before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:h-[0%] before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-disc before:md:opacity-0 before:md:pointer-events-auto before:md:absolute before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:w-full before:md:border-separate before:md:left-0 before:md:top-0 before:md:font-manrope">
                    <div className="static bg-transparent box-content caret-black mx-0 md:relative md:aspect-auto md:bg-white md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mx-auto md:p-[30px] md:scroll-m-0 md:scroll-p-[auto]">
                      <div className="box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:scroll-m-0 md:scroll-p-[auto]">
                        <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]"></ul>
                      </div>
                      <h3 className="font-bold box-content caret-black clear-none leading-[normal] mb-0 md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[20.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/news/how-pomegranate-helps-in-boosting-immunity-naturally"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          How Pomegranate Helps in Boosting Immunity Naturally
                        </a>
                      </h3>
                      <p className="text-base box-content caret-black leading-[normal] mb-0 md:text-sm md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[21px] md:scroll-m-0 md:scroll-p-[auto]">
                        Why Immunity Matters and the Magic of Pomegranate Your
                        immune system protects you from illness every day. It
                        acts as a shield against infections, v...
                      </p>
                      <div className="[align-items:normal] box-content caret-black block justify-normal pt-0 border-t-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-between md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:pt-5 md:scroll-m-0 md:scroll-p-[auto] md:border-t">
                        <div className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                          <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]">
                            <li className="static text-base box-content caret-black list-item leading-[normal] normal-case font-times md:relative md:text-xs md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[21.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:capitalize md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                              <i className="md:text-green-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-3 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[5px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-green-600 before:md:text-xs before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-3 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:capitalize before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
                              November 12, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 font-times md:text-green-600 md:text-sm md:font-bold md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                          <a
                            href="/blogs/news/how-pomegranate-helps-in-boosting-immunity-naturally"
                            className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="relative text-sm box-border caret-transparent basis-auto shrink float-left h-full leading-[25.2px] max-w-none min-h-px w-screen px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full md:w-[400px]"
                >
                  <div className="relative text-sm bg-[url('https://freshbasket.com.pk/cdn/shop/articles/pomegranates_6e09348e-3cae-4d87-9a6b-5e61000bf8fc_large.jpg?v=1763546831')] bg-no-repeat bg-cover box-border caret-transparent leading-[25.2px] border-slate-100 bg-center mt-px mb-[30px] border-2 border-solid md:text-base md:leading-[28.8px]">
                    <div className="relative text-sm bg-white box-border caret-transparent leading-[25.2px] mx-auto p-[30px] md:text-base md:leading-[28.8px]">
                      <div className="text-sm box-border caret-transparent leading-[25.2px] mb-[15px] md:text-base md:leading-[28.8px]">
                        <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                      </div>
                      <h3 className="font-bold box-border caret-transparent clear-both leading-[20.8px] mb-2.5">
                        <a
                          href="/blogs/news/skin-benefits-of-pomegranate-a-natural-beauty-booster-1"
                          className="box-border caret-transparent hover:text-green-600 hover:border-green-600"
                        >
                          How to Add Pomegranate to Your Daily Diet (Easy Tips)
                        </a>
                      </h3>
                      <p className="text-sm box-border caret-transparent leading-[25.2px] mb-[21px]">
                        Why Pomegranate Is a Superfood Pomegranate is a vibrant
                        fruit packed with antioxidants, vitamins, and minerals.
                        Many people spell it as Pomegrenate...
                      </p>
                      <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-slate-200 pt-5 border-t md:text-base md:leading-[28.8px]">
                        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
                            <li className="relative text-xs box-border caret-transparent inline-block leading-[21.6px] capitalize font-nunito">
                              <i className="text-green-600 box-border caret-transparent inline-block leading-3 mr-[5px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-green-600 before:text-xs before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-3 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:capitalize before:visible before:border-separate before:font-font_awesome_5_free"></i>
                              November 19, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-green-600 text-sm font-bold box-border caret-transparent leading-[25.2px] font-nunito">
                          <a
                            href="/blogs/news/skin-benefits-of-pomegranate-a-natural-beauty-booster-1"
                            className="box-border caret-transparent"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="relative text-sm box-border caret-transparent basis-auto shrink float-left h-full leading-[25.2px] max-w-none min-h-px w-screen px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full md:w-[400px]"
                >
                  <div className="relative text-sm bg-[url('https://freshbasket.com.pk/cdn/shop/articles/61f404cb2a6c600a4720366a_how--to--open_large.jpg?v=1763547039')] bg-no-repeat bg-cover box-border caret-transparent leading-[25.2px] border-slate-100 bg-center mt-px mb-[30px] border-2 border-solid md:text-base md:leading-[28.8px]">
                    <div className="relative text-sm bg-white box-border caret-transparent leading-[25.2px] mx-auto p-[30px] md:text-base md:leading-[28.8px]">
                      <div className="text-sm box-border caret-transparent leading-[25.2px] mb-[15px] md:text-base md:leading-[28.8px]">
                        <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                      </div>
                      <h3 className="font-bold box-border caret-transparent clear-both leading-[20.8px] mb-2.5">
                        <a
                          href="/blogs/news/nutritional-value-of-pomegranate-vitamins-calories-more"
                          className="box-border caret-transparent hover:text-green-600 hover:border-green-600"
                        >
                          Nutritional Value of Pomegranate: Vitamins, Calories
                          &amp; More
                        </a>
                      </h3>
                      <p className="text-sm box-border caret-transparent leading-[25.2px] mb-[21px]">
                        Introduction to Pomegranate Pomegranate is a vibrant
                        fruit packed with flavor and nutrients. Many people
                        spell it Pomegrenate, but the health benef...
                      </p>
                      <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-slate-200 pt-5 border-t md:text-base md:leading-[28.8px]">
                        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
                            <li className="relative text-xs box-border caret-transparent inline-block leading-[21.6px] capitalize font-nunito">
                              <i className="text-green-600 box-border caret-transparent inline-block leading-3 mr-[5px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-green-600 before:text-xs before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-3 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:capitalize before:visible before:border-separate before:font-font_awesome_5_free"></i>
                              November 18, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-green-600 text-sm font-bold box-border caret-transparent leading-[25.2px] font-nunito">
                          <a
                            href="/blogs/news/nutritional-value-of-pomegranate-vitamins-calories-more"
                            className="box-border caret-transparent"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="relative text-sm box-border caret-transparent basis-auto shrink float-left h-full leading-[25.2px] max-w-none min-h-px w-screen px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full md:w-[400px]"
                >
                  <div className="relative text-sm bg-[url('https://freshbasket.com.pk/cdn/shop/articles/Pomegranate_large.jpg?v=1763546969')] bg-no-repeat bg-cover box-border caret-transparent leading-[25.2px] border-slate-100 bg-center mt-px mb-[30px] border-2 border-solid md:text-base md:leading-[28.8px]">
                    <div className="relative text-sm bg-white box-border caret-transparent leading-[25.2px] mx-auto p-[30px] md:text-base md:leading-[28.8px]">
                      <div className="text-sm box-border caret-transparent leading-[25.2px] mb-[15px] md:text-base md:leading-[28.8px]">
                        <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                      </div>
                      <h3 className="font-bold box-border caret-transparent clear-both leading-[20.8px] mb-2.5">
                        <a
                          href="/blogs/news/pomegranate-for-weight-loss-does-it-really-work"
                          className="box-border caret-transparent hover:text-green-600 hover:border-green-600"
                        >
                          Pomegranate for Weight Loss: Does It Really Work?
                        </a>
                      </h3>
                      <p className="text-sm box-border caret-transparent leading-[25.2px] mb-[21px]">
                        Understanding Pomegranate and Its Potential Pomegranate
                        is a vibrant fruit packed with antioxidants, vitamins,
                        and minerals. Many people spell it a...
                      </p>
                      <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-slate-200 pt-5 border-t md:text-base md:leading-[28.8px]">
                        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
                            <li className="relative text-xs box-border caret-transparent inline-block leading-[21.6px] capitalize font-nunito">
                              <i className="text-green-600 box-border caret-transparent inline-block leading-3 mr-[5px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-green-600 before:text-xs before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-3 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:capitalize before:visible before:border-separate before:font-font_awesome_5_free"></i>
                              November 17, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-green-600 text-sm font-bold box-border caret-transparent leading-[25.2px] font-nunito">
                          <a
                            href="/blogs/news/pomegranate-for-weight-loss-does-it-really-work"
                            className="box-border caret-transparent"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="relative text-sm box-border caret-transparent basis-auto shrink float-left h-full leading-[25.2px] max-w-none min-h-px w-screen px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full md:w-[400px]"
                >
                  <div className="relative text-sm bg-[url('https://freshbasket.com.pk/cdn/shop/articles/close-up-photo-fresh-sliced-pomegranate-sliced-whole_large.jpg?v=1763546380')] bg-no-repeat bg-cover box-border caret-transparent leading-[25.2px] border-slate-100 bg-center mt-px mb-[30px] border-2 border-solid md:text-base md:leading-[28.8px]">
                    <div className="relative text-sm bg-white box-border caret-transparent leading-[25.2px] mx-auto p-[30px] md:text-base md:leading-[28.8px]">
                      <div className="text-sm box-border caret-transparent leading-[25.2px] mb-[15px] md:text-base md:leading-[28.8px]">
                        <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                      </div>
                      <h3 className="font-bold box-border caret-transparent clear-both leading-[20.8px] mb-2.5">
                        <a
                          href="/blogs/news/skin-benefits-of-pomegranate-a-natural-beauty-booster"
                          className="box-border caret-transparent hover:text-green-600 hover:border-green-600"
                        >
                          Skin Benefits of Pomegranate: A Natural Beauty Booster
                        </a>
                      </h3>
                      <p className="text-sm box-border caret-transparent leading-[25.2px] mb-[21px]">
                        Why Pomegranate Is a Skin Superfood Pomegranate is more
                        than a delicious fruit. Its vibrant seeds are packed
                        with antioxidants, vitamins, and miner...
                      </p>
                      <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-slate-200 pt-5 border-t md:text-base md:leading-[28.8px]">
                        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
                            <li className="relative text-xs box-border caret-transparent inline-block leading-[21.6px] capitalize font-nunito">
                              <i className="text-green-600 box-border caret-transparent inline-block leading-3 mr-[5px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-green-600 before:text-xs before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-3 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:capitalize before:visible before:border-separate before:font-font_awesome_5_free"></i>
                              November 14, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-green-600 text-sm font-bold box-border caret-transparent leading-[25.2px] font-nunito">
                          <a
                            href="/blogs/news/skin-benefits-of-pomegranate-a-natural-beauty-booster"
                            className="box-border caret-transparent"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="relative text-sm box-border caret-transparent basis-auto shrink float-left h-full leading-[25.2px] max-w-none min-h-px w-screen px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full md:w-[400px]"
                >
                  <div className="relative text-sm bg-[url('https://freshbasket.com.pk/cdn/shop/articles/fresh-pomegranate-dark-surface_large.jpg?v=1763546264')] bg-no-repeat bg-cover box-border caret-transparent leading-[25.2px] border-slate-100 bg-center mt-px mb-[30px] border-2 border-solid md:text-base md:leading-[28.8px]">
                    <div className="relative text-sm bg-white box-border caret-transparent leading-[25.2px] mx-auto p-[30px] md:text-base md:leading-[28.8px]">
                      <div className="text-sm box-border caret-transparent leading-[25.2px] mb-[15px] md:text-base md:leading-[28.8px]">
                        <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                      </div>
                      <h3 className="font-bold box-border caret-transparent clear-both leading-[20.8px] mb-2.5">
                        <a
                          href="/blogs/news/pomegranate-juice-vs-fresh-pomegranate-which-is-better"
                          className="box-border caret-transparent hover:text-green-600 hover:border-green-600"
                        >
                          Pomegranate Juice vs Fresh Pomegranate: Which Is
                          Better?
                        </a>
                      </h3>
                      <p className="text-sm box-border caret-transparent leading-[25.2px] mb-[21px]">
                        Understanding Pomegranate and Its Benefits Pomegranate
                        is a nutrient-packed fruit that has gained global
                        popularity. Its bright red seeds are rich ...
                      </p>
                      <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-slate-200 pt-5 border-t md:text-base md:leading-[28.8px]">
                        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
                            <li className="relative text-xs box-border caret-transparent inline-block leading-[21.6px] capitalize font-nunito">
                              <i className="text-green-600 box-border caret-transparent inline-block leading-3 mr-[5px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-green-600 before:text-xs before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-3 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:capitalize before:visible before:border-separate before:font-font_awesome_5_free"></i>
                              November 13, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-green-600 text-sm font-bold box-border caret-transparent leading-[25.2px] font-nunito">
                          <a
                            href="/blogs/news/pomegranate-juice-vs-fresh-pomegranate-which-is-better"
                            className="box-border caret-transparent"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="relative text-sm box-border caret-transparent basis-auto shrink float-left h-full leading-[25.2px] max-w-none min-h-px w-screen px-[15px] md:text-base md:basis-full md:shrink-0 md:leading-[28.8px] md:max-w-full md:w-[400px]"
                >
                  <div className="relative text-sm bg-[url('https://freshbasket.com.pk/cdn/shop/articles/fresh-pomegranate-wooden-table_large.jpg?v=1763546014')] bg-no-repeat bg-cover box-border caret-transparent leading-[25.2px] border-slate-100 bg-center mt-px mb-[30px] border-2 border-solid md:text-base md:leading-[28.8px]">
                    <div className="relative text-sm bg-white box-border caret-transparent leading-[25.2px] mx-auto p-[30px] md:text-base md:leading-[28.8px]">
                      <div className="text-sm box-border caret-transparent leading-[25.2px] mb-[15px] md:text-base md:leading-[28.8px]">
                        <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]"></ul>
                      </div>
                      <h3 className="font-bold box-border caret-transparent clear-both leading-[20.8px] mb-2.5">
                        <a
                          href="/blogs/news/how-pomegranate-helps-in-boosting-immunity-naturally"
                          className="box-border caret-transparent hover:text-green-600 hover:border-green-600"
                        >
                          How Pomegranate Helps in Boosting Immunity Naturally
                        </a>
                      </h3>
                      <p className="text-sm box-border caret-transparent leading-[25.2px] mb-[21px]">
                        Why Immunity Matters and the Magic of Pomegranate Your
                        immune system protects you from illness every day. It
                        acts as a shield against infections, v...
                      </p>
                      <div className="text-sm items-center box-border caret-transparent flex justify-between leading-[25.2px] border-slate-200 pt-5 border-t md:text-base md:leading-[28.8px]">
                        <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                          <ul className="text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
                            <li className="relative text-xs box-border caret-transparent inline-block leading-[21.6px] capitalize font-nunito">
                              <i className="text-green-600 box-border caret-transparent inline-block leading-3 mr-[5px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-green-600 before:text-xs before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-3 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:capitalize before:visible before:border-separate before:font-font_awesome_5_free"></i>
                              November 12, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-green-600 text-sm font-bold box-border caret-transparent leading-[25.2px] font-nunito">
                          <a
                            href="/blogs/news/how-pomegranate-helps-in-boosting-immunity-naturally"
                            className="box-border caret-transparent"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="static box-content caret-black basis-auto shrink float-none h-auto max-w-none min-h-0 w-auto px-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-full md:shrink-0 md:float-left md:h-full md:max-w-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[400px] md:[mask-position:0%] md:bg-left-top md:px-[15px] md:scroll-m-0 md:scroll-p-[auto]"
                >
                  <div className="static bg-none bg-repeat bg-auto box-content caret-black my-0 md:relative md:aspect-auto md:bg-[url('https://freshbasket.com.pk/cdn/shop/articles/pomegranates_6e09348e-3cae-4d87-9a6b-5e61000bf8fc_large.jpg?v=1763546831')] md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-100 md:[mask-position:0%] md:bg-center md:mt-px md:mb-[30px] md:scroll-m-0 md:scroll-p-[auto] md:border-2 md:border-solid before:md:accent-auto before:md:bg-gray-900 before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:block before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:h-[0%] before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-disc before:md:opacity-0 before:md:pointer-events-auto before:md:absolute before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:w-full before:md:border-separate before:md:left-0 before:md:top-0 before:md:font-manrope">
                    <div className="static bg-transparent box-content caret-black mx-0 md:relative md:aspect-auto md:bg-white md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mx-auto md:p-[30px] md:scroll-m-0 md:scroll-p-[auto]">
                      <div className="box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:scroll-m-0 md:scroll-p-[auto]">
                        <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]"></ul>
                      </div>
                      <h3 className="font-bold box-content caret-black clear-none leading-[normal] mb-0 md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[20.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/news/skin-benefits-of-pomegranate-a-natural-beauty-booster-1"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          How to Add Pomegranate to Your Daily Diet (Easy Tips)
                        </a>
                      </h3>
                      <p className="text-base box-content caret-black leading-[normal] mb-0 md:text-sm md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[21px] md:scroll-m-0 md:scroll-p-[auto]">
                        Why Pomegranate Is a Superfood Pomegranate is a vibrant
                        fruit packed with antioxidants, vitamins, and minerals.
                        Many people spell it as Pomegrenate...
                      </p>
                      <div className="[align-items:normal] box-content caret-black block justify-normal pt-0 border-t-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-between md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:pt-5 md:scroll-m-0 md:scroll-p-[auto] md:border-t">
                        <div className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                          <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]">
                            <li className="static text-base box-content caret-black list-item leading-[normal] normal-case font-times md:relative md:text-xs md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[21.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:capitalize md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                              <i className="md:text-green-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-3 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[5px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-green-600 before:md:text-xs before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-3 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:capitalize before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
                              November 19, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 font-times md:text-green-600 md:text-sm md:font-bold md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                          <a
                            href="/blogs/news/skin-benefits-of-pomegranate-a-natural-beauty-booster-1"
                            className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="static box-content caret-black basis-auto shrink float-none h-auto max-w-none min-h-0 w-auto px-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-full md:shrink-0 md:float-left md:h-full md:max-w-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[400px] md:[mask-position:0%] md:bg-left-top md:px-[15px] md:scroll-m-0 md:scroll-p-[auto]"
                >
                  <div className="static bg-none bg-repeat bg-auto box-content caret-black my-0 md:relative md:aspect-auto md:bg-[url('https://freshbasket.com.pk/cdn/shop/articles/61f404cb2a6c600a4720366a_how--to--open_large.jpg?v=1763547039')] md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-100 md:[mask-position:0%] md:bg-center md:mt-px md:mb-[30px] md:scroll-m-0 md:scroll-p-[auto] md:border-2 md:border-solid before:md:accent-auto before:md:bg-gray-900 before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:block before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:h-[0%] before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-disc before:md:opacity-0 before:md:pointer-events-auto before:md:absolute before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:w-full before:md:border-separate before:md:left-0 before:md:top-0 before:md:font-manrope">
                    <div className="static bg-transparent box-content caret-black mx-0 md:relative md:aspect-auto md:bg-white md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mx-auto md:p-[30px] md:scroll-m-0 md:scroll-p-[auto]">
                      <div className="box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:scroll-m-0 md:scroll-p-[auto]">
                        <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]"></ul>
                      </div>
                      <h3 className="font-bold box-content caret-black clear-none leading-[normal] mb-0 md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[20.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/news/nutritional-value-of-pomegranate-vitamins-calories-more"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Nutritional Value of Pomegranate: Vitamins, Calories
                          &amp; More
                        </a>
                      </h3>
                      <p className="text-base box-content caret-black leading-[normal] mb-0 md:text-sm md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[21px] md:scroll-m-0 md:scroll-p-[auto]">
                        Introduction to Pomegranate Pomegranate is a vibrant
                        fruit packed with flavor and nutrients. Many people
                        spell it Pomegrenate, but the health benef...
                      </p>
                      <div className="[align-items:normal] box-content caret-black block justify-normal pt-0 border-t-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-between md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:pt-5 md:scroll-m-0 md:scroll-p-[auto] md:border-t">
                        <div className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                          <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]">
                            <li className="static text-base box-content caret-black list-item leading-[normal] normal-case font-times md:relative md:text-xs md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[21.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:capitalize md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                              <i className="md:text-green-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-3 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[5px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-green-600 before:md:text-xs before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-3 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:capitalize before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
                              November 18, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 font-times md:text-green-600 md:text-sm md:font-bold md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                          <a
                            href="/blogs/news/nutritional-value-of-pomegranate-vitamins-calories-more"
                            className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="option"
                  className="static box-content caret-black basis-auto shrink float-none h-auto max-w-none min-h-0 w-auto px-0 md:relative md:aspect-auto md:box-border md:caret-transparent md:basis-full md:shrink-0 md:float-left md:h-full md:max-w-full md:min-h-px md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[400px] md:[mask-position:0%] md:bg-left-top md:px-[15px] md:scroll-m-0 md:scroll-p-[auto]"
                >
                  <div className="static bg-none bg-repeat bg-auto box-content caret-black my-0 md:relative md:aspect-auto md:bg-[url('https://freshbasket.com.pk/cdn/shop/articles/Pomegranate_large.jpg?v=1763546969')] md:bg-no-repeat md:bg-cover md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-100 md:[mask-position:0%] md:bg-center md:mt-px md:mb-[30px] md:scroll-m-0 md:scroll-p-[auto] md:border-2 md:border-solid before:md:accent-auto before:md:bg-gray-900 before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:block before:md:text-base before:md:not-italic before:md:normal-nums before:md:font-normal before:md:h-[0%] before:md:tracking-[normal] before:md:leading-[28.8px] before:md:list-outside before:md:list-disc before:md:opacity-0 before:md:pointer-events-auto before:md:absolute before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:w-full before:md:border-separate before:md:left-0 before:md:top-0 before:md:font-manrope">
                    <div className="static bg-transparent box-content caret-black mx-0 md:relative md:aspect-auto md:bg-white md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mx-auto md:p-[30px] md:scroll-m-0 md:scroll-p-[auto]">
                      <div className="box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[15px] md:scroll-m-0 md:scroll-p-[auto]">
                        <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]"></ul>
                      </div>
                      <h3 className="font-bold box-content caret-black clear-none leading-[normal] mb-0 md:aspect-auto md:box-border md:caret-transparent md:clear-both md:leading-[20.8px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-2.5 md:scroll-m-0 md:scroll-p-[auto]">
                        <a
                          href="/blogs/news/pomegranate-for-weight-loss-does-it-really-work"
                          className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] hover:text-green-600 hover:border-green-600"
                        >
                          Pomegranate for Weight Loss: Does It Really Work?
                        </a>
                      </h3>
                      <p className="text-base box-content caret-black leading-[normal] mb-0 md:text-sm md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[21px] md:scroll-m-0 md:scroll-p-[auto]">
                        Understanding Pomegranate and Its Potential Pomegranate
                        is a vibrant fruit packed with antioxidants, vitamins,
                        and minerals. Many people spell it a...
                      </p>
                      <div className="[align-items:normal] box-content caret-black block justify-normal pt-0 border-t-0 md:items-center md:aspect-auto md:box-border md:caret-transparent md:flex md:justify-between md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:pt-5 md:scroll-m-0 md:scroll-p-[auto] md:border-t">
                        <div className="box-content caret-black min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                          <ul className="box-content caret-black pl-10 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:pl-0 md:scroll-m-0 md:scroll-p-[auto]">
                            <li className="static text-base box-content caret-black list-item leading-[normal] normal-case font-times md:relative md:text-xs md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[21.6px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:capitalize md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                              <i className="md:text-green-600 md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-3 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[5px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-green-600 before:md:text-xs before:md:not-italic before:md:normal-nums before:md:font-normal before:md:tracking-[normal] before:md:leading-3 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:capitalize before:md:visible before:md:border-separate before:md:font-font_awesome_5_free"></i>
                              November 17, 2025
                            </li>
                          </ul>
                        </div>
                        <div className="text-black text-base font-normal box-content caret-black leading-[normal] min-h-0 min-w-0 font-times md:text-green-600 md:text-sm md:font-bold md:aspect-auto md:box-border md:caret-transparent md:leading-[25.2px] md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:font-nunito">
                          <a
                            href="/blogs/news/pomegranate-for-weight-loss-does-it-really-work"
                            className="box-content caret-black md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <a className="static text-base bg-transparent box-content caret-black inline h-auto leading-[normal] opacity-100 text-start transform-none visible w-auto z-auto rounded-none right-auto top-auto md:absolute md:text-xl md:aspect-auto md:bg-white md:box-border md:caret-transparent md:block md:h-[50px] md:leading-[48px] md:opacity-0 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-center md:decoration-auto md:underline-offset-auto md:translate-y-[-50.0%] md:invisible md:w-[50px] md:z-[1] md:border md:border-slate-200 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[100%] md:border-solid md:right-[15px] md:top-2/4 hover:text-white hover:bg-green-600 hover:border-green-600">
              <i
                alt="Arrow Icon"
                className="md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-5 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:px-0.5 md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_5_free before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-gray-900 before:md:text-xl before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-5 before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-center before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:invisible before:md:border-separate before:md:font-font_awesome_5_free"
              ></i>
            </a>
          </div>
          <div className="text-sm box-border caret-transparent leading-[25.2px] text-center md:text-base md:leading-[28.8px]">
            <a
              href="/blogs/news"
              className="text-orange-500 text-[15px] font-semibold box-border caret-transparent block tracking-[-0.75px] leading-[22px] text-right hover:text-green-600 hover:border-green-600"
            >
              View All Blogs{" "}
              <span className="box-border caret-transparent align-middle">
                <i className="font-black box-border caret-transparent inline-block leading-[15px] px-0.5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-orange-500 before:text-[15px] before:not-italic before:normal-nums before:font-black before:tracking-[-0.75px] before:leading-[15px] before:list-outside before:list-disc before:pointer-events-auto before:text-right before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
