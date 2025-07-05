import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
    try{
        const notes = await Note.find().sort({createdAt:-1}); //newest first
        res.status(200).send(notes);
    } catch(err){
        res.status(501).json({message:"Something went wrong"});        
        console.error("Failed getting all notes ", err);
    }
}

export async function getNoteByID(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({message: "Note not found"})
        res.status(200).json(note);     //send the note to the client
    } catch (error) {
        res.status(501).json({message:"Something went wrong"});        
        console.error("Failed to get note ", err);
    }
}

export async function createNote(req,res) {
    try{
        const {title, content} = req.body;
        const newNote = new Note({title:title, content:content});
        await newNote.save();
        res.status(200).json({message: "Note add successfully"});
    } catch(err){
        console.error("error in adding new note", err);
        res.status(501).json({message:"Something went wrong"});
    }
}

export async function updateNote(req, res) {
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content},
            {new : true}
        );

        if(!updatedNote) return res.status(404).json({message:"Note not found"});
        res.status(200).json({message:"Note updated successfully."});
    } catch (error) {
        console.error("Failed updating a note");
        res.status(500).json({message:"something went wrong"});
    }
}

export async  function deleteNote(req, res) {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deletedNote) return res.status(404).json({message: "Note not found"});
        res.status(200).json({message:"Note deleted successfully"});  
    } catch (error) {
        console.error("something went wrong",error);
        res.status(500).json({message:"somethig went wrong"});
    }
}
