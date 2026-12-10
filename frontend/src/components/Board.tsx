import { useEffect, useState } from "react"
import Card from "./Card"
import { api } from "../lib/api";

export interface IBookmark {
  id: number,
  logo: string | null,
  title: string,
  description: string,
  link: string,
  visitedCount: number,
  createdAt: string,
  userId: number
}

const Board = () => {
  const [bookmarks, setBookmarks] = useState<IBookmark[]>([]);

  useEffect(() => {
    const getAllBookmarks = async () => {
      try {
        const response = await api.get<{ bookmarks: IBookmark[] }>("/bookmarks");
        setBookmarks(response.data.bookmarks);
      } catch (error) {
        console.log(error);
      }
    };

    getAllBookmarks();
  }, []);

  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6">
      {bookmarks.map((bookmark) => (
        <Card key={bookmark.id} bookmark={bookmark} />
      ))}
    </div>
  )
}

export default Board
