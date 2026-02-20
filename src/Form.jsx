import {useState} from "react" ;
export default function Form(){

    //let [fullName , setFullName] = useState("");

    // let handleNameChange= (event) => {
    //     console.log(event.target.value);
    //     event.preventDefault();
    //     setFullName(event.target.value);

    // }

    let [formData , setFormData] = useState({
        fullName :"",
        userName :"",
        password : "",
    });

    let handleInputChange  = (event) =>{
        //console.log(event.target.value);
        // let FieldName = event.target.name;
        // let newValue = event.target.value;

        // setFormData((currData) => {
        //     currData[FieldName] = newValue ; 
        //     return {...currData};
        // });

        setFormData((currData) => {
            return {...currData , [event.target.name] : event.target.value};
        });
        
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName :"",
            userName : "",
            password :"",
        });
    }

    return(
        <>
        <form onSubmit={handleSubmit}>
         <label htmlFor="fullName">FullName</label> &nbsp;&nbsp;&nbsp;
         <input placeholder="Enter Full Name" type="text" value={formData.fullName} onChange={handleInputChange} id="FullName" name="fullName"/> &nbsp;&nbsp;&nbsp;
         

         <label htmlFor="userName">UserName</label> &nbsp;&nbsp;&nbsp;
         <input placeholder="Enter User Name" type="text" value={formData.userName} onChange={handleInputChange} id="userName" name="userName"/> &nbsp;&nbsp;&nbsp;

         <label htmlFor="password">Password</label> &nbsp;&nbsp;&nbsp;
         <input placeholder="Enter Password" type="password" value={formData.password} onChange={handleInputChange} id="password" name="password"/> &nbsp;&nbsp;&nbsp;
         <br></br>
         <button>Submit</button>
        </form>        
        </>
    );
}