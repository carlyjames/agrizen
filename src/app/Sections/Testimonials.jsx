import React from 'react'
import Image from 'next/image'
import stars from "../../assets/icons/stars.png"
import user1 from "../../assets/images/img3.png"
import user2 from "../../assets/images/img7.png"
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const Testimonials = () => {
    const [emblaRef] = useEmblaCarousel(
        { 
            loop: true,
            align: 'start',
        }, 
        [Autoplay({ delay: 4000, stopOnInteraction: false })]
    )

    return (
        <div className='lg:p-8 p-4 lg:mt-8 mt-4 w-full flex flex-col items-start justify-around bg-[#F8FFF5]'>
            <div className='flex flex-col gap-4 text-start mb-8'>
                <h1 className='lg:text-4xl text-3xl font-semibold text-[#1D6502]'>Customer Testimonials</h1>
                <p className='text-xl'>Agrizen has transformed how we access support.</p>
            </div>
            
            <div className='overflow-hidden w-full' ref={emblaRef}>
                <div className='flex gap-4'>
                    <div className='flex-shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]'>
                        <div className="flex flex-col items-start gap-5 p-6 border rounded-lg shadow-sm h-full bg-white">
                            <Image src={stars} alt='stars' height={80} width={80} className='object-contain' />
                            <h1 className='font-semibold text-lg'>"Agrizen has completely transformed how we manage our cooperative. The loan tracking feature is a game-changer!"</h1>
                            <div className='flex items-start gap-3 mt-auto'>
                                <Image src={user1} alt='user' width={60} height={60} className='w-[60px] h-[60px] object-cover rounded-full flex-shrink-0' />
                                <div className='flex flex-col items-start'>
                                    <h1 className='font-semibold text-lg'>Chidi Okafor</h1>
                                    <p className='text-sm text-gray-600'>President, Rivers Farmers Cooperative</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex-shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]'>
                        <div className="flex flex-col items-start gap-5 p-6 border rounded-lg shadow-sm h-full bg-white">
                            <Image src={stars} alt='stars' height={80} width={80} className='object-contain' />
                            <h1 className='font-semibold text-lg'>"The platform made it easy to track my loans and inputs. I can now focus more on my farm instead of paperwork."</h1>
                            <div className='flex items-start gap-3 mt-auto'>
                                <Image src={user2} alt='user' width={60} height={60} className='w-[60px] h-[60px] object-cover rounded-full flex-shrink-0' />
                                <div className='flex flex-col items-start'>
                                    <h1 className='font-semibold text-lg'>Amina Bello</h1>
                                    <p className='text-sm text-gray-600'>Rice Farmer, Kaduna Agricultural Hub</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex-shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]'>
                        <div className="flex flex-col items-start gap-5 p-6 border rounded-lg shadow-sm h-full bg-white">
                            <Image src={stars} alt='stars' height={80} width={80} className='object-contain' />
                            <h1 className='font-semibold text-lg'>"As a program officer, Agrizen helps me monitor farmer progress efficiently. The reporting tools are excellent!"</h1>
                            <div className='flex items-start gap-3 mt-auto'>
                                <Image src={user1} alt='user' width={60} height={60} className='w-[60px] h-[60px] object-cover rounded-full flex-shrink-0' />
                                <div className='flex flex-col items-start'>
                                    <h1 className='font-semibold text-lg'>Blessing Nwankwo</h1>
                                    <p className='text-sm text-gray-600'>Program Officer, Delta State Ministry of Agriculture</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex-shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]'>
                        <div className="flex flex-col items-start gap-5 p-6 border rounded-lg shadow-sm h-full bg-white">
                            <Image src={stars} alt='stars' height={80} width={80} className='object-contain' />
                            <h1 className='font-semibold text-lg'>"Using Agrizen has streamlined our application process significantly. We've approved 40% more loans this quarter!"</h1>
                            <div className='flex items-start gap-3 mt-auto'>
                                <Image src={user2} alt='user' width={60} height={60} className='w-[60px] h-[60px] object-cover rounded-full flex-shrink-0' />
                                <div className='flex flex-col items-start'>
                                    <h1 className='font-semibold text-lg'>Emeka Adebayo</h1>
                                    <p className='text-sm text-gray-600'>Loan Officer, AgroCredit Finance Bank</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex-shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]'>
                        <div className="flex flex-col items-start gap-5 p-6 border rounded-lg shadow-sm h-full bg-white">
                            <Image src={stars} alt='stars' height={80} width={80} className='object-contain' />
                            <h1 className='font-semibold text-lg'>"The real-time dashboard has improved our decision-making process tremendously!"</h1>
                            <div className='flex items-start gap-3 mt-auto'>
                                <Image src={user1} alt='user' width={60} height={60} className='w-[60px] h-[60px] object-cover rounded-full flex-shrink-0' />
                                <div className='flex flex-col items-start'>
                                    <h1 className='font-semibold text-lg'>Funmilayo Adeyemi</h1>
                                    <p className='text-sm text-gray-600'>Director, Oyo Agro Investment Ltd</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex-shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]'>
                        <div className="flex flex-col items-start gap-5 p-6 border rounded-lg shadow-sm h-full bg-white">
                            <Image src={stars} alt='stars' height={80} width={80} className='object-contain' />
                            <h1 className='font-semibold text-lg'>"Managing multiple farms has never been easier. Agrizen keeps everything organized in one place."</h1>
                            <div className='flex items-start gap-3 mt-auto'>
                                <Image src={user2} alt='user' width={60} height={60} className='w-[60px] h-[60px] object-cover rounded-full flex-shrink-0' />
                                <div className='flex flex-col items-start'>
                                    <h1 className='font-semibold text-lg'>Ibrahim Yusuf</h1>
                                    <p className='text-sm text-gray-600'>Agro Manager, Northern Farms Consortium</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonials