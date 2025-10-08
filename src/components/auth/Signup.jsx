import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '@radix-ui/react-label'
import { Input } from '../ui/input'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import { USER_API_ENDPOINT } from '@/utils/constant'
import { toast } from 'sonner'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'
import { Avatar, AvatarImage } from '../ui/avatar'

const Signup = () => {

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: "",
        pfp: null
    });
    const [pfpPreview, setPfpPreview] = useState("");
    const { loading } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInput({ ...input, pfp: file });
            setPfpPreview(URL.createObjectURL(file));
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.pfp) {
            formData.append("pfp", input.pfp);
        }
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true
            });
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message)
        } finally {
            dispatch(setLoading(false));
        }
    }

    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={submitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
                    <h1 className='font-bold text-xl mb-5'>Sign Up</h1>
                    <div className='my-2'>
                        <Label>Full Name</Label>
                        <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="John Doe"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="johndoe@xyz.com"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Phone Number</Label>
                        <Input
                            type="text"
                            value={input.phoneNumber}
                            name="phoneNumber"
                            onChange={changeEventHandler}
                            placeholder="0000000000"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="xyz"
                        />
                    </div>
                    <div className='flex items-center justify-between'>
                        <RadioGroup onValueChange={(value) => setInput({ ...input, role: value })} className='flex items-center gap-4 my-5'>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="candidate" id="candidate" />
                                <Label className='cursor-pointer' htmlFor="candidate">Candidate</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="recruiter" id="recruiter" />
                                <Label className='cursor-pointer' htmlFor="recruiter">Recruiter</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className='my-4'>
                        <Label>Profile photo</Label>
                        {pfpPreview && (
                            <div className="my-2">
                                <Avatar className="h-24 w-24">
                                    <AvatarImage src={pfpPreview} alt="Profile preview" />
                                </Avatar>
                            </div>
                        )}
                        <Input
                            accept='image/*'
                            type='file'
                            name='pfp'
                            onChange={changeFileHandler}
                            className='cursor-pointer'
                        />
                    </div>
                    {
                        loading ? <Button className='w-full my-4 '><Loader2 className='mr-2 h-4 w-4 animate-spin' />Loading...</Button> : <Button type='submit' className='w-full my-4 cursor-pointer'>Signup</Button>
                    }
                    <span className='text-sm'>Already have an account? <Link to='/login' className='text-blue-600'>Login</Link> </span>
                </form>
            </div>
        </div>
    )
}

export default Signup