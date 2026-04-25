import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/ui/back-to-top";

const outfit = Outfit({
	variable: "--font-outfit",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Zeta - Tech Company",
	description:
		"ZETA deliver smart, scalable Tech Company and modern strategies",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col font-sans">
				<Navbar />
				<main>
					{children}
				</main>
				<Footer />
				<BackToTop />
			</body>
		</html>
	);
}