import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Showdetails=()=>{

    const [movies,setMovies]=useState([]);
    const [theaters,setTheaters]=useState([]);
    const [auditoriums,setAuditoriums]= useState([]);
    const [show,setShow]=useState({
	        movieid: "",
            theaterid: "",
            auditoriumid:"",
	        showdate: "",
	        showtime: "",
	        ticketprice: ""
    });
    const [toggle,setToggle]=useState(false);
    const navigate= useNavigate();
    useEffect(()=>{
        const fetchData=async()=>{
           try{
            const movieResponse=await axios.get("http://localhost:8088/MOVIESERVICE/Movie/allMovies");
            setMovies(movieResponse.data.all);
            const theaterResponse=await axios.get("http://localhost:8088/MOVIESERVICE/Theater/allTheaters");
            setTheaters(theaterResponse.data.theaters);
           }catch(error){
            console.log(error);
           }
        }
        fetchData();
    },[])

    const handleChange=(e)=>{
        setShow((prevsData)=>({
            ...prevsData,[e.target.name]:e.target.value
        }))
        if(e.target.name==="theaterid"){
            setToggle(true);
            const selectedId= e.target.value;
            const selectedTheater=findByTheaterId(theaters,selectedId);
            setAuditoriums(selectedTheater.auditoriums);
        }
    }

    const findByTheaterId=(theaters,id)=>theaters.find((theater)=>theater.theaterid===Number(id)) ?? null;

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const response=await axios.post("http://localhost:8088/MOVIESERVICE/Showdetails/addShow",show);
            console.log(response.data);
            alert("show Created Succussfully");
           navigate("/admin");
        }catch(error){
            console.log(error);
            alert(error.response.data.errorMessage);
        }
    }
    return(
        <div>
            <form onSubmit={handleSubmit} method="post">
                <select name="movieid" value={show.movieid} onChange={handleChange} required>
                    <option value="" disabled>please select the movie</option>
                    {    
                        movies.map((movie)=>(
                            <option key={movie.movieid} value={movie.movieid}>{movie.moviename}</option>
                        ))
                    }
                </select><br/>
                <select name="theaterid" value={show.theaterid} onChange={handleChange} required>
                <option value="" disabled>please select the theater</option>
                    {
                        theaters.map((theater)=>(
                            <option key={theater.theaterid} value={theater.theaterid}>{theater.theatername}</option>
                        ))
                    }
                </select>
                {toggle &&
                <select name="auditoriumid" value={show.auditoriumid} onChange={handleChange} required>
                    <option value="" disabled>please select auditorium </option>
                    {
                        auditoriums.map((auditorium)=>(
                            <option key={auditorium.auditoriumid} value={auditorium.auditoriumid}>{auditorium.auditoriumname}</option>
                        ))
                    }
                </select>
                }<br/>
                <input type="date" name="showdate" onChange={handleChange} placeholder="please enter the date" required/>
                <input type="time" name="showtime" onChange={handleChange} placeholder="plaase enter the time" required/><br/>
                <input type="number" name="ticketprice" onChange={handleChange} placeholder="please enter the price" required/><br/>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Showdetails;
