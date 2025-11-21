import './login.css';
import {signInWithEmailAndPassword} from 'firebase/auth';
import { auth } from '../../firebase-config';
import {useState} from 'react';
import { NavLink } from 'react-router';
import LoginForm from '../../components/LoginForm/LoginForm';
function Login() {

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    

    function handleLogin(e) {
        signInWithEmailAndPassword(auth,email,password).then(()=>{
        

        }).catch((error)=>{
            alert(error.message + " or account does not exist");
            
        })
    }
    

    function backtoRegister(){
        window.location.href = '/register';
    }
    return (<>

    <LoginForm
    email={email} password={password} setEmail={setEmail} setPassword={setPassword}
    handleLogin={handleLogin} backtoRegister={backtoRegister}
     />
    </>)
}
export default Login;