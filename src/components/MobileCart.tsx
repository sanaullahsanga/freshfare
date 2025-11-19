export const MobileCart = () => {
  return (
    <div className="fixed text-sm bg-white box-border caret-transparent h-[1000px] leading-[25.2px] translate-x-[100.0%] w-[300px] z-[99999] overflow-hidden pl-[30px] pr-2.5 py-5 right-0 top-0 md:text-base md:leading-[28.8px] md:w-[400px]">
      <div className="relative text-sm box-border caret-transparent flex flex-col h-full leading-[25.2px] overflow-x-hidden overflow-y-auto z-[9] pr-5 md:text-base md:leading-[28.8px]">
        <div className="text-sm items-center border-b-zinc-100 border-l-gray-900 border-r-gray-900 border-t-gray-900 box-border caret-transparent flex justify-between leading-[25.2px] mb-[25px] pb-[15px] border-b md:text-base md:leading-[28.8px]">
          <span className="text-sm font-bold box-border caret-transparent block leading-[25.2px] md:text-base md:leading-[28.8px]">
            Cart
          </span>
          <button className="text-black text-3xl bg-transparent caret-transparent block leading-[54px] text-center px-[15px] py-0 font-open_sans">
            ×
          </button>
        </div>
        <div className="text-sm box-border caret-transparent leading-[25.2px] max-h-[calc(100%_-_305px)] overflow-auto md:text-base md:leading-[28.8px]">
          <h5 className="text-base font-bold box-border caret-transparent clear-both leading-[20.8px] mb-[15px] md:text-lg md:leading-[23.4px]">
            Your cart is currently empty.
          </h5>
        </div>
        <div className="text-sm box-border caret-transparent hidden leading-[25.2px] max-h-[calc(100%_-_305px)] overflow-auto md:text-base md:leading-[28.8px]"></div>
        <div className="text-sm box-border caret-transparent hidden leading-[25.2px] mt-[25px] md:text-base md:leading-[28.8px]">
          <div className="text-sm border-b-slate-200 border-l-gray-900 border-r-gray-900 border-t-slate-200 box-border caret-transparent leading-[25.2px] py-5 border-b border-t md:text-base md:leading-[28.8px]">
            <h5 className="text-sm font-bold items-center box-border caret-transparent clear-both flex justify-between leading-[18.2px]">
              Subtotal:{" "}
              <span className="text-green-600 box-border caret-transparent block">
                Rs.0
              </span>
            </h5>
          </div>
          <div className="text-sm box-border caret-transparent flex justify-between leading-[25.2px] pt-[25px] pb-[15px] md:text-base md:leading-[28.8px]">
            <a
              href="/cart"
              className="relative text-white text-xs font-bold bg-green-600 box-border caret-transparent block leading-[18px] text-center uppercase text-nowrap align-middle z-[1] border mr-[15px] mb-[5px] px-5 py-2.5 rounded-[5px] border-solid border-transparent font-nunito md:px-10 md:py-[17px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-bold after:h-full after:tracking-[normal] after:leading-[18px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:uppercase after:text-nowrap after:visible after:w-[0%] after:z-[-1] after:border-separate after:left-0 after:top-0 after:font-nunito hover:text-gray-900 hover:bg-gray-900"
            >
              View Cart
            </a>
            <a
              href="/checkout"
              className="relative text-white text-xs font-bold bg-gray-900 box-border caret-transparent block leading-[18px] text-center uppercase text-nowrap align-middle z-[1] border mb-[5px] px-5 py-2.5 rounded-[5px] border-solid border-transparent font-nunito md:px-10 md:py-[17px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-bold after:h-full after:tracking-[normal] after:leading-[18px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:uppercase after:text-nowrap after:visible after:w-[0%] after:z-[-1] after:border-separate after:right-0 after:top-0 after:font-nunito hover:text-gray-900 hover:bg-green-600"
            >
              Checkout
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
