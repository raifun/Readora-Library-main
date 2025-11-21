import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import BookList from './pages/BookList/BookList'
import BookView from './pages/BookView/BookView'
import CreateBook from './pages/CreateBook/CreateBook'
import Profile from './pages/Profile/Profile'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase-config'
import { useEffect, useState } from 'react'
import UpdateBook from './pages/UpdateBook/UpdateBook'
import ForgotPassword from './pages/ForgotPassword/ForgotPassword'
import AboutUs from './pages/AboutUs/AboutUs'
import EditProfile from './pages/EditProfile/EditProfile'
import { ToastContainer } from 'react-toastify';
import NavBar from './components/NavBar/NavBar'
import Homepage from './pages/Homepage/Homepage'


function App() {

  const [user, setUser] = useState();

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) setUser(user);
      else setUser(null); 
    }) 
  }, [])

  return (
    <>
      <BrowserRouter>
        <div className="app-container">
          {user && <NavBar className="sidebar" />}
          <div className="main-content">
            <Routes>
              {!user ?
                <>{/*PUBLIC ROUTE*/}
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/aboutUs" element={<AboutUs />} />
                  <Route path="/forgotpassword" element={<ForgotPassword />} />
                  <Route path="*" element={<Navigate to="/login" />} />
                </>
                :
                <>{/*PRIVATE ROUTE*/}
                  <Route path="/" element={<Homepage/>} />
                  <Route path="/homepage" element={<Homepage />} />
                  <Route path="/bookList" element={<BookList />} />
                  <Route path="/createBook" element={<CreateBook />} />
                  <Route path="/updateBook/:id" element={<UpdateBook />} />
                  <Route path="/bookView/:id" element={<BookView />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="editprofile" element={<EditProfile />} />
                  <Route path="/aboutUs" element={<AboutUs />} />
                  <Route path="*" element={<Navigate to="/homepage" />} />
                </>
              }
            </Routes>
          </div>
        </div>

        <ToastContainer position="top-center" />
      </BrowserRouter>
    </>
  )
}

export default App;
