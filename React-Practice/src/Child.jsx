import React from 'react'

function Child(props) {
    // console.log(props);
    const {name,age}=props.data
    
  return (
    <div>{name},{age}</div>
    
  )
}

export default Child