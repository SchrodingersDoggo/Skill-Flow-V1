import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import apiClient from "../api/axios";

export default function ProtectedRoute({children}){
    const [status, setStatus]= useState("loading");
    const location = useLocation();

    useEffect(()=>{
        let mounted=true;

        const check = async()=>{
            try{
                await apiClient.get("/auth/me");
                if(mounted) setStatus("authed")
            }catch(error){
                if(mounted) setStatus("notAuthed");
            }
        };
        check();
        return ()=>{
            mounted=false;
        };
    },[]);

    if(status==="loading") return <div>Loading...</div>

    if(status==="notAuthed"){
        return <Navigate to="/authenticate" replace state={{ from: location }}/>
    }

    return children;
}
