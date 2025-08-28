"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
// import Image from "next/image";
import React from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
	const container = React.useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					id: "about-me-in",
					trigger: container.current,
					start: "top 70%",
					end: "bottom bottom",
					scrub: 0.5,
				},
			});

			tl.from(".slide-up-and-fade", {
				y: 150,
				opacity: 0,
				stagger: 0.05,
			});
		},
		{ scope: container },
	);

	useGSAP(
		() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					id: "about-me-out",
					trigger: container.current,
					start: "bottom 50%",
					end: "bottom 10%",
					scrub: 0.5,
				},
			});

			tl.to(".slide-up-and-fade", {
				y: -150,
				opacity: 0,
				stagger: 0.02,
			});
		},
		{ scope: container },
	);

	return (
		<section className="pb-section" id="about-me">
			<div className="container" ref={container}>
				<p className="pb-3 border-b text-muted-foreground slide-up-and-fade">This is me.</p>

				<div className="grid md:grid-cols-12 mt-9">
					<div className="md:col-span-5 space-y-4 md:max-w-fit">
						<p className="text-5xl slide-up-and-fade max-md:text-center md:max-w-fit md:mx-auto">
							Hi, I&apos;m Leo <span>👋</span>
						</p>
						{/* <div className="mb-6 slide-up-and-fade">
							<Image
								src="/about/leo.jpeg"
								alt="Leo"
								width={200}
								height={200}
								className="object-cover mx-auto md:hidden"
							/>
							<Image src="/about/leo_full.jpeg" alt="Leo" width={375} height={200} className="max-md:hidden" />
						</div> */}
					</div>
					<div className="md:col-span-7">
						<div className="max-md:mx-auto text-lg text-muted-foreground max-w-[450px]">
							<p className="slide-up-and-fade">
								I&apos;m a full-stack developer driven by the challenge of turning complex problems into clean, practical solutions. My experience spans building web platforms, scalable backend systems, and AI-powered applications, always with a focus on delivering real value.
							</p>
							<p className="mt-3 slide-up-and-fade">
								I approach development with both technical rigor and a user-centered mindset, creating software that&apos;s reliable, performant, and genuinely useful. I strive to combine innovation with solid engineering practices to deliver solutions that are adaptable, scalable, and impactful.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutMe;
