import axios from "axios";
import {useState} from "react";

export default function CreatePost(){
    const [img , setImg] = useState("");
    const [caption , setCaption] = useState("");
    async function handlePost(){
        try{const token = localStorage.getItem("token");
        const res = await axios.post( "http://localhost:5001/post/create",
            {img,caption},
            {
               headers: { authorization: token }
            }
        );
        alert(res.data.message);
        setImg("");
        setCaption("");}
        catch(e){
            alert("Post creation failed");
            console.log(e);
        }
        
    }
    return (
        <div>
            <h2>Create Post</h2>
            <input type="text" 
                placeholder="Image URL" 
                value = {img} 
                onChange={(e)=>setImg(e.target.value)}
            />
             <input type="text" 
                placeholder="caption" 
                value = {caption} 
                onChange={(e)=>setCaption(e.target.value)}
            />
            <button onClick = {handlePost}>Create Post</button>
        </div>
    );


}