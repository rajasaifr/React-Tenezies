function Die(props){

 const styles={
   backgroundColor: props.isHeld?"#59E391":"#f5f5f5"
 }

 

  return(
    < button className="die" style={styles} onClick={()=>props.hold(props.id)}>
      {props.value}
      </button>
  )
}
export default Die