import React from "react";
import { Link } from "react-router-dom";

const AdminHomePage = ()=>{
    return(
        <div>
            <h3>welcome Admin Page</h3>
            <Link to={"/admin/addMovie"}>Add Movie</Link>
            <Link to={"/admin/addTheater"}>Add Theater</Link>
            <Link to={"/admin/addShow"}>Add Show</Link>
        </div>
    )
}
export default AdminHomePage;