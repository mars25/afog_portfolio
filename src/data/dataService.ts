export interface ServiceType {
  id: number;
  title: string;
  description: string;
  caracteristicas?: string[];
  icon: string;
  color?: string;
  bgCaracteristica?: string;
  shadodColor?: string;
}

interface DataServiceType {
  es: ServiceType[];
  en: ServiceType[];
}

export const dataService: DataServiceType = {
  es: [
    {
      id: 1,
      title: "Desarrollo Frontend",
      description:
        "Creación de interfaces de usuario interactivas, responsivas y atractivas utilizando tecnologías modernas como React, Next, Angular, tailwind, HTML5, CSS3 y JavaScript.",
      icon: "FaCode",
      color: "text-[#3b82f6]",
      caracteristicas: ["React", "Next", "Astro", "Tailwind"],
      bgCaracteristica: "bg-[#3b82f6]",
      shadodColor: "hover:shadow-[#3b82f6]",
    },
    {
      id: 2,
      title: "Desarrollo Backend",
      description:
        "Construcción de la lógica del servidor, APIs robustas y gestión de bases de datos eficientes con Node.js, Express, Next, etc.",
      icon: "FaServer",
      color: "text-[#10b981]",
      caracteristicas: ["Node.js", "Express", "Next", "SQL/NoSQL"],
      bgCaracteristica: "bg-[#10b981]",
      shadodColor: "hover:shadow-[#10b981]",
    },
    {
      id: 3,
      title: "Desarrollo Full-Stack",
      description:
        "Soluciones integrales que abarcan tanto el frontend como el backend, asegurando una comunicación fluida y un rendimiento óptimo de la aplicación completa.",
      icon: "FaLayerGroup",
      color: "text-[#a855f7]",
      caracteristicas: ["Node.js", "Express+React", "Next"],
      bgCaracteristica: "bg-[#a855f7]",
      shadodColor: "hover:shadow-[#a855f7]",
    },
    {
      id: 4,
      title: "Mantenimiento y Soporte",
      description:
        "Servicios continuos para asegurar que tus aplicaciones web funcionen sin problemas, incluyendo actualizaciones, corrección de errores y optimizaciones.",
      icon: "FaHeadset",
      color: "text-[#ef4444]",
      caracteristicas: ["Actualizaciones", "Bug Fixing", "Monitorización"],
      bgCaracteristica: "bg-[#ef4444]",
      shadodColor: "hover:shadow-[#ef4444]",
    },
    {
      id: 5,
      title: "Optimización y Performance",
      description:
        "Análisis y mejora del rendimiento de aplicaciones web existentes para garantizar tiempos de carga rápidos y una experiencia de usuario fluida.",
      icon: "FaTachometerAlt",
      color: "text-[#06b6d4]",
      caracteristicas: ["Web Vitals", "Caching", "Code Splitting"],
      bgCaracteristica: "bg-[#06b6d4]",
      shadodColor: "hover:shadow-[#06b6d4]",
    },
  ],
  en: [
    {
      id: 1,
      title: "Frontend Development",
      description:
        "Creation of interactive, responsive and attractive user interfaces using modern technologies such as React, Next, Angular, Tailwind, HTML5, CSS3 and Javascript.",
      icon: "FaCode",
      color: "text-[#3b82f6]",
      caracteristicas: ["React", "Next", "Astro", "Tailwind"],
      bgCaracteristica: "bg-[#3b82f6]",
      shadodColor: "hover:shadow-[#3b82f6]",
    },
    {
      id: 2,
      title: "Backend Development",
      description:
        "Construction of the logic of the server, robust APIS and efficient database management with node.js, express, Next, etc.",
      icon: "FaServer",
      color: "text-[#10b981]",
      caracteristicas: ["Node.js", "Express", "Next", "SQL/NoSQL"],
      bgCaracteristica: "bg-[#10b981]",
      shadodColor: "hover:shadow-[#10b981]",
    },
    {
      id: 3,
      title: "Full-Stack Development",
      description:
        "Integral solutions that cover both the border and the backend, ensuring fluid communication and optimal performance of the complete application.",
      icon: "FaLayerGroup",
      color: "text-[#a855f7]",
      caracteristicas: ["Node.js", "Express+React", "Next"],
      bgCaracteristica: "bg-[#a855f7]",
      shadodColor: "hover:shadow-[#a855f7]",
    },
    {
      id: 4,
      title: "Maintenance and Support",
      description:
        "Continuous services to ensure that your web applications work without problems, including updates, error correction and optimizations.",
      icon: "FaHeadset",
      color: "text-[#ef4444]",
      caracteristicas: ["Updates", "Bug Fixing", "Monitoring"],
      bgCaracteristica: "bg-[#ef4444]",
      shadodColor: "hover:shadow-[#ef4444]",
    },
    {
      id: 5,
      title: "Optimization and Performance",
      description:
        "Analysis and improvement of existing web application performance to guarantee fast load times and a fluid user experience.",
      icon: "FaTachometerAlt",
      color: "text-[#06b6d4]",
      caracteristicas: ["Web Vitals", "Caching", "Code Splitting"],
      bgCaracteristica: "bg-[#06b6d4]",
      shadodColor: "hover:shadow-[#06b6d4]",
    },
  ],
};
