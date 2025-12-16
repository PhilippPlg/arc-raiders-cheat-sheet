"use client";

import { useState } from "react";
import Image from "next/image";
import { ItemCategory, RARITY_COLORS, ItemRarity } from "@/types";
import { CategoryIcon } from "./CategoryIcon";

interface ItemImageProps {
  imageUrl?: string;
  itemName: string;
  category: ItemCategory;
  rarity: ItemRarity;
  size?: number;
}

export function ItemImage({ 
  imageUrl, 
  itemName, 
  category, 
  rarity,
  size = 64 
}: ItemImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const rarityColor = RARITY_COLORS[rarity];

  // Show fallback if no URL or error loading
  if (!imageUrl || hasError) {
    return (
      <div 
        className="flex items-center justify-center rounded-lg bg-slate-800/50 border border-slate-700/50"
        style={{ 
          width: size, 
          height: size,
          boxShadow: `0 0 10px -3px ${rarityColor}40`
        }}
      >
        <CategoryIcon category={category} className="w-8 h-8" />
      </div>
    );
  }

  return (
    <div 
      className="relative rounded-lg overflow-hidden bg-slate-800/50 border border-slate-700/50"
      style={{ 
        width: size, 
        height: size,
        boxShadow: `0 0 10px -3px ${rarityColor}40`
      }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800/80">
          <div className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
        </div>
      )}
      <Image
        src={imageUrl}
        alt={itemName}
        width={size}
        height={size}
        className={`object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
        loading="lazy"
      />
    </div>
  );
}

