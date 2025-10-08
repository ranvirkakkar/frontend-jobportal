import React from 'react'
import { Avatar, AvatarImage } from '../ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import { LogOut, User2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { USER_API_ENDPOINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice';
import axios from 'axios'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_ENDPOINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null))
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message || "Logout failed.");
        }
    }
    return (
        <div className='bg-white'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16'>
                <div>
                    <Link to='/'><h1 className='text-2xl font-bold'>Job<span className='text-[#F83002]'>Portal</span></h1></Link>
                </div>
                <div className='flex items-center gap-12'>
                    <ul className='flex font-medium items-center gap-5'>
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='/jobs'>Jobs</Link></li>
                        <li><Link to='/browse'>Browse</Link></li>
                    </ul>
                    {
                        !user ? (
                            <div className='flex items-center gap-2'>
                                <Link to='/login'><Button variant="outline">Login</Button></Link>
                                <Link to='/signup'><Button className="bg-[#6A38C2] hover:bg-[#552f94]">Signup</Button></Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer">
                                        <AvatarImage src={user?.profile?.profilePhoto || 'https://placehold.co/100x100/A7A9C2/FFFFFF?text=P'} alt='profile' />
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div>
                                        <div className="flex gap-2 mb-4">
                                            <Avatar className="cursor-pointer">
                                                <AvatarImage src={user?.profile?.profilePhoto || 'https://placehold.co/100x100/A7A9C2/FFFFFF?text=P'} alt='profile' />
                                            </Avatar>
                                            <div>
                                                <h4 className="font-medium">{user?.fullname}</h4>
                                                <p className="text-sm text-muted-foreground">{user?.profile?.bio || "No bio available."}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center text-gray-600">
                                        <Button variant="link" asChild className="p-0 focus-visible:outline-none focus-visible:ring-0">
                                            <Link to='/profile' className="flex items-center gap-2">
                                                <User2 size="18" />
                                                <span>View Profile</span>
                                            </Link>
                                        </Button>
                                        <Button onClick={logoutHandler} variant="link" className="p-0 text-gray-600 hover:text-red-600 h-auto focus-visible:ring-0 cursor-pointer">
                                            <div className="flex items-center gap-2">
                                                <LogOut size="18" />
                                                <span>Logout</span>
                                            </div>
                                        </Button>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )
                    }

                </div>
            </div>

        </div>
    )
}

export default Navbar