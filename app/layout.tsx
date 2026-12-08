"use client";
import { Rubik, Geist_Mono, Edu_NSW_ACT_Cursive } from "next/font/google";
import { FallingLeaves } from "falling-leaves/react";
import "./globals.css";

const geistSans = Rubik({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const eduFont = Edu_NSW_ACT_Cursive({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-edu-nsw-act",
	adjustFontFallback: false,
});

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} ${eduFont.variable} h-full antialiased`}
		>
			<body className="relative min-h-dvh flex flex-col items-center justify-center m-0 p-0 bg-background">
				<div
					aria-hidden="true"
					className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat pointer-events-none opacity-60"
					style={{ backgroundImage: "url('/background3.jpg')" }}
				/>

				<FallingLeaves
					fullScreen
					shapes={["maple"]}
					size={[14, 40]}
					speed={[0.8, 1.3]}
					zIndex={-1}
				/>

				{children}
			</body>
		</html>
	);
}
