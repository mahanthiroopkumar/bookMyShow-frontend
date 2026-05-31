import React, { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const AllTheaters=()=>{

    const [theaters,setTheaters]=useState([]);
    const navigate=useNavigate();

    useEffect(()=>{
        const fetchData=async()=>{
           try{
            const theaterResponse=await axios.get("http://localhost:8088/MOVIESERVICE/Theater/allTheaters");
            setTheaters(theaterResponse.data.theaters);
           }catch(error){
            console.log(error);
           }
        }
        fetchData();
    },[])

    const handleUpdate=(e,theaterid)=>{
        e.preventDefault();
        const toggleWindow=window.confirm("you want to update Theater");
        if(toggleWindow){
            navigate(`/admin/updateTheater/${theaterid}`);
        }
    }

    const handleDelete=async(e,theaterid)=>{
        e.preventDefault();
        const toggleWindow=window.confirm("Do you want to Delete Theater");
        if(toggleWindow){
            try{
                const response= await axios.delete(`http://localhost:8088/MOVIESERVICE/Theater/deleteByTheaterId/${theaterid}`);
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
                        <th>Theater Name</th>
                        <th>Theater place</th>
                        <th>Theater address</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        theaters.map((theater)=>(
                            <tr key={theater.theaterid}>
                                <td>{theater.theatername}</td>
                                <td>{theater.place}</td>
                                <td>{theater.address}</td>
                                <td>
                                <form onSubmit={(e)=>handleUpdate(e,theater.theaterid)} method="post">
                                    <button type="submit">Update</button>
                                </form>
                            </td>
                            <td>
                                <form onSubmit={(e)=>handleDelete(e,theater.theaterid)} method="delete">
                                    <button type="submit">Delete</button>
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

export default AllTheaters;