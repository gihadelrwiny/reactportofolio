import react from 'react'
import React, { useState, useEffect } from 'react';

export default function Home(){
    return(
      <>
        <>
      <div className="page1">
        <div className="page1content">
          <p className="page1p1">welcome to my portofolio</p>
          <h1 className="page1h1">Shrouq hgag</h1>
          <p className="page1p2">
            I am full-stack developer .Net  <br />
            i make many projects mvc.net core , api .net core,sqlserver,entityframework,react,html,css,js <br />
           I am instructor in icpc community <br />
            2*ECPC finalist ,problem solver
          </p>
          <br />
          <button className="page1button"
            onClick={() => window.open('/gihad elrwiny.pdf', '_blank')}
            >my cv</button>
        </div>
      </div>
    </>
      </>
    )

}