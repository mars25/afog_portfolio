import { HiOutlineCodeBracketSquare } from "react-icons/hi2";
import { LuBookMinus, LuContact, LuUser } from "react-icons/lu";
import { TbHome } from "react-icons/tb";

export const dataNavbar = [
  {
    id: 1,
    title: {en:"Home",es:"Inicio"},
    Icon: TbHome,
    link: "",
  },
  {
    id: 2,
    title: {en:"Services",es:"Servicios"},
    Icon: LuBookMinus,
    link: "services",
  },
  {
    id: 3,
    title: {en:"Portfolio",es:"Portafolio"},
    Icon: HiOutlineCodeBracketSquare,
    link: "portfolio",
  },
  {
    id: 4,
    title: {en:"About me",es:"Acerca de mi"},
    Icon: LuUser,
    link: "about-me",
  },
  {
    id: 6,
    title: {en:"Contact",es:"Contacto"},
    Icon: LuContact,
    link: "contact",
  },
];
