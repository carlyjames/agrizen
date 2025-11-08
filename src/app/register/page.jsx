'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import img from "../../assets/images/img4.png"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useMutation } from '@tanstack/react-query'
import api from '@/lib/axios'

const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi',
  'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo',
  'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
  'Federal Capital Territory'
]

const userRoles = [
  'farmer',
  'admin'
]

const Page = () => {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    role: '',
    password: '',
    state: '',
    nationalId: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Registration mutation
  const registerMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post('/auth/register', data)
      return response.data
    },
    onSuccess: (data) => {
      toast.success('Registration successful! Please login.')
      router.push('/login')
    },
    onError: (error) => {
      // Handle validation errors from backend
      const errorData = error.response?.data
      
      if (errorData?.data && Array.isArray(errorData.data)) {
        // Display each validation error
        errorData.data.forEach((err) => {
          if (err.message && Array.isArray(err.message)) {
            err.message.forEach((msg) => {
              toast.error(msg)
            })
          }
        })
      } else if (errorData?.message) {
        // Display general error message
        toast.error(errorData.message)
      } else {
        // Fallback error message
        toast.error('Registration failed. Please try again.')
      }
    }
  })

  const handleNext = () => {
    // Validate step 1 fields
    if (!formData.fullName || !formData.phone || !formData.email || !formData.password) {
      toast.error('Please fill in all required fields')
      return
    }

    // Client-side password validation
    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }

    setStep(2)
  }

  const handleRegister = () => {
    // Validate step 2 fields
    if (!formData.state || !formData.nationalId || !formData.role) {
      toast.error('Please fill in all required fields')
      return
    }

    // Client-side National ID validation
    if (formData.nationalId.length !== 11) {
      toast.error('National ID must be exactly 11 digits')
      return
    }

    registerMutation.mutate(formData)
  }

  return (
    <div className='p-6 flex flex-col items-center '>
      <div className='flex flex-col items-center gap-2'>
        <h1 className='text-3xl text-[#1D6502]'>Welcome to Agrizen</h1>
        <p className='text-sm text-[#00AA5B]'>Register to access agricultural support programs</p>
      </div>
      <div className='grid lg:grid-cols-2 lg:mt-12 mt-6 gap-12 items-center justify-center'>
        
        {/* first step */}
        {step === 1 && (
          <div className='flex flex-col items-center'>
            <div className='flex flex-col w-full items-center justify-center shadow-lg p-6 h-max rounded-xl gap-4'>
              {/* tracker */}
              <div className='flex items-center gap-4'>
                <div className='h-[6px] rounded-full w-[100px] bg-[#1D6502]'></div>
                <div className='h-[6px] rounded-full w-[100px] bg-gray-400'></div>
              </div>
              {/* personal info */}
              <div className='mt-8 flex items-center flex-col'>
                <h1 className='text-2xl font-semibold'>Personal Information</h1>
                <p className='text-sm text-[#00AA5B]'>Let's start with your basic details</p>
              </div>
              <div className='flex flex-col items-start mt-8 w-full gap-4'>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>Full Name*</label>
                  <Input 
                    name='fullName'
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder='Enter your full name as it appears on your ID' 
                  />
                </div>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>Phone Number*</label>
                  <Input 
                    name='phone'
                    type='tel'
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder='+234 xxx xxx xxx' 
                  />
                </div>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>Email*</label>
                  <Input 
                    name='email'
                    type='email'
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder='Enter your email' 
                  />
                </div>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>Password* (min. 8 characters)</label>
                  <Input 
                    name='password'
                    type='password'
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder='Create a password'
                    minLength={8}
                  />
                </div>
              </div>
            </div>
            <div className='flex items-center justify-between w-full mt-2'>
              <Link href='/' className='text-gray-400'>Back</Link>
              <Button 
                onClick={handleNext}
                className='bg-[#1D6502] text-white border-2 rounded-full cursor-pointer mt-4 w-max'
              > 
                Next  
              </Button>
            </div>
            <Link href='/login' className='text-[#1D6502] text-center text-sm'>Back to Login</Link>
          </div>
        )}

        {/* second step */}
        {step === 2 && (
          <div className='flex flex-col items-center'>
            <div className='flex flex-col w-full items-center justify-center shadow-lg p-6 h-max rounded-xl gap-4'>
              {/* tracker */}
              <div className='flex items-center gap-4'>
                <div className='h-[6px] rounded-full w-[100px] bg-[#1D6502]'></div>
                <div className='h-[6px] rounded-full w-[100px] bg-[#1D6502]'></div>
              </div>
              {/* personal info */}
              <div className='mt-8 flex items-center flex-col'>
                <h1 className='text-2xl font-semibold'>Location & Identification</h1>
                <p className='text-sm text-[#00AA5B]'>Help us verify your location and identity</p>
              </div>
              <div className='flex flex-col items-start mt-8 w-full gap-4'>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>State*</label>
                  <select 
                    name='state' 
                    value={formData.state} 
                    onChange={handleInputChange} 
                    className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50' 
                  >
                    <option value=''>Select your state</option>
                    {nigerianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>Role*</label>
                  <select 
                    name='role' 
                    value={formData.role} 
                    onChange={handleInputChange} 
                    className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50' 
                  >
                    <option value=''>Select your Role</option>
                    {userRoles.map((role) => (
                      <option key={role} value={role}>
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className='flex flex-col w-full'>
                  <label className='font-semibold text-sm'>National ID / BVN / NIN* (11 digits)</label>
                  <Input  
                    name='nationalId' 
                    type='text' 
                    value={formData.nationalId} 
                    onChange={handleInputChange} 
                    placeholder='Enter your 11-digit National ID'
                    maxLength={11}
                  />
                </div>
              </div>
            </div>
            <div className='flex items-center justify-between w-full mt-2'>
              <button 
                onClick={() => setStep(1)}
                className='text-gray-400 cursor-pointer'
              >
                Back
              </button>
              <Button 
                onClick={handleRegister}
                disabled={registerMutation.isPending}
                className='bg-[#1D6502] text-white border-2 rounded-full cursor-pointer mt-4 w-max'
              > 
                {registerMutation.isPending ? 'Registering...' : 'Register'}
              </Button>
            </div>
            <Link href='/login' className='text-[#1D6502] text-center text-sm'>Back to Login</Link>
          </div>
        )}

        <Image src={img} alt='image' height={500} width={400} className='h-[500px] object-cover rounded-xl' />
      </div>
    </div>
  )
}

export default Page