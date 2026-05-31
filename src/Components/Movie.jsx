import React, { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
const Movie=()=>{
    const [movie,setMovie]= useState({
        moviename: "",
        moviedescription:"",
        moviecast:""
    });

    const navigate=useNavigate();
    const handleChange=(e)=>{
        setMovie((prevsData)=>({
            ...prevsData,[e.target.name]:e.target.value
        }))
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            console.log(movie);
            const response= await axios.post("http://localhost:8088/MOVIESERVICE/Movie/addMovie",movie);
            console.log(response.data);
            navigate("/admin")
        }
        catch(error){
            console.log(error);
        }
    }

    return(
        <div>
            <form onSubmit={handleSubmit} method="post">
                <input type="text" name="moviename" onChange={handleChange} placeholder="enter the movie name" required/><br/>
                <input type="text" name="moviedescription" onChange={handleChange} placeholder="enter the description" required/><br/>
                <input type="text" name="moviecast" onChange={handleChange} placeholder="enter the cast details" required/><br/>
                <button type="sumbit">Submit</button>
            </form>
        </div>
    )
}

export default Movie;