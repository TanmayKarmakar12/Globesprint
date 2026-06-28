import React, { useEffect } from 'react'
import aboutimg1 from '../assets/about1.webp';
import aboutimg2 from '../assets/about2.webp';
import { FaGlobeAmericas } from 'react-icons/fa';
import { IoIosPricetag } from 'react-icons/io';
import Aos from 'aos';
import 'aos/dist/aos.css';

function About() {
  useEffect(()=>{
      Aos.init({
        duration: 800,
        delay: 200,
        once: false,
      })
    }, []);

  return (
    <div id='about' className='flex lg:flex-row flex-col justify-between items-center gap-15 lg:px-22 px-5 lg:py-22 p-20'>
      <div className='flex flex-col justify-center items-center'>
        <img data-aos="zoom-in" data-aos-delay="100" src={aboutimg1} className='rounded-md' alt="" />
        <img data-aos="zoom-in" data-aos-delay="200" src={aboutimg2} className='rounded-md w-[40%] border-[20px] border-white
        -mt-[150px] -ml-[440px] -rotate-3 ' alt="" />
      </div>
      <div className='flex flex-col gap-5 p-5'>
        <h1 data-aos="zoom-in" data-aos-delay="300" className='text-md text-gray-600'>About us</h1>
        <h1 data-aos="zoom-in" data-aos-delay="400" className='lg:text-5xl text-3xl font-fakhwang font-semibold text-black'>Embark on a hilarious Journey with our travel experts</h1>
        <p data-aos="zoom-in" data-aos-delay="500" className='text-gray-700'>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto dignissimos temporibus ipsam praesentium a 
          perferendis!
        </p>
        <p data-aos="zoom-in" data-aos-delay="500" className='text-gray-500'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugiat, rerum culpa suscipit fuga dignissimos a?</p>
        <hr className='w-full border-t border-gray-400'/>
        <div data-aos="zoom-in" data-aos-delay="600" id='iconbox' className='w-full grid lg:grid-cols-2 grid-cols-1 justify-between items-center lg:gap-5 gap-10'>
          <div id="left" className='flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4'>
            <div id="icon" className='w-[20%] flex justify-center items-center bg-orange-600 hover:bg-black cursor-pointer p-4 rounded-md'>
              <FaGlobeAmericas className='text-3xl text-white'/>
            </div>
            <div className='w-[80%] flex flex-col justify-center gap-1'>
              <h1 className='text-black text-xl font-medium'>Best Destination</h1>
              <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet.</p>
            </div>
          </div>

          <div id="right" className='flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4'>
            <div id="icon" className='w-[20%] flex justify-center items-center bg-orange-600 hover:bg-black cursor-pointer p-4 rounded-md'>
              <IoIosPricetag className='text-3xl text-white'/>
            </div>
            <div className='w-[80%] flex flex-col justify-center gap-1'>
              <h1 className='text-black text-xl font-medium'>Affordable Price</h1>
              <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet.</p>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  )
}

export default About
