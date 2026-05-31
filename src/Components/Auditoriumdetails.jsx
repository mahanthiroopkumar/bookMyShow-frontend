import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Auditoriumdetails=()=>{
    const {showid}= useParams();
    const [show,setShow]=useState({
        movie: {
            moviename:""
        },
        theater:{
            theatername:""
        },
        auditorium:{
            auditoriumname:"",
            seatcapacity:""
        },
        showdate:"",
        showtime:"",
    });

    useEffect(()=>{
        const fetchData=async()=>{
            try{
            const response= await axios.get(`http://localhost:8088/MOVIESERVICE/Showdetails/findById/${showid}`);
            console.log(response.data.show);
            setShow(response.data.show);
            }catch(error){
                console.log(error);
            }
        }
        fetchData();
    },[])
    return( 
        <div>
            <h5>{show.movie.moviename}</h5>
            <h5>{show.theater.theatername+" | "+show.showdate+" | "+show.showtime}</h5>
            <h5>{show.auditorium.auditoriumname}</h5>
            <>
            {
                Array.from({ length: show.auditorium.seatcapacity }, (_, i) => (
                    <input key={i + 1} type="checkbox" disabled={false} value={i+1}></input>
                ))
            }
            </>

        </div>
    )
}

export default Auditoriumdetails;