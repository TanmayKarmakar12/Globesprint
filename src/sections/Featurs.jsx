import React, { useEffect } from 'react'
import { features } from '../export';
import Aos from 'aos';
import 'aos/dist/aos.css';

function Featurs() {

  useEffect(()=>{
          Aos.init({
            duration: 800,
            delay: 200,
            once: false,
          })
        }, []);

  return (
    <div id='whyus' className='w-full lg:px-22 px-5 lg:pt-22 pt-20 pb-45 gap-5 mb-[150px]'>
      <h1 data-aos="zoom-in" data-aos-delay="100" className='lg:text-5xl text-3xl font-semibold text-black text-center'>
        Why should you travel with us
      </h1>

      <div className='w-full flex justify-center items-center p-5'>
        <p data-aos="zoom-in" data-aos-delay="200" className='text-gray-500 text-center lg:w-[60%] w-full'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi perferendis iusto laborum reiciendis assumenda neque repellat at molestias consequatur voluptatibus.
      </p>
      </div>

      <div data-aos="zoom-in" data-aos-delay="300" className='w-full grid lg:grid-cols-3 grid-cols-1 justify-center mt-5 items-start gap-5'>
        {features.map((item, index)=>(
          <div key={index} className='flex flex-col justify-center items-center gap-5 bg-gray-200 rounded-md lg:p-10 p-6'>
            <span className='bg-orange-600 hover:bg-black cursor-pointer p-4 rounded-md text-white'><item.icon/></span>
            <h1 className='text-xl text-center font-semibold text-black'>{item.name}</h1>
            <p className='text-gray-500 text-center'>{item.about}</p>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default Featurs
