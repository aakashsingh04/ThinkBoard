import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";


const NoteDetail = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const {id} = useParams();

  useEffect(() => {
    const fetchNote = async() => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.error("error in fetching the note", error)
        toast.error("Failed to fetch the note.");
      } finally {
        setLoading(false);
      }
    }

    fetchNote();
  },[id])

  if(loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )
  }

  if(!note){
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <p className="text-base-content/70">Note not found.</p>
      </div>
    );
  }
   
  const handleDelete = async() => {
    if(!window.confirm("Are you sure you want to delete the note")) return;

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully.");
      navigate("/");
    } catch (error) {
      console.error("failed to delete note", error);
      toast.error("Failed to delete note");
    }
  }

  const handleSave = async() => {
    if(!note.title.trim() || !note.content.trim()){
      toast.error("Empty note!!");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
    } catch (error) {
      console.error("failed to update", error);
      toast.error("Failed to update note.");
    }finally {
      setSaving(false);
    }
  }

  return ( 
    <div>
      <div className="min-h-screen bg-base-200 ">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">

            <div className="flex items-center justify-between mb-6">
              <Link to={"/"} className="btn btn-ghost">
                <ArrowLeftIcon className="h-5 w-5" />
                Back to Notes
              </Link> 
              <button onClick={handleDelete} className="btn btn-error btn-outline">
                <Trash2Icon  className="h-5 w-5" />
                Delete Note
              </button>
            </div>

            <div className="card bg-base-100">
              <div className="card-body">
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <textarea 
                    placeholder="Title"
                    className="textarea textarea-bordered"
                    value={note.title}
                    onChange={(e) => setNote({...note, title: e.target.value})} 
                  ></textarea>
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Content</span>
                  </label>
                  <textarea 
                    placeholder="Write your description..."
                    className="textarea textarea-bordered h-32"
                    value={note.content}
                    onChange={(e) => setNote({...note, content: e.target.value})} 
                  ></textarea>
                </div>
                
                <div className="card-actions justify-end">
                  <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                    {saving ? "saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NoteDetail
