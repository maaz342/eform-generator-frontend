export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* Brand / About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-warning">E-Form Generator</h5>
            <p>
              A simple and powerful platform to create and manage forms with ease.  
              Empowering admins and users with secure login and management features.
            </p>
          </div>

          {/* Services / Features Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Our Features</h5>
            <p className="mb-2">✔ Secure Authentication</p>
            <p className="mb-2">✔ User & Admin Management</p>
            <p className="mb-2">✔ Easy Form Creation</p>
            <p className="mb-0">✔ Cloud Ready & Scalable</p>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p className="mb-1">📧 support@eform.com</p>
            <p className="mb-1">📞 +92 300 1234567</p>
            <p className="mb-3">📍 Karachi, Pakistan</p>
            <div>
              <a href="#" className="text-light me-3">
                <i className="bi bi-facebook fs-5"></i>
              </a>
              <a href="#" className="text-light me-3">
                <i className="bi bi-twitter fs-5"></i>
              </a>
              <a href="#" className="text-light">
                <i className="bi bi-linkedin fs-5"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />
        <div className="text-center">
          <small>&copy; {new Date().getFullYear()} E-Form Generator. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
