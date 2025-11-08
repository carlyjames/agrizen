"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import logo from "../../assets/images/LOGO.png"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import api from '@/lib/axios'

const Page = () => {
  const router = useRouter()
  const [emailOrPhone, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('farmer');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.post('/auth/login', {
        emailOrPhone,
        password,
        // role
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data));

      console.log('Login successful:', response.data);

      toast.success(response.data.message || 'Login successful!');

      if (response.data.status === 'success') {
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    } catch (error) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.response?.data?.data && Array.isArray(error.response.data.data)) {
        error.response.data.data.forEach((err) => {
          if (err.message && Array.isArray(err.message)) {
            err.message.forEach((msg) => toast.error(msg));
          }
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='p-6 py-8 flex flex-col items-center justify-center min-h-screen w-full bg-cover bg-center relative' style={{ backgroundImage: 'url(/footer.jpg)' }}>
      <div className='absolute inset-0 bg-black/20'></div>

      <div className='relative flex flex-col items-center justify-center p-8 h-max rounded-2xl gap-4 lg:w-1/3 w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl'>
        <div className='flex items-center justify-center flex-col'>
          <div className='bg-white/90 rounded-full p-2 mb-3 backdrop-blur-sm'>
            <Image src={logo} alt="Agrizen Logo" width={80} height={80} />
          </div>
          <h1 className='text-2xl font-bold text-white drop-shadow-lg'>Welcome Back, Farmer!</h1>
          <p className='text-sm text-white/90 drop-shadow'>Sign in to access your agricultural dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className='flex flex-col w-full gap-4 mt-4'>
          <div className='flex flex-col w-full'>
            <label className='font-semibold text-sm text-white mb-1 drop-shadow'>Phone Number or Email</label>
            <Input 
              name='emailOrPhone' 
              value={emailOrPhone} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder='Enter your phone or email' 
              disabled={isLoading} 
              className='bg-white/20 border-white/30 text-white placeholder:text-white/60 backdrop-blur-sm focus:bg-white/30 focus:border-white/50' 
              required
            />
          </div>

          <div className='flex flex-col w-full'>
            <label className='font-semibold text-sm text-white mb-1 drop-shadow'>Password</label>
            <Input 
              name='password' 
              type='password' 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder='Enter your password' 
              disabled={isLoading} 
              className='bg-white/20 border-white/30 text-white placeholder:text-white/60 backdrop-blur-sm focus:bg-white/30 focus:border-white/50' 
              required
            />
          </div>

          {/* <div className='flex flex-col w-full'>
            <label className='font-semibold text-sm text-white mb-1 drop-shadow'>Role</label>
            <select 
              name='role' 
              value={role} 
              onChange={(e) => setRole(e.target.value)} 
              disabled={isLoading}
              className='flex h-10 w-full rounded-md border bg-white/20 border-white/30 text-white px-3 py-2 text-sm backdrop-blur-sm focus:bg-white/30 focus:border-white/50'
            >
              <option value='farmer' className='text-black'>Farmer</option>
              <option value='admin' className='text-black'>Admin</option>
            </select>
          </div> */}

          <Link href='/forgot-password' className='text-white font-semibold text-left hover:text-white/80 transition-colors drop-shadow'>
            Forgot Password?
          </Link>

          <Button
            type='submit'
            className='bg-[#1D6502]/90 hover:bg-[#1D6502] text-white border-2 border-white/20 rounded-lg cursor-pointer mt-2 w-full font-semibold shadow-lg backdrop-blur-sm transition-all'
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <p className='text-sm text-white drop-shadow mt-2'>
          Don't have an account? <Link href='/register' className='text-white font-bold hover:text-white/80 transition-colors underline'>Register here</Link>
        </p>
      </div>
    </div>
  )
}

export default Page