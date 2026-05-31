import { ArrowLeftIcon, PlusIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "../lib/axios";

const CreatePage = () => {
  const [loading, setLoading] = useState(false);
  const [title,setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (title==='' || content==='') {
      toast.error("Nincs minden mező kitöltve!")
      return
    }

    setLoading(true);
    try {
      await api.post("/notes", {
        title: title,
        content: content
      });
      setTitle('');
      setContent('');
      toast.success("Sikeres mentés!")
      navigate("/")
    } catch (error) {
      toast.error("Failed to create note");
    } finally {
      setLoading(false)
    }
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
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    ></input>

                    <label className="mb-3">
                      <span className="label-text">Content</span>
                    </label>
                    <textarea 
                      placeholder="Type here..."
                      className="textarea h-24 w-full mb-4"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                  </div>


                  <div className="card-actions justify-end">
                    <button type="submit" className="btn btn-primary min-w-[100px]" disabled={loading}>
                        <PlusIcon className="size-5" /> 
                        Submit
                    </button>
                  </div>                 
                </form>
                

              </div>
            </div>
        </div>
    </div>
  );
}
export default CreatePage;