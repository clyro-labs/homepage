import { useState } from 'react';
import logo from '../assets/logo.svg';
import PlasmaWave from './PlasmaWave/PlasmaWave';

const Hero = () => {
	const [copied, setCopied] = useState(false);

	const handleContactClick = (e: React.MouseEvent) => {
		e.preventDefault();
		navigator.clipboard.writeText('aman@clyro.sh');
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
		
		// Attempt to open mail client as well
		window.location.href = "mailto:aman@clyro.sh";
	};

	return (
		<div className='w-screen h-screen overflow-hidden relative bg-[#0a0a0a] font-sans'>
			{/* PlasmaWave Background */}
			<div className='absolute inset-0 z-0'>
				<PlasmaWave
					colors={['#FF4800', '#FF8B5A']}
				/>
				{/* Gradient overlay to ensure text contrast on the left */}
				<div className='absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/50 to-transparent pointer-events-none'></div>
			</div>

			{/* Top Bar - Logo Only */}
			<div className='absolute top-0 w-full flex items-center justify-between px-8 py-8 z-20'>
				<img
					src={logo}
					alt='Clyro Logo'
					className='w-20 h-auto logo-orange transition-all duration-300 hover:scale-105'
				/>
			</div>

			{/* Main Content - Asymmetric Layout */}
			<div className='relative z-10 w-full h-full max-w-7xl mx-auto flex items-center justify-start px-8 lg:px-12'>
				<div className='max-w-2xl text-left pt-20'>
					{/* Services Tags */}
					<div className='inline-flex items-center gap-4 px-5 py-2 mb-8 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/90 text-xs font-semibold tracking-widest uppercase shadow-lg'>
						<span>Consulting</span>
						<span className='w-1 h-1 rounded-full bg-[#FF4800]'></span>
						<span>Strategy</span>
						<span className='w-1 h-1 rounded-full bg-[#FF4800]'></span>
						<span>Execution</span>
					</div>

					<h1 className='text-5xl sm:text-6xl lg:text-7xl font-semibold mb-6 leading-[1.1] text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]'>
						Elevate Your Business.
					</h1>

					<p className='font-serif text-xl sm:text-2xl lg:text-3xl text-white/95 mb-12 max-w-xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] italic'>
						We provide exceptional digital solutions that blend human strategy with intelligent automation to scale your operations and drive growth.
					</p>

					<div className='flex items-center gap-6'>
						<button 
							onClick={handleContactClick}
							className='inline-flex items-center justify-center px-8 py-4 bg-[#FF4800] hover:bg-[#FF6B2C] text-white font-semibold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,72,0,0.3)] hover:shadow-[0_0_30px_rgba(255,72,0,0.5)] transform hover:-translate-y-1 cursor-pointer'
						>
							{copied ? 'Email Copied!' : 'Get in Touch'}
							{!copied && <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
							{copied && <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>}
						</button>
						
					</div>
				</div>
			</div>
		</div>
	);
};

export default Hero;
