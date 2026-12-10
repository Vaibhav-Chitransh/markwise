import { CalendarDays, ExternalLink, Eye, SquarePen, Trash } from 'lucide-react';
import type { IBookmark } from './Board';

const Card = ({ bookmark }: { bookmark: IBookmark }) => {
  const createdAt = new Date(bookmark.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className='w-full border rounded-lg flex flex-col transform transition-all duration-300 hover:shadow-xl/20 hover:scale-101'>
        <div className='flex justify-between items-center mx-2 my-2'>
            <div>
                {bookmark.logo && <img src={bookmark.logo} alt='icon' className='w-6' />}
            </div>
            <div className='flex flex-col justify-center items-center'>
                <p className='font-semibold'>{bookmark.title}</p>
                {/* <p className='text-gray-600'>{bookmark.link}</p> */}
            </div>
            <div className='flex gap-2'>
                <SquarePen className='text-blue-600 cursor-pointer transform transition-all duration-200 hover:scale-110' />
                <Trash className='text-red-600 cursor-pointer transform transition-all duration-200 hover:scale-110' />
            </div>
        </div>
        <div className='text-gray-800 mx-4 my-2'>
            {bookmark.description}
        </div>
        <div className='flex justify-between items-center mx-2 my-2'>
            <div className='flex gap-6'>
                <div className='flex justify-center items-center gap-2'>
                    <Eye className='text-gray-600' />
                    <span>{bookmark.visitedCount}</span>
                </div>
                <div className='flex justify-center items-center gap-2'>
                    <CalendarDays className='text-gray-600' />
                    <span>{createdAt}</span>
                </div>
            </div>
            <div>
                <a href={bookmark.link} target="_blank" rel="noreferrer">
                  <ExternalLink className='cursor-pointer transform transition-all duration-200 hover:scale-110' />
                </a>
            </div>
        </div>
    </div>
  )
}

export default Card
