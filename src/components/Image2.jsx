import React from 'react'
import "./Image2"
import { cards2 } from './extra'
import "./Image2.css"

function Image2() {
  return (
    <div>
          <div>
        <div className="trusted_part">
            <h1 className='text'>
                Backed by strong global partners
            </h1>
            <p className='backened_text'>
                Paystack is backed by notable investors as well as some of the best payments companies on the planet.
            </p>
            <div className='trusted_img'>
                
                {
                    cards2.map(item => (
                <section>
                    <img src={item.image} alt="" />
                    {/* <h2>{item.name}</h2> */}
                <p>
                 {item.paragraph}
                </p>
                <h2>{item.name}</h2>
                {/* <button>Learn More</button> */}
                </section>
                    ))
                }
            </div>
        </div>
    </div>
    </div>
  )
}

export default Image2

