import React, { useState, useEffect } from "react";
import Tilt from "react-parallax-tilt";

const TiltWrapper = ({
  children,
  shadowColor,
}: {
  children: React.ReactNode;
  shadowColor?: string;
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // console.log("card");
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <Tilt
      tiltEnable={!isMobile}
      glareEnable={true}
      glareMaxOpacity={0.45}
      scale={1.1}
      perspective={1000}
      className={`p-1 flex flex-col justify-center items-center w-[300px] sm:w-[320px] h-[380px] bg-gray-800/50 text-white hover:border-5 border-2 border-gray-600 rounded-[20px] transform-3d hover:shadow-lg group ${shadowColor}`}
    >
      {children}
    </Tilt>
  );
};

export default TiltWrapper;
