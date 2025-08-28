import React, { useState } from "react";
import allCards from "../ProductData";

const Product = () => {
  // Sample data - replace with your actual data

  const [showAll, setShowAll] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Number of cards to show initially
  const initialCardsCount = 8;

  // Get cards to display based on current state
  const cardsToShow = showAll ? allCards : allCards.slice(0, initialCardsCount);

  const handleToggleView = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setShowAll(!showAll);
      setIsAnimating(false);
    }, 150);
  };

  // Individual card component
  const Card = ({ card, index }) => (
    <div
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-200 transform hover:-translate-y-1 ${
        isAnimating ? "opacity-50" : "opacity-100"
      }`}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-800">{card.title}</h3>
      </div>
      <p className="text-gray-600 text-sm mb-4">{card.description}</p>
      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors duration-200 text-sm font-medium">
        View Details
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <nav>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search product name" />
        </label>
      </nav>{" "}
      {/* Product Navbar End here */}

      
      {/* Cards Grid */}
      <div className="grid lg:grid-cols-4 gap-y-2.5 gap-x-2.5 sm:grid-cols-1 md:grid-cols-2">
        {cardsToShow.map((card) => (
          <div className="card flex flex-col items-center justify-center gap-2.5 my-5 rounded-xl shadow-xl">
            <div className="img-box h-50 w-50 overflow-hidden">
              <img
                src={card.image}
                alt=""
                srcset=""
                className="h-50 w-50 rounded-xl bg-cover overflow-hidden hover:h-53 hover:w-53 hover:overflow-hidden hover:duration-150"
              />
            </div>
            <h1 className="font-bold">{card.name}</h1>
            <p>
              Price: <span>{card.price}</span>
            </p>
            <button>See more...</button>
            <div className="buy-addbutton flex justify-between items-center px-4 mb-5 ">
              <button
                className="h-8.5 w-42 bg-sky-400 rounded-full text-center hover:cursor-pointer"
                type="button"
              >
                Add to card
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Show/Hide Button */}
      {allCards.length > initialCardsCount && (
        <div className="text-center">
          <button
            onClick={handleToggleView}
            disabled={isAnimating}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            {showAll ? (
              <>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
                Show Less
              </>
            ) : (
              <div className="flex  items items-center gap-2 px-5">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                See All
              </div>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Product;
