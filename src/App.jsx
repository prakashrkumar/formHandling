import React, { useState } from 'react'
import './App.css'

const App = () => {
  const[data,setData]=useState({
    name:"",
    email:"",
    password:"",
    gender:"",
    country:"",
    text:"",
    agree:false,
  })

   const handlerSubmit=(e)=>{
            e.preventDefault();
            console.log(data)
            
    
        }

        const handleChange=(e)=>{
            const{name,type,value,checked}=e.target;
            setData((prev=>({
                ...prev,
                [name]:type==="checkbox" ? checked:value,
            })))
          }
  return (
    <div className="app-page">
      <form className="form-container" onSubmit={handlerSubmit} >
       <label htmlFor='name'>Enter your name:</label>
      <input 
      type="text"
       name="name" 
       id="name"
       placeholder="Enter your name"
        value={data.name}
        onChange={handleChange}
       /><br/>
       <label htmlFor='email'>Enter your email:</label>
      <input 
      type="text"
       name="email" 
       id="email"
       placeholder="Enter your email"
        value={data.email}
        onChange={handleChange}
       /><br/>
        <label htmlFor='password'>Enter your password:</label>
      <input 
      type="password"
       name="password" 
       id="password"
       placeholder="Enter your password"
        value={data.password}
         onChange={handleChange}
       /><br/>
        <div className="form-field">
          <span>Select Gender:</span>
          <label>
            <input 
            type="radio" 
            name="gender" 
            value="Male"
            checked={data.gender==="Male"}
           onChange={handleChange}
            
            />
            Male
          </label>
          <label>
            <input 
            type="radio" 
            name="gender" 
            value="Female" 
            checked={data.gender==="Female"}
           onChange={handleChange}
            
            />
            Female
          </label>
        </div>
        <br/>

       <label>
        Country:
            <select name="country" value={data.country}  onChange={handleChange}>
                <option value="" disabled>Select your country</option>
                <option value="India">India</option>
                <option value="Brazil">Brazil</option>
                <option value="US">Us</option>
                <option value="Russia">Russia</option>


            </select>
       </label>
       <br/> 

       <div className="form-field">
         <label htmlFor="text">Write the suggestions:</label>
         <textarea
           id="text"
           name="text"
           value={data.text}
           placeholder="Enter your text"
           onChange={handleChange}
         ></textarea>
       </div>
       <label>
            <input 
            type="checkbox"
             name="agree"
             checked={data.agree}
             onChange={handleChange}
             />
            I agree to term and conditions
        </label>
        <br/>
     

      
    


      

      

      

       
      
      <button type="submit">Submit</button>

      </form>
    </div>
  )
        
      
}
export default App

