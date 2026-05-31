import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateMovie=()=>{
  
    const {movieid}=useParams();
    const [movie,setMovie]=useState({
        moviename: "",
        moviedescription:"",
        moviecast:""
    });
    const navigate=useNavigate();
    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const response=await axios.get(`http://localhost:8088/MOVIESERVICE/Movie/findByMovieId/${movieid}`,{
                    withCredentials:true
                });
                console.log(response.data.movie)
                setMovie(response.data.movie);
            }catch(error){
                console.log(error);
            }
        }
        fetchData();
    },[movieid])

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

    return (
        <div>
            <form onSubmit={handleSubmit} method="post">
                <input type="text" name="moviename" value={movie.moviename} onChange={handleChange} placeholder="enter the movie name" required/><br/>
                <input type="text" name="moviedescription" value={movie.moviedescription} onChange={handleChange} placeholder="enter the description" required/><br/>
                <input type="text" name="moviecast" value={movie.moviecast} onChange={handleChange} placeholder="enter the cast details" required/><br/>
                <button type="submit">Update</button>
            </form>
        </div>
    )
}

export default UpdateMovie;