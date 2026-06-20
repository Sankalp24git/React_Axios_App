import Axios from 'axios'
import React, { useEffect, useState } from 'react'

const baseURL = 'https://jsonplaceholder.typicode.com/posts'
function GetAxios() {

  const [mydata,setData]=useState([])
  useEffect(()=>{
    Axios.get(baseURL).then((response)=>{
      setData(response.data)
    })
  }, [])
  return (
    <>
    {
      mydata.map((item)=>{
        const {id,title,body}=item;

        return(
          <div className='data' key={id}>
            <h1>{id}</h1>
            <h2>{title.slice(0,10)}</h2>
            <h3>{body.slice(0,50).toUpperCase()}</h3>
          </div>
        )
      })
    }
      {/* <h1>{mydata.id}</h1>
      <h2>{mydata.title}</h2>
      <h3>{mydata.body}</h3> */}
    </>
  )
}

export default GetAxios
