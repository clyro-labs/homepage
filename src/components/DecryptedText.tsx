import { useEffect, useState, useRef } from 'react';

interface DecryptedTextProps {
	text: string;
	speed?: number;
	maxIterations?: number;
	characters?: string;
	className?: string;
	animateOn?: 'view' | 'hover';
}

const DecryptedText = ({
	text,
	speed = 40,
	maxIterations = 10,
	characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*',
	className = '',
	animateOn = 'view',
}: DecryptedTextProps) => {
	const [displayText, setDisplayText] = useState(text);
	const [isAnimating, setIsAnimating] = useState(false);
	const [hasAnimated, setHasAnimated] = useState(false);
	const containerRef = useRef<HTMLSpanElement>(null);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const getRandomChar = () => {
		return characters[Math.floor(Math.random() * characters.length)];
	};

	const animateText = () => {
		if (isAnimating) return;
		setIsAnimating(true);

		let iteration = 0;
		const textLength = text.length;

		// Clear any existing interval
		if (intervalRef.current) {
			clearInterval(intervalRef.current);
		}

		intervalRef.current = setInterval(() => {
			const progress = iteration / (maxIterations * textLength * 0.15);

			const newText = text
				.split('')
				.map((char, index) => {
					if (char === ' ') return ' ';

					// Characters before the progress point are revealed
					const revealThreshold = index / textLength;
					if (revealThreshold < progress) {
						return text[index];
					}

					// Characters at the edge get scrambled
					return getRandomChar();
				})
				.join('');

			setDisplayText(newText);
			iteration += 1;

			// Stop when all characters are revealed
			if (progress >= 1) {
				if (intervalRef.current) {
					clearInterval(intervalRef.current);
				}
				setDisplayText(text);
				setIsAnimating(false);
				setHasAnimated(true);
			}
		}, speed);
	};

	useEffect(() => {
		if (animateOn === 'view' && !hasAnimated) {
			const observer = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting && !hasAnimated) {
							// Small delay before starting animation
							setTimeout(() => {
								animateText();
							}, 300);
						}
					});
				},
				{ threshold: 0.1 },
			);

			if (containerRef.current) {
				observer.observe(containerRef.current);
			}

			return () => {
				observer.disconnect();
				if (intervalRef.current) {
					clearInterval(intervalRef.current);
				}
			};
		}
	}, [animateOn, hasAnimated]);

	const handleMouseEnter = () => {
		if (animateOn === 'hover') {
			setHasAnimated(false);
			animateText();
		}
	};

	return (
		<span
			ref={containerRef}
			className={className}
			onMouseEnter={handleMouseEnter}
			style={{ display: 'inline' }}
		>
			{displayText}
		</span>
	);
};

export default DecryptedText;
