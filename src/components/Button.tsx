import ArrowDown from "../../public/images/arrow-down.svg";

const Button = ({ text, className, id }) => {
	return (
		// biome-ignore lint/a11y/useValidAnchor: necessery
		<a className={`${className ?? ""} cta-wrapper`}>
			<div className="cta-button group w-[270px]">
				<div className="bg-circle" />
				<p className="text">{text}</p>
				<div className="arrow-wrapper">
					<img src={ArrowDown} alt="arrowdown" className="mt-[4px]" />
				</div>
			</div>
		</a>
	);
};

export default Button;
