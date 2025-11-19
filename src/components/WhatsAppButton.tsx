export const WhatsAppButton = () => {
  return (
    <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
      <div
        aria-label="Open WhatsApp chat"
        className="fixed text-sm bg-gray-200/60 box-border caret-transparent h-[45px] leading-[25.2px] w-[45px] z-[2147483647] p-0 rounded-l-lg right-0 bottom-[140px] md:text-base md:h-[60px] md:leading-[28.8px] md:w-[60px] md:p-1.5 md:right-[5px] md:bottom-2.5"
      >
        <a
          href="https://wa.me/+923458537374?text="
          aria-label="Send a message via WhatsApp"
          className="relative text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px] hover:text-green-600 hover:border-green-600"
        >
          <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
            <img
              src="https://c.animaapp.com/mi6czodovCQU8X/assets/icon-6.svg"
              alt="Icon"
              className="text-sm box-border caret-transparent h-[47px] leading-[25.2px] w-[47px] md:text-base md:leading-[28.8px]"
            />
          </div>
        </a>
      </div>
    </div>
  );
};
