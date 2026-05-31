import { ArrowLeftIcon, CloudCog, LoaderIcon, PlusIcon } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Note } from "../types";
import toast from "react-hot-toast";
import api from "../lib/axios";

const NoteDetailPage = () => {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/notes/${id}`);
          if (res.data) {
            setNote(res.data)

          }
        } catch (error) {
          toast.error("Failed to load note");
        } finally {
          setLoading(false);
        }
    }

    fetchNote()
  }, [id])


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (note?.title==='' || note?.content==='') {
      toast.error("Nincs minden mező kitöltve!")
      return
    }

    setSaving(true);
    try {
      await api.put(`/notes/${id}`, {
        title: note?.title || '',
        content: note?.content || ''
      });
      toast.success("Sikeres mentés!")
    } catch (error) {
      toast.error("Failed to create note");
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spine size-10" />
      </div>
    )
  }


  return (
      <div className="min-h-screen bg-base-200">
          <div className="container mx-auto py-8">
              <Link to={"/"} className="btn btn-ghost mb-6">
                <ArrowLeftIcon className="size-5" />
                Back to Notes
              </Link>

              <div className="card bg-base-100 p-4 max-w-3xl mx-auto">
                <div className="card-body">
                  <h2 className="card-title text-2xl mb-4">Create New Note</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col">
                      <label className="mb-3">
                        <span className="label-text">Title</span>
                      </label>
                      <input 
                        type="text"
                        placeholder="Note Title"
                        className="input input-bordered mb-5 w-full"
                        value={note?.title || ''}
                        onChange={(e) => setNote(prev => prev ? { ...prev, title: e.target.value } : null)}
                      ></input>

                      <label className="mb-3">
                        <span className="label-text">Content</span>
                      </label>
                      <textarea 
                        placeholder="Type here..."
                        className="textarea h-24 w-full mb-4"
                        value={note?.content || ''}
                        onChange={(e) => setNote(prev => prev ? { ...prev, content: e.target.value } : null)}
                      ></textarea>
                    </div>


                    <div className="card-actions justify-end">
                      <button type="submit" className="btn btn-primary min-w-[100px]" disabled={saving}>
                          Save Note
                      </button>
                    </div>                 
                  </form>
                  

                </div>
              </div>
          </div>
      </div>
    );
}
export default NoteDetailPage;