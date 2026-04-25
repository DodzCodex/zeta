"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ActionButton from "@/components/ActionButton";
import ServiceSection from "@/components/ServiceSection";
import ServiceCard from "@/components/ServiceCard";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

/* ── helpers ── */
const fadeUp = {
	hidden: { opacity: 0, y: 32 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};
const fadeRight = {
	hidden: { opacity: 0, x: 40 },
	visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

export default function Home() {
	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	const futureReadyRef = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			const container =
				futureReadyRef.current?.querySelector(".future-ready-text");
			if (!container) return;

			const text = container.querySelectorAll("span.ch");
			if (!text.length) return;

			gsap.set(text, {
				yPercent: 120,
				opacity: 0,
				rotateX: -45,
				scale: 0.8,
				transformOrigin: "50% 100%",
			});

			gsap.to(text, {
				yPercent: 0,
				opacity: 1,
				rotateX: 0,
				scale: 1,
				duration: 0.5,
				stagger: 0.05,
				ease: "back.out(2)",
				overwrite: "auto",
			});

			const subs = futureReadyRef.current?.querySelectorAll(".future-sub");
			if (subs) {
				gsap.set(subs, { opacity: 0, y: 20 });
				gsap.to(subs, {
					opacity: 1,
					y: 0,
					duration: 0.5,
					stagger: 0.1,
					ease: "power2.out",
					delay: 0.4,
				});
			}
		},
		{ scope: futureReadyRef },
	);

	return (
		<div className="flex flex-col min-h-screen font-sans">
			{/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
			<section
				id="hero"
				className="relative min-h-[100dvh] flex items-center overflow-hidden"
				style={{ background: "#0B0D1A" }}
			>
				{/* Background hero-banner image */}
				<div className="absolute inset-0">
					<ErrorBoundary>
						<ShaderAnimation />
					</ErrorBoundary>
					<Image
						src="/img/hero-banner-home.jpg"
						alt="Hero Background"
						fill
						className="object-cover object-left-bottom opacity-55 md:object-[center_30%] lg:object-right-bottom"
						priority
					/>
					{/* Left fade overlay */}
					<div className="absolute inset-0 bg-gradient-to-r from-[#0B0D1A] via-[#0B0D1A]/85 to-transparent md:from-[#0B0D1A] md:via-[#0B0D1A]/90 md:to-transparent" />
					{/* Top fade */}
					<div
						className="absolute inset-0 bg-gradient-to-b from-[#0B0D1A] via-transparent to-transparent"
						style={{ height: "30%" }}
					/>
					{/* Ornament right side - hide on mobile/tablet */}
					<Image
						src="/svg/ornament-line-shape.svg"
						alt=""
						aria-hidden="true"
						width={180}
						height={616}
						style={{ width: "auto" }}
						className="absolute right-4 md:right-8 lg:right-8 top-1/2 -translate-y-1/2 opacity-20 md:opacity-30 lg:opacity-30 pointer-events-none select-none hidden lg:block"
						priority
					/>
				</div>

				<div className="relative z-10 w-full px-4 md:px-32 pt-16 md:pt-24 flex flex-col md:flex-row items-center md:items-center justify-center gap-6 md:gap-16 max-w-full">
					{/* Left: copy */}
					<motion.div
						className="max-w-xl text-center md:text-left"
						initial="hidden"
						animate="visible"
						variants={fadeUp}
					>
						<h1 className="text-[2.5rem] md:text-6xl lg:text-[70px] leading-[1.1] md:leading-[80px] mb-5 md:mb-10 tracking-tight text-white">
							<span className="font-medium">Seamless</span>{" "}
							<span className="font-thin">System</span>
							<br />
							<span className="font-thin">& Scalable</span>{" "}
							<span className="font-medium">Business</span>
						</h1>
						<p className="text-gray-400 text-sm md:text-[15px] leading-relaxed mb-6 md:mb-10 max-w-full md:max-w-[420px]">
							ZETA delivers smart, scalable Tech Company. We help businesses
							grow through custom software, system integration, and modern
							strategies.
						</p>
						<ActionButton label="Contact Us" href="/contact" />
					</motion.div>

					{/* Right: ZL 3D Chip Art */}
					<motion.div
						className="w-full md:w-[50%] flex items-center justify-center md:justify-end"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 1.1, delay: 0.15 }}
					>
						<div className="relative w-52 md:w-auto">
							<div className="absolute inset-0 bg-[#6C63FF]/20 blur-[50px] md:blur-[100px] rounded-full scale-110" />
							<Image
								src="/img/zeta-art-chips.png"
								alt="Zeta ZL Circuit Art"
								width={400}
								height={250}
								className="relative z-10 object-contain w-full max-w-[280px] md:max-w-none"
								priority
							/>
						</div>
					</motion.div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          OUR SPIRIT & VALUE
      ══════════════════════════════════════ */}
			<section
				id="spirit"
				className="py-10 md:py-14 px-4 md:px-16"
				style={{ background: "#F5F5FA" }}
			>
				<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
					{/* Left */}
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={fadeUp}
					>
						<div className="mb-12">
							<h2 className="text-5xl md:text-6xl font-thin text-gray-900 leading-tight mb-4">
								OUR{" "}
								<em className="text-[#212529] font-bold not-italic">SPIRIT</em>
							</h2>
							<p className="text-gray-500 text-base leading-relaxed max-w-sm">
								We move the spirit of a new generation that believes technology
								should be adaptive, relevant, accessible, and truly effective.
							</p>
						</div>

						<div>
							<h2 className="text-5xl md:text-6xl font-thin text-gray-900 leading-tight mb-8">
								OUR{" "}
								<em className="text-[#212529] font-bold not-italic">VALUE</em>
							</h2>
							<ul className="space-y-5">
								{[
									"Zero Assumption",
									"Evolve Constantly",
									"Technology with Purpose",
									"Accountable by Design",
								].map((val) => (
									<li
										key={val}
										className="flex items-center gap-4 text-gray-800 font-semibold text-lg"
									>
										<span className="w-7 h-7 rounded-full bg-[#6C63FF]/15 flex items-center justify-center flex-shrink-0">
											<Check
												size={14}
												className="text-[#6C63FF]"
												strokeWidth={3}
											/>
										</span>
										{val}
									</li>
								))}
							</ul>
						</div>
					</motion.div>

					{/* Right: team photo */}
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true }}
						variants={fadeRight}
					>
						<div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
							<Image
								src="/img/teams.jpg"
								alt="Our Team"
								width={720}
								height={540}
								className="w-full h-full object-cover"
							/>
						</div>
					</motion.div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          WHAT WE CAN DO | SERVICES
      ══════════════════════════════════════ */}
			<section
				id="services"
				className="py-10 md:py-16 px-4 md:px-16"
				style={{ background: "#0B0D1A" }}
			>
				<div className="max-w-6xl mx-auto px-0 md:px-0">
					{/* Header row */}
					<div className="flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-12 mb-8 md:mb-20">
						{/* Mobile Tagline */}
						<motion.div
							className="md:hidden w-full text-center mb-4"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
						>
							<p className="text-gray-400 text-xs leading-relaxed">
								Professionals focused on helping your business grow and move
								forward.
							</p>
						</motion.div>

						{/* 3D Illustration */}
						<motion.div
							className="relative w-100 h-100 md:w-100 md:h-100 flex justify-center"
							initial={{ opacity: 0, scale: 0.8 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8 }}
						>
							<div className="absolute inset-0 bg-[#6C63FF]/15 blur-[40px] md:blur-[60px] rounded-full" />
							<Image
								src="/img/what-we-do.png"
								alt="What We Do"
								width={180}
								height={180}
								className="relative z-10 object-contain w-full h-full"
							/>
						</motion.div>

						{/* Title and Tagline */}
						<div className="flex-1 w-full text-center md:text-left">
							{/* Desktop Tagline and Line */}
							<motion.div
								className="hidden md:flex items-center justify-end gap-6 mb-12"
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
							>
								<p className="text-gray-400 text-[13px] leading-relaxed max-w-[256px] text-right">
									Professionals focused on helping your business grow and move
									forward.
								</p>
								<div className="h-[1px] w-48 bg-white/10" />
							</motion.div>

							{/* Main Title */}
							<motion.div
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true }}
								variants={fadeUp}
							>
								<h2 className="text-4xl md:text-6xl lg:text-8xl leading-tight md:leading-[1.1] mb-2 tracking-tighter">
									<span className="font-medium text-white">What we</span>
									<br />
									<span className="font-medium text-white">can do</span>{" "}
									<span className="font-thin text-white/30 text-[32px] md:text-[60px]">
										| Services
									</span>
								</h2>
							</motion.div>
						</div>
					</div>

					{/* 5 Service Cards */}
					<div className="grid grid-cols-1 md:grid-cols-5 gap-4">
						{[
							{
								title: "Custom Development",
								desc: "Custom software built precisely for your business workflows and needs.",
								id: "custom-development",
							},
							{
								title: "Product Solution",
								desc: "End-to-end ready-to-deploy product solutions for your market.",
								id: "product-solution",
							},
							{
								title: "Smart Consultant",
								desc: "Strategic tech advisory to align your goals with real outcomes.",
								id: "smart-consultant",
							},
							{
								title: "A.I. & Cloud Solution",
								desc: "Enterprise grade AI integrations & cloud infrastructure services.",
								id: "ai-cloud-solution",
							},
							{
								title: "Private Training",
								desc: "Dedicated hands-on upskilling programs for your engineering teams.",
								id: "private-training",
							},
						].map((service) => (
							<ServiceCard
								key={service.title}
								{...service}
								onClick={scrollToSection}
							/>
						))}
					</div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          FUTURE READY ROLLING TEXT
      ══════════════════════════════════════ */}

			{/* ══════════════════════════════════════
          CONTAINER SCROLL ANIMATION
      ══════════════════════════════════════ */}
			<ErrorBoundary>
				<ContainerScroll
					titleComponent={
						<>
							<h1 className="text-2xl md:text-4xl font-semibold text-white text-center">
								Experience the Power of <br />
								<span className="text-3xl md:text-[6rem] font-bold mt-1 leading-none">
									Seamless Systems
								</span>
							</h1>
						</>
					}
				>
					<Image
						src="/img/dashboard.jpg"
						alt="Hero"
						height={720}
						width={1400}
						className="mx-auto rounded-2xl object-cover h-full object-left-top"
						draggable={false}
					/>
				</ContainerScroll>
			</ErrorBoundary>

			{/* ══════════════════════════════════════
          CUSTOM DEVELOPMENT
      ══════════════════════════════════════ */}
			<ServiceSection
				id="custom-development"
				title="Custom Development"
				bgColor="#F9F9FA"
				imageSrc="/img/custom-dev.png"
				imageAlt="Custom Development"
				imagePosition="right"
				reverseOnMobile={true}
				items={[
					{
						title: "Mobile Development",
						ico: "/img/div.ico-01.png",
						desc: "High-performance native & cross-platform mobile apps for iOS and Android.",
					},
					{
						title: "Web Development",
						ico: "/img/div.ico-02.png",
						desc: "Modern, responsive and scalable web applications tailored to you.",
					},
					{
						title: "Dashboard & Analytics",
						ico: "/img/div.ico-03.png",
						desc: "Real-time data visualization and business intelligence dashboards.",
					},
				]}
			/>

			{/* ══════════════════════════════════════
          PRODUCT SOLUTION
      ══════════════════════════════════════ */}
			<ServiceSection
				id="product-solution"
				title="Product Solution"
				bgColor="#FFFFFF"
				imageSrc="/img/product-solutions.png"
				imageAlt="Product Solution"
				imagePosition="left"
				reverseOnMobile={false}
				itemGap="space-y-4 md:space-y-9"
				iconContainerClass="items-start"
				items={[
					{
						title: "Learning Management System (LMS)",
						ico: "/img/div.ico-04.png",
						desc: "Comprehensive digital learning platforms for education & corporate training.",
					},
					{
						title: "Point of Sales (POS)",
						ico: "/img/div.ico-05.png",
						desc: "Seamless retail transaction systems with inventory management built-in.",
					},
					{
						title: "E-Commerce",
						ico: "/img/div.ico-06.png",
						desc: "Full-featured online store platforms optimized for conversion.",
					},
					{
						title: "Document Management System (DMS)",
						ico: "/img/div.ico-07.png",
						desc: "Centralized document control and workflow automation for enterprises.",
					},
					{
						title: "ERP Odoo",
						ico: "/img/div.ico-08.png",
						desc: "End-to-end ERP deployment and customization powered by Odoo.",
					},
				]}
			/>

			{/* ══════════════════════════════════════
          SMART CONSULTANT
      ══════════════════════════════════════ */}
			<ServiceSection
				id="smart-consultant"
				title="Smart-consultant"
				bgColor="#F9F9FA"
				imageSrc="/img/smart-consultant.png"
				imageAlt="Smart Consultant"
				imagePosition="right"
				reverseOnMobile={true}
				itemGap="space-y-9"
				items={[
					{
						title: "IT Advisor",
						ico: "/img/div.ico-09.png",
						desc: "Strategic IT guidance aligned with your core business goals and roadmap.",
					},
					{
						title: "Business Development",
						ico: "/img/div.ico-10.png",
						desc: "Market growth consultation and digital transformation strategy planning.",
					},
				]}
			/>

			{/* ══════════════════════════════════════
          A.I. & CLOUD SOLUTION  (light)
      ══════════════════════════════════════ */}
			<ServiceSection
				id="ai-cloud-solution"
				title="A.I. & Cloud Solution"
				bgColor="#FFFFFF"
				imageSrc="/img/ai-solutions.png"
				imageAlt="AI & Cloud Solution"
				imagePosition="left"
				reverseOnMobile={false}
				imageSize={552}
				items={[
					{
						title: "OpenAI",
						ico: "/img/div.ico-11.png",
						desc: "AI-powered automation and intelligent insights to optimize workflows.",
					},
					{
						title: "eKYC",
						ico: "/img/div.ico-12.png",
						desc: "Secure and seamless digital identity verification for modern businesses.",
					},
				]}
			/>

			{/* ══════════════════════════════════════
          PRIVATE TRAINING
      ══════════════════════════════════════ */}
			<ServiceSection
				id="private-training"
				title="Private Training"
				bgColor="#F9F9FA"
				imageSrc="/img/private-training.png"
				imageAlt="Private Training"
				imagePosition="right"
				reverseOnMobile={true}
				itemGap="space-y-9"
				imageSize={380}
				items={[
					{
						title: "Corporate IT Training",
						ico: "/img/div.ico-13.png",
						desc: "Structured enterprise tech training programs for your development teams.",
					},
					{
						title: "A.I. & Digital Skills Workshop",
						ico: "/img/div.ico-14.png",
						desc: "Hands-on AI, cloud, and modern tech skills workshops for all levels.",
					},
				]}
			/>
		</div>
	);
}
