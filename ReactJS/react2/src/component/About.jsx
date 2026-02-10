import React from "react";
import myImage from '../assets/inifoto.JPG'


const About = () => {
  return (
    <div name="about" className="w-full h-screen bg-[#312949] text-gray-300">
      <div className="flex flex-col justify-center items-center w-full h-full">
        <div className="max-w-[1000px] w-full grid grid-cols-2 gap-8">
          <div className="sm:text-justify pb-8 pl-4">
            <p className="text-4xl font-bold inline border-b-4 border-pink-500">
              About Me
            </p>
          </div>
        <div></div>
        </div>
        <div className="max-w-[1000px] w-full grid sm:grid-cols-2 gap-8 px-4">
          <div className="sm:text-justify text 4-xl font-bold">
            <p>Hi im Student, nice to meet you. Check this out about me
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Autem, velit, exercitationem omnis voluptas nulla ipsa 
              laudantium facilis corporis animi qui dolore reiciendis 
              alias hic ipsam quo explicabo perspiciatis consectetur! Ipsa?
            </p>
          </div>
          <div>
            <img class="inline" src={myImage}  alt="Foto" className="border-black border-1 rounded-2xl shadow-4xl w-[370px]"  />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;