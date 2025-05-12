import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Link } from 'react-router-dom';
import AboutSec from './Sections/AboutSec';

const About = () => {
  return (
    <div>
      <Navbar />

      {/* Banner Section */}
      <div className="container-fluid bannarSec  text-white py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h2>About <span className="text-light">Us</span></h2>
            <nav className="breadcrumbSec mt-3" aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item">
                  <Link to="/home" className="text-white">Home</Link>
                </li>
                <li className="breadcrumb-item active text-white" aria-current="page">About</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      {/* About Content Section */}
      <AboutSec />

      {/* Call to Action Section */}
      <div className="container-fluid aboutUsSec  py-5">
        <div className="text-center">
          <h2 className="mb-3">Register now to get more deals</h2>
          <Link to="/register" className="btn  px-4 py-2">Join Us</Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
