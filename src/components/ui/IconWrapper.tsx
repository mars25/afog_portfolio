"use client";
import type { IconType } from "react-icons";

export default function IconWrapper({
  Icon,
  color,
}: {
  Icon: IconType;
  color: string | undefined;
}) {
  if (!Icon) return null;
  return <Icon className={`mb-4 text-5xl service-icon ${color}`} />;
}
