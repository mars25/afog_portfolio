import type React from "react";
import { useEffect, useState } from "react";

export const ShowView = ({
  children,
  scrollY = 300,
}: {
  children: React.ReactNode;
  scrollY: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (scrollTop > scrollY) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);
  return (
    <div
      className={`${
        isVisible
          ? "opacity-100 fixed right-20 bottom-[30%] z-40 transition-all duration-300"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {children}
    </div>
  );
};
