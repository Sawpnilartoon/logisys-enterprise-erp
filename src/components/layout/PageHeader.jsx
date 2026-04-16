import React from "react";
import { cn } from "../../utils/cn";

export function PageHeader({ title, subtitle, actions, className }) {
  return (
    <div className={cn("flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-2 border-b border-slate-100", className)}>
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-500 font-medium mt-1 text-sm sm:text-base">
            {subtitle}
          </p>
        )}
        <div className="h-1 w-20 bg-blue-600 rounded-full mt-4"></div>
      </div>
      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}
