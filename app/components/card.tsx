import React, { useState } from "react";

type Content = {
	header?: string;
	subHeader?: string;
	description?: string;
};

export default function Card({ header, subHeader, description }: Content) {
	const [open, setOpen] = useState(false);

	const CardOpen = () => {
		setOpen((prev) => !prev);
	};

	return (
		<div
			onClick={CardOpen}
			style={{ backgroundImage: "url(card-background.webp)" }}
			className={`rounded-xl max-w-2xl z-100 ease-in-out transition-all cursor-pointer shadow-2xl ${
				open
					? "p-6 px-16 py-8 h-full overflow-y-auto no-scrollbar"
					: "h-10 w-48 scale-95 opacity-95 hover:scale-100 overflow-hidden flex items-center justify-center animate-bounce"
			}`}
		>
			{open ? (
				<>
					<div>
						<h1 className="text-5xl font-bold font-rubik text-center mb-8">
							{header}
						</h1>
						<h3 className="text-2xl font-semibold font-work-sans mb-4">
							{subHeader}
						</h3>
					</div>
					<div>
						<p className="text-base/6 font-foreground font-cursive indent-12 text-justify">
							{description}
						</p>
					</div>
				</>
			) : (
				<span className="text-base font-semibold text-amber-700 whitespace-nowrap leading-none">
					Patricia
				</span>
			)}
		</div>
	);
}
