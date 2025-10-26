import React from "react";
import Slider from "react-slick";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


// أسهم مخصصة
function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      style={{
        display: "block",
        background: "gray",
        padding: "10px",
        borderRadius: "50%",
        position: "absolute",
        right: "-30px",
        top: "40%",
        cursor: "pointer",
         backgroundColor: "rgba(255,255,255,0.1)", 
          color: "white",           // لون السهم أبيض
        fontSize: "20px", // خلفية شفافة خفيفة
        zIndex: 2
      }}
      onClick={onClick}
    >
      ➡
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      style={{
        display: "block",
          backgroundColor: "rgba(255,255,255,0.1)", 
          color: "white",           // لون السهم أبيض
        fontSize: "20px", 
        background: "gray",
        padding: "10px",
        borderRadius: "50%",
        position: "absolute",
        left: "-30px",
        top: "40%",
        cursor: "pointer",
        zIndex: 2
      }}
      onClick={onClick}
    >
      ⬅
    </div>
  );
}

export default function Skills() {
  const skillsData = [
    { name: "React", progress: 90 },
    { name: "API .NET Core", progress: 95 },
    { name: "MVC .NET", progress: 90 },
    { name: "SQL Server", progress: 85 },
    { name: "HTML & CSS", progress: 85 },
    { name: "Bootstrap", progress: 90 },
    { name: "Entity Framework", progress: 85 },
    { name: "Problem Solving", progress: 95 }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,        // كل slide يظهر 3 skills
    slidesToScroll: 3,
    autoplay: false,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    centerMode: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 2 } }, // شاشة وسط
      { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1 } }   // موبايل
    ]
  };

  return (
 <div className="page2">
    <div className="skills">
        <h1 style={{ textAlign: "center",color:"white" }}>My skills</h1>
      <Slider {...settings}>
        {skillsData.map((skill, index) => (
          <div key={index} style={{ padding: "0 15px", textAlign: "center" }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                position: "relative",
                width: "120px",
                height: "120px",
                marginTop: "50px"
              }}
            >
              <CircularProgress
                variant="determinate"
                value={skill.progress}
                size={120}
                thickness={5}
                sx={{ color: "#4927baff" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "white"
                }}
              >
                {skill.progress}%
              </Box>
            </Box>
            <p
              style={{
                marginTop: "15px",
                fontSize: "18px",
                fontWeight: "bold",
                color: "white",
                textAlign: "center",
                marginRight:"200px"
              }}
            >
              {skill.name}
            </p>
          </div>
        ))}
      </Slider>
    </div>
    </div>
  );
}
