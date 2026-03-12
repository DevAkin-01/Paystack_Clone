import React from 'react'
import "./Image.css"

function Image(props) {
  return (
    <>
    <div className='img1c'>
        <div className='img3'>
          <img className='pimage' src={props.image} alt="" />
        </div> 
    <div className='img_text1'>
      <h2 className='title1'>{props.title}</h2>
      <p>{props.paragraph}</p>
      <section>
       <ul className='list2'>
            {props.items?.map((item,index)=>(
          <li key={index}> {item}</li> 
          ))}  
       </ul>
      </section>
      <h2 className='title2'>{props.paragraph2}</h2>
      <p>{props.text}</p>
      <p></p>
    </div>
    </div>
    </>
  )
}
export default Image
