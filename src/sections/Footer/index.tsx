import { FooterTop } from "@/sections/Footer/components/FooterTop";
import { FooterLinks } from "@/sections/Footer/components/FooterLinks";

export const Footer = () => {
  return (
    <footer className="text-sm box-border caret-transparent leading-[25.2px] py-[50px] md:text-base md:leading-[28.8px]">
      <div className="text-sm box-border caret-transparent leading-[25.2px] max-w-none w-full mx-auto px-[15px] md:text-base md:leading-[28.8px] md:max-w-[1200px]">
        <FooterTop />
        <FooterLinks />
      </div>
    </footer>
  );
};
