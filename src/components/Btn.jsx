const Btn = (props) => {
  return (
      <button className={props.className} style={props.style}>
        {props.name}
      </button>
   
  )
}

export default Btn
