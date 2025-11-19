import { SocialLinks } from "@/components/SocialLinks";
import { PaymentMethods } from "@/components/PaymentMethods";

export const FooterTop = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] pb-[15px] md:text-base md:leading-[28.8px] md:pb-[50px]">
      <div className="text-sm items-center box-border caret-transparent flex flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]">
        <div className="relative text-sm box-border caret-transparent basis-auto shrink leading-[25.2px] max-w-none w-full px-[15px] md:text-base md:basis-6/12 md:shrink-0 md:leading-[28.8px] md:max-w-[50%]">
          <SocialLinks />
        </div>
        <PaymentMethods />
      </div>
    </div>
  );
};
