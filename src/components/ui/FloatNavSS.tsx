import { useEffect, useState } from "react";
import "../../styles/neo-buttom.css";

const FloatNavSS = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);
  return (
    <div className="hidden relative lg:block">
      <div
        className={`${
          isVisible
            ? "opacity-100 fixed right-15 bottom-[30%] z-40 transition-all duration-300 animate-slide-in-top"
            : "opacity-0"
        }`}
      >
        <a
          href="#introduction"
          className={`${
            isVisible
              ? "boton-flotante-neumorfico p-2 w-[35px] h-20 rounded-full transition-all"
              : "opacity-0"
          }`}
        >
          <div className="relative flex items-center justify-center mt-2 animate-bounce">
            <div className="w-[22px] h-[22px] bg-gray-500 rounded-full shadow-md absolute"></div>
            <div className="w-5 h-5 bg-gray-500 rounded-full shadow-md animate-ping"></div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default FloatNavSS;
