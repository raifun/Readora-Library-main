import { NavLink } from 'react-router'
import './book-card.css'

function BookCard({cover, title, id, author, publisher, category }) {
    return (<>
        <NavLink to={`/BookView/${id}`} className='book-card' key={id}>
            <img src={cover} alt={title} />
            <h2>{title}</h2>
            <p><strong>By:</strong> {author}</p>
        </NavLink>
    </>)
} export default BookCard