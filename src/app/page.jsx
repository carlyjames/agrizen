"use client"

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import Image from "next/image";
import logo from "../../public/LOGO.png";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ArrowRight from "../assets/icons/arrowRight.png"
import leaf from "../assets/icons/leaf.png"

// sections
import About from './Sections/About';
import Potential from './Sections/Potential';
import Guide from './Sections/Guide';
import Testimonials from './Sections/Testimonials';
import Footer from './Sections/Footer';
import Services from './Sections/Services';

const pages = [
  {
    id: 1,
    name: 'Home',
    link: '#home'
  },
  {
    id: 2,
    name: 'About Us',
    link: '#about'
  },
  {
    id: 3,
    name: 'Services',
    link: '#services'
  },
  {
    id: 4,
    name: 'Resources',
    link: '#resources'
  },

]

export default function Home() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleScrollToSection = (sectionId) => {
    handleCloseNavMenu();
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section>
      {/* banner */}
      <div id="home" className='h-screen flex flex-col bg-cover bg-center' style={{ backgroundImage: 'url(/img8.png)' }} >
        {/* navbar */}
        <AppBar position="sticky" sx={{ backgroundColor: 'transparent', boxShadow: 'none', marginTop: '20px', top: 1, zIndex: 999 }}>
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              {/* logo */}
              <Image src={logo} alt="Logo" width={100} height={100} className='hidden md:flex' />

              {/* mobile menu */}
              <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                <IconButton size="large" aria-label="account of current user" aria-controls="menu-appbar" aria-haspopup="true" onClick={handleOpenNavMenu} color="inherit" >
                  <MenuIcon />
                </IconButton>
                <Menu id="menu-appbar" anchorEl={anchorElNav} anchorOrigin={{ vertical: 'bottom', horizontal: 'left', }} keepMounted transformOrigin={{ vertical: 'top', horizontal: 'left', }} open={Boolean(anchorElNav)} onClose={handleCloseNavMenu} sx={{ display: { xs: 'block', md: 'none' }, }} >
                  {pages.map((page) => (
                    <MenuItem key={page.id} onClick={() => handleScrollToSection(page.link)}>
                      <Link href={page.link} sx={{ textAlign: 'center' }}>{page.name}</Link>
                    </MenuItem>
                  ))}
                </Menu>
              </Box>

              <Image src={logo} alt="Logo" width={100} height={100} className='flex md:hidden mr-2' />

              {/* desktop menu */}
              <Box
                sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', mx: 2, gap: 4 }}
                className='rounded-full'
                style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.2)', padding: '12px 20px' }}
              >
                {pages.map((page) => (
                  <button
                    key={page.id}
                    onClick={() => handleScrollToSection(page.link)}
                    className='text-white font-medium hover:text-yellow-400 transition-colors cursor-pointer'
                  >
                    {page.name}
                  </button>
                ))}
              </Box>

              {/* Login and Register buttons - hidden on mobile */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
                <Link href='/login'>
                  <Button className='bg-transparent text-yellow-400 border-2 rounded-full border-yellow-400 hover:bg-yellow-400 hover:text-white cursor-pointer'>
                    Login
                    <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' />
                  </Button>
                </Link>
                <Link href='/register'>
                  <Button className='bg-[#1D6502] text-white border-2 rounded-full border-[#1D6502] hover:bg-yellow-400 hover:text-white cursor-pointer'>
                    Get Started
                    <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' />
                  </Button>
                </Link>
              </Box>

            </Toolbar>
          </Container>
        </AppBar>
        {/* banner content */}
        <div className='flex flex-col items-start gap-2 justify-center text-center flex-grow px-4 md:px-8 lg:w-2/3' >
          <div className='border-2 border-yellow-400 text-yellow-400 rounded-full p-2 px-4'>Innovative Digital Solutions for Farmers</div>
          <h1 className='text-3xl md:text-5xl text-left font-bold text-white mb-4' style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)' }}>Empowering Farmers with Seamless Digital Solutions</h1>
          <p className='text-white text-left mb-6 text-xl' style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)' }}>Agrizen empowers farmers with access to subsidies, inputs, and loans, while <br /> enabling  government agencies to manage distribution efficiently with <br /> transparency, accountability, and measurable impact across agriculture.</p>
          <div className='flex gap-4'>
            <Link href='/register'>
            <Button className='bg-[#1D6502] text-white border-2 rounded-full border-[#1D6502] hover:bg-transparent  hover:text-white cursor-pointer'> Get Started <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' /> </Button>
            </Link>
            <Button className='bg-transparent text-white border-2 rounded-full border-yellow-400 hover:bg-[#1D6502] hover:border-[#1D6502] hover:text-white cursor-pointer'> Learn More <Image src={ArrowRight} alt="arrow" width={15} height={15} className='ml-2' /> </Button>
          </div>
        </div>
      </div>
      <div className='w-full h-[60px] bg-[#1D6502] p-3 flex items-center justify-between text-xs lg:text-md'>
        <div className='flex items-center gap-3 text-white font-semibold'>
          <Image src={leaf} alt='leaf' height={20} width={20} className='hidden lg:block' />
          <p>Easy Digital Access</p>
        </div>
        <div className='flex items-center gap-3 text-white font-semibold'>
          <Image src={leaf} alt='leaf' height={20} width={20} className='hidden lg:block' />
          <p>Real-Time Tracking</p>
        </div>
        <div className='flex items-center gap-3 text-white font-semibold'>
          <Image src={leaf} alt='leaf' height={20} width={20} className='hidden lg:block' />
          <p>Secure Platform</p>
        </div>
        <div className='flex items-center gap-3 text-white font-semibold'>
          <Image src={leaf} alt='leaf' height={20} width={20} className='hidden lg:block' />
          <p>Scalable for communities</p>
        </div>
      </div>
      {/* sections */}
      <div id="about">
        <About />
      </div>
      <Potential />
      <div id="services">
        <Services />
      </div>
      <div id="resources">
        <Guide />
      </div>
      <Testimonials />
      <Footer />
    </section>
  );
}