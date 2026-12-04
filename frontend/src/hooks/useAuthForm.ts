import {useState} from "react"
import type {ChangeEvent} from "react"
import {useNavigate} from "react-router-dom"
import axios from "axios"
import Cookies from "js-cookie"
import type {AuthMode} from "../types/authTypes"

export default function useAuthForm(mode: AuthMode){
    const [formData, setFormData]= useState({
        username: "",
        password: "",
    });
    const[postResponse, setPostResponse]= useState<string>("");
    const [loading, setLoading]=useState<boolean>(false);
    const navigate = useNavigate()

    const handleOnChange = (e: ChangeEvent<HTMLInputElement>)=>{
        setFormData((prevData)=>({
            ...prevData, [e.target.name]: e.target.value,
        }))
    }
    const handleOnSubmit = async (e: ChangeEvent<HTMLFormElement>)=>{
        e.preventDefault()
        setLoading(true)
        setPostResponse("")
        try{
            const response = await axios.post(`http://localhost:3000/${mode}`, formData)
            setPostResponse(response.data.message)
            if(mode === "login"){
                if(response.data.token){
                    Cookies.set("jwt-authentication", response.data.token, {sameSite: "strict", expires: 1/24})
                         navigate("/private")
                }
                else{
                    setPostResponse("Authentication Token Not Found")
                }
           
            }else{
                
                setFormData({username: "", password: ""})
            }
        } catch(error){
            if(axios.isAxiosError<{message: string}>(error)){
                setPostResponse(error.response?.data.message ?? "Unable to Connect, please try again",)
            }
            else{
                setPostResponse("Something went wrong")
            }
        }
        finally{
            setLoading(false);
        }
    }

    return {formData, postResponse, loading, handleOnChange, handleOnSubmit};
}