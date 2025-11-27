import type { ImageMetadata } from "astro";
import Image1 from "../assets/images/p1.jpg";
import Image2 from "../assets/images/p2.jpg";
import Image3 from "../assets/images/p3.jpg";
import Image4 from "../assets/images/p4.jpg";
import Image5 from "../assets/images/p5.jpg";
import Image6 from "../assets/images/p6.jpg";
import Image7 from "../assets/images/p7.jpg";

export interface ProjectType {
  id: string;
  title: string;
  resumen: string;
  description: string;
  tecnologies: string[];
  urlGithub?: string;
  urlDemo?: string;
  image: ImageMetadata;
}

interface ProjectDataType {
  es: {
    projects: ProjectType[];
  };
  en: {
    projects: ProjectType[];
  };
}

export const dataProjects: ProjectDataType = {
  en: {
    projects: [
      {
        id: "xpresser",
        title: "Xpress Remodeling Services",
        description:
          "Corporate website for Xpress Remodeling Services, a company specialized in comprehensive interior, bathroom, terrace, and more remodeling. Developed with Next.js, React, and Tailwind CSS, the site offers a modern, fast, and responsive experience, highlighting customized services and the quality of their projects. The platform features testimonials from satisfied customers, service catalog, and an intuitive navigation that reflects professionalism and commitment to home renovation.",
        resumen:
          "Corporate website for Xpress Remodeling Services, specialized in interior, bathroom, and terrace remodeling. Developed with Next.js, React, and Tailwind CSS, it offers a modern, fast, and responsive experience that highlights service quality and customer satisfaction.",
        urlDemo: "https://xpresser.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: Image1,
      },
      {
        id: "afog_solutions-v1",
        title: "Customized Resume",
        description:
          "Interactive resume website designed for a web programmer, developed with Next.js, React, Tailwind CSS, and Framer Motion. This platform combines a modern and visually striking interface with smooth animations that enhance the user experience. It clearly and organizedly presents technical skills, professional trajectory, and highlighted projects, making it easy for recruiters and potential employers to navigate through an agile and attractive interface that reflects professionalism and creativity in web development.",
        resumen:
          "Resume website for web programmer, developed with Next.js, React, Tailwind CSS, and Framer Motion. It presents skills, experience, and projects with a modern interface and smooth animations. Facilitates attractive and professional navigation for recruiters and employers.",
        urlGithub: "https://github.com/mars25",
        urlDemo: "https://afog_solutions.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: Image2,
      },
      {
        id: "store-front-dropshipping",
        title: "Product Catalog",
        description:
          "This project, developed with Next.js and React, uses Tailwind CSS to provide a modern, clean, and fully responsive design. It consists of a digital product catalog that allows users to easily explore and filter items by different criteria and categories. The platform includes an interactive shopping cart where users can add products and, upon completion, send their order directly by email. Thanks to the combination of Next.js and React, the application ensures optimal performance and a smooth user experience, while Tailwind CSS facilitates an attractive interface adaptable to any device.",
        resumen:
          "Project with Next.js, React, and Tailwind CSS that offers a responsive digital catalog with filters by criteria and categories, shopping cart, and email order submission, ensuring optimal performance and user experience.",
        urlGithub: "https://github.com/mars25",
        urlDemo: "https://storealdinho.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: Image3,
      },
      {
        id: "notas-estudiantes",
        title: "Student Grades",
        description:
          "Project developed in Next.js to manage student grades in a basic secondary school. The application allows administration of report cards, student enrollments and withdrawals, graduate tracking, and other related academic processes, facilitating efficient and centralized school management with a modern and responsive interface.",
        resumen:
          "Web application in Next.js for comprehensive grade management and student administration in basic secondary school, including report cards, enrollments, withdrawals, and graduations.",
        urlGithub:
          "https://github.com/BigCatalyst/notas_estudiantes_front_next.git",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: Image4,
      },
      {
        id: "mirelis-nail-front",
        title: "Mirelis Nail Front",
        description:
          "Interactive digital catalog designed for a business specialized in manicure services. This comprehensive project involved the development of a solid client-server architecture, ensuring an agile user experience and efficient content management.",
        resumen:
          "Interactive digital catalog for a manicure business, with client-server architecture that ensures good user experience and efficient content management.",
        tecnologies: ["react", "axios", "mui"],
        urlGithub: "https://github.com/mars25",
        image: Image5,
      },
      {
        id: "mirelis-nail-api",
        title: "Mirelis Nail API",
        description:
          "The API uses JWT (JSON Web Token) to securely and simply verify user identity. When someone logs in with their username and password, the server creates a special token that stores information about that person. This token is sent to the user and must be included in each request to prove authorization. The server checks this token to allow or deny access to protected parts of the application. This ensures that only logged-in users can make changes or view private information, without needing to store sessions on the server, making the system faster and more secure. Additionally, MongoDB stores user data and Express handles receiving and responding to requests using this token for security.",
        resumen:
          "The API uses Express and MongoDB to simply and securely manage a manicure service catalog, allowing data creation, reading, updating, and deletion. Additionally, it integrates JWT authentication to control access to protected functions.",
        tecnologies: ["mongodb", "express"],
        urlGithub: "https://github.com/mars25",
        image: Image6,
      },
      {
        id: "formulario-medico",
        title: "Medical Form",
        description:
          "Innovative web application designed for detailed recording of medical histories for multiple patients. This platform provides healthcare professionals with an intuitive and secure tool to manage, update, and consult their patients' medical information quickly and efficiently, thus optimizing medical care and follow-up.",
        resumen:
          "Web application for secure and efficient recording and management of patient medical histories, optimizing medical care.",
        tecnologies: ["react", "mongodb", "express"],
        urlGithub: "https://github.com/mars25",
        image: Image7,
      },
    ],
  },
  es: {
    projects: [
      {
        id: "xpresser",
        title: "Xpress Remodeling Services",
        description:
          "Sitio web corporativo para Xpress Remodeling Services, una empresa especializada en la remodelación integral de interiores, baños, terrazas y más. Desarrollado con Next.js, React y Tailwind CSS, el sitio ofrece una experiencia moderna, rápida y responsiva, destacando los servicios personalizados y la calidad de sus proyectos. La plataforma presenta testimonios de clientes satisfechos, catálogo de servicios y una navegación intuitiva que refleja profesionalismo y compromiso con la renovación del hogar.",
        resumen:
          "Sitio web corporativo para Xpress Remodeling Services, especializado en remodelaciones de interiores, baños y terrazas. Desarrollado con Next.js, React y Tailwind CSS, ofrece una experiencia moderna, rápida y responsiva que destaca la calidad del servicio y la satisfacción de los clientes.",
        urlDemo: "https://xpresser.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: Image1,
      },
      {
        id: "afog_solutions-v1",
        title: "Currículum vitae personalizado",
        description:
          "Sitio web de currículum interactivo diseñado para un programador web, desarrollado con Next.js, React, Tailwind CSS y Framer Motion. Esta plataforma combina una interfaz moderna y visualmente impactante con animaciones fluidas que realzan la experiencia del usuario. Presenta de manera clara y organizada las habilidades técnicas, la trayectoria profesional y los proyectos destacados, facilitando a los reclutadores y empleadores potenciales una navegación ágil y atractiva que refleja profesionalismo y creatividad en el desarrollo web.",
        resumen:
          "Sitio web de currículum para programador web, desarrollado con Next.js, React, Tailwind CSS y Framer Motion. Presenta habilidades, experiencia y proyectos con una interfaz moderna y animaciones fluidas. Facilita una navegación atractiva y profesional para reclutadores y empleadores.",
        urlGithub: "https://github.com/mars25",
        urlDemo: "https://afog_solutions.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss", "framer-motion"],
        image: Image2,
      },
      {
        id: "store-front-dropshipping",
        title: "Catálogo de Productos",
        description:
          "Este proyecto, desarrollado con Next.js y React, utiliza Tailwind CSS para ofrecer un diseño moderno, limpio y totalmente responsivo. Consiste en un catálogo digital de productos que permite a los usuarios explorar y filtrar fácilmente artículos por diferentes criterios y categorías. La plataforma incluye un carrito de compras interactivo donde los usuarios pueden agregar productos y, al finalizar, enviar su pedido directamente por correo electrónico. Gracias a la combinación de Next.js y React, la aplicación garantiza un rendimiento óptimo y una experiencia de usuario fluida, mientras que Tailwind CSS facilita una interfaz atractiva y adaptable a cualquier dispositivo.",
        resumen:
          "Proyecto con Next.js, React y Tailwind CSS que ofrece un catálogo digital responsivo con filtros por criterios y categorías, carrito de compras y envío de pedidos por correo electrónico, garantizando rendimiento y experiencia de usuario óptimos",
        urlGithub: "https://github.com/mars25",
        urlDemo: "https://storealdinho.netlify.app/",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: Image3,
      },
      {
        id: "notas-estudiantes",
        title: "Notas Estudiantes",
        description:
          "Proyecto desarrollado en Next.js para gestionar las calificaciones de estudiantes en una escuela secundaria básica. La aplicación permite administrar boletas de notas, altas y bajas de estudiantes, control de graduados y otros procesos académicos relacionados, facilitando una gestión escolar eficiente y centralizada con una interfaz moderna y responsiva.",
        resumen:
          "Aplicación web en Next.js para la gestión integral de notas y administración estudiantil en escuela secundaria básica, incluyendo boletas, altas, bajas y graduaciones.",
        urlGithub:
          "https://github.com/BigCatalyst/notas_estudiantes_front_next.git",
        tecnologies: ["Nextjs", "react", "tailwindcss"],
        image: Image4,
      },
      {
        id: "mirelis-nail-front",
        title: "Mirelis Nail Front",
        description:
          "Catálogo digital interactivo diseñado para un negocio especializado en servicios de manicura. Este proyecto integral abarcó el desarrollo de una sólida arquitectura cliente-servidor, garantizando una experiencia de usuario ágil y una gestión eficiente del contenido.",
        resumen:
          "Catálogo digital interactivo para un negocio de manicura, con arquitectura servidor-cliente que garantiza buena experiencia de usuario y gestión eficiente del contenido.",
        tecnologies: ["react", "axios", "mui"],
        urlGithub: "https://github.com/mars25",
        image: Image5,
      },
      {
        id: "mirelis-nail-api",
        title: "Mirelis Nail API",
        description:
          "La API usa JWT (JSON Web Token) para verificar quién es el usuario de forma segura y sencilla. Cuando alguien inicia sesión con su usuario y contraseña, el servidor crea un token especial que guarda información sobre esa persona. Ese token se envía al usuario y debe enviarlo en cada petición que haga para probar que está autorizado. El servidor revisa ese token para permitir o negar el acceso a partes protegidas de la aplicación. Esto asegura que solo usuarios que hayan iniciado sesión puedan hacer cambios o ver información privada, sin necesidad de guardar sesiones en el servidor, haciendo el sistema más rápido y seguro. Además, MongoDB almacena los datos de los usuarios y Express se encarga de recibir y responder a las peticiones usando ese token para la seguridad.",
        resumen:
          "La API usa Express y MongoDB para gestionar de manera sencilla y segura un catálogo de servicios de manicura, permitiendo crear, leer, actualizar y borrar datos. Además, integra autenticación con JWT para controlar el acceso a funciones protegidas.",
        tecnologies: ["mongodb", "express"],
        urlGithub: "https://github.com/mars25",
        image: Image6,
      },
      {
        id: "formulario-medico",
        title: "Formulario Médico",
        description:
          "Aplicación web innovadora destinada al registro detallado de la historia clínica de múltiples pacientes. Esta plataforma proporciona a los profesionales de la salud una herramienta intuitiva y segura para gestionar, actualizar y consultar la información médica de sus pacientes de forma ágil y eficiente, optimizando así la atención y el seguimiento médico.",
        resumen:
          "Aplicación web para el registro y gestión segura y ágil de la historia clínica de pacientes, optimizando la atención médica.",
        tecnologies: ["react", "mongodb", "express"],
        urlGithub: "https://github.com/mars25",
        image: Image7,
      },
    ],
  },
};
