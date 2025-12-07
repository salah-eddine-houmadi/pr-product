import React, { useState } from "react"
import './App.css';

const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];


 export default function App() {
  const [searchText, setSearchText] = useState("");
  const [onlyStocked, setOnlyStocked] = useState(false);

   let lastCategory = null;

   const filteredProducts = PRODUCTS.filter((p) => {
     if (onlyStocked && !p.stocked) return false;
     if (!p.name.toLowerCase().includes(searchText.toLowerCase())) return false;
     return true;
   });
   return (
     <div className="container">
       <h1 className="title">list product</h1>
       <input
         type="text"
         placeholder="search"
         value={searchText}
         onChange={(e) => setSearchText(e.target.value)}
       />

       <label>
         <input
           type="checkbox"
           checked={onlyStocked}
           onChange={(e) => setOnlyStocked(e.target.checked)}
         />
         Seul écran disponible
       </label>
       <table className="product-table">
         <thead>
           <tr>
             <th>Nom </th>
             <th>price </th>
           </tr>
         </thead>
         <tbody>
           {filteredProducts.map((product) => {
             const rows = [];
             if (product.category !== lastCategory) {
               rows.push(
                 <tr key={product.category} className="category-row">
                   <th colSpan="2">{product.category}</th>
                 </tr>
               );
               lastCategory = product.category;
             }

             rows.push(
               <tr key={product.name}>
                 <td style={{ color: product.stocked ? "black" : "red" }}>
                   {product.name}
                 </td>

                 <td>{product.price}</td>
               </tr>
             );
             return rows;
           })}
         </tbody>
       </table>
     </div>
   );
   
 }


