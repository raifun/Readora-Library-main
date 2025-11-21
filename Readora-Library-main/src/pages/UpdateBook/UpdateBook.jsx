import { useNavigate, useParams } from 'react-router';
import './update-book.css';
import { useEffect, useState } from 'react';
import { get, ref, update } from 'firebase/database';
import { db } from '../../firebase-config';

function UpdateBook() {

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [publisher, setPublisher] = useState("");
    const [edition, setEdition] = useState("");
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");
    const [copies, setCopies] = useState("");
    const [shelf, setShelf] = useState("");
    const [cover, setCover] = useState("");
    const [book, setBook] = useState({});
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        get(ref(db, `/books/${id}`)).then((snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                setBook(snapshot.val());
                setTitle(data.title || "");
                setAuthor(data.author || "");
                setDescription(data.description || "");
                setPublisher(data.publisher || "");
                setEdition(data.edition || "");
                setCategory(data.category || "");
                setStatus(data.status || "");
                setCopies(data.copies || "");
                setShelf(data.shelf || "");
                setCover(data.cover || "");
            } else {
                console.log("No data available");
            }
        }).catch((error) => {
            console.error("Error fetching book:", error);
        });
    }, [])


    function updateBook() {
        if (!title || !author || !description || !publisher || !edition || !category || !status || !copies || !shelf || !cover) {
            alert("Please fill out all fields before updating.");
            return;
        }

        update(ref(db, `/books/${id}`), {
            title: title,
            author: author,
            description: description,
            publisher: publisher,
            edition: edition,
            category: category,
            status: status,
            copies: copies,
            shelf: shelf,
            cover: cover
        })
            .then(() => {
                alert("Book updated successfully!");
                navigate('/bookView/' + id);
            })
            .catch((error) => {
                console.error("Error updating book:", error);
            });
    }

    function cancelButton() {
        navigate(`/bookView/${id}`);
    }

    return (<>
        <div className='update-book-container'>
            <div className='btn-header'>
            <div className='page-label'>
            <h1>Update Book</h1>
            </div>
            <div className='btn-update'>
                <button onClick={cancelButton}>Cancel</button>
                <button onClick={updateBook}>Update</button>
                
            </div>
            </div>
            <div className='update-form'>
                <img src={cover} alt="Book Cover" />
                <label>Book Cover URL</label>
                <div className='book-group'>
                    <input value={cover} type="text" id="cover" placeholder='Book Cover' onChange={(e) => setCover(e.target.value)} />
                    <p className='text-error' id="errImage"></p>
                </div>

                <div className='update-divide'>
                    <div className='update-details'>
                        <label>Book Title</label>
                        <div className='book-group'>
                            <input value={title} type="text" id="title" placeholder='Book Title' onChange={(e) => setTitle(e.target.value)} />
                            <p className='text-error' id="errTitle"></p>
                        </div>
                        <label>Author Name</label>
                        <div className='book-group'>
                            <input value={author} type="text" id="author" placeholder='Author Name' onChange={(e) => setAuthor(e.target.value)} />
                            <p className='text-error' id="errAuthor"></p>
                        </div>
                        <label>Book Description</label>
                        <div className='book-group'>
                            <textarea value={description} type="text" id="description" placeholder='Book Description' onChange={(e) => setDescription(e.target.value)} />
                            <p className='text-error' id="errDes"></p>
                        </div>
                        <label>Book Publisher</label>
                        <div className='book-group'>
                            <input value={publisher} type="text" id="book-publisher" placeholder='Book Publisher' onChange={(e) => setPublisher(e.target.value)} />
                            <p className='text-error' id="errPub"></p>
                        </div>

                    </div>
                    <div className='book-details'>

                        <label>Book Edition</label>
                        <div className='book-group'>
                            <input value={edition} type="text" id="edition" placeholder='Book Edition' onChange={(e) => setEdition(e.target.value)} />
                            <p className='text-error' id="errEdition"></p>
                        </div>
                        <label>Book Category</label>
                        <div className='book-group'>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option value="Fantasy">Fantasy</option>
                                <option value="Drama">Drama</option>
                                <option value="Comedy">Comedy</option>
                                <option value="Science Fiction">Science Fiction</option>
                                <option value="Romance">Romance</option>
                            </select>
                            <p className='text-error' id="errCategory"></p>
                        </div>
                        <label>Book Status</label>
                        <div className='book-group'>
                            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="Available">Available</option>
                                <option value="Borrowed">Borrowed</option>
                                <option value="Reserved">Reserved</option>
                                <option value="Archived">Archived</option>
                            </select>
                            <p className='text-error' id="errStatus"></p>
                        </div>
                        <label>Number of Copies</label>
                        <div className='book-group'>
                            <input value={copies} type="text" id="copies" placeholder='Number of Copies' onChange={(e) => setCopies(e.target.value)} />
                            <p className='text-error' id="errCopies"></p>
                        </div>
                        <label>Shelf No.</label>
                        <div className='book-group'>
                            <input value={shelf} type="text" id="shelf" placeholder='Shelf No.' onChange={(e) => setShelf(e.target.value)} />
                            <p className='text-error' id="errShelf"></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>)
}
export default UpdateBook;  