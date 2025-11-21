import { useNavigate } from "react-router";
import "./edit-profile-card.css"

function EditProfileCard({ imageURL, email, firstName, lastName, setEmail, setFirstName, setLastName, setImage, handleLogout, updateUserInfo, verifyFname, verifyLname, verifyEmail, verifyImage }) {
  const navigate = useNavigate();
  return (<>
    <div className="edit-profile-page">
      <div className="edit-profile-card-center">
        <button className="edit-logout-button" onClick={handleLogout}><i class="fa-solid fa-door-open"></i>Logout</button>
        <div className="edit-profile-card">
          <h2 className="label">Edit Profile</h2>
          <div className="edit-profile-container">
            <div className="edit-profile-group">
              <div className="edit-profile-pic">
                <img src={imageURL} alt="loading" />
              </div>
              <div className="edit-profile-info">
                <h1>First Name:</h1>
                <input type="text" value={firstName} onChange={(e) => { setFirstName(e.target.value); verifyFname(e) }} placeholder='First Name' />
                <p className='text-error' id="errFname"></p>
                <h1>Last Name:</h1>
                <input type="text" value={lastName} onChange={(e) => { setLastName(e.target.value); verifyLname(e) }} placeholder='Last Name' />
                <p className='text-error' id="errLname"></p>
                <h1>Email Address:</h1>
                <input type="text" value={email} onChange={(e) => { setEmail(e.target.value); verifyEmail(e) }} placeholder='Email' />
                <p className='text-error' id="errEmail"></p>
                <h1>Profile URL:</h1>
                <input type="text" placeholder="Profile Image URL" value={imageURL} onChange={(e) => { setImage(e.target.value); verifyImage(e) }} />
                <p className='text-error' id="errImage"></p>
              </div>
            </div>
          </div>
              <div className="edit-buttons">
                <button className="cancel-button" onClick={() => navigate('/profile')}> Cancel </button>
                <button className="save-button" onClick={updateUserInfo}> Save </button>
              </div>
        </div>
      </div>
    </div>

  </>)

} export default EditProfileCard;