"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

// ==========================================
// VARIANTES DE ANIMACIÓN REUTILIZABLES
// ==========================================

/** Variantes para contenedores con hijos escalonados */
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

/** Variantes para elementos que entran desde abajo */
export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

/** Variantes para elementos que entran desde la izquierda */
export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

/** Variantes para elementos que entran desde la derecha */
export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

/** Variantes para elementos que escalan */
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 20,
        },
    },
};

/** Variantes para elementos que "rebotan" al aparecer */
export const bounceIn: Variants = {
    hidden: { opacity: 0, scale: 0.3 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 500,
            damping: 15,
        },
    },
};

/** Variantes para hover con elevación */
export const hoverLift = {
    rest: { y: 0, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" },
    hover: { 
        y: -4, 
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        transition: { type: "spring", stiffness: 400, damping: 17 },
    },
};

/** Variantes para tap/press */
export const tapScale = {
    rest: { scale: 1 },
    tap: { scale: 0.95 },
};

// ==========================================
// COMPONENTES WRAPPER
// ==========================================

interface MotionWrapperProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    /** Delay adicional en segundos */
    delay?: number;
}

/** Wrapper para contenedores con animación stagger */
export const MotionWrapper = ({ children, className, delay = 0, ...props }: MotionWrapperProps) => {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: 0.1,
                        delayChildren: delay,
                    },
                },
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Item individual con animación de entrada */
export const MotionItem = ({ children, className, ...props }: MotionWrapperProps) => {
    return (
        <motion.div
            variants={fadeInUp}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Wrapper con efecto hover de elevación */
export const MotionHover = ({ children, className, ...props }: MotionWrapperProps) => {
    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            variants={{
                rest: { y: 0, scale: 1 },
                hover: { y: -2, scale: 1.02 },
                tap: { scale: 0.98 },
            }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className={cn("cursor-pointer", className)}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Wrapper para elementos que aparecen al hacer scroll */
export const MotionInView = ({ children, className, ...props }: MotionWrapperProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Wrapper para listas con animación de entrada escalonada */
interface MotionListProps extends MotionWrapperProps {
    /** Delay entre cada item en segundos */
    staggerDelay?: number;
}

export const MotionList = ({ children, className, staggerDelay = 0.1, ...props }: MotionListProps) => {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Item de lista animado */
export const MotionListItem = ({ children, className, ...props }: MotionWrapperProps) => {
    return (
        <motion.div
            variants={fadeInLeft}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Wrapper con animación de pulso continuo */
export const MotionPulse = ({ children, className, ...props }: MotionWrapperProps) => {
    return (
        <motion.div
            animate={{
                scale: [1, 1.02, 1],
                opacity: [1, 0.8, 1],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/** Wrapper con animación de shake (para errores) */
export const MotionShake = ({ children, className, trigger = false, ...props }: MotionWrapperProps & { trigger?: boolean }) => {
    return (
        <motion.div
            animate={trigger ? {
                x: [-4, 4, -4, 4, 0],
                transition: { duration: 0.4 },
            } : {}}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
};
