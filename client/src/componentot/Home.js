import React from 'react'; 
import { useNavigate } from 'react-router-dom';
import '../index.css';
import { Link } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
    
    <div>
        <img className="home-img" src="/HomePage.jpg" alt="תמונה ראשית" />
    </div>

  <div className='category-container'>

    <div className="category-card">
      <img src="/baby.webp" alt="/baby" />
      <button onClick={() => navigate("/Product/Baby")} className="category-button">לקולקציה</button>
    </div>

    <div className="category-card">
      <img src="/שמיכות וכובעים.webp" alt="/שמיכות וכובעים" />
      <button onClick={() => navigate("/Product/Hots")} className="category-button">לקולקציה</button>
    </div>

    <div className="category-card">
      <img src="/סיכות.webp" alt="/סיכות" />
      <button onClick={() => navigate("/Product/Girls")} className="category-button">לקולקציה</button>
    </div>

    <div className="category-card">
      <img src="/גומיות.webp" alt="/גומיות" />
      <button onClick={() => navigate("/Product/Girls")} className="category-button">לקולקציה</button>
    </div>

    <div className="category-card">
      <img src="/קשתות.png" alt="/קשתות" />
      <button onClick={() => navigate("/Product/Girls")} className="category-button">לקולקציה</button>
    </div>

    <div className="category-card">
      <img src="/women.png" alt="/women" />
      <button onClick={() => navigate("/Product/Women")} className="category-button">לקולקציה</button>
    </div>

  

    </div> 
     <div className="category-s">
      <img src="/גרביים.webp" alt="/גרביים" />
      <button onClick={() => navigate("/Product/Socks")} className="category-button">לקולקציה</button>
    </div>
    <footer className="footer-section">
  <h3 className="footer-title">עזרה</h3>
  <ul className="footer-links">
    <li><Link to="/Exchange-policy">נהלי החלפה והחזרה</Link></li>
    <li><Link to="/Shipping-terms">תנאי משלוחים</Link></li>
    <li><Link to="/Faqs">סניפים</Link></li>
    <li><Link to="/Contact">צור קשר</Link></li>
  </ul>
</footer>


    </>
  );
};

export default Home;
