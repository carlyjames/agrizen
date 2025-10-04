import React from 'react'
import Image from 'next/image'
import img4 from '../../assets/images/img4.png'
import aboutImg from '../../assets/images/about.jpg'
import save from '../../assets/icons/save.png'
import simplify from '../../assets/icons/simplify.png'
import experience from '../../assets/icons/experience.png'

const About = () => {
    return (
        <section>
            <div className='grid lg:grid-cols-2 w-full items-center h-max  justify-center p-4 my-8 gap-4'>
                <div className='flex flex-col  gap-6'>
                    <h1 className='lg:text-4xl text-3xl font-semibold text-[#1D6502]'>Unlock the Future of <br /> Farming with Agrizen's <br /> Innovative Digital Solutions</h1>
                    <p className='text-xl '>Agrizen transforms the agricultural landscape by offering farmers a seamless way to access subsidies and loans. With real-time tracking and transparent processes, both farmers and administrators benefit from increased efficiency and accountability.</p>
                    <div className='flex flex-col gap-2 mt-6'>
                        <p className='flex items-center gap-4'> <Image src={experience} alt='experience' height={20} width={20} className='object-cover' /> Experience unparalleled transparency in agricultural funding.</p>
                        <p className='flex items-center gap-4'> <Image src={simplify} alt='experience' height={20} width={20} className='object-cover' /> Simplify your application process with our intuitive dashboard.</p>
                        <p className='flex items-center gap-4'> <Image src={save} alt='experience' height={20} width={20} className='object-cover' /> Save time and enhance accountability in your operations.</p>
                    </div>
                </div>
                <Image src={img4} alt='farmer' height={400} width={400} className='h-[500px] w-[500px] object-contain' />
            </div>
            <div className='grid lg:grid-cols-2 w-full items-center h-max  justify-center p-4 my-8 '>
                <Image src={aboutImg} alt='farmer' height={500} width={500} className='h-[500px] w-[500px] object-cover rounded-xl' />
                <div className='flex flex-col mt-2 gap-6'>
                    <p className='text-xl '>Agrizen was founded with a simple but powerful vision: to make agricultural support accessible, transparent, and fair. For too long, farmers struggled with bottlenecks in accessing subsidies and loans, while agencies lacked the tools to track distribution effectively.</p>
                    <p className='text-xl '>Our platform changes that. By digitizing registration, application, and distribution processes, Agrizen ensures that every farmer gets the support they deserve—on time, with accountability built in.</p>
                    <p className='text-xl '>We believe agriculture is more than food production; it is the backbone of our communities. That’s why our mission is to empower farmers, support governments, and strengthen food security across Africa.</p>
                </div>
            </div>
        </section>
    )
}

export default About