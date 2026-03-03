// src/components/TopNavbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/TopNavbar.css";

const TopNavbar = () => {
  const navigate = useNavigate();

  return (
    <div className="top-navbar">
      <div className="left">
        <img
          src="https://static.vecteezy.com/system/resources/previews/005/100/624/large_2x/food-logo-free-vector.jpg"
          alt="Food Market"
          className="logo"
        />
        <span className="brand-name">Food Market</span>
      </div>

      <div className="center">
        <span>Food Corporate</span>
        <span>Partner with us</span>
      </div>

      <div className="right">
        <button className="get-app-btn">Get the App ↗</button>
        <button className="signin-btn" onClick={() => navigate("/login")}>
          Sign in
        </button>
      </div>
    </div>
  );
};

export default TopNavbar;


// src/components/TopNavbar.jsx
// src/components/TopNavbar.jsx
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/TopNavbar.css";

// const TopNavbar = ({ user }) => {
//   const navigate = useNavigate();

//   return (
//     <div className="top-navbar">
//       <div className="left">
//         <img
//           src="https://static.vecteezy.com/system/resources/previews/005/100/624/large_2x/food-logo-free-vector.jpg"
//           alt="Food Market"
//           className="logo"
//         />
//         <span className="brand-name">Food Market</span>
//       </div>

//       <div className="center">
//         <span>Food Corporate</span>
//         <span>Partner with us</span>
//       </div>

//       <div className="right">
//         <button className="get-app-btn">Get the App ↗</button>

//         {/* Only show Sign in button when user is NOT logged in */}
//         {!user && (
//           <button className="signin-btn" onClick={() => navigate("/login")}>
//             Sign in
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TopNavbar;
