import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AllShowdetails=()=>{
    const [shows,setShows]=useState([]);
    const navigate= useNavigate();

    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const response=await axios.get("http://localhost:8088/MOVIESERVICE/Showdetails/allShows");
                console.log(response.data.shows);
            setShows(response.data.shows);
            }catch(error){
                console.log(error)
            }
        }
        fetchData();
    },[])

    const handleSubmit=(e,showid)=>{
        e.preventDefault();
        navigate(`/Auditoriumdetails/${showid}`);
    }

    return (
        <div>
            <table border={2} cellPadding={10} cellSpacing={0}>
                <thead>
                    <tr>
                    <th>Movie Name</th>
                    <th>Theater Name</th>
                    <th>Address</th>
                    <th>Show data & Time</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        shows.map((show)=>(
                            <tr key={show.showid}>
                                <td>{show.movie.moviename}</td>
                                <td>{show.theater.theatername}</td>
                                <td>{show.theater.address}</td>
                                <td>{show.showdate+ " & "+ show.showtime}</td>
                                <td>
                                    <form onSubmit={(e)=>handleSubmit(e,show.showid)}>
                                        <button type="submit">ShowDetails</button>
                                    </form>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default AllShowdetails;