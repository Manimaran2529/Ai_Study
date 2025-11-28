import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{
      background: '#4f46e5',
      color: '#fff',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h1 style={{ fontWeight: 'bold' }}>StudyAI</h1>
      <div>
        <Link to="/" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>Upload</Link>
        <Link to="/questions" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>Questions</Link>
        <Link to="/result" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>Result</Link>
      </div>
    </nav>
  );
};

export default Navbar;
