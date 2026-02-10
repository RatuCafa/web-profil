import React from "react";
import ArRohmah from "../assets/tkArrohmah.jpg";
import TTQ from "../assets/ttq2.jpg";

const Education = () => {
  return (
    <>
      <div name="education" className=" w- full h-screen bg-[#312949] text-gray-300 ">
        {/* Container */}
        <div className="max-w-[1000px] mx-auto p-4 flex flex-col justify-center py-19">
          <p className="text-4xl font-bold inline border-b-4 border-pink-600 text-gray-300">
            My Education
          </p>
          <p className="py-4">These are my own school!</p>
        </div>
        <div className="content-wrapper w-full flex justify-center">
          <div className="w-1/2 grid grid-cols-2 sm:grid-cols-2 text-center gap-6 place-items-center ">
            <div className="shadow-md max-w-xs shadow-[#040c16] hover:scale-110 duration-500">
              <img className="w-full mx-auto" src={ArRohmah} alt="HTML icon" />
              <p className="my-4">Tk AR-ROHMAH</p>
            </div>
            <div className="shadow-md max-w-xs shadow-[#040c16] hover:scale-110 duration-500">
              <img className="w-full mx-auto" src={TTQ} alt="HTML icon" />
              <p className="my-4">Ma'had TTQ</p>
            </div>
            <div className="shadow-md max-w-xs shadow-[#040c16] hover:scale-110 duration-500">
              <img className="w-full mx-auto" src={ArRohmah} alt="HTML icon" />
              <p className="my-4">HTML</p>
            </div>
            <div className="shadow-md max-w-xs shadow-[#040c16] hover:scale-110 duration-500">
              <img className="w-full mx-auto" src={ArRohmah} alt="HTML icon" />
              <p className="my-4">HTML</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};


export default Education;
