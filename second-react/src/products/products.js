import axios from "axios";
import React, { useState, useEffect } from 'react';

export function Products(){
 const [products,setproducts]=useState([])
 useEffect(()=>{
    axios.get('https://fakestoreapi.com/products')
    .then(Response=>{
       setproducts(Response.data)
    })
    .catch(error=>{
        console.log(error);
    })
 }

 ,)
 return(
    <div className="container">
     <div className="row">
        {
            products.map(product=>
                <div key={product.id} className="col-md-4 mb-3">
                    <img src={product.image} style={{height:'200px'}}/>
                    <div className="card-body">
                      <h5 className="card-title">{product.title}</h5>
                      <p className="card-text">{product.description}</p>
                    </div>
                    </div>

            )
        }

     </div>
    </div>
 )
}