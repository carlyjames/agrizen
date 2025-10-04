import React from 'react'
import Image from 'next/image'
import service1 from '../../assets/images/service1.jpg'
import service2 from '../../assets/images/service2.jpg'
import service3 from '../../assets/images/service3.jpg'

const Services = () => {
    return (
        <div className='lg:p-8 p-4 lg:mt-8 mt-4  w-full flex flex-col items-center'>
            <div className='flex lg:flex-row flex-col gap-4 items-center w-full justify-between my-8'>
                <div className='flex flex-col items-start gap-4 lg:w-2/4'>
                    <h1 className='text-3xl font-semibold'>Agricultural Subsidies</h1>
                    <p className='text-xl'>Agrizen simplifies the subsidy process. Farmers can apply digitally, check their eligibility, and track the status of their applications in real time. For agencies, it means clear oversight and better reporting on every distribution.</p>
                    <div className='flex items-center gap-2 '>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full text-black bg-yellow-400'>Lower Costs</div>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full bg-[#1D6502] text-white'>Quick Access</div>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full border-2 border-[#1D6502] text-[#1D6502]'>Lower Costs</div>
                    </div>
                </div>
                <Image className=' rounded-xl' src={service3} alt='img' height={400} width={400}  />
            </div>
            <div className='flex lg:flex-row flex-col gap-4 items-center w-full justify-between my-8'>
                <Image className='col-span-1 rounded-xl' src={service2} alt='img' height={400} width={400}  />
                <div className='flex flex-col items-start gap-4 col-span-2'>
                    <h1 className='text-3xl font-semibold'>Farm Inputs</h1>
                    <p className='text-xl'>We help farmers access the essentials—fertilizers, improved seeds, herbicides, and equipment—through an easy application system. Every delivery is tracked and confirmed, ensuring that inputs get to the right hands at the right time.</p>
                    <div className='flex items-center gap-2'>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full text-black bg-yellow-400'>Guaranteed supply</div>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full bg-[#1D6502] text-white'>Improved productivity</div>
                    </div>
                </div>
            </div>
            <div className='flex lg:flex-row flex-col gap-4 items-center w-full justify-between my-8'>
                <div className='flex flex-col items-start gap-4 col-span-2'>
                    <h1 className='text-3xl font-semibold'>Subsidized Loans</h1>
                    <p className='text-xl'>Our loan services are built to support growth, not debt. Farmers can apply online, upload necessary documents, and access fair loans with manageable repayment plans. With built-in reminders and tracking, staying on top of repayments is seamless.</p>
                    <div className='flex items-center gap-2'>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full text-black bg-yellow-400'>Affordable financing</div>
                        <div className='p-2 px-3 font-semibold text-sm rounded-full border-2 border-[#1D6502] text-[#1D6502]'>Flexible repayment schedules</div>
                    </div>
                </div>
                <Image className='col-span-1 rounded-xl' src={service1} alt='img' height={400} width={400}  />
            </div>
        </div>
    )
}

export default Services