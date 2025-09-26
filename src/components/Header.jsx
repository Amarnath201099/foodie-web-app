import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Header = () => {
  return (
    <nav class="navbar navbar-expand-lg">
      <div class="container-fluid py-3 px-5">
        <a class="navbar-brand" href="#">
          Foodieland
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div class="navbar-nav d-flex align-items-center gap-3 mx-auto">
            <a class="nav-link" aria-current="page" href="#">
              Home
            </a>
            <a class="nav-link" href="#">
              Recipes
            </a>
            <a class="nav-link" href="#">
              Blog
            </a>
            <a class="nav-link" href="#">
              Contact
            </a>
            <a class="nav-link" href="#">
              About us
            </a>
          </div>
        </div>
        <div className="d-none d-lg-flex  align-items-center gap-3">
          <FaFacebookF />
          <FaTwitter />
          <FaInstagram />
        </div>
      </div>
    </nav>
  );
};

export default Header;
