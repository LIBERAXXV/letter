"use client";

import React, { useEffect, useRef, useState } from "react";

type Content = {
	header?: string;
	subHeader?: string;
	description?: string;
};

export default function Card({ header, subHeader, description }: Content) {
	const [open, setOpen] = useState(false);
	const audioRef = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		const audio = new Audio("/Music.mp3");
		audio.loop = true;
		audioRef.current = audio;

		return () => {
			audio.pause();
			audioRef.current = null;
		};
	}, []);

	const CardOpen = () => {
		setOpen((prev) => {
			const nextOpen = !prev;

			if (nextOpen && audioRef.current) {
				audioRef.current.play().catch((err) => {
					console.error("Audio playback failed:", err);
				});
			}

			return nextOpen;
		});
	};

	return (
		<div
			onClick={CardOpen}
			style={{ backgroundImage: "url('/card-background.webp')" }}
			className={`bg-cover bg-center bg-no-repeat rounded-xl max-w-2xl z-50 cursor-pointer shadow-2xl py-4 transition-[width,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
				open ? "w-full px-6 sm:px-10" : "w-36 px-4"
			}`}
		>
			{/* Closed label */}
			<div
				className={`flex items-center justify-center overflow-hidden transition-all duration-300 ${
					open
						? "max-h-0 opacity-0 pointer-events-none"
						: "max-h-8 opacity-100"
				}`}
			>
				<span className="text-base font-semibold text-amber-700 whitespace-nowrap leading-none select-none">
					Patricia
				</span>
			</div>

			{/* Expandable body */}
			<div
				className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
					open
						? "grid-rows-[1fr] opacity-100"
						: "grid-rows-[0fr] opacity-0 pointer-events-none"
				}`}
			>
				<div className="overflow-hidden">
					<div className="pt-1">
						{header && (
							<h1 className="text-4xl sm:text-5xl font-bold font-rubik text-center mb-6 select-none">
								{header}
							</h1>
						)}
						{subHeader && (
							<h3 className="text-2xl font-semibold font-work-sans mb-4 select-none">
								{subHeader}
							</h3>
						)}
						{description && (
							<p className="text-base/6 font-cursive indent-12 text-justify select-none">
								{description}
							</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}	