import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AllMovies=()=>{
    const [movies,setMovies]=useState([]);
    const navigate=useNavigate();
    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const response= await axios.get("http://localhost:8088/MOVIESERVICE/Movie/allMovies");
                setMovies(response.data.all);
            }catch(error){
                console.log(error);
            }
        }
        fetchData();
    },[])

    const handleUpdate=(e,movieid)=>{
        e.preventDefault();
        const toggleWindow=window.confirm("you want to update Movie");
        if(toggleWindow){
            navigate(`/admin/updateMovie/${movieid}`);
        }
    }

    const handleDelete=async(e,movieid)=>{
        e.preventDefault();
        const toggleWindow=window.confirm("Do you want to Delete Movie");
        if(toggleWindow){
            try{
                const response= await axios.delete(`http://localhost:8088/MOVIESERVICE/Movie/deleteByMovieId/${movieid}`);
                console.log(response.data);
            }
            catch(error){
                console.log(error);
            }
        }
    }

    return (
        <div>
            <table border={2} cellPadding={10} cellSpacing={0}>
                <thead>
                    <tr>
                    <th>Movie name</th>
                    <th>Movie description</th>
                    <th>Movie cast</th>
                    </tr>
                </thead>
                <tbody>
                    {movies.map((movie)=>(
                        <tr key={movie.movieid}>
                            <td>{movie.moviename}</td>
                            <td>{movie.moviedescription}</td>
                            <td>{movie.moviecast}</td>
                            <td>
                                <form onSubmit={(e)=>handleUpdate(e,movie.movieid)} method="post">
                                    <button type="submit">Update</button>
                                </form>
                            </td>
                            <td>
                                <form onSubmit={(e)=>handleDelete(e,movie.movieid)} method="delete">
                                    <button type="submit">Delete</button>
                                </form>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AllMovies;