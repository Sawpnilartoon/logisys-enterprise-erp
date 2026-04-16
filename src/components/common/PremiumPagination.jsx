import React from "react";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "../../utils/cn";

export function PremiumPagination({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  itemsPerPage, 
  totalItems, 
  startIndex 
}) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const showMax = 5;

    if (totalPages <= showMax) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("ellipsis-1");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }

      if (currentPage < totalPages - 2) pages.push("ellipsis-2");
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-slate-50 px-2">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
        Showing <span className="text-slate-900">{startIndex + 1}</span> to{" "}
        <span className="text-slate-900">
          {Math.min(startIndex + itemsPerPage, totalItems)}
        </span>{" "}
        of <span className="text-slate-900">{totalItems}</span> results
      </div>
      
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-xl border-slate-200 hover:bg-slate-50 hover:text-blue-600 transition-all disabled:opacity-30"
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {getPageNumbers().map((page, idx) => {
          if (typeof page === "string") {
            return (
              <div key={idx} className="w-9 h-9 flex items-center justify-center">
                <MoreHorizontal className="h-4 w-4 text-slate-300" />
              </div>
            );
          }
          const isActive = currentPage === page;
          return (
            <Button
              key={idx}
              variant={isActive ? "default" : "outline"}
              className={cn(
                "h-9 w-9 rounded-xl font-bold transition-all hover:scale-105 active:scale-95",
                isActive 
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-200 border-none hover:bg-slate-800" 
                  : "border-slate-200 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              )}
              onClick={() => onPageChange(page)}
            >
              {page}
            </Button>
          );
        })}

        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-xl border-slate-200 hover:bg-slate-50 hover:text-blue-600 transition-all disabled:opacity-30"
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
