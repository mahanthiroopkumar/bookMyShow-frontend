import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const UpdateTheater=()=>{

    const {theaterid} =useParams();
    const [theater,setTheater]= useState({
        theatername:"",
        place:"",
        address:"",
        auditoriums:[]
    })
    const [auditorium,setAuditorium]=useState({
        auditoriumname:"",
        seatcapacity:""
    });
    //const [auditoriums,setAuditoriums]=useState([]);
    const [error,setError]=useState("");

    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const response=await axios.get(`http://localhost:8088/MOVIESERVICE/Theater/findByTheaterId/${theaterid}`,{
                    withCredentials:true
                });
                console.log(response.data.theater)
                setTheater(response.data.theater);
            }catch(error){
                console.log(error);
            }
        }
        fetchData();
    },[theaterid])

    const handleChangeAuditorium=(e)=>{
        setAuditorium((prevsData)=>({
            ...prevsData,[e.target.name]:e.target.value
        }))
    }

    const handleAddAuditorium=()=>{
        const name=auditorium.auditoriumname.trim();
        const capacity=auditorium.seatcapacity.trim();
        if(!name || !capacity || capacity<=0){
            setError("Enter the Auditorium details and seatcapacity must be greater than 0")
            return ;
        }
        setTheater((prevsData)=>({
            ...prevsData,
            auditoriums:[...prevsData.auditoriums,{auditoriumname:name,seatcapacity:capacity}]
        }))
        setError("");
        setAuditorium({
            auditoriumname:"",
            seatcapacity:""
        })
        //console.log(auditoriums);
    }

    const removeAuditorium=(index)=>{
        setTheater((prevsData)=>({
            ...prevsData,
            auditoriums:prevsData.auditoriums.filter((_,idx)=>idx !==index)
    }))
        setError("");
    }

    const handleChange=(e)=>{
        setTheater((prevsData)=>({
            ...prevsData,[e.target.name]:e.target.value
        }))
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        const toggleWindow=window.confirm("You want Update Theater")
        if(toggleWindow){
        try{
            // const payload={
            //     ...theater,
            //     auditoriums
            // }
            const response=await axios.post("http://localhost:8088/MOVIESERVICE/Theater/addTheaterDetails",theater);
        console.log(response.data);
        }
        catch(error){
            console.log(error);
        }
    }
    }
    return (
        <div>
            <form onSubmit={handleSubmit} method="post">
                <input type="text" name="theatername" onChange={handleChange} value={theater.theatername} placeholder="enter the theater name" required/><br/>
                <h4>please add the auditoriums</h4>
                {
                    theater.auditoriums.map((auditorium,index)=>(
                        <div key={index} style={{ border: "1px solid #ccc", padding: "10px", display: "inline-block" }}>
                            <p>{auditorium.auditoriumname}</p>
                            <p>{auditorium.seatcapacity}</p>
                            <button onClick={()=>removeAuditorium(index)}>Remove</button>
                        </div>
                    ))
                }
                <div>
                    <input type="text" name="auditoriumname" value={auditorium.auditoriumname} onChange={handleChangeAuditorium} placeholder="enter the auditorium name" />
                    <input type="text" name="seatcapacity" value={auditorium.seatcapacity} onChange={handleChangeAuditorium} placeholder="enter the number of seats" />
                    <button type="button" onClick={()=>handleAddAuditorium()}>Add</button><br/>
                    {error}
                </div><br/>
                <input type="text" name="place" onChange={handleChange} value={theater.place} placeholder="enter the city name" required/><br/>
                <input type="text" name="address" onChange={handleChange} value={theater.address} placeholder="enter the full address" required/><br/>
                <button type="submit">Update</button>
            </form>
        </div>
    )
}

export default UpdateTheater;