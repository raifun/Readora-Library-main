import './about-us.css'
import logo from '../../assets/readora-logo.png';

function AboutUs() {

    return (
        <>
            <div className='about-us'>
                
                <div className='header-us'>
                    <img src={logo} alt="LOGO" />
                    <h1>Readora Library</h1>
                </div>
                <p>Readora Library System is a modern digital platform designed to simplify library management and
                    enhance user experience. It allows librarians to efficiently manage books, track borrowings,
                    and organize records, while providing users with easy access to search, borrow, and return books online.
                    With its user-friendly interface and secure database, Readora promotes convenient, organized, and paperless
                    library operations.</p >

            
                <div className='names'>
                        <h4><span>Developers:</span></h4>
                        <h4>Carina Delos Santos</h4>
                        <h4>Ariane Patricia Guballa</h4>
                        <h4>Margareth Raine Ignacio</h4>
                        <h4>Lheriza Miranda</h4>
                        <h4>Janelle Santos</h4>
                        <h5>BSIT 3E - G1</h5>


                </div>
            </div>
        </>
    )

} export default AboutUs;