import React from 'react'
import Image from 'next/image'
// images
// import img1 from "../../assets/images/img1.jpeg"
import img2 from "../../assets/images/img2.jpg"
import img3 from "../../assets/images/img1.jpg"

import registerImage from "../../assets/images/img5.jpg"

const Guide = () => {
    return (
        <div className='lg:p-8 p-4 lg:mt-8 mt-4 w-full flex flex-col items-start justify-around lg:h-screen'>
            <div className='flex flex-col gap-4 text-start lg:w-2/4 w-full'>
                <h1 className='lg:text-4xl text-3xl font-semibold text-[#1D6502]'>Your Guide to Using Agrizen Effectively</h1>
                <p className='text-xl'>Agrizen streamlines the process for farmers to access vital resources. Follow these simple steps to register, apply, and track your applications seamlessly.</p>
            </div>
            <div className='flex items-center justify-around lg:mt-12 mt-3 flex-col lg:flex-row lg:gap-8'>
                <div className='flex flex-col items-start bg-white gap-4 p-4 min-h-[210px] rounded-lg shadow-lg mb-4 lg:mb-0'>
                    <Image src={registerImage} width={200} height={200} className='w-full h-[200px] object-cover rounded-lg' alt='farmer' />
                    <h1 className='text-xl font-semibold text-[#1D6502]'>Step 1: Register on the Agrizen Platform</h1>
                    <p>Create your account by providing the necessary information.</p>
                </div>
                <div className='flex flex-col items-start bg-white gap-4 p-4 min-h-[210px] rounded-lg shadow-lg mb-4 lg:mb-0'>
                    <Image src={img3} width={200} height={200} className='w-full h-[200px] object-cover rounded-lg' alt='farmer' />
                    <h1 className='text-xl font-semibold text-[#1D6502]'>Step 2: Apply for Subsidies or Loans</h1>
                    <p>Select the resources you need and submit your application.</p>
                </div>
                <div className='flex flex-col items-start bg-white gap-4 p-4 min-h-[210px] rounded-lg shadow-lg mb-4 lg:mb-0'>
                    <Image src={img2} width={200} height={200} className='w-full h-[200px] object-cover rounded-lg' alt='farmer' />
                    <h1 className='text-xl font-semibold text-[#1D6502]'>Step 3: Track Your Application Progress</h1>
                    <p>Use the dashboard to monitor the status of your application.</p>
                </div>
            </div>
        </div>
    )
}

export default Guide