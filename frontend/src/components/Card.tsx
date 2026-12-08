import { CalendarDays, ExternalLink, Eye, SquarePen, Trash } from 'lucide-react';
import LeetcodeIcon from '../assets/leetcodeIcon.png';

const Card = () => {
  return (
    <div className='w-full border rounded-lg flex flex-col transform transition-all duration-300 hover:shadow-xl/20 hover:scale-101'>
        <div className='flex justify-between items-center mx-2 my-2'>
            <div>
                <img src={LeetcodeIcon} alt='icon' className='w-8' />
            </div>
            <div className='flex flex-col justify-center items-center'>
                <p className='font-semibold'>Leetcode</p>
                <p className='text-gray-600'>https://leetcode.com/</p>
            </div>
            <div className='flex gap-2'>
                <SquarePen className='text-blue-600 cursor-pointer transform transition-all duration-200 hover:scale-110' />
                <Trash className='text-red-600 cursor-pointer transform transition-all duration-200 hover:scale-110' />
            </div>
        </div>
        <div className='text-gray-800 mx-4 my-2'>
            This is the problem solving platform that is used to enhance yourself in DSA practice. You can give contests and compete with other users as well.
        </div>
        <div className='flex justify-between items-center mx-2 my-2'>
            <div className='flex gap-6'>
                <div className='flex justify-center items-center gap-2'>
                    <Eye className='text-gray-600' />
                    <span>24</span>
                </div>
                <div className='flex justify-center items-center gap-2'>
                    <CalendarDays className='text-gray-600' />
                    <span>12 Mar 2026</span>
                </div>
            </div>
            <div>
                <ExternalLink className='cursor-pointer transform transition-all duration-200 hover:scale-110' />
            </div>
        </div>
    </div>
  )
}

export default Card