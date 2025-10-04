import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';
import ArrowRight from "../../assets/icons/arrowRight.png";
import logo from "../../assets/images/LOGO.png"
import Link from 'next/link';

const Footer = () => {
    return (
        <div className='lg:p-8 p-4 lg:mt-8 mt-4 w-full flex flex-col items-start justify-around lg:h-screen'>
            <div className='relative w-full items-center flex justify-center flex-col gap-4 bg-center text-white lg:h-[200px] h-[300px] p-4 rounded-xl' style={{ backgroundImage: 'url(/footer.jpg)' }}>
                <div className='absolute bg-black/50 h-full w-full rounded-xl'></div>
                <h1 className='lg:text-3xl text-2xl font-semibold text-white z-10'>Join the Agrizen Revolution Today</h1>
                <p className='text-xl z-10'>Sign up now to streamline your farming operations and access essential resources effortlessly.</p>
                <div className='flex gap-4 z-10'>
                    <Link href='/register'>
                        <Button className='bg-[#1D6502] text-white border-2 rounded-full border-[#1D6502] hover:bg-transparent  hover:text-white cursor-pointer'> Get Started <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' /> </Button>
                    </Link>                    
                    <Button className='bg-transparent text-white border-2 rounded-full border-yellow-400 hover:bg-[#1D6502] hover:border-[#1D6502] hover:text-white cursor-pointer'> Learn More <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' /> </Button>
                </div>
            </div>
            <div className='flex flex-col items-center justify-center w-full lg:gap-6 gap-4 my-4'>
                <Image src={logo} alt='logo' height={100} width={100} className='object-cover' />
                <div className='flex text-sm lg:text-md gap-4 font-semibold'>
                    <Link href=''>Home</Link>
                    <Link href=''>Contact Us</Link>
                    <Link href=''>Blog Post</Link>
                    <Link href=''>Help Center</Link>
                    <Link href=''>User Guide</Link>
                </div>
            </div>
            <div className='h-[2px] w-full bg-gray-400'></div>
            <div className='flex lg:flex-row flex-col items-center justify-between w-full mt-4 gap-4'>
                <div className='font-semibold'>© 2025 Agrizen. All rights reserved.</div>
                <div className='flex lg:flex-row flex-col gap-4 font-semibold'>
                    <Link href=''>Privacy Policy</Link>
                    <Link href=''>Terms of Service</Link>
                    <Link href=''>Cookie Settings</Link>
                </div>
            </div>
        </div>
    )
}

export default Footer