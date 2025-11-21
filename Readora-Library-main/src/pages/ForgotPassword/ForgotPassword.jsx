import { useEffect,useState } from "react";
import "./forgot-password.css";
import { onAuthStateChanged, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../firebase-config';

function ForgotPassword({})
{

    const [email, setEmail] = useState("");
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    function handleForgotPass(){
        if(!email){
            setError("Enter your email");
        }

        
           sendPasswordResetEmail(auth,email)
            .then(() => { 
                setSuccess(true);
                setError("");
            })
            .catch((error)=>{
                setError(error.message);
            });
    }

    return(
    <>
    {success?(<p>Email sent!</p>)
    :
    (
        <>
            <div className="forgot-pass-body">
            <div className="forgot-pass-container">
                <div className="forgot-label-container">        
                    <h1 className="forgot-label">Forgot Password</h1>
                </div>
                <div className="forgot-form">
                    <input type="text" placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)}></input>
                <button onClick={handleForgotPass}>Submit</button>
                </div>
            </div>
            <div className="readora-side-content">
                <h1>Welcome to <br/> Readora!</h1>
            </div>
            </div>
        </>
    )
    }
    </>)
}

export default ForgotPassword;