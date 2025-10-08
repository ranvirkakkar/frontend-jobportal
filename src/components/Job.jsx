import React from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const jobId = 'eagsouhgsb';
const Job = () => {
    const navigate = useNavigate();
    return (
        <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100'>
            <div className='flex items-center justify-between'>
                <p className='text-sm text-gray-500'>2 days ago</p>
                <Button variant='outline' className='rounded-full' size='icon'><Bookmark /></Button>
            </div>

            <div className='flex items-center gap-2 my-2'>
                <Button className='p-6' variant='outline' size='icon'>
                    <Avatar>
                        <AvatarImage src='https://cdn.vectorstock.com/i/1000v/03/14/modern-building-company-logo-vector-15000314.avif' />
                    </Avatar>
                </Button>
                <div>
                    <h1 className='font-medium text-lg'>Company Name</h1>
                    <p className='text-sm text-gray-500'>India</p>
                </div>
            </div>
            <div>
                <h1 className='font-bold text-lg my-2'>Title</h1>
                <p className='text-sm text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus nostrum maxime quasi, perferendis, odio, blanditiis sunt accusamus ducimus eaque commodi dicta?</p>
            </div>
            <div className='flex items-center gap-2 mt-4'>
                <Badge className={'text-[#3d45de] font-bold'} variant='ghost'>12 Positions</Badge>
                <Badge className={'text-[#3d45de] font-bold'} variant='ghost'>Hybrid</Badge>
                <Badge className={'text-[#3d45de] font-bold'} variant='ghost'>18LPA</Badge>
            </div>
            <div className='flex items-center gap-4 mt-4'>
                <Button onClick={() => navigate(`/description/${jobId}`)} variant='outline'>Details</Button>
                <Button className='bg-[#3d45de]'>Save for later</Button>
            </div>
        </div>
    )
}

export default Job