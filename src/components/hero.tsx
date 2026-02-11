import { useState } from 'react';
import logo from '../assets/logo.svg';
import PixelBlast from './pixel';
import { supabase } from '../lib/supabase';
import DecryptedText from './DecryptedText';

const Hero = () => {
	const [email, setEmail] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<
		'idle' | 'success' | 'error'
	>('idle');
	const [errorMessage, setErrorMessage] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!email.trim()) {
			setErrorMessage('Please enter your email');
			setSubmitStatus('error');
			return;
		}

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setErrorMessage('Please enter a valid email address');
			setSubmitStatus('error');
			return;
		}

		setIsSubmitting(true);
		setErrorMessage('');

		try {
			const { error } = await supabase
				.from('waitlist')
				.insert([{ email: email.trim() }])
				.select();

			if (error) {
				if (error.code === '23505') {
					setErrorMessage('This email is already on the waitlist.');
				} else {
					setErrorMessage(
						'Failed to join waitlist. Please try again.',
					);
				}
				setSubmitStatus('error');
			} else {
				setSubmitStatus('success');
				setEmail('');
			}
		} catch {
			setSubmitStatus('error');
			setErrorMessage('Something went wrong. Please try again.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className='w-screen h-screen overflow-hidden flex items-center justify-center lg:justify-between relative bg-[#0a0a0a]'>
			{/* Logo in top left corner */}
			<div className='absolute top-4 left-4 lg:top-6 lg:left-8 z-20'>
				<img
					src={logo}
					alt='Clyro Logo'
					className='w-16 lg:w-24 h-auto logo-orange transition-all duration-300 hover:scale-105'
				/>
			</div>

			{/* Pixel Art Background - Full screen on mobile/tablet with opacity, left side on desktop */}
			<div className='absolute inset-0 lg:relative lg:w-1/2 lg:h-screen opacity-30 lg:opacity-100 z-0'>
				<PixelBlast
					variant='square'
					pixelSize={4}
					className='w-full h-full'
					color='#FF4800'
					patternScale={4}
					patternDensity={1}
					pixelSizeJitter={0}
					enableRipples
					rippleSpeed={0.4}
					rippleThickness={0.12}
					rippleIntensityScale={1.5}
					liquid={false}
					liquidStrength={0.12}
					liquidRadius={1.2}
					liquidWobbleSpeed={5}
					speed={0.5}
					edgeFade={0.15}
					transparent
				/>
			</div>

			{/* Content - Centered on mobile/tablet, right side on desktop */}
			<div className='relative z-10 w-full lg:w-1/2 flex items-center justify-center px-5 sm:px-8 lg:px-12'>
				<div className='w-full max-w-lg text-center lg:text-left'>
					{/* Title */}
					<h1 className='font-poppins text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 lg:mb-6 leading-tight'>
						<div className='flex flex-col sm:flex-row gap-0 sm:gap-2 justify-center lg:justify-start'>
							<DecryptedText
								text='Code'
								className='text-white lg:text-[#FF4800]'
								animateOn='view'
							/>
							<DecryptedText
								text='Intelligence'
								className='text-white lg:text-[#FF4800]'
								animateOn='view'
							/>
						</div>

						<span className='text-[#FF4800] lg:text-white'>for growing teams</span>
					</h1>

					{/* Description */}
					<p className='font-serif text-base sm:text-lg lg:text-xl text-white/90 mb-8 lg:mb-10 leading-relaxed italic px-2 sm:px-0'>
						Documentation that reflects how your code actually works
						— automatically, accurately, and always up to date.
					</p>

					{/* Waitlist form */}
					<form onSubmit={handleSubmit} noValidate>
						<div className='flex flex-col sm:flex-row'>
							<label htmlFor='email' className='sr-only'>
								Email address for waitlist
							</label>
							<input
								id='email'
								name='email'
								type='email'
								autoComplete='email'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder='Enter your email'
								className='flex-1 px-4 py-3 bg-white/5 border border-white/10 sm:border-r-0 text-white placeholder-white/40 focus:outline-none focus:bg-white/10 transition-all duration-200 text-sm font-poppins'
								disabled={isSubmitting}
								aria-label='Email address'
								aria-invalid={submitStatus === 'error'}
							/>
							<button
								type='submit'
								disabled={isSubmitting}
								className='mt-3 sm:mt-0 px-6 py-3 bg-[#FF4800] text-[#0a0a0a] font-poppins font-medium text-md hover:bg-[#FF6B2C] focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap'
							>
								{isSubmitting ? 'Joining...' : 'Join Waitlist'}
							</button>
						</div>

						{/* Status messages */}
						<div
							className='mt-3 min-h-[1.5rem]'
							role='alert'
							aria-live='polite'
						>
							{submitStatus === 'success' && (
								<p className='text-green-400 text-sm font-poppins animate-fade-in'>
									Thanks for joining! We'll be in touch soon.
								</p>
							)}

							{submitStatus === 'error' && errorMessage && (
								<p className='text-red-400 text-sm font-poppins animate-fade-in'>
									{errorMessage}
								</p>
							)}
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Hero;
