import { HeaderTop } from "@/sections/Header/components/HeaderTop";

export const Header = () => {
  return (
    <header className="fixed text-sm box-border caret-transparent leading-[25.2px] w-full z-[999] mt-[15px] md:relative md:text-base md:leading-[28.8px] md:w-auto md:mt-0">
      <HeaderTop />
    </header>
  );
};
