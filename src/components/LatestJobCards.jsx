import { Badge } from './ui/badge'
import React from 'react'

const LatestJobCards = ({ job }) => {
  return (
    <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer'>
        <div>
            <h1 className='font-medium text-lg'>{job?.company?.name || "Company Name"}</h1>
            <p className='text-sm text-gray-500'>{job?.location || "Location"}</p>
        </div>
        <div>
            <h1 className='font-bold text-lg my-2'>{job?.title || "Job Title"}</h1>
            <p className='text-sm text-gray-600 truncate'>{job?.description || "Description..."}</p>
        </div>
        <div className='flex items-center gap-2 mt-4'>
            <Badge className={'text-blue-700 font-bold'} variant='ghost'>{job?.positions} Positions</Badge>
            <Badge className={'text-blue-700 font-bold'} variant='ghost'>{job?.jobType}</Badge>
            <Badge className={'text-blue-700 font-bold'} variant='ghost'>{job?.salary} LPA</Badge>
        </div>
    </div>
  )
}

export default LatestJobCards