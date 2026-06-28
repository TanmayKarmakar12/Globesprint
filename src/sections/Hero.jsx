import React, { useEffect } from 'react'
import heroimg from '../assets/hero.webp';
import Aos from 'aos';
import 'aos/dist/aos.css';

function Hero() {

  useEffect(()=>{
    Aos.init({
      duration: 800,
      delay: 200,
      once: false,
    })
  }, []);
  return (
    <div id='home' className='relative w-full lg:h-screen py-30 h-auto bg-cover bg-center z-20' style={{backgroundImage: `url(${heroimg})`}}>

      <div className='absoulate inset-0 bg-black/40'></div>

      <div className='w-full relative z-10 flex flex-col justify-center items-center h-full gap-6 text-white px-6'>
        <h1 data-aos="zoom-in" data-aos-delay="100" className='lg:text-7xl text-4xl capitalize text-center font-fakhwang font-bold lg:pt-2 pt-[100px]'>Explore Every Beautiful <br/> Destination</h1>
        <p data-aos="zoom-in" data-aos-delay="200" className='tex-lg text-center lg:w-[50%] w-full'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse, placeat.</p>
      
      <button data-aos="slide-up" data-aos-delay="300" className='bg-orange-500 hover:bg-black hover:text-white px-8 py-3 lg:mb-2 mb-[100px] font-semibold capitalize rounded-md mt-5 cursor-pointer'>Book Now</button>
      </div>
    </div>
    
  )
}

export default Hero
