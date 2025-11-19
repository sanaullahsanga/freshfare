import React from "react";
    import { Header } from "@/sections/Header";
    import { Main } from "@/sections/Main";
    import { Footer } from "@/sections/Footer";
    import { MobileMenu } from "@/components/MobileMenu";
    import { MobileCart } from "@/components/MobileCart";
    import { MobileBottomNav } from "@/components/MobileBottomNav";
    import { LocationModal } from "@/components/LocationModal";
    import { NewsletterPopup } from "@/components/NewsletterPopup";
    import { PromoBar } from "@/components/PromoBar";
    import { WhatsAppButton } from "@/components/WhatsAppButton";

    export const App = () => {
      return (
        <div className="relative text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
          <Header />
          <Main />
          <Footer />
          <MobileMenu />
          <MobileCart />
          <MobileBottomNav />
          <LocationModal />
          <NewsletterPopup />
          <PromoBar />
          <WhatsAppButton />
        </div>
      );
    };
