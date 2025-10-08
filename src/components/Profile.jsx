import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen, FileText, Trash2, Loader2 } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobsTable from './AppliedJobsTable'
import UpdateProfilePopup from './UpdateProfilePopup'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios';
import { USER_API_ENDPOINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Profile = () => {
    const [open, setOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();

    const handleRemoveResume = async () => {
        if (!window.confirm("Are you sure you want to remove your resume?")) {
            return;
        }

        setIsDeleting(true);
        try {
            const res = await axios.delete(`${USER_API_ENDPOINT}/profile/resume`, {
                withCredentials: true,
            });

            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to remove resume.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div>
            <Navbar />
            <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-4'>
                        <Avatar className='h-20 w-20'>
                            <AvatarImage src={user?.profile?.profilePhoto || 'https://placehold.co/100x100/A7A9C2/FFFFFF?text=P'} alt='profile' />
                        </Avatar>
                        <div>
                            <h1 className='font-medium text-xl'>{user?.fullname}</h1>
                            <p>{user?.profile?.bio || "No bio available."}</p>
                        </div>
                    </div>
                    <Button onClick={() => setOpen(true)} className='text-right cursor-pointer' variant='outline'><Pen /></Button>
                </div>
                <div className='my-5'>
                    <div className='flex items-center gap-3 my-2'>
                        <Mail />
                        <span>{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-3 my-2'>
                        <Contact />
                        <span>{user?.phoneNumber}</span>
                    </div>
                </div>
                <div className='my-5'>
                    <h1 className='font-semibold text-lg'>Skills</h1>
                    <div className='flex items-center gap-2 mt-1 flex-wrap'>
                        {
                            Array.isArray(user?.profile?.skills) && user.profile.skills.length > 0
                                ? user.profile.skills.map((item, index) => <Badge key={index}>{item}</Badge>)
                                : <span>No skills added.</span>
                        }
                    </div>
                </div>
                <div className='grid w-15 max-w-sm items-center gap-1.5 my-5'>
                    <Label className='text-md font-bold'>Resume</Label>
                    <div className='flex items-center gap-4 mt-2'>
                        <FileText className="text-gray-500" />
                        {
                            user?.profile?.resume
                                ? (
                                    <div className='flex items-center gap-3'>
                                        <a target='_blank' rel="noopener noreferrer" href={user?.profile?.resume} className='text-blue-600 hover:underline cursor-pointer'>
                                            {user.profile.resumeOriginalName || "View Resume"}
                                        </a>
                                        <Button
                                            size="icon"
                                            variant="destructive"
                                            onClick={handleRemoveResume}
                                            disabled={isDeleting}
                                        >
                                            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                )
                                : <span>Not Uploaded</span>
                        }
                    </div>
                </div>
            </div>
            <div className='max-w-4xl mx-auto bg-white rounded-2xl'>
                <h1 className='font-bold text-lg'>Applied Jobs</h1>
                <AppliedJobsTable />
            </div>
            <UpdateProfilePopup open={open} setOpen={setOpen} />
        </div>
    )
}

export default Profile