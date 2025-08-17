import React from "react";

function Home() {
  return (
    <div>
      {/* carusle */}
      <div className="carousel w-full rounded-xl h-125">
        <div id="item1" className="carousel-item w-full">
          <img
            src="src/HomeImages/different-tools-electric.jpg"
            className="w-full"
          />
        </div>
        <div id="item2" className="carousel-item w-full bg-cover">
          <img
            src="src/HomeImages/pexels-pixabay-40879.jpg"
            className="w-full"
          />
        </div>
        <div id="item3" className="carousel-item w-full">
          <img
            src="src/HomeImages/pexels-rdne-7948060.jpg"
            className="w-full"
          />
        </div>
        <div id="item4" className="carousel-item w-full">
          <img
            src="src/HomeImages/pexels-soulful-pizza-2080276-3780681.jpg"
            className="w-full"
          />
        </div>
      </div>
      <div className="flex w-full justify-center gap-2 py-2">
        <a href="#item1" className="btn btn-xs">
          1
        </a>
        <a href="#item2" className="btn btn-xs">
          2
        </a>
        <a href="#item3" className="btn btn-xs">
          3
        </a>
        <a href="#item4" className="btn btn-xs">
          4
        </a>
      </div>
      {/* Carusle End here */}
    </div>
  );
}

export default Home;
