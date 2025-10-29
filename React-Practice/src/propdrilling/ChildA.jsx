import React from 'react'
import ChildB from './ChildB'

function ChildA() {
    // console.log(data1);
    
  return (
    <div>ChildA

        <ChildB />
        {/* <p>{data1.name}</p> */}
    </div>
  )
}

export default ChildA