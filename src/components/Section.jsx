import React from 'react'
import "./Section.css"
import Btn from "./Btn"

function Section() {
  return (
    <div className='section_wrap'>
    <section className='main_sec'>
      <p className='p1'>Modern online and offline <br />
      payment for africa</p>
      <p className='p2'>Paystack helps bussinesses in africa get paid by anyone <br />
      anywhere in the world</p>
     <div className='btn2_wrap'> 
      <section className='btn_wrap' >
        <Btn name={"Create a free account"} style={{
          background:"lemon",width:"200px"
        }} className="btn1"/>
      </section>
      <section>
        <Btn name ={"or contacts sales"} style ={{
          color:"green",
          background:"white"
        }} className="btn1"/>
      </section>
      </div>  
    </section>
    <article className='text_sec'>
      <div>
        <p className='trust_text'>Trusted by over 200,000 bussinesses</p>
        {/* <img src="" alt="" />
        <img src="" alt="" />
        <img src="" alt="" />
        <img src="" alt="" /> */}
      </div>
      <section>
        <p className='watch_text'>Watch MTN Cheif Transformation Officer,Olubayo <br />
         Adekanbi,discuss working with paystack
         </p>
      </section>
    </article>

    </div>
  )
}

export default Section
