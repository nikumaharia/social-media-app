import {useState} from "react";
import axios from "axios";

export default function Signup(){
    const [firstName,setFirstName] = useState("");
    const [lastName,setLastName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [username,setUsername] = useState("");

    async function handleSignup(){
        try{const res = await axios.post("http://localhost:5001/user/signup",{
            firstName,
            lastName,
            email,
            username,
            password
        });
        alert(res.data.message);}
        catch(e){
            alert("Signup Failed");
            console.log(e);
        }
    }
    return (
        <div>
             Signup
             <div>
                <input 
                    type = "text" 
                    placeholder="firstName"
                    onChange = {(e)=>setFirstName(e.target.value)}
                />
                <input 
                    type = "text" 
                    placeholder="lastName"
                    onChange = {(e)=>setLastName(e.target.value)}
                />
                <input 
                    type = "email" 
                    placeholder="email"
                    onChange = {(e)=>setEmail(e.target.value)}
                />
                <input 
                    type = "password" 
                    placeholder="password"
                    onChange = {(e)=>setPassword(e.target.value)}
                />
                <input 
                    type = "text" 
                    placeholder="username"
                    onChange = {(e)=>setUsername(e.target.value)}
                />
             </div>
             <button onClick = {handleSignup}>Create Account</button>
        </div>
    );
    
}