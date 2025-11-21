import { useEffect, useState } from 'react';
import './book-view.css';
import { toast } from "react-toastify";
import { get, ref, remove } from 'firebase/database';
import { db } from '../../firebase-config';
import { useNavigate, useParams } from 'react-router';

function BookView() {

    const [book, setBook] = useState([]);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        get(ref(db, `/books/${id}`)).then((snapshot) => {
            if (snapshot.exists()) {
                console.log((snapshot.val()))
                setBook(snapshot.val());
            } else {
                console.log("No data available");
            }
        }).catch((error) => {
            console.error("Error fetching book:", error);
        });
    }, [])

    function updateBook() {
        navigate(`/updateBook/${id}`);
    }

    function deleteBook() {
        const confirmDelete = window.confirm(`Are you sure you want to delete "${book.title}"?`);
        if (!confirmDelete) return;
        remove(ref(db, `/books/${id}`)).then(() => {
            toast.success("📚 Book deleted successfully!", { autoClose: 1000 });
            setTimeout(() => {
                navigate("/homepage");
            }, 500);
        })
            .catch((error) => {
                console.error(error);
                toast.error("Failed to delete book. Please try again.");
            });
    };

    function btnBack(){
        navigate("/bookList")
    }
    return (<>
        <div className='book-container'>
            <button className='btn-back' onClick={btnBack}><i class="fa-solid fa-arrow-left"></i> Back</button>
            <div className="book-view">
                <div className='book-image'>
                    <img src={book.cover} alt={book.title}/>
                </div>

                <div className='book-info'>
                    <p>{book.title}</p>
                    <p>{book.author}</p>
                    <p>{book.description}</p>
                    <p><span className='info-label'>Book Edition:  </span>{book.edition}</p>
                    <p><span className='info-label'>Book Publisher:  </span>{book.publisher}</p>
                    <p><span className='info-label'>Number of Copies:  </span>{book.copies}</p>
                    <p><span className='info-label'>Shelf Location:  </span>{book.shelf}</p>
                    <p><span className='info-label'>Book Category:  </span>{book.category}</p>
                    <p><span className='info-label'>Book Status:  </span>{book.status}</p>
                    <div className='btn-group'>
                        <button onClick={updateBook}>Update Details</button>
                        <button onClick={deleteBook}>Delete Book</button>
                    </div>
                </div>
            </div>
        </div>


    </>)
}
export default BookView;

