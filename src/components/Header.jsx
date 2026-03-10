import React from 'react'
import "./Header.css"
import {List} from "./extra"
import {List2} from "./extra"
import  Btn from "./Btn"

function Header() {
  return (
      <header className='header_cont'>
         <article className='header_sec'>
            <img src="https://upload.wikimedia.org/wikipedia/commons/1/1f/Paystack.png" alt="paystack" />
            <ul className='list'>
              {List.map((menu)=>(
                <li key={menu.id}> {menu.name}</li>
              ))}  
            </ul>
         </article>
         <nav className='navigation'>
             <ul className='navbtn'>
              {List2.map((menu)=>(
                  <li key = {menu.id}>{menu.name}</li>
              ))}
             </ul>
        <section className='btn1wrap'>
          <Btn name={"Create free content"} className="btn1"/>
        </section>
             <img className='img1' src="https://paystack.com/assets/img/icon/flags/4x3/ng.svg" alt="flag" />
         </nav>
      </header>
  )
}

export default Header
