import "./profile-card.css"

import { useNavigate } from 'react-router'
function ProfileCard({ imageURL, email, firstName, lastName, handleLogout, deleteUser }) {


  const navigate = useNavigate();

  return (<>
  <div className="profile-page">
  <div className="profile-card-center">
  <button className="logout-button" onClick={handleLogout}><i class="fa-solid fa-door-open"></i>Logout</button>
    <div className="profile-card">
      <span>Profile</span>
      <div className="profile-container">
        
        <div className="profile-group">
          
          <div className="profile-pic">
            < img src={imageURL} alt="loading" />
          </div>

          <div className="profile-info">
            <h1>Librarian Name</h1>
            <p>{firstName}{" "}{lastName}</p>
            <h1>Username</h1>
            <p>{firstName}-{lastName}</p>
            <h1>Email Address</h1>
            <p>{email}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
      <div className="btn-profile">
        <button className="delete-button" onClick={deleteUser} id="delete-button" >Delete Profile</button>
        <button className="update-button" onClick={() => navigate('/editprofile')}>Update Profile</button>
      </div>
  </div>
  </>)

} export default ProfileCard;