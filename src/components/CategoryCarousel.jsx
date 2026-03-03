// import React from 'react';
// import './CategoryCarousel.css';

// const categories = [
//   "Biryani", "Tiffin", "Burger", "Cake",
//   "Chinese", "Shawarma", "Samosa", "Roll",
// ];

// const CategoryCarousel = ({ onSelect }) => {
//   return (
//     <div className="carousel">
//       {categories.map((cat) => (
//         <button key={cat} className="carousel-item" onClick={() => onSelect(cat)}>
//           <img src={`https://st.depositphotos.com/3046849/3951/i/950/depositphotos_39515525-stock-photo-large-collage-of-many-different.jpg/100x100/?${cat}`} alt={cat} />
//           <span>{cat}</span>
//         </button>
//       ))}
//     </div>
//   );
// };

// export default CategoryCarousel;

import React from 'react';
import './CategoryCarousel.css';

const categories = [
  {
    name: "Biryani",image: "https://th.bing.com/th/id/OIP.JbBpts8DpTwg1253grV3YAHaHa?rs=1&pid=ImgDetMain"
  },
  {
    name: "Tiffin",image: "https://th.bing.com/th/id/OIP.TpBm-uyMAoFZ1Bp__yGw-gHaHa?rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3"
  },
  { 
    name: "Burger", image: "https://assets.epicurious.com/photos/5c745a108918ee7ab68daf79/1:1/w_2560%2Cc_limit/Smashburger-recipe-120219.jpg" 
},
  { 
    name: "Cake", image: "https://sallysbakingaddiction.com/wp-content/uploads/2013/04/triple-chocolate-cake-4.jpg" 
},
  { 
    name: "Chinese", image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/veg-manchurian.jpg" 
},
  { 
    name: "Shawarma", image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Shawarma.jpg" 
},
  { 
    name: "Samosa", image: "https://i0.wp.com/vegecravings.com/wp-content/uploads/2017/03/samosa-recipe-step-by-step-instructions.jpg?fit=1801%2C1717&quality=65&strip=all&ssl=1&is-pending-load=1" 
},
  { 
    name: "Roll", image: "https://recipes.timesofindia.com/photo/66474043.cms?imgsize=399490" 
},
{ 
    name: "Thali", image: "https://i.pinimg.com/originals/e1/da/d5/e1dad5315972c8a9db86fb01d69c7ecb.jpg" 
},
{ 
    name: "Mandi", image: "https://images.picxy.com/cache/2020/2/14/882e672f3ae08862880854b81d93a7a4.jpg" 
}
];

const CategoryCarousel = ({ onSelect }) => {
  return (
    <div className="carousel">
      {categories.map((cat) => (
        <button key={cat.name} className="carousel-item" onClick={() => onSelect(cat.name)}>
          <img src={cat.image} alt={cat.name} />
          <span>{cat.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryCarousel;

