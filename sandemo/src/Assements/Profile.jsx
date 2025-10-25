import React, { useState } from 'react';
import { FaLinkedin, FaTwitter, FaFacebook, FaDribbble } from 'react-icons/fa';
import t1 from "../images/t1.jpg";
import t2 from "../images/t2.jpg";
import t3 from "../images/t3.jpg";
import t4 from "../images/t4.jpg";
import t5 from "../images/t5.jpg";

const Profile = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const teamMembers = [
    {
      name: "Nikolas Brooten",
      role: "SALES MANAGER",
      bio: "Donec ornare elit quam porta gravida at eget",
      image: t3,
      socials: ['linkedin', 'twitter', 'facebook']
    },
    {
      name: "Jackie Sanders",
      role: "INVESTMENT PLANNER",
      bio: "Nullam risus eget urna mollis ornare vel eu leo",
      image: t4,
      socials: ['twitter', 'facebook', 'dribbble']
    },
    {
      name: "Tina Geller",
      role: "ASSISTANT BUYER",
      bio: "Vivamus sagittis lacus vel augue laoreet rutrum",
      image: t5, // Remove curly braces
      socials: ['facebook', 'twitter', 'dribbble']
    },
    {
      name: "Cory Zamora",
      role: "MARKETING SPECIALIST",
      bio: "Etiam porta sem magna malesuada mollis",
      image: t1, // Remove curly braces
      socials: ['linkedin', 'facebook', 'twitter']
    },
    {
      name: "Coriss Ambady",
      role: "FINANCIAL ANALYST",
      bio: "Aenean eu leo quam. Pellentesque ornare lacinia",
      image: t2,
      socials: ['twitter', 'linkedin', 'dribbble']
    }
  ];

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Get visible members based on screen size (3 on desktop)
  const getVisibleMembers = () => {
    const members = [];
    for (let i = 0; i < 3; i++) {
      members.push(teamMembers[(currentSlide + i) % teamMembers.length]);
    }
    return members;
  };

  const getSocialIcon = (social) => {
    switch(social) {
      case 'linkedin': return <FaLinkedin />;
      case 'twitter': return <FaTwitter />;
      case 'facebook': return <FaFacebook />;
      case 'dribbble': return <FaDribbble />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen  from-gray-50 to-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="lg:pr-8">
            <p className="text-sm font-medium text-gray-500 tracking-widest uppercase mb-4">
              MEET THE TEAM
            </p>
            <h1 className="font-serif text-3xl md:text-5xl leading-tight text-gray-800 mb-6">
              Save your time and money by choosing our professional team.
            </h1>
            <p className="text-gray-600 leading-relaxed mb-8">
              Donec id elit non mi porta gravida at eget metus. Morbi leo risus,
              porta ac consectetur ac, vestibulum at eros tempus porttitor.
            </p>
            <button className="text-white rounded-full px-8 py-3 bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-md">
              See All Members
            </button>
          </div>

          {/* Right Side - Team Members in Circles */}
          <div className="relative">
            {/* Team Members Grid - 3 circles in a row */}
            <div className="grid grid-cols-3 gap-6">
              {getVisibleMembers().map((member, index) => (
                <div key={index} className="text-center transition-all duration-500 ease-in-out">
                  {/* Circular Profile Image */}
                  <div className="mb-4">
                    <div className="relative inline-block">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto bg-gray-200">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Name and Role */}
                  <h3 className="text-lg font-bold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-indigo-600 tracking-wider mb-3">
                    {member.role}
                  </p>
                  
                  {/* Bio Text */}
                  <p className="text-sm text-gray-600 mb-4 px-2">
                    {member.bio}
                  </p>
                  
                  {/* Social Icons */}
                  <div className="flex justify-center gap-3">
                    {member.socials.map((social, idx) => (
                      <a
                        key={idx}
                        href="#"
                        className="text-gray-400 hover:text-indigo-600 transition-colors text-lg"
                      >
                        {getSocialIcon(social)}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-2 mt-8">
              {teamMembers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-indigo-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
