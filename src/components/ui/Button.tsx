import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

// We'll use a simple utility class merger instead of installing clsx/tailwind-merge right now
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
    {
        variants: {
            variant: {
                default: "bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow-md transition-all",
                destructive: "bg-red-500 text-white hover:bg-red-600",
                outline: "border border-gray-200 hover:bg-gray-50 text-foreground",
                secondary: "bg-secondary/10 text-primary hover:bg-secondary/20",
                ghost: "hover:bg-gray-100 hover:text-foreground",
                link: "underline-offset-4 hover:underline text-primary",
            },
            size: {
                default: "h-11 py-2 px-6",
                sm: "h-9 px-4 rounded-lg",
                lg: "h-14 px-8 rounded-2xl text-lg",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };
