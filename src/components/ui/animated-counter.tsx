"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
    /** Valor final del contador */
    value: number;
    /** Duración de la animación en segundos */
    duration?: number;
    /** Formato del número (ej: para añadir sufijos como "h", "%") */
    suffix?: string;
    /** Prefijo (ej: "$", "+") */
    prefix?: string;
    /** Número de decimales */
    decimals?: number;
    /** Clase CSS adicional */
    className?: string;
    /** Separador de miles */
    separator?: string;
    /** Animar solo cuando sea visible */
    animateOnView?: boolean;
}

export function AnimatedCounter({
    value,
    duration = 1,
    suffix = "",
    prefix = "",
    decimals = 0,
    className,
    separator = ",",
    animateOnView = true,
}: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [hasAnimated, setHasAnimated] = useState(!animateOnView);

    const springValue = useSpring(0, {
        stiffness: 100,
        damping: 30,
        duration: duration * 1000,
    });

    const displayValue = useTransform(springValue, (latest) => {
        const formatted = latest.toFixed(decimals);
        const parts = formatted.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
        return `${prefix}${parts.join(".")}${suffix}`;
    });

    useEffect(() => {
        if (animateOnView && isInView && !hasAnimated) {
            springValue.set(value);
            setHasAnimated(true);
        } else if (!animateOnView) {
            springValue.set(value);
        }
    }, [value, isInView, animateOnView, hasAnimated, springValue]);

    // Actualizar si el valor cambia después de la animación inicial
    useEffect(() => {
        if (hasAnimated) {
            springValue.set(value);
        }
    }, [value, hasAnimated, springValue]);

    return (
        <motion.span
            ref={ref}
            className={cn("tabular-nums", className)}
        >
            {displayValue}
        </motion.span>
    );
}

/** Contador con animación de "slot machine" */
interface SlotCounterProps {
    value: number;
    className?: string;
}

export function SlotCounter({ value, className }: SlotCounterProps) {
    const digits = String(value).split("");

    return (
        <span className={cn("inline-flex overflow-hidden", className)}>
            {digits.map((digit, index) => (
                <motion.span
                    key={`${index}-${digit}`}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                        delay: index * 0.05,
                    }}
                    className="inline-block tabular-nums"
                >
                    {digit}
                </motion.span>
            ))}
        </span>
    );
}

/** Contador con efecto de "typewriter" para tiempos */
interface TimeCounterProps {
    hours?: number;
    minutes: number;
    seconds?: number;
    className?: string;
}

export function TimeCounter({ hours, minutes, seconds, className }: TimeCounterProps) {
    const formatNum = (n: number) => String(n).padStart(2, "0");

    return (
        <span className={cn("font-mono tabular-nums", className)}>
            {hours !== undefined && (
                <>
                    <AnimatedCounter value={hours} decimals={0} />
                    <span className="text-muted-foreground">h </span>
                </>
            )}
            <AnimatedCounter value={minutes} decimals={0} />
            <span className="text-muted-foreground">m</span>
            {seconds !== undefined && (
                <>
                    <span className="text-muted-foreground"> </span>
                    <AnimatedCounter value={seconds} decimals={0} />
                    <span className="text-muted-foreground">s</span>
                </>
            )}
        </span>
    );
}
