const Note=require('../models/notesModels.js');

// Create a new note

const createNote=async(req,res)=>{
    try {
        if(!req.body.text){
            return  res.status(400).json({message:"Please add a text field"});
        }
        const note=await Note.create({
            user:req.user.id,
            text:req.body.text
        });
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({message:"Server Error"});
    }
};


// Get all notes
const getNotes=async(req,res)=>{
    try {
      if(!req.user){
        return res.status(401).json({message:"Unauthorized"});
      }
        const notes=await Note.find({user:req.user.id,}).sort({createdAt:-1});
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({message:"Server Error"});
    }
};

// 📌 PUT update note
const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { text },
      { new: true }
    );
    if (!updatedNote)
      return res.status(404).json({ message: "Note not found" });
    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: "Error updating note", error: error.message });
  }
};

// 📌 DELETE note
const deleteNote = async (req, res) => {
  try {
    if(!req.user){
      return res.status(401).json({message:"Unauthorized"});
    }
    const { id } = req.params;
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote)
      return res.status(404).json({ message: "Note not found" });
    res.json({ message: "🗑️ Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting note", error: error.message });
  }
};

    


module.exports={createNote,getNotes,updateNote,deleteNote};


