"use client";

import React, { useEffect, useState, useCallback } from "react";
import ReactConfetti from "react-confetti";

interface ConfettiWrapperProps {
    active: boolean;
    /** Tipo de celebración */
    variant?: "default" | "subtle" | "epic";
}

const confettiConfigs = {
    default: {
        numberOfPieces: 500,
        gravity: 0.2,
        wind: 0.01,
        colors: ['#13a4ec', '#fbbf24', '#22c55e', '#a855f7', '#ec4899', '#f97316'],
        opacity: 1,
    },
    subtle: {
        numberOfPieces: 100,
        gravity: 0.1,
        wind: 0,
        colors: ['#13a4ec', '#38bdf8', '#7dd3fc'],
        opacity: 0.8,
    },
    epic: {
        numberOfPieces: 1000,
        gravity: 0.15,
        wind: 0.02,
        colors: ['#fbbf24', '#f59e0b', '#d97706', '#ffffff', '#fef3c7'],
        opacity: 1,
    },
};

export function ConfettiWrapper({ active, variant = "default" }: ConfettiWrapperProps) {
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const [isComplete, setIsComplete] = useState(false);
    const [pieces, setPieces] = useState(0);

    const config = confettiConfigs[variant];

    useEffect(() => {
        const updateDimensions = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        updateDimensions();
        window.addEventListener("resize", updateDimensions);
        return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    useEffect(() => {
        if (active) {
            setIsComplete(false);
            setPieces(config.numberOfPieces);
            
            // Feedback háptico para celebración
            if (navigator.vibrate) {
                navigator.vibrate([50, 50, 50, 50, 100]);
            }

            // Reducir gradualmente las partículas para un final suave
            const fadeTimer = setTimeout(() => {
                setPieces(0);
            }, 3000);

            const completeTimer = setTimeout(() => {
                setIsComplete(true);
            }, 6000);

            return () => {
                clearTimeout(fadeTimer);
                clearTimeout(completeTimer);
            };
        } else {
            setPieces(0);
            setIsComplete(true);
        }
    }, [active, config.numberOfPieces]);

    const handleConfettiComplete = useCallback(() => {
        setIsComplete(true);
    }, []);

    if (!active && isComplete) return null;

    return (
        <div 
            className="fixed inset-0 pointer-events-none z-50"
            style={{ opacity: config.opacity }}
        >
            <ReactConfetti
                width={dimensions.width}
                height={dimensions.height}
                recycle={false}
                numberOfPieces={pieces}
                gravity={config.gravity}
                wind={config.wind}
                colors={config.colors}
                tweenDuration={5000}
                onConfettiComplete={handleConfettiComplete}
                confettiSource={{
                    x: dimensions.width / 2,
                    y: dimensions.height * 0.3,
                    w: dimensions.width * 0.5,
                    h: 0,
                }}
                initialVelocityX={{ min: -15, max: 15 }}
                initialVelocityY={{ min: -30, max: -10 }}
                drawShape={(ctx) => {
                    // Mezcla de formas para más variedad visual
                    const shapes = ['circle', 'square', 'star'];
                    const shape = shapes[Math.floor(Math.random() * shapes.length)];
                    
                    ctx.beginPath();
                    if (shape === 'circle') {
                        ctx.arc(0, 0, 5, 0, 2 * Math.PI);
                    } else if (shape === 'square') {
                        ctx.rect(-4, -4, 8, 8);
                    } else {
                        // Estrella simple
                        for (let i = 0; i < 5; i++) {
                            ctx.lineTo(
                                Math.cos((18 + i * 72) * Math.PI / 180) * 6,
                                -Math.sin((18 + i * 72) * Math.PI / 180) * 6
                            );
                            ctx.lineTo(
                                Math.cos((54 + i * 72) * Math.PI / 180) * 3,
                                -Math.sin((54 + i * 72) * Math.PI / 180) * 3
                            );
                        }
                    }
                    ctx.closePath();
                    ctx.fill();
                }}
            />
        </div>
    );
}
