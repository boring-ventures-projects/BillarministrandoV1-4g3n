"use client";

import * as React from "react";
import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { Company } from "@/types/company";
import { cn, formatDate } from "@/lib/utils";

export interface CompanyCardProps {
  company: Company;
  onClick?: () => void;
  isSelected?: boolean;
  onSelect?: (company: Company) => void;
}

export function CompanyCard({ company, onClick, isSelected, onSelect }: CompanyCardProps) {
  const handleClick = () => {
    if (onSelect) {
      onSelect(company);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={cn(
        "relative flex flex-col items-center p-6 bg-white border rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-all",
        isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200"
      )}
      onClick={handleClick}
    >
      {company.logoUrl ? (
        <div className="w-16 h-16 mb-4 overflow-hidden rounded-full">
          <Image
            src={company.logoUrl}
            alt={company.name}
            width={64}
            height={64}
            className="object-cover w-full h-full"
          />
        </div>
      ) : (
        <div className="flex items-center justify-center w-16 h-16 mb-4 text-xl font-bold text-white bg-blue-500 rounded-full">
          {company.name.charAt(0)}
        </div>
      )}
      
      <h3 className="mb-1 text-lg font-semibold text-gray-800">{company.name}</h3>
      
      {company.address && (
        <p className="text-sm text-gray-500 text-center">{company.address}</p>
      )}
      
      {company.phone && (
        <p className="mt-1 text-sm text-gray-500">{company.phone}</p>
      )}
      
      {company.createdAt && (
        <div className="flex items-center mt-4 text-xs text-gray-400">
          <CalendarDays className="w-3 h-3 mr-1" />
          Created {formatDate(company.createdAt)}
        </div>
      )}
    </div>
  );
} 