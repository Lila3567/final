import { useState,useEffect } from "react";
const API_KEY = "c8b5be66993786e741ad457b0f4d41a4";
export const useFetch = (adresse_api,method="GET")=>{
    
    const [data,setData] = useState("")
    const [loading,setLoading] = useState(true)

    const fetchData = async()=>{
        try{
            console.log(API_KEY)
            const response = await fetch(adresse_api,{
            method:method,
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${API_KEY}`
            }
            })
        console.log(response)
        const data = await response.json()
        console.log(data)
        setData(data)
        }
        catch(err){
            console.error("Erreur fetch: ",err)
        }
        finally{
            setLoading(false)
        }
        
    }
    useEffect(()=>{
        fetchData()
    },[adresse_api])
    return {data,loading}
}