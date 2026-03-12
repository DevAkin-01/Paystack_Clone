import React from 'react'
import "./Footer2.css";
import { officeAddresses } from './extra';


const Footer2 = () => {
  return (
     <div className="footer_contacts">
      <div className="contact_header">
        <h2>Contact</h2>
        <p>"hello@paystack.com"</p>
        </div>
        <div className='stripe'>
        <p>"Paystack is a Stripe company"</p>
        <h3>Stripe</h3>
      </div>
 
      <div className="offices_container">
        {officeAddresses.map((office, idx) => (
          <div className="office" key={idx}>
           
            { office.address.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Footer2