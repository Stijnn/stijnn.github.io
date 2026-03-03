import type { ReactNode } from "react";

export type CenterContainerLayoutWidth = "full" | "7xl" | "2xl" | "lg" | "md" | "sm";

const widthMap: Record<CenterContainerLayoutWidth, string> = {
    full: "max-w-full",
    "7xl": "max-w-7xl",
    "2xl": "max-w-2xl",
    lg: "max-w-lg",
    md: "max-w-md",
    sm: "max-w-sm",
};

export const CenterContainerLayout = ({ 
    children, 
    width = "7xl"
}: { 
    children: ReactNode;
    width?: CenterContainerLayoutWidth;
}) => {
    return (
        <div className={`w-full mx-auto ${widthMap[width]}`}>
            {children}
        </div>
    );
}