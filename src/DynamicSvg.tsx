"use client";
import React, { useEffect, useState } from "react";
import Spinner from "./Spinner";

export interface DynamicSvgProps extends React.HTMLAttributes<HTMLSpanElement> {
  src: string;
  fill?: string;
  stroke?: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: React.ReactNode;
}

export default function DynamicSvg({ src, fill = "currentColor", stroke, width, height, className, loading, ...props }: DynamicSvgProps) {
  // Validate that src is provided
  if (!src) {
    throw new Error("DynamicSvg: 'src' prop is required but was not provided");
  }

  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    fetch(src)
      .then((res) => res.text())
      .then((data) => {
        if (!isMounted) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(data, "image/svg+xml");
        const svg = doc.querySelector("svg");

        if (svg) {
          // Apply width and height if provided
          if (width !== undefined) svg.setAttribute("width", width.toString());
          if (height !== undefined) svg.setAttribute("height", height.toString());
          
          // Apply className if provided
          if (className) svg.setAttribute("class", className);

          svg.querySelectorAll("*").forEach((el) => {
            const elFill = el.getAttribute("fill");
            if (elFill && elFill !== "currentColor") el.setAttribute("fill", fill);
            if (stroke) el.setAttribute("stroke", stroke);
          });

          const serializer = new XMLSerializer();
          setSvgContent(serializer.serializeToString(svg));
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load SVG:", err);
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [src, fill, stroke, width, height, className]);

  // Show loading state if still loading
  if (isLoading) {
    return (
      <span {...props}>
        {loading || <Spinner size={24} />}
      </span>
    );
  }

  // Show nothing if no content and not loading
  if (!svgContent) return null;

  return <span {...props} dangerouslySetInnerHTML={{ __html: svgContent }} />;
}
