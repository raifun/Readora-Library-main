import "./edit-profile.css"
import { useEffect, useState } from 'react';
import { deleteUser, onAuthStateChanged, } from 'firebase/auth';
import { auth, db } from '../../firebase-config';
import { get, ref, update } from 'firebase/database';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import EditProfileCard from "../../components/EditProfileCard/EditProfileCard";
import { useNavigate } from "react-router";


function EditProfile() {

  const [user, setUser] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");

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

  function verifyFname(e) {
    let tempFname = e.target.value;
    let errFname = document.querySelector('#errFname');
    errFname.innerHTML = "";
    if (tempFname.trim() <= 0) errFname.innerHTML = ("Blankspace is not allowed");
    else if (tempFname.match(/[0-9]/)) errFname.innerHTML = ("Numbers are not allowed");
    else if (tempFname.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?~`]/)) errFname.innerHTML = ("Special characters are not allowed");
    else if (tempFname.trim().length < 2) errFname.innerHTML = ("At least 2 characters");
    else setFirstName(tempFname);
  }

  function verifyLname(e) {
    let tempLname = e.target.value;
    let errLname = document.querySelector('#errLname');
    errLname.innerHTML = "";


    if (tempLname.trim().length <= 0) errLname.innerHTML = ("Blankspace is not allowed");
    else if (tempLname.match(/[0-9]/)) errLname.innerHTML = ("Numbers are not allowed");
    else if (tempLname.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?~`]/)) errLname.innerHTML = ("Special characters are not allowed");
    else if (tempLname.trim().length < 2) errLname.innerHTML = ("At least 2 characters");
    else setLastName(tempLname);
  }

  function verifyEmail(e) {
    let tempEmail = e.target.value;
    let errEmail = document.querySelector('#errEmail');
    errEmail.innerHTML = "";


    if (tempEmail.trim().length <= 0) errEmail.innerHTML = ("Blankspace is not allowed");
    else if (!tempEmail.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) errEmail.innerHTML = ("Invalid email address");
    else setEmail(tempEmail);

  }

  function verifyImage(e) {
    let tempImage = e.target.value;
    let errImage = document.querySelector('#errImage');
    errImage.innerHTML = "";

    if (tempImage.trim().length <= 0) errImage.innerHTML = ("Blankspace is not allowed");
    else if (!tempImage.match(/^https?:\/\//)) errImage.innerHTML = ("Invalid URL");
    else setImage(tempImage);
  }
  // function deleteUser() {
  //   const confirmDelete = window.confirm(`Are you sure you want to delete?${user.fullName.firstName}`);
  //   if (!confirmDelete) return;

  //   const currentUser = auth.currentUser;

  //   console.log("Deleting user:", user.fullName.firstName);

  //   remove(ref(db, 'users/' + currentUser.uid)).then(() => {
  //     return deleteAuthUser(currentUser);
  //   }).then(() => {

  //     toast.success(" user deleted successfully!", { autoClose: 1000 });
  //     console.log(user.uid)
  //     setTimeout(() => {
  //       auth.signOut();
  //       navigate("/login");
  //     }, 500);



  //   })
  //     .catch((error) => {
  //       console.error(error);
  //       toast.error("Failed to delete user. Please try again.");
  //     });
  // };

  function updateUserInfo(e) {
  
    update(ref(db, 'users/' + user.uid), {
      emailAddress: email,
      fullName: { firstName: firstName, lastName: lastName },
      imageURL: image
    })
      .then(() => {
        toast.success("Updated Successfully", { autoClose: 1000 });
        setTimeout(() => {
              navigate('/profile');
            }, 500);

      }).catch((error) => {
        alert(error.message);

      })

  }

  function handleLogout() {
    auth.signOut();
  }
  return (<>
    <EditProfileCard
      imageURL={image} email={email} firstName={firstName} lastName={lastName}
      setImage={setImage} setUser={setUser} setEmail={setEmail} setFirstName={setFirstName} setLastName={setLastName}
      updateUserInfo={updateUserInfo} handleLogout={handleLogout}
      verifyFname={verifyFname} verifyLname={verifyLname} verifyEmail={verifyEmail} verifyImage={verifyImage}
    />
  </>)

} export default EditProfile;