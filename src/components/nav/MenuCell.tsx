import { useState } from "react";
import { RiMenu4Fill } from "react-icons/ri";
import { dataNavbar } from "../../data/nav-bar";

export const MenuCell = ({
  locale,
  pathname,
}: {
  locale?: string;
  pathname?: string;
}) => {
  const [isOpen, setisOpen] = useState(false);
  return (
    <div className="flex items-center justify-center h-full relative">
      <button onClick={() => setisOpen((prev) => !prev)}>
        <RiMenu4Fill
          size={24}
          className={`transition-all${
            isOpen ? " skew-10 rotate-90" : " text-secondary"
          }`}
        />
      </button>
      <div
        className={`fixed backdrop-blur-md top-20 right-0 left-0 transition-all shadow-lg${
          isOpen ? " h-[200px] fade-in" : " h-0 overflow-hidden"
        }`}
      >
        {dataNavbar.map(({ link, title, Icon, id }) => (
          <a
            key={id + "mc"}
            className={`cursor-pointer w-full flex items-center justify-start gap-2 p-2 hover:text-[#f5a977e6] ${
              (pathname == `/${locale}/${link}` ||
                pathname == `/${locale}/${link}/`) &&
              "text-secondary pointer-events-none border-l-2 bg-[#342c50a2]"
            } 
          ${
            (pathname == `/${locale}` || pathname == `/${locale}/`) &&
            link.length == 0 &&
            "text-secondary pointer-events-none border-l-2 bg-[#342c50a2]"
          }`}
            href={link.length > 0 ? `/${locale}/${link}` : `/${locale}`}
          >
            <Icon />
            {locale === "es" ? title.es : title.en}
          </a>
        ))}
      </div>
    </div>
  );
};
