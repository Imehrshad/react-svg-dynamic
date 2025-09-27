import React from "react";
export interface DynamicSvgProps extends React.HTMLAttributes<HTMLSpanElement> {
    src: string;
    fill?: string;
    stroke?: string;
    width?: number;
    height?: number;
    className?: string;
    loading?: React.ReactNode;
}
export default function DynamicSvg({ src, fill, stroke, width, height, className, loading, ...props }: DynamicSvgProps): import("react/jsx-runtime").JSX.Element | null;
