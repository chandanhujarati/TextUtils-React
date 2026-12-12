// import {Link} from 'react-router-dom';

function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">{props.title}</a>
        <ul className="navbar-nav me-auto flex-row">
          <li className="nav-item me-3">
           {/* <Link className="nav-link active" to="/">Home</Link> */}
          </li>
          <li className="nav-item">
            {/* <Link className="nav-link" to="/about">About</Link> */}
          </li>
        </ul>
        <form className="d-flex">
          <input className="form-control me-2" type="search" placeholder="Search" />
          <button className="btn btn-outline-primary" type="submit">Search</button>
        </form>
        <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
  <input
    className="form-check-input" type="checkbox" role="switch" id="switchMode" onClick={props.toggleMode}/>
  <label className="form-check-label" htmlFor="switchMode">
    Enable Dark Mode
  </label>
</div>
      </div>
    </nav>
  );
}

export default Navbar;
