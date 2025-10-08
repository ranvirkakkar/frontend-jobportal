import React, { useState } from 'react'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Button } from './ui/button'
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { toast } from 'sonner'
import { USER_API_ENDPOINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'

const UpdateProfilePopup = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false)
    const { user } = useSelector(store => store.auth)
    const [input, setInput] = useState({
        name: user?.fullname || "",
        email: user?.email || "",
        number: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: user?.profile?.skills?.join(", ") || "",
        resume: null,
        pfp: null
    });

    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const fileChangeHandler = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setInput({ ...input, [name]: files[0] });
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("fullname", input.name);
        formData.append("email", input.email);
        formData.append("number", input.number);
        formData.append("bio", input.bio);
        formData.append("skills", input.skills);
        if (input.resume) {
            formData.append("resume", input.resume);
        }
        if (input.pfp) {
            formData.append("pfp", input.pfp);
        }
        try {
            const res = await axios.post(`${USER_API_ENDPOINT}/profile/update`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user))
                toast.success(res.data.message)
            }
            setOpen(false);
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className='sm:max-w-[425px] [&>button]:cursor-pointer'>
                    <DialogHeader>
                        <DialogTitle>Update Profile</DialogTitle>
                    </DialogHeader>
                    <form>
                        <div className='grid gap-4 py-4'>
                            <Label htmlFor='name'>Name</Label>
                            <Input
                                id='name'
                                name='name'
                                value={input.name}
                                onChange={changeEventHandler}
                                type='text'
                                className='col-span-3 focus-visible:outline-none focus-visible:ring-0'
                            />
                            <Label htmlFor='email'>Email</Label>
                            <Input
                                id='email'
                                name='email'
                                value={input.email}
                                onChange={changeEventHandler}
                                type='email'
                                className='col-span-3'
                            />
                            <Label htmlFor='number'>Phone Number</Label>
                            <Input
                                id='number'
                                name='number'
                                value={input.number}
                                onChange={changeEventHandler}
                                type='number'
                                className='col-span-3'
                            />
                            <Label htmlFor='bio'>Bio</Label>
                            <Input
                                id='bio'
                                name='bio'
                                value={input.bio}
                                onChange={changeEventHandler}
                                type='text'
                                className='col-span-3'
                            />
                            <Label htmlFor='skills'>Skills</Label>
                            <Input
                                id='skills'
                                name='skills'
                                value={input.skills}
                                onChange={changeEventHandler}
                                type='text'
                                className='col-span-3'
                            />
                            <Label htmlFor='resume'>Resume</Label>
                            <Input
                                id='resume'
                                name='resume'
                                type='file'
                                accept='application/pdf'
                                onChange={fileChangeHandler}
                                className='col-span-3 cursor-pointer'
                            />
                            <Label htmlFor='pfp'>Profile Photo</Label>
                            <Input
                                id='pfp'
                                name='pfp'
                                type='file'
                                accept='image/png, image/jpg, image/jpeg'
                                onChange={fileChangeHandler}
                                className='col-span-3 cursor-pointer'
                            />
                        </div>
                        <DialogFooter>
                            {
                                loading ? <Button className='w-full my-4' disabled><Loader2 className='mr-2 h-4 w-4 animate-spin' />Please wait</Button> : <Button onClick={submitHandler} className='w-full my-4 cursor-pointer'>Update</Button>
                            }
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default UpdateProfilePopup