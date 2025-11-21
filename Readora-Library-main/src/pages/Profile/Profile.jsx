import { useEffect, useState } from 'react';
import './profile.css';
import { onAuthStateChanged, deleteUser as deleteAuthUser } from 'firebase/auth';
import { auth, db } from '../../firebase-config';
import { get, ref, remove, update } from 'firebase/database';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router';
import ProfileCard from '../../components/ProfileCard/ProfileCard';

function Profile() {

  const [user, setUser] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {

      if (user) {
        get(ref(db, 'users/' + user.uid))
          .then((snapshot) => {
            if (snapshot.exists()) {
              setUser(snapshot.val());
              setEmail(snapshot.val().emailAddress);
              setFirstName(snapshot.val().fullName.firstName);
              setLastName(snapshot.val().fullName.lastName);
              setImage(snapshot.val().imageURL)

            }
          })
      }
    }
    )
  }, [])

  function deleteUser() {
    const confirmDelete = window.confirm(`Are you sure you want to delete? ${user.fullName.firstName}`);
    if (!confirmDelete) return;

    const currentUser = auth.currentUser;

    console.log("Deleting user:", user.fullName.firstName);

    remove(ref(db, 'users/' + currentUser.uid)).then(() => {
      return deleteAuthUser(currentUser);
    }).then(() => {

      toast.success("Deleted successfully!", { autoClose: 1000 });
      console.log(user.uid)
      setTimeout(() => {
        auth.signOut();
        navigate("/login");
      }, 500);
    })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to delete user. Please try again.");
      });
  };

  function handleLogout() {
    auth.signOut();
  }
  return (<>
  
    {user ? (
      <>
        <ProfileCard imageURL={image} email={email} firstName={firstName} lastName={lastName} setImage={setImage}
          setUser={setUser} setEmail={setEmail} setFirstName={setFirstName} setLastName={setLastName}
          handleLogout={handleLogout} deleteUser={deleteUser}
        />
      </>
    ) : (
      <h4>Loading user info...</h4>
    )}
  </>)
}
export default Profile;