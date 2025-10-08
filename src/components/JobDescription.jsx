import React from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'

const JobDescription = () => {
    const isApplied = true;
    return (
        <div className='max-w-7xl mx-auto my-10'>
            <div className='flex items-center justify-between'>
                <div>
                    <h1 className='font-bold text-2xl'>FullStack Developer</h1>
                    <div className='flex items-center gap-2 mt-4'>
                        <Badge className={'text-[#3d45de] font-bold'} variant='ghost'>12 Positions</Badge>
                        <Badge className={'text-[#3d45de] font-bold'} variant='ghost'>Hybrid</Badge>
                        <Badge className={'text-[#3d45de] font-bold'} variant='ghost'>18LPA</Badge>
                    </div>
                </div>
                <Button
                    className={`rounded-lg ${isApplied ? 'bg-[#3d45de] cursor-not-allowed' : 'bg-[#7209b7] hover:bg-[#380a56] '}`}>
                    {isApplied ? 'Already Applied' : 'Apply Now'}
                </Button>
            </div>
            <h1 className='border-b-2 border-b-gray-300 font-medium text-xl py-4'>Job Description</h1>
            <div className='my-4'>
                <h1 className='font-bold my-1'>Role: <span className='pl-4 font-normal texxt-gray-800'>FullStack Developer</span></h1>
                <h1 className='font-bold my-1'>Location: <span className='pl-4 font-normal texxt-gray-800'>Bengaluru</span></h1>
                <h1 className='font-bold my-1'>Description: <span className='pl-4 font-normal texxt-gray-800'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam alias magnam eum. Adipisci at, iure perferendis mollitia itaque, quia voluptas animi hic dolore voluptatem voluptates reiciendis quo nihil enim vel, cumque quis!</span></h1>
                <h1 className='font-bold my-1'>Experience: <span className='pl-4 font-normal texxt-gray-800'>2 yrs</span></h1>
                <h1 className='font-bold my-1'>Salary: <span className='pl-4 font-normal texxt-gray-800'>12 LPA</span></h1>
                <h1 className='font-bold my-1'>Total Applicants: <span className='pl-4 font-normal texxt-gray-800'>4</span></h1>
                <h1 className='font-bold my-1'>Posted Date: <span className='pl-4 font-normal texxt-gray-800'>13/09/2025</span></h1>
            </div>
        </div>
    )
}

export default JobDescription