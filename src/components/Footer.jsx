import React from "react";
import { footerData } from "./data"; // استدعاء الداتا

const Footer = () => {
  return (
   <footer className="bg-green-900 text-white py-10 px-4">
     <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 
      gap-8 text-center md:text-left">
        {footerData.map((section,index)=>(
            <div key={index}>
             <h3 className="text-xl font-bold mb-4 text-yellow-400">{section.title}</h3>
             <ul className="space-y-2 text-sm font-Lobster">
               {section.items.map((item,i)=>(
                <li className="hover:translate-x-4 transiti  duration-300 hover:text-green-400" key={i}>
                    {item}

                </li>
                ))}
             </ul>
         </div>
           ))}
      </div>
      <div className="mt-10 text-center text-sm text-gray-300">
        &copy;2025 Herbal Shop .All rights reserved
      </div>

   </footer>
  );
};

export default Footer;
