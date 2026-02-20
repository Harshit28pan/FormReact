import { useState } from "react";
export default function CommentsForm(){

    let [formData , setFormData] = useState({
        userName :"",
        Remarks : "",
        Ratings : "5",
    });


    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({
            userName :"",
            Remarks : "",
            Ratings :"",
        });
    }

    let handleInputChange = (event) => {
        setFormData((currData) => {
            return {...currData , [event.target.name] : event.target.value} ; 
        });
    }

    return(
        <div>
        <h2>Comments Form</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor="userName">UserName</label> &nbsp;&nbsp;
            <input type="text" placeholder="Enter UserName" name="userName" id="userName" value={formData.userName} onChange={handleInputChange}/>
            <br></br><br></br>
            <label htmlFor="Remarks">Remarks</label> &nbsp;&nbsp;
            <textarea  type="text" id="Remarks" value={formData.Remarks} name="Remarks" onChange={handleInputChange}>Remarks</textarea>
            <br></br><br></br>
            <label htmlFor="Ratings">Ratings</label> &nbsp;&nbsp;
            <input type="number" placeholder="Enter Ratings" id="Ratings" min={1} max={5} name="Ratings" value={formData.Ratings} onChange={handleInputChange}/>
            <br></br><br></br>
            <button>Add a Comment</button>

        </form>
        </div>
    );
}