import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Animasyon yok — mobilde güvenilir görünürlük */
export function SectionReveal({ children, className }: Props) {
  return <div className={cn(className)}>{children}</div>;
}
