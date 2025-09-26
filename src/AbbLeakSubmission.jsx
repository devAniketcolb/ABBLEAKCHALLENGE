import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './AbbLeakSubmission.css';

export const CtfSubmissionForm = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // --- PASTE YOUR EMAILJS KEYS HERE ---
    const serviceID = 'service_649milj';
    const templateID = 'template_rn8z53q';
    const publicKey = 'mD7FWQf23nR7_71tY';

    emailjs.sendForm(serviceID, templateID, form.current, publicKey)
      .then(() => {
        setStatus('success');
        form.current.reset();
      }, (error) => {
        console.error('EMAILJS FAILED...', error.text);
        setStatus('error');
      });
  };

  const renderStatusMessage = () => {
    const messages = {
      sending: "Sending FLAG, please wait...",
      success: "Data sent successfully. Submission completed.",
      error: "Failed to FLAG. Please try again."
    };
    if (!status) return null;
    return <p className={`status-message ${status}`}>{messages[status]}</p>;
  };

  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <div className="header-title">ALBUS SECURITY LLP INTERNSHIP CTF CHALLENGE</div>
        <div className="header-lights">
          <span className="light red"></span>
          <span className="light yellow"></span>
          <span className="light green active"></span>
        </div>
      </div>

      <div className="terminal-body">
        <div className="column-left">
          <div className="section mission-brief">
            <h2 className="section-title" data-text="[MISSION_BRIEF]">
               CTF Objective
            </h2>
            <p>
              Your mission is to <strong>discover AWS access keys</strong> belonging to the
              target using <strong>open-source intelligence (OSINT)</strong> techniques only.
              <br /><br />
              <strong>Rules & Scope:</strong> Work strictly with publicly available data such as subdomains,
              public repositories, paste sites, and archived pages. No intrusion or social engineering.
              <br /><br />
              <strong>Flag Format:</strong><br />
              <code>FLAG&#123;AWS_ACCESS_KEY_ID:AWS_SECRET_ACCESS_KEY&#125;</code>
            </p>
          </div>
          <div className="section mission-hint">
            <h2 className="section-title" data-text="[HINT_DECRYPTION]">
              HINT_DECRYPTION
            </h2>
            <p>
            Some captains leave treasures in plain sight. Search the boat that carries their code the public repo and steer with the right dork to spot keys drifting in forgotten branches.
            </p>
          </div>
        </div>

        <div className="column-right">
          <div className="section target-intel">
            <h2 className="section-title" data-text="[TARGET_INTEL]">TARGET INTELLIGENCE</h2>
            <ul>
              <li><strong>Company Name:</strong> ABB Group</li>
              <li><strong>Domain:</strong> *.abb.com</li>
              <li><strong>VECTOR:</strong> Public DIRECTORY</li>
              <li><strong>METHOD:</strong> OSINT Analysis</li>
            </ul>
          </div>
          <div className="section submission-terminal">
            <h2 className="section-title" data-text="[DATA_UPLOAD]">FLAG SUBMISSION</h2>
            <form ref={form} onSubmit={sendEmail} className="submission-form">
              <div className="form-group">
                <label htmlFor="name">INTERN NAME</label>
                <input type="text" id="name" name="name" required autoComplete="off" />
              </div>
              <div className="form-group">
                <label htmlFor="flag">FLAG</label>
                <input type="text" id="flag" name="flag" required autoComplete="off" />
              </div>
              <br></br>
              <button type="submit" className="submit-btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'TRANSMITTING...' : 'SUBMIT FLAG NOW!'}
              </button>
            </form>
            {renderStatusMessage()}
          </div>
        </div>
      </div>
    </div>
  );
};
