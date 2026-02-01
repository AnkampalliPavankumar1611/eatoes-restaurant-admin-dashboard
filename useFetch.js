import { useEffect,useState } from "react";
import api from "../api"
export const useFetch=(url)=>{
    const [date,setData]=useState([]);
    useEffect(()=>{
        api.get(url).then(res=>setData(res.data))
    },[url]);
    return data;
};