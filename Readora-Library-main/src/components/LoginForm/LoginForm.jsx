import { NavLink } from "react-router";

function LoginForm({email,setEmail,password,setPassword, handleLogin, backtoRegister}){


    return(
        <>
        <div className="login-side">
            <div className='login-body'>
                <div className="label-container">
                    <h1 className='login-label'>Login</h1>
                </div>
        
                <div className="login-form">
                < input type="text" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
                    <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value) }/>
                    <NavLink to="/forgotpassword" className="forgot-container">  <p className="forgot-text"> Forgot Password?</p> <p className="click-here-forgot">Click here</p></NavLink>

                    {email && password?
                    <button onClick={handleLogin}>Login</button>
                    :
                     <button id="login-disbtn" disabled>Login</button>}        
                    </div>
                </div>
                <div className="create-acc-side">
                    <div className="text-content">
                        <h1>Welcome to <br/> Readora</h1>
                        <p>Haven't registered yet?</p>
                        <button className="register-link" onClick={backtoRegister}>Create an account</button>
                    </div>

                </div>
        </div>
        </>
    )
}export default LoginForm;