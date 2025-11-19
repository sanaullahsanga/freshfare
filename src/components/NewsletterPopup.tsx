export const NewsletterPopup = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <div className="fixed text-sm bg-black/70 box-border caret-transparent leading-[25.2px] z-[4] inset-0 md:text-base md:leading-[28.8px]"></div>
      <div className="fixed text-sm box-border caret-transparent h-[400px] leading-[25.2px] w-[calc(100%_-_50px)] z-[999999] m-auto inset-0 md:text-base md:h-[500px] md:leading-[28.8px] md:w-[650px]">
        <div className="text-sm bg-neutral-200 bg-[url('https://c.animaapp.com/mi6czodovCQU8X/assets/36.webp')] bg-no-repeat bg-size-[70%] box-border caret-transparent h-full leading-[25.2px] text-center bg-right-bottom p-[15px] rounded-[15px] md:text-base md:leading-[28.8px] md:text-left md:p-10">
          <button className="absolute text-black text-sm items-center bg-white caret-transparent flex h-[30px] justify-center leading-[25.2px] text-center w-[30px] p-0 rounded-[50%] right-2.5 top-2.5 font-open_sans md:text-base md:leading-[28.8px]">
            <i className="text-sm font-black box-border caret-transparent block leading-[14px] font-font_awesome_5_free md:text-base md:leading-4 before:accent-auto before:box-border before:caret-transparent before:text-black before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free before:md:text-base before:md:leading-4"></i>
          </button>
          <div className="text-sm items-start box-border caret-transparent flex flex-col h-full leading-[25.2px] max-w-full text-center md:text-base md:leading-[28.8px] md:text-left">
            <h3 className="text-zinc-800 text-3xl font-bold box-border caret-transparent clear-both leading-[normal] max-w-[90%] text-center mb-[15px] md:text-[44px] md:text-left">
              Sign up to get{" "}
              <span className="relative text-3xl box-border caret-transparent text-center z-[1] md:text-[44px] md:text-left after:accent-auto after:bg-lime-600 after:box-border after:caret-transparent after:text-zinc-800 after:block after:text-3xl after:not-italic after:normal-nums after:font-bold after:h-[7px] after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:normal-case after:visible after:w-full after:z-[-1] after:border-separate after:bottom-2.5 after:inset-x-0 after:font-manrope after:md:text-[44px] after:md:h-[15px] after:md:text-left">
                10% off
              </span>
              on your first order.
            </h3>
            <div className="text-sm box-border caret-transparent leading-[25.2px] text-center w-full md:text-base md:leading-[28.8px] md:text-left md:w-auto">
              <form className="text-sm box-border caret-transparent leading-[25.2px] text-center md:text-base md:leading-[28.8px] md:text-left">
                <input
                  type="hidden"
                  name="form_type"
                  value="customer"
                  className="text-black text-sm bg-transparent box-border caret-transparent hidden h-[45px] leading-[25.2px] max-w-[90%] text-start w-full border border-neutral-200 mb-2.5 px-2.5 py-2 rounded-[15px] border-solid font-open_sans md:text-base md:h-auto md:leading-[28.8px] md:max-w-full"
                />
                <input
                  type="hidden"
                  name="utf8"
                  value="✓"
                  className="text-black text-sm bg-transparent box-border caret-transparent hidden h-[45px] leading-[25.2px] max-w-[90%] text-start w-full border border-neutral-200 mb-2.5 px-2.5 py-2 rounded-[15px] border-solid font-open_sans md:text-base md:h-auto md:leading-[28.8px] md:max-w-full"
                />
                <input
                  type="hidden"
                  name="contact[tags]"
                  value="newsletter"
                  className="text-black text-sm bg-transparent box-border caret-transparent hidden h-[45px] leading-[25.2px] max-w-[90%] text-start w-full border border-neutral-200 mb-2.5 px-2.5 py-2 rounded-[15px] border-solid font-open_sans md:text-base md:h-auto md:leading-[28.8px] md:max-w-full"
                />
                <input
                  type="email"
                  name="contact[email]"
                  value=""
                  placeholder="Enter your Email Address"
                  className="text-base box-border caret-transparent h-[45px] leading-[28.8px] max-w-[90%] text-start w-full border-slate-200 mb-2.5 pl-5 pr-10 py-2 rounded-[15px] border-solid font-open_sans md:h-[65px] md:max-w-full"
                />
                <button
                  type="submit"
                  name="commit"
                  className="text-white text-xl font-bold bg-lime-600 caret-transparent h-[45px] leading-9 max-w-60 text-center w-full p-0 rounded-[15px] font-open_sans md:h-[50px] md:max-w-none"
                >
                  <span className="box-border caret-transparent">
                    Subscribe
                  </span>
                </button>
              </form>
            </div>
            <div className="text-sm box-border caret-transparent leading-[25.2px] text-center w-full pt-[15px] md:text-base md:leading-[28.8px] md:text-left md:w-auto md:pt-[100px]">
              <h5 className="text-[10px] font-bold box-border caret-transparent clear-both leading-[13px] text-center mb-[15px] md:text-left">
                Terms &amp; Conditions:
              </h5>
              <h6 className="text-[10px] font-bold box-border caret-transparent clear-both leading-[normal] text-center mb-[15px] md:text-left">
                Offer valid for first-time customers shopping online in Karachi.{" "}
                <br className="box-border caret-transparent text-center md:text-left" />
                Offer not valid on wholesale items or multiple address orders.
                <br className="box-border caret-transparent text-center md:text-left" />
                Must be the first online purchase to qualify.
                <br className="box-border caret-transparent text-center md:text-left" />
              </h6>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed text-sm items-center bg-zinc-800 shadow-[rgba(103,103,103,0.5)_0px_-1px_10px_1px] box-border caret-transparent hidden h-full justify-center leading-[25.2px] max-h-[55px] w-full z-[11] overflow-hidden bottom-[90px] md:text-base md:leading-[28.8px] md:max-h-[76px] md:bottom-0">
        <div className="text-sm items-center box-border caret-transparent gap-x-[5px] flex justify-center leading-[25.2px] gap-y-[5px] px-2.5 md:text-base md:gap-x-[30px] md:leading-[28.8px] md:gap-y-[30px] md:px-0">
          <h6 className="text-white text-base font-bold box-border caret-transparent clear-both leading-[20.8px] md:text-[22px] md:leading-[28.6px]">
            New Customers: Get{" "}
            <span className="text-base border-b-green-600 box-border caret-transparent leading-[20.8px] border-t-white border-b-[3px] border-x-white md:text-[22px] md:leading-[28.6px]">
              10% off
            </span>
            on your first order.
          </h6>
          <button className="text-white text-sm font-bold bg-green-600 caret-transparent block shrink-0 leading-[25.2px] text-center px-2.5 py-2 rounded-[35px] font-open_sans md:text-base md:shrink md:leading-[28.8px] md:px-[35px] md:py-[5px]">
            Redeem Offer
          </button>
          <button className="text-white text-base bg-transparent caret-transparent block leading-[28.8px] mt-[-15px] text-center p-0 font-open_sans">
            <i className="font-black box-border caret-transparent inline-block leading-4 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-white before:text-base before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-4 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
