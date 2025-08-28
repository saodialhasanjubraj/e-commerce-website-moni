import React from "react";

function Footer() {
  return (
    <div>
      {/* map using */}
      <iframe className="mb-5"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57973.89340617782!2d90.35511966008646!3d24.748557068002786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37564f1007ad9b59%3A0x79a59cb060e32d6c!2sMymensingh!5e0!3m2!1sen!2sbd!4v1755392702698!5m2!1sen!2sbd"
        width="100%"
        height="450"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>

      <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10 rounded-t-2xl">
        <aside>
          <p>
            <a href="/">
              <img
                src="src/assets/BrandLogo.png"
                className="h-15 w-30"
                alt=""
                srcset=""
              />
            </a>
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
      </footer>
    </div>
  );
}

export default Footer;
