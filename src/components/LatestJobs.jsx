import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllJobs } from '@/redux/jobSlice';
import LatestJobCards from './LatestJobCards';

const LatestJobs = () => {
    const dispatch = useDispatch();
    // Get the jobs and the loading status from the Redux store
    const { allJobs, status } = useSelector(state => state.jobs);

    useEffect(() => {
        // Fetch jobs when the component mounts if they haven't been fetched yet
        if (status === 'idle') {
            dispatch(fetchAllJobs());
        }
    }, [status, dispatch]);

    return (
        <div className='max-w-7xl mx-auto my-20'>
            <h1 className='text-4xl font-bold'><span className='text-[#6A38C2]'>Latest & Top </span>Job Openings</h1>
            <div className='grid grid-cols-3 gap-4 my-5'>
                {
                    status === 'loading' ? (
                        <p>Loading...</p>
                    ) : (
                        allJobs && allJobs.slice(0, 6).map((job) => (
                            <LatestJobCards key={job._id} job={job} />
                        ))
                    )
                }
            </div>
        </div>
    );
};

export default LatestJobs;