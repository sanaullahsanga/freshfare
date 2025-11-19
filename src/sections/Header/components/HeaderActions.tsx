import { LocationSelector } from "@/components/LocationSelector";
import { HeaderIcons } from "@/sections/Header/components/HeaderIcons";

export const HeaderActions = () => {
  return (
    <div className="static text-sm box-border caret-transparent basis-0 grow leading-[25.2px] max-w-full w-full pl-0 pr-[5px] md:relative md:text-base md:leading-[28.8px] md:px-[15px]">
      <div className="text-sm items-center box-border caret-transparent flex justify-end leading-[25.2px] md:text-base md:justify-between md:leading-[28.8px]">
        <LocationSelector />
        <div className="text-sm items-center box-border caret-transparent flex justify-end leading-[25.2px] md:text-base md:leading-[28.8px]">
          <HeaderIcons />
        </div>
      </div>
    </div>
  );
};
