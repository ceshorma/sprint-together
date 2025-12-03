"use client";

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-all duration-200 overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90 hover:scale-105",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90 hover:scale-105",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 hover:scale-105",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground hover:scale-105",
        success:
          "border-transparent bg-green-500/20 text-green-600 dark:text-green-400 hover:bg-green-500/30 hover:scale-105",
        warning:
          "border-transparent bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500/30 hover:scale-105",
        info:
          "border-transparent bg-blue-500/20 text-blue-600 dark:text-blue-400 hover:bg-blue-500/30 hover:scale-105",
        live:
          "border-transparent bg-green-500/20 text-green-600 dark:text-green-400 animate-pulse",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface BadgeProps extends React.ComponentProps<"span">,
  VariantProps<typeof badgeVariants> {
  asChild?: boolean;
  /** Mostrar indicador de pulso */
  pulse?: boolean;
  /** Animación de entrada */
  animate?: boolean;
}

function Badge({
  className,
  variant,
  asChild = false,
  pulse = false,
  animate = false,
  children,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : "span"
  
  const content = (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {pulse && (
        <span className="relative flex h-2 w-2 mr-1">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {children}
    </Comp>
  );

  if (animate) {
    return (
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className="inline-flex"
      >
        {content}
      </motion.span>
    );
  }

  return content;
}

/** Badge con contador animado */
interface CountBadgeProps extends BadgeProps {
  count: number;
  max?: number;
}

function CountBadge({ count, max = 99, className, ...props }: CountBadgeProps) {
  const displayCount = count > max ? `${max}+` : count;
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={count}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      >
        <Badge className={cn("min-w-[20px] justify-center", className)} {...props}>
          {displayCount}
        </Badge>
      </motion.div>
    </AnimatePresence>
  );
}

/** Badge que aparece/desaparece con animación */
interface AnimatedBadgeProps extends BadgeProps {
  show: boolean;
}

function AnimatedBadge({ show, children, ...props }: AnimatedBadgeProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.span
          initial={{ opacity: 0, scale: 0, x: -10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0, x: 10 }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          className="inline-flex"
        >
          <Badge {...props}>{children}</Badge>
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export { Badge, CountBadge, AnimatedBadge, badgeVariants }
