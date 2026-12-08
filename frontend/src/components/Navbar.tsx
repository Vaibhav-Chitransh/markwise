import { Search } from "lucide-react"

const Navbar = () => {
  return (
    <div className="flex justify-between mb-6">
        <div className="flex justify-center items-center w-1/3 relative">
            <input type="text" placeholder="Search Bookmark..." className="border-2 rounded-md px-4 py-2 outline-none w-full" />
            <Search className="absolute right-2 cursor-pointer" />
        </div>
        <div>
          <button className="bg-gray-900 text-white border rounded-md mr-2 py-2 px-4 cursor-pointer">Add Bookmark</button>
            <button className="bg-gray-900 text-white border rounded-md py-2 px-4 cursor-pointer">Logout</button>
        </div>
    </div>
  )
}

export default Navbar