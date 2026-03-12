import React from 'react'
import "./Footer1.css"
import {whyPaystack} from "./extra";
import {pricing} from "./extra";
import {customers} from "./extra";
import {learn} from "./extra";
import {developers} from "./extra";
import {support} from "./extra";
import {about} from "./extra";



const OneFooter = () => {
  return (
    <footer className="footer">
        <div className="footer_cont">

            <div className="footer_txt">
               <h3>Why Paystack</h3>
               {whyPaystack.map((item, i) => <p key={i}>{item}</p>)}
            </div>

            <div className="footer_txt">
               <h3>Pricing</h3>
               {pricing.map((item, i) => <p key={i}>{item}</p>)}
            </div>

            <div className="footer_txt">
               <h3>Customers</h3>
               {customers.map((item, i) => <p key={i}>{item}</p>)}
            </div>

            <div className="footer_txt">
              <h3>Learn</h3>
              {learn.map((item, i) => <p key={i}>{item}</p>)}
            </div>

            <div className="footer_txt">
               <h3>Developers</h3>
               {developers.map((item, i) => <p key={i}>{item}</p>)}
            </div>

            <div className="footer_txt">
               <h3>Support</h3>
               {support.map((item, i) => <p key={i}>{item}</p>)}
            </div>

            <div className="footer_txt">
               <h3>About</h3>
               {about.map((item, i) => <p key={i}>{item}</p>)}
            </div>
        </div>
    </footer>
  )
}

export default OneFooter