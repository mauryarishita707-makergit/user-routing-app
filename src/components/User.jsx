import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function User() 
{
  let[users, SetUsers]=useState(null)
  useEffect(()=>
  {
    async function fetchData()
    {
      let responseObject=await fetch("https://dummyjson.com/users")
      let data=await responseObject.json()
      SetUsers(data.users)
    }
    fetchData()
  },[])
  
return (
    <div className='container'>
      <div className='row'>
            {/* {products && products.map(()=>{})} */}
            {users===null? "Loading...": users.map((user)=>
              {
                return(
                  <div className='col-3 mb-3'>
                    <div className="card" style={{width:"15rem"}}>
                      <img src={user.image} className="card-img-top" alt="..." style={{height:"200px",width:"200px"}}/>
                      <div className="card-body">
                        <h5 className="card-title">{user.firstName}</h5>
                        <p className="card-text">{user.age}</p>
                        <p className="card-text">{user.gender}</p>
                        <p className="card-text">{user.phone}</p>
                        <p className="card-text">{user.email}</p>
                        <p className="card-text">{user.birthDate}</p>
                        <Link to={`/user/${user.id}`} className="btn btn-primary w-100">View More</Link>
                      </div>
                    </div>
                  </div>
                )
              })}
        </div>
    </div>
  )
}
