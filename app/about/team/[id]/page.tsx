import React from 'react'

const Dynamicpage = async ({params}) => {

    const id =(await params).id
  return (
    <div>Dynamicpage{id} </div>
  )
}

export default Dynamicpage