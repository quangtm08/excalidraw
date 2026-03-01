import React from "react";
import "./Tooltip.scss";
export declare const getTooltipDiv: () => HTMLDivElement;
export declare const updateTooltipPosition: (tooltip: HTMLDivElement, item: {
    left: number;
    top: number;
    width: number;
    height: number;
}, position?: "bottom" | "top") => void;
type TooltipProps = {
    children: React.ReactNode;
    label: string;
    long?: boolean;
    style?: React.CSSProperties;
    disabled?: boolean;
    /**
     * When true, doesn't render a wrapper element and instead clones the single
     * child element to attach tooltip handlers.
     *
     * Useful when the tooltip target must remain the direct child (e.g. Radix
     * `Popover.Trigger asChild`).
     */
    asChild?: boolean;
};
export declare const Tooltip: ({ children, label, long, style, disabled, asChild, }: TooltipProps) => import("react/jsx-runtime").JSX.Element;
export {};
