import { SliderContainer } from "@/sections/HeroSlider/components/SliderContainer";
import { SliderDots } from "@/sections/HeroSlider/components/SliderDots";

export const HeroSlider = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <section className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
        <div
          role="toolbar"
          className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]"
        >
          <ul className="relative text-sm box-border caret-transparent leading-[25.2px] pl-0 md:text-base md:leading-[28.8px]">
            <SliderContainer />
            <SliderDots />
          </ul>
        </div>
      </section>
    </div>
  );
};
