import React from "react";
import { cn } from "@/lib/utils";

export const Container = ({ children, className = "", ...props }) => {
  return (
    <div className={cn("site-container", className)} {...props}>
      {children}
    </div>
  );
};
