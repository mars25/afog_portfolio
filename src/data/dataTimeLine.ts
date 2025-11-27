export interface TimeLineType {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  icon: string;
}

interface DataTimeLineType {
  es: TimeLineType[];
  en: TimeLineType[];
}

export const dataTimeLine: DataTimeLineType = {
  es: [
    {
      id: 1,
      title: "UNAH",
      subtitle: "Graduado de Ingeniería Informática",
      description:
        "Como graduado en Ingeniería Informática, adquirí una sólida base en programación, diseño de sistemas y gestión de proyectos. Mi formación me preparó para enfrentar los desafíos del mundo tecnológico actual y contribuir a proyectos innovadores que transforman ideas en soluciones digitales.",
      date: "Jul 2015",
      icon: "/graduate.png",
    },
    {
      id: 2,
      title: "Prácticas de Grado",
      subtitle: "Aprendizaje Práctico en Desarrollo Web",
      description:
        "Durante mis prácticas de grado, tuve la oportunidad de aplicar mis conocimientos en un entorno real, colaborando en proyectos de desarrollo web. Esta experiencia me permitió fortalecer mis habilidades técnicas y aprender a trabajar en equipo para resolver problemas complejos.",
      date: "Oct 2017",
      icon: "/practice.png",
    },
    {
      id: 3,
      title: "Node Js",
      subtitle: "Desarrollador Backend Innovador",
      description:
        "En mi rol como desarrollador de Node.js, me enfoco en construir aplicaciones escalables y eficientes. Utilizo esta potente tecnología para crear APIs robustas que facilitan la comunicación entre el frontend y el backend, optimizando el rendimiento general de las aplicaciones.",
      date: "En 2021",
      icon: "/node.png",
    },
    {
      id: 4,
      title: "Frontend Developer",
      subtitle: "Desarrollador de Interfaces Interactivas",
      description:
        "Como Frontend Developer, me especializo en la creación de interfaces de usuario atractivas y funcionales utilizando tecnologías como React, Next, Astro entre otras tecnologías. Mi objetivo es mejorar la experiencia del usuario y asegurar que cada interacción sea intuitiva y fluida.",
      date: "Nov 2022 ",
      icon: "/frontdev.png",
    },
  ],
  en: [
    {
      id: 1,
      title: "UNAH",
      subtitle: "Computer Engineering Graduate",
      description:
        "As a graduate in computer engineering, I acquired a solid base in programming, systems design and project management. My training prepared me to face the challenges of the current technological world and contribute to innovative projects that transform ideas into digital solutions.",
      date: "Jul 2015",
      icon: "/graduate.png",
    },
    {
      id: 2,
      title: "Grade Practices",
      subtitle: "Practical Web Development Learning",
      description:
        "During my degree practices, I had the opportunity to apply my knowledge in a real environment, collaborating in web development projects. This experience allowed me to strengthen my technical skills and learn to work as a team to solve complex problems.",
      date: "Oct 2017",
      icon: "/practice.png",
    },
    {
      id: 3,
      title: "Node Js",
      subtitle: "Innovative backend developer",
      description:
        "In my role as a node.js developer, I focus on building scalable and efficient applications. I use this powerful technology to create robust APIS that facilitate communication between the border and the backend, optimizing the general performance of the applications.",
      date: "Jan 2021",
      icon: "/node.png",
    },
    {
      id: 4,
      title: "Frontend Developer",
      subtitle: "Interactive Interface Developer",
      description:
        "As Frontend Developer, I specialize in the creation of attractive and functional user interfaces using technologies such as React, Next, Astro among other technologies. My goal is to improve user experience and ensure that each interaction is intuitive and fluid.",
      date: "Nov 2022 ",
      icon: "/frontdev.png",
    },
  ],
};
