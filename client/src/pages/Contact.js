import React from 'react';
import Contact from '../components/Contact';
import '../styles/contact-page.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>Contact Me</h1>
        <p>Feel free to reach out for collaborations or just a friendly hello</p>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
