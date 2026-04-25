import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
    try{
        const notes = await Note.find({ user: req.user.id }).sort({createdAt:-1});
        res.status(200).json(notes);
    } catch(err){
        res.status(500).json({message:"Something went wrong"});        
        console.error("Failed getting all notes ", err);
    }
}

export async function getNoteByID(req, res) {
    try {
        const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
        if(!note) return res.status(404).json({message: "Note not found"})
        res.status(200).json(note);
    } catch (err) {
        res.status(500).json({message:"Something went wrong"});        
        console.error("Failed to get note ", err);
    }
}

export async function createNote(req,res) {
    try{
        const {title, content} = req.body;
        if(!title?.trim() || !content?.trim()) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const newNote = new Note({ user: req.user.id, title:title, content:content});
        await newNote.save();
        res.status(201).json(newNote);
    } catch(err){
        console.error("error in adding new note", err);
        res.status(500).json({message:"Something went wrong"});
    }
}

export async function updateNote(req, res) {
    try {
        const {title, content} = req.body;
        if(!title?.trim() || !content?.trim()) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const updatedNote = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            {title, content},
            {new : true}
        );

        if(!updatedNote) return res.status(404).json({message:"Note not found"});
        res.status(200).json(updatedNote);
    } catch (error) {
        console.error("Failed updating a note", error);
        res.status(500).json({message:"Something went wrong"});
    }
}

export async  function deleteNote(req, res) {
    try {
        const deletedNote = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });
        if(!deletedNote) return res.status(404).json({message: "Note not found"});
        res.status(200).json({message:"Note deleted successfully"});  
    } catch (error) {
        console.error("something went wrong",error);
        res.status(500).json({message:"Something went wrong"});
    }
}
