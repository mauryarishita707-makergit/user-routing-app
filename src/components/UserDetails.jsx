import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function UserDetails()
{
  let parametersInURL=useParams()
  console.log(parametersInURL); //id:'1'
  let[user,setUsers]=useState(null)
  useEffect(()=>{
    async function fetchUserById()
    {
        let responseObject=await fetch(`https://dummyjson.com/users/${parametersInURL.id}`)
        let data=await responseObject.json()
        console.log(data);
        setUsers(data)  
    }
    fetchUserById()
  },[])
 
    return (
      <>
        {
        user===null?"Loading...": 
        <div className='container'>
            <div className='row'>
                <div className='col-8'>
                    <div class="card" style={{width:"18rem"}}>
                        <img src={user.image} class="card-img-top" alt="..."/>
                        <div class="card-body">
                            <h5 className="card-title">{user.firstName}</h5>
                            <p className="card-text">{user.age}</p>
                            <p className="card-text">{user.gender}</p>
                            <p className="card-text">{user.phone}</p>
                            <p className="card-text">{user.email}</p>
                            <p className="card-text">{user.birthDate}</p>
                            <a href="#" class="btn btn-primary">Go somewhere</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        }
    </>
  )
}