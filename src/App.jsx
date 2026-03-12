import Header from './components/Header'
import Section from "./components/Section"
import Image from './components/Image'
import Image2 from './components/Image2'
import Images3 from './components/Images3'
import Footer1 from "./components/Footer1"
import Footer2 from './components/Footer2'

import './App.css'

function App() {
 

  return (
    <>
     <Header/>
     <Section/>
     <Image 
        image="./public/img1.jpg"
        title="Delight customers with a seamless payments experience"
        paragraph="Give your customers the gift of modern, frictionless , painless payments. Integrate Paystack once and let your customers pay you however they want."
        items={[
        "Card","Apple Pay","Bank Account","Visa QR","Bank Transfer","Mobile Money","USSD","POS"
         ]}
         paragraph2="Enjoy phenomenal transaction success rates"
        text="Find out how we achieve success rate"
        
     />
     <Image
      
      title="Enjoy phenomenal transaction success rates"
      paragraph="We automatically route payments through the most optimal channels, ensuring the highest transaction success rates in the market."
      items={[
        "Collect one-time and recurring payments from your app or website",
        "Make instant transfers",
        "Retrieve all your transaction and customer data",
        "Verify the identity of customers"
         ]}        
        text="Paystack API quick start"
        image="./public/img2.jpg"
     
     />
     <Image
     image="https://paystack.com/assets/img/icon/navigation/why_paystack/demo_db.svg"
     title="Protect yourself and your customers with advanced fraud detection"
     paragraph="Paystack’s combination of automated and manual fraud systems protect you from fraudulent transactions and associated chargeback claims."
     paragraph2="Detailed reporting for accounting, reconciliation, and audits"
     text="Understand your customers’ purchase patterns and do easy reconciliations with a robust data Dashboard and easy exports."
     />
     <Images3/>
     <Image2/>
     <Footer1/>
     <Footer2/>
   
    </>
  )
}


export default App
