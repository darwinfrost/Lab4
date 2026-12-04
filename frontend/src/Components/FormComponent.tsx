import {useNavigate} from "react-router-dom";
import type {FormComponentProps} from "../types/authTypes"
export default function FormComponent({
    formData,
    handleOnChange,
    handleOnSubmit,
    currentPage,
    nextPage,
    postResponse,
    loading,
}: FormComponentProps) {
    const navigate = useNavigate()
    return<div>
        <h2>{currentPage}</h2>
        <form onSubmit={handleOnSubmit}>
            <label htmlFor="username">Username: </label>
            <input type="text" name="username" id="username" value={formData.username} onChange={handleOnChange}/>
            <br/>
            <label htmlFor="password">Password: </label>
            <input type="password" name="password" id="password" value={formData.password} onChange={handleOnChange}/>
            <br/>
            <button disabled={loading}>
                {loading ? "Please Wait..." : "Submit"}
            </button>
        </form>
        <p>{postResponse}</p>
        <button onClick={() => navigate(`/${nextPage}`)}>
            {nextPage === "login" ? "Go to Login Page" : "Create a user on the register page"}
        </button>
    </div>
}
