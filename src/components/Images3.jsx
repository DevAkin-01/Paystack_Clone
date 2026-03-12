
import { cards2 } from './extra'
function Image3() {
  return (
    <div>
          <div>
        <div classname="trusted_part">
            <h1 className='text'>
              Trusted by 200,000+ businesses
            </h1>
            <p className='backened_text'>
               Thousands of organizations of all sizes trust Paystack to grow their business.
            </p>
            <div className='trusted_img'>
                
                {
                    cards2.map(item => (
                <section>
                    <img src={item.picture3} alt="" />
                    {/* <h2>{item.name}</h2> */}
                <p>
                 {item.title2}
                </p>
                {/* <h2>{item.name}</h2> */}
                <button>Learn More</button>
                </section>
                    ))
                }
            </div>
        </div>
    </div>
    </div>
  )
}

export default Image3

