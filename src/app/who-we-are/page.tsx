"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Users, Target, Lightbulb, Heart } from "lucide-react";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ParticleNetwork } from "@/components/ui/particle-network";

/* ── helpers ── */
const fadeUp = {
	hidden: { opacity: 0, y: 32 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};
const fadeLeft = {
	hidden: { opacity: 0, x: -40 },
	visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};
const fadeRight = {
	hidden: { opacity: 0, x: 40 },
	visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.15,
		},
	},
};

export default function WhoWeAre() {
	const svgRef = useRef<SVGSVGElement>(null);

	useEffect(() => {
		if (!svgRef.current) return;

		const timer = setTimeout(() => {
			gsap.set(svgRef.current, { opacity: 1 });

			const allPaths = svgRef.current!.querySelectorAll("path");
			const strokePaths: SVGPathElement[] = [];

			allPaths.forEach((path: Element) => {
				const svgPath = path as SVGPathElement;
				const hasStroke = svgPath.getAttribute("stroke") === "white";
				if (!hasStroke) return;
				const length = svgPath.getTotalLength();
				if (length === 0) return;
				strokePaths.push(svgPath);
				gsap.set(svgPath, {
					strokeDasharray: length,
					strokeDashoffset: length,
				});
			});

			if (strokePaths.length > 0) {
				gsap.to(strokePaths, {
					strokeDashoffset: 0,
					duration: 2,
					stagger: 0.15,
					ease: "power2.inOut",
				});
			}
		}, 100);

		return () => clearTimeout(timer);
	}, []);

	return (
		<div className="flex flex-col min-h-screen font-sans">
			{/* ══════════════════════════════════════
          	HERO BANNER
      	══════════════════════════════════════ */}
			<section
				className="relative h-screen overflow-hidden"
				style={{ background: "#0B0D1A" }}
			>
				<div className="absolute inset-0 h-full">
					<ParticleNetwork className="opacity-60" />
				</div>

				<div className="relative z-10 h-full w-full px-4 md:px-32 flex items-center justify-center">
					<motion.div
						className="max-w-3xl mx-auto text-center"
						initial="hidden"
						animate="visible"
						variants={fadeUp}
					>
						{/* <p className="text-[#886DFF] uppercase tracking-[0.3em] text-sm mb-6 font-medium">
							About Us
						</p> */}
						<h1 className="text-5xl md:text-6xl lg:text-[70px] leading-[80px] mb-8 tracking-tight text-white">
							<div className="flex items-center justify-center">
								<svg
									ref={svgRef}
									width="100%"
									height="auto"
									viewBox="0 0 772 256"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
									style={{ opacity: 0, maxWidth: "100%" }}
								>
									<path
										d="M684.508 120C687.353 119.98 689.996 121.472 691.447 123.919L738.88 203.918C741.133 207.718 739.879 212.627 736.079 214.88C732.279 217.133 727.371 215.879 725.117 212.079L684.679 143.877L645.605 211.98C643.406 215.812 638.516 217.136 634.684 214.937C630.852 212.739 629.529 207.849 631.727 204.017L677.627 124.018L677.905 123.568C679.37 121.366 681.841 120.019 684.508 120Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M454.964 120.005C458.03 120.119 460.773 121.981 462.003 124.811C463.273 127.733 462.688 131.13 460.515 133.458L398.41 199.999H454.666C459.084 199.999 462.666 203.58 462.666 207.999C462.666 212.417 459.084 215.999 454.666 215.999H380C376.815 215.998 373.933 214.109 372.663 211.187C371.394 208.266 371.978 204.869 374.151 202.54L436.256 136H380C375.582 136 372 132.418 372 128C372 123.582 375.582 120 380 120H454.666L454.964 120.005Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M539.999 120C544.417 120 547.999 123.582 547.999 128C547.999 132.418 544.417 136 539.999 136H494.666V159.64H539.999C544.417 159.64 547.999 163.222 547.999 167.64C547.999 172.058 544.417 175.64 539.999 175.64H494.666V199.999H539.999C544.417 199.999 547.999 203.581 547.999 207.999C547.999 212.417 544.417 215.998 539.999 215.999H486.666C482.248 215.999 478.666 212.417 478.666 207.999V128C478.666 123.582 482.248 120 486.666 120H539.999Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M641.331 120C645.75 120 649.331 123.582 649.331 128C649.331 132.418 645.75 136 641.331 136H611.998V207.999C611.998 212.417 608.417 215.999 603.998 215.999C599.58 215.999 595.998 212.417 595.998 207.999V136H566.665C562.247 136 558.665 132.418 558.665 128C558.665 123.582 562.247 120 566.665 120H641.331Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M192 32C204.942 32 216.611 39.7964 221.564 51.7539C226.517 63.7115 223.778 77.475 214.626 86.627L86.6265 214.627C74.1297 227.124 53.8694 227.124 41.3726 214.627C28.8758 202.13 28.8758 181.87 41.3726 169.373L114.746 96H95.9995C78.3264 96 63.9995 81.6731 63.9995 64C63.9995 46.3269 78.3264 32 95.9995 32H192Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M192 224C179.058 224 167.389 216.204 162.436 204.246C157.483 192.289 160.222 178.525 169.374 169.373L297.374 41.373C309.87 28.8763 330.131 28.8763 342.627 41.373C355.124 53.8698 355.124 74.1302 342.627 86.627L269.254 160H288C305.674 160 320 174.327 320 192C320 209.673 305.674 224 288 224H192Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M288 218H192C181.484 218 172.003 211.666 167.979 201.95C163.955 192.235 166.18 181.051 173.616 173.615L301.616 45.6152C311.769 35.4616 328.232 35.4616 338.385 45.6152C348.539 55.7689 348.539 72.2311 338.385 82.3848L254.769 166H288C302.36 166 314 177.641 314 192C314 206.359 302.36 218 288 218Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M129.231 90H95.9995C81.6401 90 69.9995 78.3594 69.9995 64C69.9995 49.6406 81.6401 38 95.9995 38H191.999C202.516 38 211.997 44.3345 216.021 54.0498C220.045 63.765 217.82 74.9486 210.384 82.3848L82.3842 210.385C72.2306 220.538 55.7683 220.538 45.6147 210.385C35.4611 200.231 35.4611 183.769 45.6147 173.615L129.231 90Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M288.001 212H192.001C183.912 212 176.618 207.127 173.523 199.654C170.427 192.181 172.138 183.579 177.859 177.858L305.859 49.8584C313.669 42.0479 326.332 42.0479 334.143 49.8584C341.953 57.6688 341.953 70.3312 334.143 78.1416L240.284 172H288.001C299.047 172 308.001 180.954 308.001 192C308.001 203.046 299.047 212 288.001 212Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M143.716 84H96.0002C84.9545 84 76.0002 75.0457 76.0002 64C76.0002 52.9543 84.9545 44 96.0002 44H192C200.089 44.0002 207.382 48.8728 210.478 56.3457C213.573 63.8185 211.862 72.4212 206.142 78.1416L78.1418 206.142C70.3313 213.952 57.6681 213.952 49.8576 206.142C42.0475 198.331 42.0475 185.669 49.8576 177.858L143.716 84Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M288.001 206H192.001C186.338 206 181.233 202.589 179.067 197.358C176.9 192.128 178.097 186.105 182.102 182.101L310.102 54.1006C315.569 48.6336 324.434 48.6335 329.901 54.1006C335.368 59.5679 335.368 68.4321 329.901 73.8994L225.799 178H288.001C295.733 178 302.001 184.268 302.001 192C302.001 199.732 295.733 206 288.001 206Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M158.201 78H96.0002C88.2683 77.9999 82.0002 71.7319 82.0002 64C82.0002 56.2681 88.2683 50.0001 96.0002 50H192C197.663 50.0001 202.768 53.411 204.935 58.6416C207.101 63.8722 205.904 69.8949 201.9 73.8994L73.8996 201.899C68.4324 207.367 59.5681 207.366 54.1008 201.899C48.6337 196.432 48.6337 187.568 54.1008 182.101L158.201 78Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M192.001 200H288.001C292.42 200 296.001 196.418 296.001 192C296.001 187.72 292.64 184.225 288.413 184.011L288.001 184H211.314L325.657 69.6562C328.781 66.5321 328.781 61.4679 325.657 58.3438C322.533 55.2197 317.468 55.2196 314.344 58.3438L186.344 186.344C184.056 188.632 183.372 192.073 184.609 195.062L184.731 195.339C186.03 198.17 188.866 200 192.001 200Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M96 56C91.5818 56.0001 88 59.5818 88 64C88 68.4182 91.5818 71.9999 96 72H172.687L58.3428 186.344C55.2191 189.468 55.2191 194.532 58.3428 197.656C61.4669 200.78 66.532 200.78 69.6563 197.656L197.656 69.6562C199.945 67.3677 200.629 63.9268 199.392 60.9385L199.271 60.6611C198.013 57.9211 195.317 56.1195 192.303 56.0059L192 56H96Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M376.332 209.594C375.697 208.133 375.989 206.434 377.075 205.269L445.461 132H380C377.791 132 376 130.209 376 128C376 125.791 377.791 124 380 124H454.597L454.828 124.003C456.355 124.064 457.722 124.994 458.335 126.405C458.93 127.775 458.71 129.354 457.785 130.505L457.591 130.729L389.205 203.999H454.666C456.875 203.999 458.666 205.79 458.666 207.999C458.666 210.208 456.875 211.999 454.666 211.999H380C378.407 211.999 376.967 211.053 376.332 209.594Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M539.999 211.999H486.666C484.457 211.999 482.666 210.208 482.666 207.999V128C482.666 125.791 484.457 124 486.666 124H539.999C542.208 124 543.999 125.791 543.999 128C543.999 130.209 542.208 132 539.999 132H490.666V163.641H539.999C542.208 163.641 543.999 165.431 543.999 167.64C543.999 169.848 542.208 171.639 539.999 171.64H490.666V203.999H539.999C542.208 203.999 543.999 205.79 543.999 207.999C543.999 210.208 542.208 211.999 539.999 211.999Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M599.998 132H566.665C564.456 132 562.665 130.209 562.665 128C562.665 125.791 564.456 124 566.665 124H641.331C643.54 124 645.331 125.791 645.331 128C645.331 130.209 643.54 132 641.331 132H607.998V207.999C607.998 210.208 606.207 211.999 603.998 211.999C601.789 211.999 599.998 210.208 599.998 207.999V132Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M376.332 209.594C375.697 208.133 375.989 206.434 377.075 205.269L445.461 132H380C377.791 132 376 130.209 376 128C376 125.791 377.791 124 380 124H454.597L454.828 124.003C456.355 124.064 457.722 124.994 458.335 126.405C458.93 127.775 458.71 129.354 457.785 130.505L457.591 130.729L389.205 203.999H454.666C456.875 203.999 458.666 205.79 458.666 207.999C458.666 210.208 456.875 211.999 454.666 211.999H380C378.407 211.999 376.967 211.053 376.332 209.594Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M539.999 211.999H486.666C484.457 211.999 482.666 210.208 482.666 207.999V128C482.666 125.791 484.457 124 486.666 124H539.999C542.208 124 543.999 125.791 543.999 128C543.999 130.209 542.208 132 539.999 132H490.666V163.641H539.999C542.208 163.641 543.999 165.431 543.999 167.64C543.999 169.848 542.208 171.639 539.999 171.64H490.666V203.999H539.999C542.208 203.999 543.999 205.79 543.999 207.999C543.999 210.208 542.208 211.999 539.999 211.999Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M599.998 132H566.665C564.456 132 562.665 130.209 562.665 128C562.665 125.791 564.456 124 566.665 124H641.331C643.54 124 645.331 125.791 645.331 128C645.331 130.209 643.54 132 641.331 132H607.998V207.999C607.998 210.208 606.207 211.999 603.998 211.999C601.789 211.999 599.998 210.208 599.998 207.999V132Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M540 128H486.5V208H540M540 168H486.754"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M454.5 208H380L454.5 128H380"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M684.54 124.5C685.785 124.491 686.942 125.144 687.576 126.214L735.01 206.213C735.963 207.821 735.48 209.884 733.943 210.909L733.784 211.01C732.121 211.995 729.973 211.446 728.987 209.784L685.052 135.683C684.961 135.531 684.796 135.437 684.618 135.438C684.463 135.44 684.318 135.513 684.225 135.635L684.188 135.689L641.709 209.728L641.607 209.894C640.606 211.451 638.548 211.966 636.924 211.034C635.248 210.072 634.669 207.933 635.631 206.257L681.497 126.313L681.681 126.018C682.325 125.081 683.391 124.508 684.54 124.5Z"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M638.5 208L684.5 128.326L732 208"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M641.5 128H604M566.5 128H604M604 128V208"
										stroke="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</div>
						</h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							className="text-gray-400 text-[17px] leading-relaxed max-w-[600px] mx-auto"
						>
							We are a team of passionate technologists dedicated to building
							seamless, scalable solutions that transform businesses and drive
							meaningful growth.
						</motion.p>
					</motion.div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          	OUR STORY
      	══════════════════════════════════════ */}
			<section className="py-24 bg-[#0B0D1A]">
				<div className="px-8 md:px-32 max-w-7xl mx-auto">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
						<motion.div
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true, margin: "-100px" }}
							variants={fadeLeft}
						>
							<p className="text-[#886DFF] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
								Our Story
							</p>
							<h2 className="text-4xl md:text-5xl font-medium text-white mb-8">
								Building Tomorrow&apos;s Technology Today
							</h2>
							<div className="space-y-6 text-gray-400 text-[15px] leading-relaxed">
								<p>
									Founded in 2026, Zeta Tech emerged from a simple vision: to
									bridge the gap between complex technology and practical
									business needs. We believed that powerful software
									shouldn&apos;t be reserved for large corporations with
									unlimited resources.
								</p>
								<p>
									Today, we&apos;ve grown into a diverse team of engineers,
									designers, and strategists who work together to deliver
									solutions that are not just technically excellent, but also
									beautiful, intuitive, and truly impactful.
								</p>
								<p>
									Every project we take on is an opportunity to prove that
									technology can be both powerful and accessible, complex yet
									elegant.
								</p>
							</div>
						</motion.div>

						<motion.div
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true, margin: "-100px" }}
							variants={fadeRight}
							className="relative"
						>
							<motion.div
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true }}
								variants={fadeRight}
								className="relative"
							>
								<div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
									<Image
										src="/img/zeta-art-chips.png"
										alt="Why Zeta"
										fill
										className="object-contain"
									/>
								</div>
							</motion.div>
						</motion.div>
					</div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          	OUR VALUES
      	══════════════════════════════════════ */}
			<section className="py-24 bg-[#080A14]">
				<div className="px-8 md:px-32 max-w-7xl mx-auto">
					<motion.div
						className="text-center mb-16"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={fadeUp}
					>
						<p className="text-[#886DFF] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
							Our Values
						</p>
						<h2 className="text-4xl md:text-5xl font-medium text-white">
							What Drives Us
						</h2>
					</motion.div>

					<motion.div
						className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={staggerContainer}
					>
						{[
							{
								icon: <Target className="w-8 h-8" />,
								title: "Excellence",
								description:
									"We never compromise on quality. Every line of code, every design decision is crafted with intention.",
							},
							{
								icon: <Users className="w-8 h-8" />,
								title: "Collaboration",
								description:
									"We believe the best solutions come from diverse perspectives working together as one team.",
							},
							{
								icon: <Lightbulb className="w-8 h-8" />,
								title: "Innovation",
								description:
									"We constantly push boundaries, exploring new technologies and approaches to solve old problems.",
							},
							{
								icon: <Heart className="w-8 h-8" />,
								title: "Integrity",
								description:
									"We do what's right, even when no one is watching. Trust is the foundation of everything we build.",
							},
						].map((value, index) => (
							<motion.div
								key={index}
								variants={fadeUp}
								className="bg-[#0B0D1A] border border-white/5 rounded-2xl p-8 hover:border-[#886DFF]/30 transition-all duration-300 group"
							>
								<div className="w-16 h-16 rounded-xl bg-[#886DFF]/10 flex items-center justify-center text-[#886DFF] mb-6 group-hover:bg-[#886DFF]/20 transition-colors">
									{value.icon}
								</div>
								<h3 className="text-xl font-medium text-white mb-4">
									{value.title}
								</h3>
								<p className="text-gray-400 text-[14px] leading-relaxed">
									{value.description}
								</p>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          	MISSION & VISION
      	══════════════════════════════════════ */}
			<section className="py-24 bg-[#0B0D1A]">
				<div className="px-8 md:px-32 max-w-7xl mx-auto">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
						<motion.div
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true }}
							variants={fadeLeft}
							className="bg-gradient-to-br from-[#886DFF]/10 to-transparent border border-[#886DFF]/20 rounded-2xl p-10"
						>
							<h3 className="text-3xl font-medium text-white mb-6">
								Our Mission
							</h3>
							<p className="text-gray-300 text-[16px] leading-relaxed">
								To empower businesses with technology that works seamlessly,
								scales effortlessly, and delivers real value. We transform
								complex challenges into elegant solutions that drive growth and
								create lasting impact.
							</p>
						</motion.div>

						<motion.div
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true }}
							variants={fadeRight}
							className="bg-gradient-to-br from-[#10B981]/10 to-transparent border border-[#10B981]/20 rounded-2xl p-10"
						>
							<h3 className="text-3xl font-medium text-white mb-6">
								Our Vision
							</h3>
							<p className="text-gray-300 text-[16px] leading-relaxed">
								To be the trusted technology partner for forward-thinking
								organizations worldwide, setting the standard for excellence in
								software development and digital innovation.
							</p>
						</motion.div>
					</div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          	WHY CHOOSE US
      	══════════════════════════════════════ */}
			<section className="py-24 bg-[#080A14]">
				<div className="px-8 md:px-32 max-w-7xl mx-auto">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
						<motion.div
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true }}
							variants={fadeLeft}
						>
							<p className="text-[#886DFF] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
								Why Zeta
							</p>
							<h2 className="text-4xl md:text-5xl font-medium text-white mb-8">
								We Deliver More Than Just Code
							</h2>

							<div className="space-y-4">
								{[
									"Expert team with 10+ years of industry experience",
									"Agile methodology with transparent communication",
									"24/7 support and maintenance available",
									"Custom solutions tailored to your unique needs",
									"Proven track record of successful deliveries",
									"Continuous innovation and technology adoption",
								].map((item, index) => (
									<div key={index} className="flex items-start gap-4">
										<div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#886DFF]/20 flex items-center justify-center">
											<Check className="w-3 h-3 text-[#886DFF]" />
										</div>
										<p className="text-gray-400 text-[15px]">{item}</p>
									</div>
								))}
							</div>
						</motion.div>

						<motion.div
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true }}
							variants={fadeRight}
							className="relative"
						>
							<div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
								<Image
									src="/img/why-zeta.png"
									alt="Why Zeta"
									fill
									className="object-contain"
								/>
							</div>
						</motion.div>
					</div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          	MEET OUR MEMBER
      	══════════════════════════════════════ */}
			<section className="py-24 bg-[#0B0D1A] relative">
				<div className="px-8 md:px-32 max-w-7xl mx-auto relative z-10">
					<motion.div
						className="mb-16"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={fadeUp}
					>
						<p className="text-[#886DFF] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
							Our Team
						</p>
						<h2 className="text-4xl md:text-5xl font-medium text-white mb-8">
							Meet Our Member
						</h2>
					</motion.div>

					<motion.div
						className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={staggerContainer}
					>
						{[
							{
								name: "Rifky Tyanto",
								role: "CHIEF BUSINESS OFFICER",
								image: "/img/team/foto-rifky-tyanto.jpg",
							},
							{
								name: "Bimo",
								role: "CHIEF FINANCE OFFICER",
								image: "/img/team/foto-bimo.jpg",
							},
							{
								name: "Ifan M Zaenudin",
								role: "CHIEF TECHNOLOGY OFFICER",
								image: "/img/team/foto-ifan-zaenudin.jpg",
							},
							{
								name: "Reza Saputra",
								role: "CHIEF EXECUTIVE OFFICER",
								image: "/img/team/foto-reza-saputra.jpg",
							},
							{
								name: "Voder",
								role: "AI CMO ASSISTANT",
								image: "/img/team/foto-voder.jpg",
							},
						].map((member, index) => (
							<motion.div
								key={index}
								variants={fadeUp}
								className="text-center group"
							>
								<div className="relative mb-5 mx-auto">
									<div className="absolute inset-0 bg-[#886DFF]/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
									<div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-[#886DFF]/15 to-[#886DFF]/5 p-1">
										<div className="absolute inset-1 rounded-xl overflow-hidden">
											<Image
												src={member.image}
												alt={member.name}
												fill
												className="object-cover"
											/>
										</div>
									</div>
								</div>
								<h3 className="text-white font-medium text-lg mb-1">
									{member.name}
								</h3>
								<p className="text-gray-500 text-[11px] uppercase tracking-[0.15em]">
									{member.role}
								</p>
							</motion.div>
						))}
					</motion.div>

					<motion.div
						className="flex flex-col items-left gap-6 text-left mx-auto"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={staggerContainer}
					>
						<motion.div variants={fadeLeft}>
							<p className="text-gray-400 text-[14px] leading-relaxed">
								We are talented individuals who are passionate about bringing
								ideas to life. With a diverse range of backgrounds and skill
								sets, we collaborate to produce effective solutions for our
								clients. Together, our creative team is committed to delivering
								impactful work that exceeds expectations.
							</p>
						</motion.div>

						<p className="text-2xl font-light text-white">
							We <span className="font-medium">delivering</span> exceptional{" "}
							<span className="font-medium">results.</span>
						</p>
					</motion.div>
				</div>
			</section>

			{/* ══════════════════════════════════════
           	Member Experience
       	══════════════════════════════════════ */}
			<section className="py-10 md:py-16 bg-[#080A14]">
				<div className="px-4 md:px-8 max-w-7xl mx-auto">
					<motion.div
						className="text-center mb-2 md:mb-4"
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={fadeUp}
					>
						<h2 className="text-2xl md:text-4xl font-medium text-white">
							Member Experience
						</h2>
					</motion.div>

					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={fadeUp}
					>
						<p className="text-center text-gray-400 text-sm md:text-base leading-relaxed mb-8 md:mb-12 px-4 md:px-0">
							Although established in 2026, ZETA is led by professionals with
							more than 10 years of cumulative experience in delivering
							enterprise-grade digital systems across finance, retail, and
							public sectors.
						</p>
					</motion.div>

					{/* Logo Grid - Responsive columns */}
					<div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-6 px-2 md:px-0">
						{[
							"/svg/corp-bjb.svg",
							"/svg/corp-bank-jateng.svg",
							"/svg/corp-ppatk.svg",
							"/svg/corp-ppatk-1.svg",
							"/svg/corp-binar.svg",
							"/svg/corp-luce.svg",
							"/svg/corp-jamtangan.svg",
							"/svg/corp-kredivo.svg",
							"/svg/corp-fazz.svg",
							"/svg/corp-viola.svg",
							"/svg/corp-pos-purple.svg",
							"/svg/corp-female-daily.svg",
							"/svg/corp-darden.svg",
							"/svg/corp-kohler.svg",
							"/svg/corp-pret-a-manger.svg",
							"/svg/corp-avis.svg",
							"/svg/corp-wynn.svg",
							"/svg/corp-mars.svg",
							"/svg/corp-ismaya.svg",
							"/svg/corp-fooma.svg",
							"/svg/corp-pegipegi.svg",
							"/svg/corp-mantis.svg",
							"/svg/corp-mandala.svg",
							"/svg/corp-amazon.svg",
						].map((logo, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.05 }}
								className="flex items-center justify-center p-2 md:p-3 rounded-lg hover:bg-white/5 transition-colors group"
							>
								<Image
									src={logo}
									alt={`Client ${index + 1}`}
									width={120}
									height={40}
									className="w-full max-h-8 md:max-h-10 object-contain opacity-50 hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-300"
								/>
							</motion.div>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}
