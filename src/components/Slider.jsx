import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css'
import ScrollReveal from 'scrollreveal'
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

import { Link } from 'react-router-dom';

const OffersSlider = () => {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    axios.get('/offers.json')
      .then((response) => {
        setOffers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching offers:", error);
      });
  }, []);
     
  useEffect(() => {
    const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2500,
      delay: 2000,
      reset: true,
    })

    sr.reveal('.offer_card', {interval:200})
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4  ">
    {offers.map((offer) => (
  <div
    key={offer.id}
    className="offer_card bg-white rounded-lg overflow-hidden shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer  "
   
  >
    <img
      src={offer.image}
      alt={offer.title}
      className="w-full h-48 object-cover"
    />
    <div className="p-4">
      <h3 className="text-xl text-black font-Lobster">{offer.title}</h3>
      <p className="text-gray-400 mt-2">{offer.desc}</p>
      <div className="text-yellow-500 mt-3 mb-4">
        {[...Array(4)].map((_,i)=>(
            <StarIcon key={i}/>
        ))}
        <StarBorderIcon/>
      </div>
      <Link to="/shop">
      <button className="bg-green-800 text-white px-4 py-2 rounded hover:bg-green-700">
        View Offer
      </button>
      </Link>
    </div>
  </div>
))}

    </div>
  );
};

export default OffersSlider;
