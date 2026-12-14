import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
// import { useRouter } from "next/navigation";

const ApplyNow = () => {
  //   const router = useRouter();

  // const handleApplyClick = () => {
  //     if (college )
  // }
  return (
    <div className='bg-[#C45A2C] bg-opacity-50 w-full h-[150px] flex flex-col items-center justify-center mb-10 '>
      <p className='text-2xl font-semibold mb-4'>
        Are you ready to take the next step toward your future career?
      </p>
      {/* <div className="flex flex-row items-center bg-[#1E7167] text-white rounded-md p-2 cursor-pointer" onClick={()=> }>

      <button type="button" className="font-semibold">
        Apply Now 
      </button>
        <FaArrowRight className="ml-2"/>
      </div> */}
      <div className='flex flex-row items-center bg-[#1E7167] text-white rounded-md p-2 cursor-pointer'>
        <a href={'#'} target='_blank'>
          Apply Now
        </a>
        <FaArrowRight className='ml-2' />
      </div>
    </div>
  )
}

export default ApplyNow
