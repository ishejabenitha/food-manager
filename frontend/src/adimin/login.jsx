import React from "react";
import { useState } from "react";
function Login(){
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();

        
    }
    return (
        <form onSubmit={handleSubmit} className="rounded-xl bg-gray-500 p-2 m-2xl w-60 mx-auto mt-12">
            <h1 className="underline bold">Manager Login</h1>
            <label className="p-3 mb-5">Username:</label><br/>
            <input className="bg-gray-300 p-1 w-full rounded-xl "
                type="text"
                placeholder=" Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            /><br/><br/>
            <label className="p-3">password:</label><br/>
            <input className="bg-gray-300 p-1 w-full rounded-xl"
                type="password"
                placeholder=" Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            /><br/><br/>
            <button type="submit" className="bg-green-500 space-x-2 p-2 rounded-xl ">Login</button>
            <button type="submit" className="bg-blue-500 p-2 rounded-xl ml-7">create new</button>
        </form>
    );
}
export default Login;