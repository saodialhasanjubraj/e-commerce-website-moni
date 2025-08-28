import React, { useState } from "react";

function Home() {
  const [counter] = useState(0);
  return (
    <div>
      <div className="offeredProduct absolute mt-50 ml-112">
        <h1>OFFER Product</h1>
        <div className="rightpart">
          {/* For TSX uncomment the commented types below */}
          <div className="grid grid-flow-col gap-5 text-center auto-cols-max">
            <div className="flex flex-col">
              <span className="countdown font-mono text-5xl">
                <span
                  style={{ "--value": 15 } /* as React.CSSProperties */}
                  aria-live="polite"
                  aria-label={counter}
                  className="text-white"
                >
                  15
                </span>
              </span>
              days
            </div>
            <div className="flex flex-col">
              <span className="countdown font-mono text-5xl">
                <span
                  style={{ "--value": 10 } /* as React.CSSProperties */}
                  aria-live="polite"
                  aria-label={counter}
                  className="text-white"
                >
                  10
                </span>
              </span>
              hours
            </div>
            <div className="flex flex-col">
              <span className="countdown font-mono text-5xl">
                <span
                  style={{ "--value": 24 } /* as React.CSSProperties */}
                  aria-live="polite"
                  aria-label={counter}
                  className="text-white"
                >
                  24
                </span>
              </span>
              min
            </div>
            <div className="flex flex-col">
              <span className="countdown font-mono text-5xl text-white">
                <span
                  style={{ "--value": 59 } /* as React.CSSProperties */}
                  aria-live="polite"
                  aria-label={counter}
                  className="text-white"
                >
                  59
                </span>
              </span>
              sec
            </div>
          </div>
        </div>
      </div>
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
