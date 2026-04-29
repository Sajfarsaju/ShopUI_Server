// import notes from "../models/notesModel.js"


let notes = [
    {
        "id": 1,
        "title": "Meeting Notes",
        "content": "Discuss project roadmap",
        "favorite": false
    },
    {
        "id": 2,
        "title": "Shopping List",
        "content": "Milk, Eggs, Bread, Coffee",
        "favorite": true
    },
    {
        "id": 3,
        "title": "Shopping List Second",
        "content": "Milk, Eggs, Bread, Coffee",
        "favorite": true
    },
    {
        "id": 4,
        "title": "Shopping List Third",
        "content": "Milk, Eggs, Bread, Coffee",
        "favorite": true
    }

]

const getAllNotes = (req,res) =>{
    console.log("req reached..");
    res.status(200).json({data:notes , success : true})
}

const addNote = (req,res)=>{
    // console.log(req.body);

    const newNote = {
        id: notes.length + 1,
        title: req.body.title,
        content : req.body.content,
        favorite : false
    }
    console.log("New note:",newNote);
    

    notes.push(newNote)
    console.log("Added Successfully, All notes:", notes);
    
    res.status(201).json({newNote: newNote, success: true })
}

const updateNote = (req,res) =>{
    console.log("req reached");
    console.log(req.body);
    console.log("Id to update Note:",req.params);

    const noteId = Number(req.params.noteId)

    const noteToUpdate = notes.find( (note) => note.id === noteId ) 
    console.log("Note to Update: ", noteToUpdate, "......");
    
    if(!noteToUpdate){
        return res.status(404).json({message:"Note not found"})
    }
    
    if(req.body.title !== undefined){
        noteToUpdate.title = req.body.title
    }

    if(req.body.content !== undefined){
        noteToUpdate.content = req.body.content
    }

    console.log("Updated Successfully:", noteToUpdate);
    
    res.status(200).json(noteToUpdate)
}


const deleteNote = (req,res)=> {
    console.log("Req reached");
    console.log(req.params);
    
    const noteId = Number(req.params.noteId)
    console.log("Note id", noteId);
    
    if(!noteId){
        console.log("Invalid note id");
        
        res.status(404).json({message:"Invalid Request"})
        return
    }
    notes = notes.filter((note) => note.id !== noteId)
    console.log("Deleted:",notes);
    res.status(200).json({data:notes, success:true})
}

const searchNote =(req,res) =>{
    console.log("queries:",req.query);
    
    const {srchQry} = req.query

    const filtered = notes.filter((note) => {
        return note.title.toLocaleLowerCase().includes(srchQry)
    })
    console.log("filtered:",filtered);
    res.status(200).json({data:filtered, success:true})
}

export {
    getAllNotes,
    addNote,
    updateNote,
    deleteNote,
    searchNote
}