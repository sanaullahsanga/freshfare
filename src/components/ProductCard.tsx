export type ProductCardProps = {
  href: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  rating?: {
    score: number;
    reviewCount: number;
  };
  price: string;
  variants?: Array<{
    name: string;
    value: string;
    label: string;
  }>;
  className?: string;
};

export const ProductCard = (props: ProductCardProps) => {
  return (
    <li
      className={`box-border caret-transparent block shrink-0 max-w-[150px] min-h-[auto] min-w-[150px] text-nowrap align-top w-auto px-[5px] md:inline-block md:shrink md:max-w-none md:min-h-0 md:min-w-0 md:text-wrap md:w-[16.6667%] ${props.className || "pt-[15px]"}`}
    >
      <div className="bg-[url('https://freshbasket.com.pk/cdn/shop/files/product-bg.png?v=1730742612')] bg-cover box-border caret-transparent overflow-hidden bg-bottom mb-[15px] p-[15px] rounded-t-[10px]">
        <div className="items-center box-border caret-transparent flex h-[120px] justify-center">
          <a
            href={props.href}
            className="box-border caret-transparent block h-full w-full hover:text-green-600 hover:border-green-600"
          >
            <img
              src={props.imageUrl}
              sizes="100vw"
              alt={props.imageAlt}
              className="aspect-[auto_1000_/_1000] box-border caret-transparent h-full max-w-full object-cover w-[1000px]"
            />
          </a>
        </div>
        <div className="box-border caret-transparent">
          <h3 className="text-teal-950 text-[13px] font-semibold box-border caret-transparent clear-both tracking-[-0.39px] leading-[23px] min-h-0 text-center mb-[5px] md:min-h-[49px]">
            {props.title}
          </h3>

          {props.subtitle && (
            <h4 className="text-neutral-400 text-sm font-semibold box-border caret-transparent clear-both tracking-[-0.7px] leading-[19px] min-h-[50px] text-center capitalize mb-[5px] md:min-h-[30px]">
              {props.subtitle}
            </h4>
          )}

          {props.variants && props.variants.length > 0 && (
            <div className="box-border caret-transparent gap-x-[5px] flex flex-wrap h-[50px] justify-center ml-[-15px] mr-[-15px] gap-y-[5px] z-[99] my-2.5 md:h-auto md:mt-0">
              {props.variants.map((variant, index) => (
                <div key={index} className="box-border caret-transparent">
                  <input
                    type="radio"
                    name={props.title}
                    value={variant.value}
                    className="text-black bg-transparent box-border caret-transparent hidden max-w-full text-start mr-2 p-0 font-open_sans"
                  />
                  <label className="text-xs font-medium bg-slate-100 box-border caret-transparent block float-left leading-3 px-2.5 py-[5px] rounded-[35px] hover:text-white hover:bg-green-600 hover:border-white">
                    {variant.label}
                  </label>
                </div>
              ))}
            </div>
          )}

          {props.rating ? (
            <span className="text-yellow-400 text-[10px] box-border caret-transparent block leading-[18px] text-center">
              <i className="font-black box-border caret-transparent inline-block leading-[10px] font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-[10px] before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[10px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
              {props.rating.score}
              <em className="italic box-border caret-transparent">
                ({props.rating.reviewCount} Reviews)
              </em>
            </span>
          ) : (
            <span className="text-zinc-500 text-[10px] box-border caret-transparent block leading-[18px] text-center">
              Be the first to review
            </span>
          )}

          <h5 className="text-teal-950 text-2xl font-extrabold box-border caret-transparent clear-both leading-[34px] text-center mb-[15px] md:text-[17px]">
            {props.price}
          </h5>

          <div
            className={`relative ${props.variants && props.variants.length > 0 ? "box-border caret-transparent h-[59px]" : "text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center"}`}
          >
            {props.variants && props.variants.length > 0 ? (
              <>
                <div className="absolute box-border caret-transparent z-[1] top-0 inset-x-0">
                  <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                    <div className="relative items-center box-border caret-transparent flex h-full">
                      <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                        <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="absolute box-border caret-transparent z-[-1] top-0 inset-x-0">
                  <div className="relative text-lime-700 text-xl bg-[url('https://freshbasket.com.pk/cdn/shop/files/count-bg.png?v=1723314942')] bg-no-repeat bg-cover box-border caret-transparent h-[59px] leading-9 w-full bg-center">
                    <div className="relative items-center box-border caret-transparent flex h-full">
                      <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                        <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="relative items-center box-border caret-transparent flex h-full">
                <button className="bg-transparent caret-transparent block h-[calc(100%_-_25px)] leading-[normal] text-center w-full px-[5px] py-[3px] font-open_sans">
                  <i className="font-black box-border caret-transparent inline-block leading-5 font-font_awesome_5_free before:accent-auto before:box-border before:caret-transparent before:text-lime-700 before:text-xl before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_5_free"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};
