import { useState } from 'react';
import './create-book.css';
import { push, ref } from 'firebase/database';
import { db } from '../../firebase-config';
import { useNavigate } from 'react-router';

function CreateBook() {

    const [title, setTitle] = useState();
    const [author, setAuthor] = useState();
    const [description, setDescription] = useState();
    const [publisher, setPublisher] = useState();
    const [edition, setEdition] = useState();
    const [category, setCategory] = useState("Fantasy");
    const [status, setStatus] = useState("Available");
    const [copies, setCopies] = useState();
    const [shelf, setShelf] = useState();
    const [cover, setCover] = useState();
    const navigate = useNavigate();

    function addBook() {
        let book = {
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
        };
        return push(ref(db, "/books"), book).then(() => {
            alert("INSERTED NA SI " + title);
            navigate('/homepage');
        }).catch((error) => {
            alert(error.message);
        });
    }

    function verifyTitle(e) {
        let tempTitle = e.target.value;
        let errTitle = document.querySelector('#errTitle');
        errTitle.innerHTML = "";
        setTitle(null);

        if (tempTitle.trim().length <= 0) errTitle.innerHTML = ("Blankspace is not allowed");
        else setTitle(tempTitle);
    }

    function verifyAuthor(e) {
        let tempAuthor = e.target.value;
        let errAuthor = document.querySelector('#errAuthor');
        errAuthor.innerHTML = "";
        setAuthor(null);
        if (tempAuthor.trim().length <= 0) errAuthor.innerHTML = ("Blankspace is not allowed");
        else setAuthor(tempAuthor);
    }

    function verifyDescription(e) {
        let tempDes = e.target.value;
        let errDes = document.querySelector('#errDes');
        errDes.innerHTML = "";
        setDescription(null);

        if (tempDes.trim().length <= 0) errDes.innerHTML = ("Blankspace is not allowed");
        else setDescription(tempDes);
    }

    function verifyPublisher(e) {
        let tempPub = e.target.value;
        let errPub = document.querySelector('#errPub');
        errPub.innerHTML = "";
        setPublisher(null);

        if (tempPub.trim().length <= 0) errPub.innerHTML = ("Blankspace is not allowed");
        else setPublisher(tempPub);
    }

    function verifyEdition(e) {
        let tempEdition = e.target.value;
        let errEdition = document.querySelector('#errEdition');
        errEdition.innerHTML = "";
        setEdition(null);

        if (tempEdition.trim().length <= 0) errEdition.innerHTML = ("Blankspace is not allowed");
        else setEdition(tempEdition);
    }

    function verifyCategory(e) {
        let tempCategory = e.target.value;
        setCategory(tempCategory);
    }
    function verifyStatus(e) {
        let tempStatus = e.target.value;
        setStatus(tempStatus);
    }

    function verifyCopies(e) {
        let tempCopy = e.target.value;
        let errCopies = document.querySelector('#errCopies');
        errCopies.innerHTML = "";
        setCopies(null);

        if (tempCopy.trim().length <= 0) errCopies.innerHTML = ("Blankspace is not allowed");
        else setCopies(tempCopy);
    }

    function verifyShelf(e) {
        let tempShelf = e.target.value;
        let errShelf = document.querySelector('#errShelf');
        errShelf.innerHTML = "";
        setShelf(null);

        if (tempShelf.trim().length <= 0) errShelf.innerHTML = ("Blankspace is not allowed");
        else setShelf(tempShelf);
    }

    function verifyCover(e) {
        let tempImage = e.target.value;
        let errImage = document.querySelector('#errImage');
        errImage.innerHTML = "";
        setCover(null);

        if (tempImage.trim().length <= 0) errImage.innerHTML = ("Blankspace is not allowed");
        else if (!tempImage.match(/^https?:\/\//)) errImage.innerHTML = ("Invalid URL");
        else setCover(tempImage);
    }

    function cancelButton() {
        navigate('/bookList');
    }

    return (<>
        <div className='create-book-container'>

            <div className='btn-header'>
                <div className='page-label'>
                    <h1>Create New Book</h1>
                </div>
                <div className='btn-create'>
                    <button onClick={cancelButton}>Cancel</button>
                    {title && author && description && publisher && edition && category && status && copies && shelf && cover ?
                        <button onClick={addBook}>Add Book</button>
                        :
                        <button className='disabled-btn' disabled>Add Book</button>
                    }
                    
                </div>
                </div>

                <div className='book-form'>
                    <label>Book Cover URL</label>
                    <div className='book-group'>
                        <input type="text" id="cover" onInput={(e) => verifyCover(e)} />
                        <p className='text-error' id="errImage"></p>
                    </div>
                    <label>Book Title</label>
                            <div className='book-group'>
                                <input type="text" id="title" onInput={(e) => verifyTitle(e)} />
                                <p className='text-error' id="errTitle"></p>
                            </div>
                    <div className='book-divide'>
                        <div className='book-details'>
                            
                            <label>Author Name</label>
                            <div className='book-group'>
                                <input type="text" id="author" onInput={(e) => verifyAuthor(e)} />
                                <p className='text-error' id="errAuthor"></p>
                            </div>
                            <label>Book Description</label>
                            <div className='book-group'>
                                <textarea type="text" id="description" onInput={(e) => verifyDescription(e)} />
                                <p className='text-error' id="errDes"></p>
                            </div>
                            <label>Book Publisher</label>
                            <div className='book-group'>
                                <input type="text" id="book-publisher" onInput={(e) => verifyPublisher(e)} />
                                <p className='text-error' id="errPub"></p>
                            </div>
                            <label>Book Edition</label>
                            <div className='book-group'>
                                <input type="text" id="edition" onInput={(e) => verifyEdition(e)} />
                                <p className='text-error' id="errEdition"></p>
                            </div>
                        </div>
                        <div className='book-details'>

                            <label>Book Category</label>
                        <div className='book-group'>
                            <select value={category} onChange={(e) => verifyCategory(e)}>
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
                                <select onChange={(e) => verifyStatus(e)}>
                                    <option value="Available">Available</option>
                                    <option value="Borrowed">Borrowed</option>
                                    <option value="Reserved">Reserved</option>
                                    <option value="Archived">Archived</option>
                                </select>
                                <p className='text-error' id="errStatus"></p>
                            </div>
                            <label>Number of Copies</label>
                            <div className='book-group'>
                                <input type="text" id="copies" onInput={(e) => verifyCopies(e)} />
                                <p className='text-error' id="errCopies"></p>
                            </div>
                            <label>Shelf No.</label>
                            <div className='book-group'>
                                <input type="text" id="shelf" onInput={(e) => verifyShelf(e)} />
                                <p className='text-error' id="errShelf"></p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </>)
}
        export default CreateBook;