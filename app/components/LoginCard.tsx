import React from "react";

type Content = {
	header?: string;
	subHeader?: string;
	description?: string;
};

export default function LoginCard({ header, subHeader, description }: Content) {
	return (
		<div className="bg-cards p-6 rounded-xl max-w-5xl w-3xl">
			<form action="">
				<div className="text-center">
					<h1 className="text-5xl font-bold font-rubik uppercase">
						{header}
					</h1>
					<h3 className="text-2xl font-semibold font-work-sans">
						{subHeader}
					</h3>
				</div>
				<div>
					<p className="text-sm font-foreground font-lato">
						{description}
					</p>
				</div>
			</form>
		</div>
	);
}
