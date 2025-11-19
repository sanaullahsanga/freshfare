import { HeroSlider } from "@/sections/HeroSlider";
import { CategorySection } from "@/sections/CategorySection";
import { FeaturedCategories } from "@/sections/FeaturedCategories";
import { ProductSection } from "@/sections/ProductSection";
import { WeeklyBestsellers } from "@/sections/WeeklyBestsellers";
import { FreshFromOven } from "@/sections/FreshFromOven";
import { InSeasonFruits } from "@/sections/InSeasonFruits";
import { PremiumDates } from "@/sections/PremiumDates";
import { RecipeSlider } from "@/sections/RecipeSlider";
import { BrandLogos } from "@/sections/BrandLogos";
import { SayCheeseSection } from "@/sections/SayCheeseSection";
import { AllTimeBestsellers } from "@/sections/AllTimeBestsellers";
import { BlogSection } from "@/sections/BlogSection";

export const Main = () => {
  return (
    <main className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <HeroSlider />
      <CategorySection />
      <FeaturedCategories />
      <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
        <section className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
          <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
            <div className="text-sm box-border caret-transparent leading-[25.2px] w-full mx-auto md:text-base md:leading-[28.8px]">
              <a
                href=""
                className="text-sm box-border caret-transparent block leading-[25.2px] md:text-base md:leading-[28.8px] hover:text-green-600 hover:border-green-600"
              >
                <picture className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/183.jpg"
                    alt=""
                    className="text-sm box-border caret-transparent leading-[25.2px] max-w-full w-full md:text-base md:leading-[28.8px]"
                  />
                </picture>
              </a>
            </div>
          </div>
        </section>
      </div>
      <ProductSection />
      <WeeklyBestsellers />
      <FreshFromOven />
      <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
        <section className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
          <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
            <div className="text-sm box-border caret-transparent leading-[25.2px] w-full mx-auto md:text-base md:leading-[28.8px]">
              <a
                href="/collections/vegetables"
                className="text-sm box-border caret-transparent block leading-[25.2px] md:text-base md:leading-[28.8px] hover:text-green-600 hover:border-green-600"
              >
                <picture className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
                  <img
                    src="https://c.animaapp.com/mi6czodovCQU8X/assets/37.webp"
                    alt=""
                    className="text-sm box-border caret-transparent leading-[25.2px] max-w-full w-full rounded-[30px] md:text-base md:leading-[28.8px]"
                  />
                </picture>
              </a>
            </div>
          </div>
        </section>
      </div>
      <InSeasonFruits />
      <PremiumDates />
      <RecipeSlider />
      <BrandLogos />
      <SayCheeseSection />
      <AllTimeBestsellers />
      <BlogSection />
    </main>
  );
};
