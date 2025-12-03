"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { motion, useSpring, useTransform } from "framer-motion"

import { cn } from "@/lib/utils"

interface ProgressProps extends React.ComponentProps<typeof ProgressPrimitive.Root> {
  /** Mostrar porcentaje dentro de la barra */
  showValue?: boolean;
  /** Variante de color */
  variant?: "default" | "success" | "warning" | "danger";
  /** Tamaño */
  size?: "sm" | "md" | "lg";
}

const variantClasses = {
  default: "bg-primary",
  success: "bg-green-500",
  warning: "bg-yellow-500",
  danger: "bg-red-500",
}

const sizeClasses = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
}

function Progress({
  className,
  value = 0,
  showValue = false,
  variant = "default",
  size = "md",
  ...props
}: ProgressProps) {
  // Asegurar que value sea un número
  const safeValue = value ?? 0;
  
  // Spring animation para transiciones suaves
  const springValue = useSpring(safeValue, {
    stiffness: 100,
    damping: 20,
  })
  const width = useTransform(springValue, [0, 100], ["0%", "100%"])

  React.useEffect(() => {
    springValue.set(safeValue)
  }, [safeValue, springValue])

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative w-full overflow-hidden rounded-full",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      <motion.div
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-full",
          variantClasses[variant],
          // Efecto de brillo sutil
          "relative overflow-hidden",
          "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent"
        )}
        style={{ width }}
      />
      {showValue && size === "lg" && (
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-medium text-primary-foreground mix-blend-difference">
          {Math.round(safeValue)}%
        </span>
      )}
    </ProgressPrimitive.Root>
  )
}

export { Progress }
