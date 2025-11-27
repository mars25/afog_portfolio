
import type { ImageMetadata } from "astro";

// Importación de imágenes
import AngularImage from "../assets/images/angular.png";
import AstroImage from "../assets/images/astro.png";
import ExpressImage from "../assets/images/express.png";
import NextImage from "../assets/images/next.png";
import NodeImage from "../assets/images/node.png";
import PhpImage from "../assets/images/php.png";
import ReactViteImage from "../assets/images/react+vite.png";
import ReactImage from "../assets/images/react.png";
import SqlServerImage from "../assets/images/sqlserver.png";
import TailwindImage from "../assets/images/tailwind.png";
import VisualCodeImage from "../assets/images/vsc.png";
import XamarinImage from "../assets/images/xamarin.png";

// Tipo para tecnologías
interface TechnologyType {
  name: string;
  image: ImageMetadata;
  languages?: string[];
  description?: string;
}

// Colores para estilos
export const colors = [
  " bg-blue-500/40 border-blue-400/30",
  " bg-green-700/40 border-green-600/30",
  " bg-cyan-700/40 border-cyan-600/30",
  " bg-indigo-700/40 border-indigo-600/30",
];

// Datos de tecnologías
export const dataTechnologies: TechnologyType[] = [
  { name: "NodeJS", image: NodeImage, languages: ["js"] },
  { name: "React", image: ReactImage, languages: ["js", "ts", "jsx", "tsx"] },
  { name: "React+Vite", image: ReactViteImage, languages: ["js", "ts", "jsx", "tsx"] },
  { name: "Next", image: NextImage, languages: ["js", "ts", "jsx", "tsx"] },
  { name: "Astro", image: AstroImage, languages: ["js", "ts"] },
  { name: "Tailwind", image: TailwindImage, languages: ["css"] },
  { name: "Express", image: ExpressImage, languages: ["js", "ts"] },
  { name: "Angular", image: AngularImage, languages: ["js", "ts"] },
  { name: "PHP", image: PhpImage, languages: ["php"] },
  { name: "SQL Server", image: SqlServerImage, languages: ["sql"] },
  { name: "Xamarin", image: XamarinImage, languages: ["c#", "xaml"] },
  { name: "Visual Studio Code", image: VisualCodeImage },
];
