export type FooterColumnProps = {
  variant: string;
  links?: Array<{
    href: string;
    text: string;
  }>;
  contactItems?: Array<{
    href: string;
    iconClass: string;
    label: string;
    value: string;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  if (props.variant === "contact") {
    return (
      <div
        className={`relative text-sm box-border caret-transparent basis-auto shrink leading-[25.2px] max-w-none md:text-base md:shrink-0 md:leading-[28.8px] ${props.variant}`}
      >
        <ul className="text-sm box-border caret-transparent leading-[25.2px] list-none max-w-[280px] pl-0 md:text-base md:leading-[28.8px] md:max-w-none">
          {props.contactItems?.map((item, index) => (
            <li
              key={index}
              className="text-sm box-border caret-transparent leading-[25.2px] mt-4 md:text-base md:leading-[28.8px]"
            >
              <a
                href={item.href}
                className="text-sm items-center bg-white box-border caret-transparent flex h-[57px] leading-[25.2px] w-full border-lime-300 mb-[15px] px-5 py-2.5 rounded-[10px] border-2 border-solid md:text-base md:leading-[28.8px] hover:text-green-600"
              >
                <span className="text-teal-950 text-xl box-border caret-transparent block leading-9 mr-2.5">
                  <i className={item.iconClass}></i>
                </span>
                <h6 className="text-lime-300 text-xs font-bold box-border caret-transparent clear-both tracking-[-0.24px] leading-[17px] mb-2.5">
                  {item.label}{" "}
                  <strong className="text-teal-950 font-black box-border caret-transparent block">
                    {item.value}
                  </strong>
                </h6>
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div
      className={`relative text-sm box-border caret-transparent basis-auto shrink leading-[25.2px] max-w-none md:text-base md:shrink-0 md:leading-[28.8px] ${props.variant}`}
    >
      <div className="text-sm box-border caret-transparent leading-[25.2px] md:text-base md:leading-[28.8px]">
        <ul
          className={
            props.variant ===
            "w-full px-[15px] md:basis-[33.3333%] md:max-w-[33.3333%]"
              ? "text-sm box-border caret-transparent leading-[25.2px] list-none pl-0 md:text-base md:leading-[28.8px] columns-2 w-[96%]"
              : "text-sm box-border caret-transparent leading-[25.2px] list-none pl-0 md:text-base md:leading-[28.8px]"
          }
        >
          {props.links?.map((link, index) => (
            <li
              key={index}
              className="text-sm box-border caret-transparent leading-[25.2px] mb-2.5 md:text-base md:leading-[28.8px]"
            >
              <a
                href={link.href}
                className="text-black text-[15px] font-medium box-border caret-transparent tracking-[-0.45px] leading-[normal] hover:text-lime-300 hover:border-lime-300"
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
