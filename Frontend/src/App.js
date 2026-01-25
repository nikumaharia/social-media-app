import { BrowserRouter,Routes,Route } from "react-router-dom";
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Feed from './pages/Feed.jsx';
import Profile from './pages/Profile.jsx';
import CreatePost from "./pages/CreatePost.jsx";

export default function  App(){
  return (<BrowserRouter>
  <Routes>
  <Route path = "/" element = {<Login/>}/>
  <Route path = "/signup" element = {<Signup/>}/>
  <Route path = "/feed" element = {<Feed/>}/>
  <Route path = "/profile/:id" element = {<Profile/>}/>
  <Route path = "/create" element = {<CreatePost/>}/>


  </Routes>
  </BrowserRouter>);
}