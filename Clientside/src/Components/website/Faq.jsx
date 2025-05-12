import React from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import Footer from './Footer';

const Faq = () => {
  return (
    <>
      <Navbar />

    {/* Banner Section */}
         <div className="container-fluid bannarSec  text-white py-5">
           <div className="row justify-content-center">
             <div className="col-md-8 text-center">
               <h2>Faq <span className="text-light"></span></h2>
               <nav className="breadcrumbSec mt-3" aria-label="breadcrumb">
                 <ol className="breadcrumb justify-content-center">
                   <li className="breadcrumb-item">
                     <Link to="/home" className="text-white">Home</Link>
                   </li>
                   <li className="breadcrumb-item active text-white" aria-current="page">faq</li>
                 </ol>
               </nav>
             </div>
           </div>
         </div>
      {/* FAQ Accordion Section */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="accordion" id="faqAccordion">
              {/* Item 1 */}
              <div className="accordion-item mb-3 border-0 shadow-sm">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#faq1" aria-expanded="false" aria-controls="faq1">
                    <i className="me-2 bi bi-question-circle-fill text-danger"></i> What is your return policy?
                  </button>
                </h2>
                <div id="faq1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    We offer a 30-day return policy for unused items with original packaging and receipt.
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="accordion-item mb-3 border-0 shadow-sm">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#faq2" aria-expanded="false" aria-controls="faq2">
                    <i className="me-2 bi bi-envelope-fill text-danger"></i> How can I contact support?
                  </button>
                </h2>
                <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    You can contact our 24/7 support team via email at support@nexus.com or call us.
                  </div>
                </div>
              </div>

              {/* Item 3 */}
              <div className="accordion-item mb-3 border-0 shadow-sm">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#faq3" aria-expanded="false" aria-controls="faq3">
                    <i className="me-2 bi bi-geo-alt-fill text-danger"></i> Where are you located?
                  </button>
                </h2>
                <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    We are located in Metro Star Gate, Karachi, Pakistan.
                  </div>
                </div>
              </div>

              {/* Item 4 */}
              <div className="accordion-item mb-3 border-0 shadow-sm">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#faq4" aria-expanded="false" aria-controls="faq4">
                    <i className="me-2 bi bi-credit-card-2-back-fill text-danger"></i> What payment methods do you accept?
                  </button>
                </h2>
                <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    We accept Visa, MasterCard, JazzCash, EasyPaisa, and bank transfers.
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Faq;
