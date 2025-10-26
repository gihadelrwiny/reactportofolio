import React from "react";
import Slider from "react-slick";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

export default function Projects(){
    return(
        <div className="page3">
            <h1 className="h11">my projects</h1>
            <video width="640" height="360" controls style={{height:"200px",width:"300px"}}>
          <source src="/quiz.mp4" type="video/mp4"/>
  
          </video>
            <video width="640" height="360" controls style={{height:"200px",width:"300px"}}>
          <source src="/coffe.mp4" type="video/mp4"/>
  
          </video>
            <video width="640" height="360" controls style={{height:"200px",width:"300px"}}>
          <source src="/tourism.mp4" type="video/mp4"/>
  
          </video>
             <video width="640" height="360" controls style={{height:"200px",width:"300px"}}>
          <source src="/jewelery.mp4" type="video/mp4"/>
  
          </video>
             <video width="640" height="360" controls style={{height:"200px",width:"300px"}}>
          <source src="/mvc2.mp4" type="video/mp4"/>
  
          </video>
        </div>
    )
}