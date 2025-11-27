import React from "react";
import * as FaIcons from "react-icons/fa";

interface IconoDinamicoProps {
  nombre: string;
  color?: string;
  className?: string;
}

const IconoDinamico: React.FC<IconoDinamicoProps> = ({
  nombre,
  color,
  className,
}) => {
  const Icon = (
    FaIcons as Record<
      string,
      React.ComponentType<React.SVGProps<SVGSVGElement>>
    >
  )[nombre];

  if (!Icon) {
    return <span>Icono no encontrado</span>;
  }

  return <Icon color={color} className={className} />;
};

export default IconoDinamico;
