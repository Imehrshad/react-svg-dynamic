"use client";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
export default function DynamicSvg(_a) {
    var { src, fill = "currentColor", stroke, width, height, className, loading } = _a, props = __rest(_a, ["src", "fill", "stroke", "width", "height", "className", "loading"]);
    // Validate that src is provided
    if (!src) {
        throw new Error("DynamicSvg: 'src' prop is required but was not provided");
    }
    const [svgContent, setSvgContent] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        let isMounted = true;
        setIsLoading(true);
        fetch(src)
            .then((res) => res.text())
            .then((data) => {
            if (!isMounted)
                return;
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, "image/svg+xml");
            const svg = doc.querySelector("svg");
            if (svg) {
                // Apply width and height if provided
                if (width !== undefined)
                    svg.setAttribute("width", width.toString());
                if (height !== undefined)
                    svg.setAttribute("height", height.toString());
                // Apply className if provided
                if (className)
                    svg.setAttribute("class", className);
                svg.querySelectorAll("*").forEach((el) => {
                    const elFill = el.getAttribute("fill");
                    if (elFill && elFill !== "currentColor")
                        el.setAttribute("fill", fill);
                    if (stroke)
                        el.setAttribute("stroke", stroke);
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
        return (_jsx("span", Object.assign({}, props, { children: loading || _jsx(Spinner, { size: 24 }) })));
    }
    // Show nothing if no content and not loading
    if (!svgContent)
        return null;
    return _jsx("span", Object.assign({}, props, { dangerouslySetInnerHTML: { __html: svgContent } }));
}
