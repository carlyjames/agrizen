import React from 'react'
import Image from 'next/image'

import track from "../../assets/icons/track.png"
import seamless from "../../assets/icons/seamless.png"
import comprehensive from "../../assets/icons/comprehensive.png"
import { Button } from '@/components/ui/button';
import ArrowRight from "../../assets/icons/arrowRight.png"
import Link from 'next/link';


const Potential = () => {
    return (
        <div className='lg:p-8 p-4 lg:mt-8 mt-4  w-full flex flex-col items-start justify-around lg:h-screen bg-[#0E3100] '>
            <div className='flex flex-col gap-4 text-start lg:w-2/4 w-full text-white'>
                <h1 className='lg:text-4xl text-3xl font-semibold '>Unlock Your Farming Potential with Agrizen</h1>
                <p className='text-white text-xl'>Agrizen streamlines the process for farmers to access essential resources. Experience hassle-free registration and application tracking tailored for your needs.</p>
            </div>
            <div className='flex items-center justify-around lg:mt-12 mt-3 flex-col lg:flex-row lg:gap-8 '>
                <div className='flex flex-col items-start bg-white gap-4 p-4 min-h-[210px] rounded-lg shadow-lg mb-4 lg:mb-0'>
                    <div className='bg-yellow-400 p-2 rounded-md'>
                        <Image src={track} alt='seamless' height={30} width={30} className='object-cover' />
                    </div>
                    <p className='font-semibold text-[#1D6502] text-xl'>Track Your Applications in Real Time</p>
                    <p>Stay informed about your application status effortlessly.</p>
                </div>
                <div className='flex flex-col items-start bg-white gap-4 p-4 min-h-[210px] rounded-lg shadow-lg mb-4 lg:mb-0'>
                    <div className='bg-yellow-400 p-2 rounded-md'>
                        <Image src={seamless} alt='seamless' height={30} width={30} className='object-cover' />
                    </div>
                    <p className='font-semibold text-[#1D6502] text-xl'>Seamless Farmer Registration Process</p>
                    <p>Registering with Agrizen is quick and straight-forward.</p>
                </div>
                <div className='flex flex-col items-start bg-white gap-4 p-4 min-h-[210px] rounded-lg shadow-lg mb-4 lg:mb-0'>
                    <div className='bg-yellow-400 p-2 rounded-md'>
                        <Image src={comprehensive} alt='seamless' height={30} width={30} className='object-cover' />
                    </div>
                    <p className='font-semibold text-[#1D6502] text-xl'>Comprehensive Real-Time Reporting Tools</p>
                    <p>Generate insightful reports to make informed decisions.</p>
                </div>
            </div>
            <div className='flex gap-4'>
                <Link href='/register'>
                    <Button className='bg-[#1D6502] text-white border-2 rounded-full border-[#1D6502] hover:bg-transparent  hover:text-white cursor-pointer'> Get Started <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' /> </Button>
                </Link>
                <Button className='bg-transparent text-white border-2 rounded-full border-yellow-400 hover:bg-[#1D6502] hover:border-[#1D6502] hover:text-white cursor-pointer'> Learn More <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' /> </Button>
            </div>
        </div>
    )
}

export default Potential