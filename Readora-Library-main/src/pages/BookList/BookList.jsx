import { get, ref } from 'firebase/database';
import { useState, useEffect } from 'react';
import { db } from '../../firebase-config';
import './book-list.css';
import BookCard from '../../components/BookCard/BookCard';
import { useNavigate } from 'react-router';

function BookList() {

    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        get(ref(db, "/books")).then((snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                const bookList = [];
                for (let id in data) {
                    bookList.push({
                        id,         
                        ...data[id],
                    });
                }
                setBooks(bookList);
            } else {
                console.log("No data available");
            }
        }).catch((error) => {
            console.error("Error fetching books:", error);
        });
    }, []);

    function addBooks(){
        navigate('/createBook');
    }

    return (<>
    <div className='book-list-page'>
        <h1>Book Lists</h1>
        <button onClick={addBooks}><i class="fa-solid fa-circle-plus"></i>Add Book</button>
        <div className="book-list-container">
            <p className="recently-added-label">Recently Added</p>
            <div className="book-list">
                {books.map((book) => {
                return <BookCard key={book.id} {...book} />;
            })}
            </div>
        </div>
    </div>
    </>)
}
export default BookList;