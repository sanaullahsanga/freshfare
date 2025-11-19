import { CategoryMenu } from "@/sections/Header/components/CategoryMenu";

export const CategoryNav = () => {
  return (
    <section className="relative text-sm box-border caret-transparent hidden leading-[25.2px] md:text-base md:block md:leading-[28.8px]">
      <CategoryMenu />
    </section>
  );
};
