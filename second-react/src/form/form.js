import react from 'react'
import {useState}from 'react'

const Form=()=>{
  const[user,setUser] =useState({
    name:"gihad",
    email:"gihad@gmail.com"

  })
  const[error,seterror]=useState({
    nameerror:null,
    emailerror:null
  })
  const handleChange=(ev)=>{
    const fieldname=ev.target.name;
    const fieldvalue=ev.target.value;
    if(fieldname=="name"){
        setUser({
         ...user,name:fieldvalue
        })
        let errors='';
        if(fieldvalue.length==0){
        errors='this field is required'
        }
        else if(fieldvalue.length>10){
            errors='the length must be less than 10'
        }
        seterror({
            ...error,nameerror:errors
        })
    }
     if(fieldname=="email"){
        setUser({
         ...user,email:fieldvalue
        })
        //the same to email if you you want validation
    }
  }
 return(
    <form>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">User Name</label>
        <input 
          type="text"        
          className={`form-control ${error.nameerror ? 'border-danger' : ''}`} 
          name="name" 
          value={user.name}
          onChange={handleChange} 
          placeholder="Enter your name" 
       
        />
         <small className="text-danger">{error.nameerror}</small>
        
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input 
          type="email" 
          className="form-control"
          name="email" 
          value={user.email}
          onChange={handleChange} 
          placeholder="Enter your email" 
          
        />
       
      </div>
    </form>
 )

 
}
export default Form