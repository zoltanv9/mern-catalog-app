import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUI";
import type { AxiosError } from "axios"
import toast from "react-hot-toast";
import type { Note } from "../types";
import NoteCard from "../components/NoteCard";
import api from "../lib/axios";
import NotesNotFound from "../components/NotesNotFound";

const fetchNotes = async (
  setLoading: Dispatch<SetStateAction<boolean>>, 
  setNotes: Dispatch<SetStateAction<Note[]>>, 
  setIsRateLimited: Dispatch<SetStateAction<boolean>>
) => {
  setLoading(true);
  try {
    const res = await api.get("/notes");
    console.log(res.data);
    if (res.data) {
      setNotes(res.data);
    }
    setIsRateLimited(false)
  } catch (error) {
    const err = error as AxiosError;
    console.log("Error fetching notes");
    
    // Added ?. after response
    if (err && err.response?.status === 429) {
      setIsRateLimited(true);
    } else {
      toast.error("Failed to load notes");
    }
  } finally {
    setLoading(false);
  }
}

const HompePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading,setLoading] = useState(false);

  const fetchAllNotes = () => {
    fetchNotes(setLoading, setNotes, setIsRateLimited);
  }

  useEffect(() => {
      fetchAllNotes();
    }, [])

  const renderContent = () => {
      if (loading) {
        return <div className="text-center text-primary py-10">Loading notes...</div>;
      }
      if (isRateLimited) {
        return <RateLimitedUI />;
      }
      if (notes.length === 0) {
        return <NotesNotFound />;
      }

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note: Note) => (
            <NoteCard key={note._id} note={note} fetchCards={fetchAllNotes} />
          ))}
        </div>
      );  
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {renderContent()}
      </div>
    </div>
  );
}
export default HompePage;