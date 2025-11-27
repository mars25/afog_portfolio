import { useEffect, useRef, useState } from "react";
import { FaGlobe } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

export const MenuLocate = ({
  locate_web = "ES",
  pathname,
}: {
  locate_web: "ES" | "EN";
  pathname: string;
}) => {
  const [locate, setLocate] = useState<"ES" | "EN">(locate_web);
  const [isOpenML, setIsOpenML] = useState(false);

  const dirRef = useRef<{ es: string; en: string }>({ en: "", es: "" });

  // 1. Creando referencia al contenedor
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // ¿Fue click fuera del ref?
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpenML(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);

    const patharr = pathname.split("/");
    const dir = patharr.length > 2 ? patharr.splice(2).join("/") : "";
    const dataLink: { es: string; en: string } = {
      en: `${dir.length > 0 ? `/en/${dir}` : "/en"}`,
      es: `${dir.length > 0 ? `/es/${dir}` : "/es"}`,
    };

    dirRef.current = dataLink;

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={menuRef} className="inline-flex items-center">
      <FaGlobe size={24} />
      <button
        className="w-[50px] flex items-center justify-center gap-1 cursor-pointer"
        onClick={() => setIsOpenML((prev) => !prev)}
      >
        {locate}
        <IoIosArrowDown
          size={12}
          className={`mt-1 transition-all${
            isOpenML ? " -rotate-180" : " rotate-0"
          }`}
        />
      </button>

      <div
        className={`fixed backdrop-blur-xs top-18 right-6 w-20 transition-all rounded-b-md shadow-gray-700 shadow-lg ${
          isOpenML ? "h-[70px] fade-in" : "h-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-1 w-full h-full">
          <a
            href={dirRef.current.en}
            className={`hover:text-[#f7ab78e6] cursor-pointer transition-colors${
              locate === "EN" && " text-secondary pointer-events-none"
            }`}
            onClick={() => {
              setLocate("EN");
              setIsOpenML(false);
            }}
          >
            EN
          </a>
          <a
            href={dirRef.current.es}
            className={`hover:text-[#f7ab78e6] cursor-pointer transition-colors${
              locate === "ES" && " text-secondary pointer-events-none"
            }`}
            onClick={() => {
              setLocate("ES");
              setIsOpenML(false);
            }}
          >
            ES
          </a>
        </div>
      </div>
    </div>
  );
};
