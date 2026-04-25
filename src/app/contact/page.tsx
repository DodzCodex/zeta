"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ActionButton from "@/components/ActionButton";

const fadeUp = {
	hidden: { opacity: 0, y: 32 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

export default function ContactPage() {
	const [showBudget, setShowBudget] = useState(false);
	const [showTimeline, setShowTimeline] = useState(false);
	const [selectedBudget, setSelectedBudget] = useState("<200 mio");
	const [selectedTimeline, setSelectedTimeline] = useState("<3 month");

	const budgetOptions = [
		"<200 mio",
		"200 - 500 mio",
		"500 mio - 1 bio",
		">1 bio",
	];
	const timelineOptions = ["<3 month", "3 - 12 months", ">1 Year"];
	return (
		<div className="flex flex-col min-h-screen bg-[#F5F5FA] font-sans">
			{/* ══════════════════════════════════════
          HERO SECTION (Exact Assets)
      ══════════════════════════════════════ */}
			<section className="relative pt-44 pb-72 px-8 md:px-[120px] overflow-hidden">
				{/* Actual Background Image */}
				<div className="absolute inset-0 z-0">
					<Image
						src="/img/hero-banner-contact-us.jpg"
						alt="Hero Background"
						fill
						className="object-cover"
						priority
					/>
				</div>

				<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
					{/* Left: Exact 3D Illustration */}
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						className="hidden lg:block"
					>
						<div className="relative">
							<Image
								src="/img/bring-idea-to-life.png"
								alt="Bring your ideas to life"
								width={720}
								height={580}
								className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
							/>
						</div>
					</motion.div>

					{/* Right: Text & Authentic Icons */}
					<motion.div
						initial="hidden"
						animate="visible"
						variants={fadeUp}
						className="space-y-12"
					>
						<h1 className="text-6xl font-bold text-white leading-[5rem] tracking-tight">
							Ready to bring your <br /> ideas to life?
						</h1>

						<div className="space-y-6">
							{/* Email */}
							<a
								href="mailto:support@zetatech.asia?subject=Project%20Inquiry%20-%20Zeta%20Agency&body=Hello%20Zeta%20Team%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%20from%20%5BCompany%20Name%5D.%0A%0AI%20would%20like%20to%20discuss%20a%20project%20regarding%3A%0A%5BInsert%20project%20description%20here%5D%0A%0AContact%20Information%3A%0A-%20Phone%3A%20%5BPhone%20Number%5D%0A-%20Email%3A%20%5BEmail%20Address%5D%0A%0AOther%20Details%3A%0A-%20Estimated%20Budget%3A%20%5B$$$%5D%0A-%20Delivery%20Timeline%3A%20%5B3-6%20months%5D%0A%0ABest%20regards%2C%0A%5BYour%20Name%5D"
								className="flex items-center gap-6 group cursor-pointer"
							>
								<div className="w-16 h-16 rounded-[16px] bg-white/10 flex items-center justify-center p-4 transition-all duration-300 group-hover:bg-white/12 group-hover:scale-110">
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M15.3408 12C15.3408 10.1549 13.8451 8.65918 12 8.65918C10.1549 8.65918 8.65918 10.1549 8.65918 12C8.65918 13.8451 10.1549 15.3408 12 15.3408C13.8451 15.3408 15.3408 13.8451 15.3408 12ZM16.8408 13.6367C16.841 14.5779 17.6046 15.3408 18.5459 15.3408C19.487 15.3406 20.2498 14.5778 20.25 13.6367V12C20.25 7.44365 16.5563 3.75 12 3.75C7.44365 3.75 3.75 7.44365 3.75 12C3.75 16.5563 7.44365 20.25 12 20.25H16.0908V21.75H12C6.61522 21.75 2.25 17.3848 2.25 12C2.25 6.61522 6.61522 2.25 12 2.25C17.3848 2.25 21.75 6.61522 21.75 12V13.6367C21.7498 15.4062 20.3154 16.8406 18.5459 16.8408C17.3097 16.8408 16.2376 16.1404 15.7031 15.1152C14.8151 16.1697 13.4865 16.8408 12 16.8408C9.32644 16.8408 7.15918 14.6736 7.15918 12C7.15918 9.32644 9.32644 7.15918 12 7.15918C14.6736 7.15918 16.8408 9.32644 16.8408 12V13.6367Z"
											fill="#B6A0FF"
										/>
									</svg>
								</div>
								<div>
									<p className="text-white/40 text-[10px] uppercase font-bold tracking-[0.2em] mb-1">
										Send an Email
									</p>
									<p className="text-white text-xl font-regular tracking-tight leading-[1.7]">
										support@zetatech.asia
									</p>
								</div>
							</a>

							{/* WhatsApp */}
							<a
								href="https://wa.me/6281290702973"
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-6 group cursor-pointer"
							>
								<div className="w-16 h-16 rounded-[16px] bg-white/10 flex items-center justify-center p-4 transition-all duration-300 group-hover:bg-white/12 group-hover:scale-110">
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M7 14.25C7 13.8358 7.33579 13.5 7.75 13.5H13.25C13.6642 13.5 14 13.8358 14 14.25C14 14.6642 13.6642 15 13.25 15H7.75C7.33579 15 7 14.6642 7 14.25Z"
											fill="#81ECFF"
										/>
										<path
											d="M7.75 9.5C7.33579 9.5 7 9.83579 7 10.25C7 10.6642 7.33579 11 7.75 11H16.25C16.6642 11 17 10.6642 17 10.25C17 9.83579 16.6642 9.5 16.25 9.5H7.75Z"
											fill="#81ECFF"
										/>
										<path
											fillRule="evenodd"
											clipRule="evenodd"
											d="M2.25 12C2.25 6.61523 6.61523 2.25 12 2.25C17.3848 2.25 21.75 6.61523 21.75 12C21.75 17.3848 17.3848 21.75 12 21.75H3C2.58579 21.75 2.25 21.4142 2.25 21V12ZM12 3.75C7.44365 3.75 3.75 7.44365 3.75 12V20.25H12C16.5564 20.25 20.25 16.5564 20.25 12C20.25 7.44365 16.5564 3.75 12 3.75Z"
											fill="#81ECFF"
										/>
									</svg>
								</div>
								<div>
									<p className="text-white/40 text-[10px] uppercase font-bold tracking-[0.2em] mb-1">
										WhatsApp Us
									</p>
									<p className="text-white text-xl font-regular tracking-tight leading-[1.7]">
										+62 (8129) 0702 973
									</p>
								</div>
							</a>

							{/* Location */}
							<a
								href="https://maps.app.goo.gl/gZJJqj4P4426aNWr6"
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-6 group cursor-pointer"
							>
								<div className="w-16 h-16 rounded-[16px] bg-white/10 flex items-center justify-center p-4 transition-all duration-300 group-hover:bg-white/12 group-hover:scale-110">
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											fillRule="evenodd"
											clipRule="evenodd"
											d="M12 7C9.79086 7 8 8.79086 8 11C8 13.2091 9.79086 15 12 15C14.2091 15 16 13.2091 16 11C16 8.79086 14.2091 7 12 7ZM9.5 11C9.5 9.61929 10.6193 8.5 12 8.5C13.3807 8.5 14.5 9.61929 14.5 11C14.5 12.3807 13.3807 13.5 12 13.5C10.6193 13.5 9.5 12.3807 9.5 11Z"
											fill="#FF7FAB"
										/>
										<path
											fillRule="evenodd"
											clipRule="evenodd"
											d="M12.0001 22.25C11.8839 22.25 11.7672 22.2231 11.6596 22.1683C11.3874 22.0297 10.9061 21.6817 10.3908 21.2902C9.84963 20.8791 9.20078 20.3651 8.55944 19.8446C7.29959 18.8219 5.99649 17.7156 5.62829 17.3244C4.00521 15.6001 3.25 13.29 3.25 11C3.25 6.16751 7.16759 2.25 12.0001 2.25C16.8326 2.25 20.7501 6.16751 20.7501 11C20.7501 13.29 19.9949 15.6001 18.3718 17.3244C18.0036 17.7156 16.7005 18.8219 15.4407 19.8446C14.7993 20.3651 14.1505 20.8791 13.6093 21.2902C13.094 21.6817 12.6127 22.0297 12.3405 22.1683C12.2329 22.2231 12.1162 22.25 12.0001 22.25ZM4.75 11C4.75 6.99593 7.99596 3.75 12.0001 3.75C16.0041 3.75 19.2501 6.99593 19.2501 11C19.2501 12.9733 18.5991 14.8945 17.2796 16.2963C16.9962 16.5974 15.7858 17.6325 14.4953 18.6799C13.8615 19.1944 13.2261 19.6976 12.7019 20.0958C12.4387 20.2957 12.2178 20.458 12.0451 20.58C12.0451 20.58 12.0193 20.6 12.0001 20.6C11.9808 20.6 11.955 20.58 11.955 20.58C11.7823 20.458 11.5614 20.2957 11.2982 20.0958C10.7741 19.6976 10.1386 19.1944 9.50478 18.6799C8.21436 17.6325 7.00394 16.5974 6.72054 16.2963C5.40104 14.8945 4.75 12.9733 4.75 11Z"
											fill="#FF7FAB"
										/>
									</svg>
								</div>
								<div>
									<p className="text-white/40 text-[10px] uppercase font-bold tracking-[0.2em] mb-1">
										Location
									</p>
									<p className="text-white text-base font-regular leading-[1.7]">
										Gedung Wirausaha, Jl HR Rasuna Said (Setiabudi) <br />
										Jakarta selatan
									</p>
								</div>
							</a>
						</div>
					</motion.div>
				</div>
			</section>

			{/* ══════════════════════════════════════
          CONTACT FORM SECTION (Sama Persis)
      ══════════════════════════════════════ */}
			<section className="relative px-8 md:px-[120px] -mt-52 z-20 pb-24">
				<motion.div
					initial={{ opacity: 0, y: 60 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
					className="max-w-5xl mx-auto bg-white rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] px-[60px] pt-[32px] pb-[60px]"
				>
					<h2 className="text-[52px] font-black text-gray-900 mb-[32px] uppercase">
						Contact Us
					</h2>

					<form className="grid md:grid-cols-2 gap-x-[24px] gap-y-[24px]">
						{/* I WANT TO */}
						<div className="space-y-3">
							<label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
								I want to*
							</label>
							<div className="relative group">
								<select className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 appearance-none focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all cursor-pointer text-gray-700 font-medium">
									<option>Discuss a project</option>
									<option>General inquiry</option>
									<option>Partnership</option>
								</select>
								<div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
									<Image
										src="/icons/ic-chevron-down.svg"
										alt=""
										width={16}
										height={16}
									/>
								</div>
							</div>
						</div>

						{/* FULL NAME */}
						<div className="space-y-3">
							<label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
								Full Name*
							</label>
							<input
								type="text"
								placeholder="e.g. Janne Cooper"
								className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF]"
							/>
						</div>

						{/* COMPANY */}
						<div className="space-y-3">
							<label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
								Company / Project Name*
							</label>
							<input
								type="text"
								placeholder="e.g. Zeta Teknologi Nusantara"
								className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF]"
							/>
						</div>

						{/* EMAIL */}
						<div className="space-y-3">
							<label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
								Email Address*
							</label>
							<input
								type="email"
								placeholder="e.g. jane@company.com"
								className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF]"
							/>
						</div>

						<div className="space-y-8 md:col-span-1 row-span-2 flex flex-col">
							<div className="space-y-3">
								<label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
									Project Description*
								</label>
								<textarea
									placeholder="Tell us about your project..."
									className="w-full h-[148px] bg-white border border-black/10 rounded-xl py-5 px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF] resize-none"
								/>
							</div>

							{/* OPTIONAL EXTRAS (Moved here) */}
							<div className="space-y-[24px]">
								{/* Estimated Budget */}
								<div className="space-y-[24px]">
									<div
										className="flex items-center gap-4 cursor-pointer group w-fit"
										onClick={() => setShowBudget(!showBudget)}
									>
										<div className="relative w-7 h-7">
											<div
												className={`w-7 h-7 rounded-lg border-2 transition-all flex items-center justify-center ${showBudget ? "border-[#886DFF] bg-[#886DFF]" : "border-[#EDEDED]"}`}
											>
												{showBudget && (
													<Check className="text-white" size={14} />
												)}
											</div>
										</div>
										<span
											className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${showBudget ? "text-gray-900" : "text-[#ADADAD] group-hover:text-gray-900"}`}
										>
											Estimated Budget?
										</span>
									</div>

									<AnimatePresence>
										{showBudget && (
											<motion.div
												initial={{ opacity: 0, height: 0 }}
												animate={{ opacity: 1, height: "auto" }}
												exit={{ opacity: 0, height: 0 }}
												className="flex flex-wrap gap-3 overflow-hidden"
											>
												{budgetOptions.map((opt) => (
													<button
														key={opt}
														type="button"
														onClick={() => setSelectedBudget(opt)}
														className={`px-6 h-[44px] rounded-full text-sm font-medium transition-all duration-300 border ${
															selectedBudget === opt
																? "bg-[#F0EDFF] border-[#886DFF] text-[#886DFF] font-bold"
																: "bg-[#F5F5FA] border-transparent text-[#9797A1] hover:bg-gray-100"
														}`}
													>
														{opt}
													</button>
												))}
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								{/* Delivery Timeline */}
								<div className="space-y-[24px]">
									<div
										className="flex items-center gap-4 cursor-pointer group w-fit"
										onClick={() => setShowTimeline(!showTimeline)}
									>
										<div className="relative w-7 h-7">
											<div
												className={`w-7 h-7 rounded-lg border-2 transition-all flex items-center justify-center ${showTimeline ? "border-[#886DFF] bg-[#886DFF]" : "border-[#EDEDED]"}`}
											>
												{showTimeline && (
													<Check className="text-white" size={14} />
												)}
											</div>
										</div>
										<span
											className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${showTimeline ? "text-gray-900" : "text-[#ADADAD] group-hover:text-gray-900"}`}
										>
											Delivery Timeline?
										</span>
									</div>

									<AnimatePresence>
										{showTimeline && (
											<motion.div
												initial={{ opacity: 0, height: 0 }}
												animate={{ opacity: 1, height: "auto" }}
												exit={{ opacity: 0, height: 0 }}
												className="flex flex-wrap gap-3 overflow-hidden"
											>
												{timelineOptions.map((opt) => (
													<button
														key={opt}
														type="button"
														onClick={() => setSelectedTimeline(opt)}
														className={`px-6 h-[44px] rounded-full text-sm font-medium transition-all duration-300 border ${
															selectedTimeline === opt
																? "bg-[#F0EDFF] border-[#886DFF] text-[#886DFF] font-bold"
																: "bg-[#F5F5FA] border-transparent text-[#9797A1] hover:bg-gray-100"
														}`}
													>
														{opt}
													</button>
												))}
											</motion.div>
										)}
									</AnimatePresence>
								</div>
							</div>
						</div>

						{/* Right Column: Phone, Captcha, Button */}
						<div className="flex flex-col gap-[24px]">
							{/* PHONE NUMBER */}
							<div className="space-y-3">
								<label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
									Phone Number*
								</label>
								<input
									type="tel"
									placeholder="e.g. 085 8888 29 888"
									className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF]"
								/>
							</div>

							{/* captcha and button row */}
							<div className="flex flex-col items-center md:items-end gap-10">
								{/* reCAPTCHA style box */}
								<div className="flex items-center gap-3 bg-white px-3 py-2 border border-[#EBEBEB] shadow-sm rounded-sm w-fit">
									<div className="w-6 h-6 border-2 border-[#D1D1D1] bg-white rounded-sm" />
									<span className="text-gray-600 font-normal text-[13px] mr-8">
										I&apos;m not a robot
									</span>
									<div className="flex flex-col items-center">
										<Image
											src="/svg/next.svg"
											alt=""
											width={24}
											height={24}
											className="opacity-40 grayscale"
										/>
										<span className="text-[8px] text-gray-400 font-bold tracking-tighter">
											reCAPTCHA
										</span>
										<div className="flex gap-1 text-[7px] text-gray-400 mt-0.5">
											<span>Privacy</span>
											<span>Terms</span>
										</div>
									</div>
								</div>

								<ActionButton
									label="Send Message"
									type="submit"
									className="w-full md:w-[320px] py-4"
								/>
							</div>
						</div>
					</form>
				</motion.div>
			</section>
		</div>
	);
  }
