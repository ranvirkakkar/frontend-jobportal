import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './shared/Navbar';
import FilterCard from './FilterCard';
import JobSkeleton from './JobSkeleton';
import { fetchAllJobs } from '@/redux/jobSlice';
import Job from './Job';

const Jobs = () => {
    const dispatch = useDispatch();
    const { allJobs, status } = useSelector(state => state.jobs);

    useEffect(() => {
        dispatch(fetchAllJobs());
    }, [dispatch]);

    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto mt-5'>
                <div className='flex gap-5'>
                    <div className='w-1/5'>
                        <FilterCard />
                    </div>
                    <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
                        <div className='grid grid-cols-3 gap-4'>
                            {
                                status === 'loading' ? (
                                    Array.from({ length: 8 }).map((_, index) => <JobSkeleton key={index} />)
                                ) : allJobs && allJobs.length > 0 ? (
                                    allJobs.map((job) => (
                                        <Job key={job._id} job={job} />
                                    ))
                                ) : (
                                    <span>No jobs found.</span>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Jobs;