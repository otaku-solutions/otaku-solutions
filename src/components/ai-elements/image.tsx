"use client";

import { cn } from "@/lib/utils";
import { ImageIcon, DownloadIcon, ZoomInIcon, XIcon } from "lucide-react";
import { useState, type ImgHTMLAttributes } from "react";
import { Button } from "@/components/ui/button";

// Type matching AI SDK's Experimental_GeneratedImage
export type GeneratedImageData = {
  base64?: string;
  uint8Array?: Uint8Array;
  mediaType?: string;
  url?: string;
};

export type ImageProps = ImgHTMLAttributes<HTMLImageElement> &
  GeneratedImageData & {
    alt: string;
  };

export const Image = ({
  className,
  alt,
  base64,
  uint8Array,
  mediaType = "image/png",
  url,
  src,
  ...props
}: ImageProps) => {
  // Build the image source
  let imageSrc = src || url;

  if (base64) {
    imageSrc = `data:${mediaType};base64,${base64}`;
  } else if (uint8Array) {
    const base64String = btoa(
      String.fromCharCode.apply(null, Array.from(uint8Array))
    );
    imageSrc = `data:${mediaType};base64,${base64String}`;
  }

  if (!imageSrc) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted rounded-lg",
          className
        )}
      >
        <ImageIcon className="size-8 text-muted-foreground" />
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={cn("max-w-full h-auto rounded-lg", className)}
      {...props}
    />
  );
};

// Image with loading state
export type ImageWithLoadingProps = ImageProps & {
  isLoading?: boolean;
};

export const ImageWithLoading = ({
  className,
  isLoading = false,
  alt = "",
  ...props
}: ImageWithLoadingProps) => {
  const [loaded, setLoaded] = useState(false);

  if (isLoading) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted rounded-lg animate-pulse",
          className
        )}
      >
        <ImageIcon className="size-8 text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="relative">
      {!loaded && (
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-muted rounded-lg animate-pulse",
            className
          )}
        >
          <ImageIcon className="size-8 text-muted-foreground" />
        </div>
      )}
      <Image
        className={cn(className, !loaded && "opacity-0")}
        onLoad={() => setLoaded(true)}
        alt={alt}
        {...props}
      />
    </div>
  );
};

// Image with actions (download, zoom)
export type ImageWithActionsProps = ImageProps & {
  onDownload?: () => void;
  onZoom?: () => void;
  showActions?: boolean;
};

export const ImageWithActions = ({
  className,
  onDownload,
  onZoom,
  showActions = true,
  base64,
  mediaType = "image/png",
  alt,
  ...props
}: ImageWithActionsProps) => {
  const handleDownload = () => {
    if (onDownload) {
      onDownload();
      return;
    }

    // Default download behavior
    if (base64) {
      const link = document.createElement("a");
      link.href = `data:${mediaType};base64,${base64}`;
      link.download = `generated-image.${mediaType.split("/")[1] || "png"}`;
      link.click();
    }
  };

  return (
    <div className="group relative">
      <Image
        className={className}
        base64={base64}
        mediaType={mediaType}
        alt={alt}
        {...props}
      />
      {showActions && (
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          {onZoom && (
            <Button
              variant="secondary"
              size="icon"
              className="size-8"
              onClick={onZoom}
            >
              <ZoomInIcon className="size-4" />
            </Button>
          )}
          <Button
            variant="secondary"
            size="icon"
            className="size-8"
            onClick={handleDownload}
          >
            <DownloadIcon className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

// Image gallery for multiple images
export type ImageGalleryProps = {
  images: (GeneratedImageData & { alt?: string })[];
  className?: string;
  imageClassName?: string;
  columns?: 1 | 2 | 3 | 4;
};

export const ImageGallery = ({
  images,
  className,
  imageClassName,
  columns = 2,
}: ImageGalleryProps) => {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
  };

  return (
    <div className={cn("grid gap-4", gridCols[columns], className)}>
      {images.map((image, index) => (
        <Image
          key={index}
          className={cn("w-full aspect-square object-cover", imageClassName)}
          alt={image.alt || `Generated image ${index + 1}`}
          {...image}
        />
      ))}
    </div>
  );
};

// Lightbox for viewing images
export type ImageLightboxProps = {
  image: GeneratedImageData & { alt?: string };
  isOpen: boolean;
  onClose: () => void;
};

export const ImageLightbox = ({
  image,
  isOpen,
  onClose,
}: ImageLightboxProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 text-white hover:bg-white/20"
        onClick={onClose}
      >
        <XIcon className="size-6" />
      </Button>
      <Image
        className="max-h-[90vh] max-w-[90vw] object-contain"
        alt={image.alt || "Generated image"}
        onClick={(e) => e.stopPropagation()}
        {...image}
      />
    </div>
  );
};
