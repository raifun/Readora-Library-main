import { useState } from 'react';
import './register.css';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../../firebase-config';
import { ref, set } from 'firebase/database';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const navigate = useNavigate();

  const validateEmail = (val) => {
    if (!val.includes('@') || !val.endsWith('.com')) {
      return "Email must contain '@' and end with '.com'";
    }
    return "";
  };

  const validatePassword = (val) => {
    let error = "";
    if (val.length < 6) error = "Must be at least 6 characters";
    else if (!/[A-Z]/.test(val)) error = "Must contain at least 1 Capital Letter";
    else if (!/[0-9]/.test(val)) error = "Must contain at least 1 Number";
    else if (!/[.!@#$%^&*]/.test(val)) error = "Must contain 1 Special Character (.!@#$%)";
    return error;
  };

  function addUser() {
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    setEmailError(emailErr);
    setPasswordError(passErr);

    if (emailErr || passErr) {
      return; 
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const uid = userCredential.user.uid;
        let user = {
          uid,
          fullName: { firstName, lastName },
          emailAddress: email,
          imageURL,
        };
        return set(ref(db, 'users/' + uid), user);
      })
      .then(() => {
        toast.success('New Admin Created!', { autoClose: 1000 });
        setTimeout(() => navigate('/homepage'), 500);
      })
      .catch((error) => alert(error.message));
  }

  return (
    <div className="page-wrapper">
      <div className="register-card">
        
        <div className="left-side">
          <div className="bg-layer" />
          <div className="left-content">
            <h1 className="welcome-text">Welcome to <br/> Readora</h1>
            <p className="already-text">Already Registered?</p>
            <button className="login-btn-dark" onClick={() => navigate('/login')}>
              Login Here
            </button>
          </div>
        </div>

        <div className="right-side">
          <h2 className="register-header">Register</h2>
          
          <div className="input-group">
            <input type="text" placeholder="First Name" onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="input-group">
            <input type="text" placeholder="Last Name" onChange={(e) => setLastName(e.target.value)} />
          </div>

          <div className="input-group">
            <input 
              type="email" 
              placeholder="Email Address" 
              onChange={(e) => {
                setEmail(e.target.value);
                if(emailError) setEmailError(validateEmail(e.target.value));
              }}
              className={emailError ? 'input-error' : ''}
            />
            {emailError && <span className="error-msg">{emailError}</span>}
          </div>

          <div className="input-group">
            <input 
              type="password" 
              placeholder="Password" 
              onChange={(e) => {
                setPassword(e.target.value);
                if(passwordError) setPasswordError(validatePassword(e.target.value));
              }} 
              className={passwordError ? 'input-error' : ''}
            />
            {passwordError && <span className="error-msg">{passwordError}</span>}
          </div>

          <div className="input-group">
            <input type="text" placeholder="Profile Image URL" onChange={(e) => setImageURL(e.target.value)} />
          </div>

          <button className="register-btn" onClick={addUser}>
            Register
          </button>
          
          <p className="terms">Terms and Services</p>
        </div>

      </div>
    </div>
  );
}