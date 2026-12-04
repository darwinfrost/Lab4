import useAuth from "../hooks/useAuth"
export default function PrivatePage(){
    const {currentUser, handleLogout}=useAuth();
    return <div>
        <h2>This is a private page</h2>
        <p>Welcome {currentUser?.username}!</p>
        <br/>
        <button onClick={()=> handleLogout()}>Logout</button>
    </div>
}