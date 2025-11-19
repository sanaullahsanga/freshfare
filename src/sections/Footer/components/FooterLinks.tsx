import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterLinks = () => {
  return (
    <div className="text-sm box-border caret-transparent flex flex-wrap leading-[25.2px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px]">
      <FooterColumn
        variant="w-6/12 px-[15px] md:basis-[16.6667%] md:shrink-0 md:leading-[28.8px] md:max-w-[16.6667%] md:w-full"
        links={[
          { href: "/pages/about", text: "About Us" },
          { href: "/pages/contact", text: "Contact Us" },
          { href: "/pages/privacy-policy", text: "Privacy Policy" },
          { href: "/blogs/news", text: "Blogs" },
          { href: "/pages/terms-conditions", text: "Terms & Conditions" },
        ]}
      />
      <FooterColumn
        variant=""
        links={[
          { href: "https://freshbasket.com.pk/account/login", text: "Login" },
          { href: "https://freshbasket.com.pk/account", text: "My Account" },
          {
            href: "/pages/refund-return-policy",
            text: "Refund & Return Policy",
          },
          { href: "/pages/postal-codes", text: "Postal Codes" },
          { href: "javascript://void(0)", text: "Become a Vendor" },
        ]}
      />
      <FooterColumn
        variant="w-full px-[15px] md:basis-[33.3333%] md:max-w-[33.3333%]"
        links={[
          { href: "/collections/fruits", text: "Fruits" },
          { href: "/collections/vegetables", text: "Vegetables" },
          { href: "/collections/karachi-nuts-and-dates", text: "Nuts & Dates" },
          { href: "/collections/bakery-items", text: "Bakery" },
          { href: "/collections/dairy", text: "Dairy" },
          { href: "/collections/karachi-pantry", text: "Pantry" },
          { href: "/collections/karachi-gift-baskets", text: "Gift Basket" },
          { href: "/collections/karachi-frozen", text: "Frozen" },
          { href: "/collections/karachi-baby-food", text: "Baby Food" },
          { href: "/collections/karachi-tea-coffee", text: "Tea & Coffee" },
          { href: "/collections/karachi-beverages", text: "Beverages" },
        ]}
      />
      <FooterColumn
        variant="contact"
        contactItems={[
          {
            href: "mailto://info@freshbasket.com",
            iconClass:
              "font-black box-border caret-transparent inline-block leading-5 px-0.5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-teal-950 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free",
            label: "HELP CENTER",
            value: "info@freshbasket.com.pk",
          },
          {
            href: "tel://021 35343388",
            iconClass:
              "font-black box-border caret-transparent inline-block leading-5 px-0.5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-teal-950 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free",
            label: "PHONE SUPPORT",
            value: "021 35343388",
          },
        ]}
      />
    </div>
  );
};
