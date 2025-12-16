"use client";

import { useState, useEffect, useRef } from "react";
import { ItemCategory, RARITY_COLORS, ItemRarity } from "@/types";
import { CategoryIcon } from "./CategoryIcon";

interface ItemImageProps {
  itemId: string;
  imageUrl?: string;
  itemName: string;
  category: ItemCategory;
  rarity: ItemRarity;
  size?: number;
}

export function ItemImage({ 
  itemId,
  imageUrl, 
  itemName, 
  category, 
  rarity,
  size = 64 
}: ItemImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  const rarityColor = RARITY_COLORS[rarity];
  
  // Use provided imageUrl from API directly
  const finalImageUrl = imageUrl;

  // Check if image is already loaded (from cache)
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalHeight > 0) {
      setIsLoading(false);
    }
  }, [finalImageUrl]);

  // Show fallback if no image URL or error loading
  if (!finalImageUrl || hasError) {
    return (
      <div 
        className="flex items-center justify-center rounded-lg bg-slate-800/50 border border-slate-700/50 flex-shrink-0"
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
      className="relative rounded-lg overflow-hidden bg-slate-800/50 border border-slate-700/50 flex-shrink-0"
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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={finalImageUrl}
        alt={itemName}
        width={size}
        height={size}
        className={`object-contain w-full h-full transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
      />
    </div>
  );
}
