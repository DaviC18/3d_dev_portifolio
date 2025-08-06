import Bg from "../../public/images/bg.png";
import Button from "../components/Button";
import HeroExperience from "../components/HeroModels/HeroExperience";
import { words } from "../constants";

const Hero = () => {
	return (
		// biome-ignore assist/source/useSortedAttributes: necessery
		<section id="hero" className="relative overflow-hidden">
			<div className="absolute top-0 left-0 z-10">
				{/** biome-ignore lint/performance/noImgElement: necessery */}
				{/** biome-ignore assist/source/useSortedAttributes: necessery */}
				<img src={Bg} alt="background" />
			</div>
			<div className="hero-layout mt-0 mb-3">
				<header className="flex w-screen flex-col justify-center px-5 md:w-full md:px-20">
					<div className="flex flex-col gap-7">
						<div className="hero-text">
							<h1>
								Shapping
								<span className="slide">
									<div className="wrapper">
										{words.map((word) => (
											<span
												key={word.text}
												className="flex items-center gap-1 pb-2 md:gap-3"
											>
												<img
													src={word.imgPath}
													alt={word.text}
													className=" size-7 rounded-full bg-[#d9ecff] p-1 md:size-10 md:p-2 xl:size-12"
												/>
												<span>{word.text}</span>
											</span>
										))}
									</div>
								</span>
							</h1>
							<h1>into Real Projects</h1>
							<h1>that Deliver Results</h1>
						</div>
						<p className="pointer-events-none relative z-10 text-[#d9ecff] md:text-xl">
							Hi, I'm Adrian, a developer based in Croatia with a passion for
							code.
						</p>
						<Button
							className="h-12 w-60 md:h-16 md:w-80"
							id="button"
							text="See my work"
						/>
					</div>
				</header>
				<figure>
					<div className="hero-3d-layout border-2 border-red-200">
						<HeroExperience />
					</div>
				</figure>
			</div>
		</section>
	);
};

export default Hero;
