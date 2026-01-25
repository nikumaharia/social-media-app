import { useState } from "react"
import {useNavigate} from "react-router-dom";
import axios from "axios";
export default function Login(){
    const [email , setEmail] = useState("");
    const [password,setPassword] = useState("");

    const navigate =useNavigate();

    async function handleLogin() {
        try{const res = await axios.post("http://localhost:5001/user/login",{
            email,
            password
            });
            const token = res.data.token;
            if(!token){
                alert(res.data.message || "Login failed");
                return;
            }
            localStorage.setItem("token",token);
             alert("Login Successful ✅");
             navigate("/feed");
        }
        catch(e){
            alert("Login Failed")
            console.log(e);
        }

    }
   return(
    <div>
        Login
        <input type = "email" 
            placeholder="email" 
            onChange={(e)=>setEmail(e.target.value)}
        />
        <input type = "password" 
            placeholder="password" 
            onChange={(e)=>setPassword(e.target.value)}
        />
        <button onClick = {handleLogin}>Login</button>
    </div>
   )
}