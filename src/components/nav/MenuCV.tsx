import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { SiReaddotcv } from "react-icons/si";

export const MenuCV = () => {
  const [isOpenCV, setIsOpenCV] = useState(false);
  // 1. Creando referencia al contenedor
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // ¿Fue click fuera del ref?
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpenCV(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div ref={menuRef} className="inline-flex items-center">
      <SiReaddotcv size={24} />
      <button
        className="w-[50px] flex items-center justify-center gap-1 cursor-pointer"
        onClick={() => setIsOpenCV((prev) => !prev)}
      >
        CV
        <IoIosArrowDown
          size={12}
          className={`mt-1 transition-all${
            isOpenCV ? " -rotate-180" : " rotate-0"
          }`}
        />
      </button>

      <div
        className={`fixed backdrop-blur-xs top-18 right-26 w-20 transition-all rounded-b-md shadow-gray-700 shadow-lg ${
          isOpenCV ? "h-[70px] fade-in" : "h-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-1 w-full h-full">
          <a
            href="/doc/CV Manuel Rivera.pdf"
            className="hover:text-secondary cursor-pointer"
            target="_blank"
            onClick={() => {
              setIsOpenCV(false);
            }}
          >
            CV-EN
          </a>
          <a
            href="/doc/CV Manuel Rivera.pdf"
            className="hover:text-secondary cursor-pointer"
            target="_blank"
            onClick={() => {
              setIsOpenCV(false);
            }}
          >
            CV-ES
          </a>
        </div>
      </div>
    </div>
  );
};
