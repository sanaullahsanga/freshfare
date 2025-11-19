export const SliderDots = () => {
  return (
    <ul
      role="tablist"
      className="absolute text-sm box-border caret-transparent hidden leading-[14px] list-[circle] text-center w-full pl-0 bottom-[17px] md:text-base md:block md:leading-4"
    >
      <li
        role="presentation"
        className="text-[0px] bg-white box-border caret-transparent inline-block h-2.5 leading-[0px] list-none w-2.5 mr-0 rounded-[100%] md:mr-5 hover:bg-green-600"
      >
        <button
          type="button"
          role="button"
          className="text-black bg-transparent caret-transparent hidden p-0 font-open_sans"
        >
          1
        </button>
      </li>
      <li
        role="presentation"
        className="text-[0px] bg-white box-border caret-transparent inline-block h-2.5 leading-[0px] list-none w-2.5 mr-0 rounded-[100%] md:bg-green-600 md:w-[50px] md:mr-5 md:rounded-[50px] hover:bg-green-600"
      >
        <button
          type="button"
          role="button"
          className="text-black bg-transparent caret-transparent hidden p-0 font-open_sans"
        >
          2
        </button>
      </li>
      <li
        role="presentation"
        className="text-[0px] bg-white box-border caret-transparent inline-block h-2.5 leading-[0px] list-none w-2.5 mr-0 rounded-[100%] md:mr-5 hover:bg-green-600"
      >
        <button
          type="button"
          role="button"
          className="text-black bg-transparent caret-transparent hidden p-0 font-open_sans"
        >
          3
        </button>
      </li>
    </ul>
  );
};
