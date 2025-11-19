export const Logo = () => {
  return (
    <div className="text-sm items-center box-border caret-transparent gap-x-[15px] flex h-full leading-[25.2px] min-w-[100px] gap-y-[15px] text-nowrap md:text-base md:leading-[28.8px] md:min-w-[185px]">
      <a
        href="#ltn__utilize-mobile-menu"
        className="text-2xl font-semibold box-border caret-transparent contents tracking-[1px] leading-[43.2px] text-nowrap md:text-3xl md:leading-[54px]"
      >
        <img
          src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-1.svg"
          alt="Icon"
          className="text-2xl box-border caret-transparent hidden h-[17px] leading-[43.2px] text-nowrap w-6 md:text-3xl md:leading-[54px]"
        />
      </a>
      <a
        href="/"
        className="text-2xl font-semibold box-border caret-transparent contents tracking-[1px] leading-[43.2px] text-nowrap md:text-3xl md:leading-[54px]"
      >
        <img
          src="https://c.animaapp.com/mi6czodovCQU8X/assets/90.png"
          alt="Fresh Basket"
          className="text-2xl box-border caret-transparent brightness-0 invert-[1] h-[50px] leading-[43.2px] max-w-full object-contain text-nowrap w-[70%] md:text-3xl md:h-auto md:leading-[54px] md:object-fill md:w-auto"
        />
      </a>
    </div>
  );
};
