"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";


export function Globe({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let phi = 0;

        if (!canvasRef.current) return;

        // Define connections
        // Dubai: [25.2048, 55.2708]
        // London: [51.5074, 0.1278]
        // Nairobi: [-1.2921, 36.8219]
        // New York: [40.7128, -74.0060]

        const markers: any = [
            { location: [25.2048, 55.2708], size: 0.1 }, // Dubai
            { location: [51.5074, 0.1278], size: 0.1 }, // London
            { location: [-1.2921, 36.8219], size: 0.1 }, // Nairobi
            { location: [40.7128, -74.0060], size: 0.1 }, // New York
        ];

        const globe = createGlobe(canvasRef.current, {
            devicePixelRatio: 2,
            width: 1000,
            height: 1000,
            phi: 0,
            theta: 0.3,
            dark: 1,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.3, 0.3, 0.3],
            markerColor: [0.1, 0.8, 1],
            glowColor: [0.035, 0.85, 0.76],
            markers: markers,
            onRender: (state) => {
                state.phi = phi;
                phi += 0.005;
            },
            opacity: 0.8,
        });

        return () => {
            globe.destroy();
        };
    }, []);

    return (
        <div
            className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl bg-transparent ${className}`}
        >
            <canvas
                ref={canvasRef}
                style={{
                    width: "100%",
                    height: "100%",
                    maxWidth: "100%",
                    aspectRatio: "1",
                }}
            />
        </div>
    );
}
