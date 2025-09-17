import React from "react";
import { Plane } from "lucide-react";

const Page = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-orange-400 p-6">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-lg flex overflow-hidden">
        <div className="flex-none w-1/3 flex justify-center items-center p-6 relative">
          <div className="w-44 h-44 bg-gray-200 flex justify-center items-center rounded-md overflow-hidden">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=boardingpass"
              alt="Código QR"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-3 right-0 w-14 h-7 bg-orange-400 rounded-b-full z-10"></div>
          <div className="absolute -bottom-3 right-0 w-14 h-7 bg-orange-400 rounded-t-full z-10"></div>
        </div>

        <div className="flex-grow px-8 py-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-gray-500 text-sm">Mumbai, India</p>
              <p className="text-5xl font-bold text-gray-800">BOM</p>
              <p className="text-gray-500 text-sm mt-1">Wed, July 27th</p>
              <p className="text-gray-500 text-sm">1:00 AM</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center">
                <div className="border-t-2 border-dashed border-gray-400 w-20"></div>
                <Plane size={28} className="mx-2 text-gray-700" />
                <div className="border-t-2 border-dashed border-gray-400 w-20"></div>
              </div>
            </div>

            <div className="text-right">
              <p className="text-gray-500 text-sm">Amsterdam, Netherlands</p>
              <p className="text-5xl font-bold text-gray-800">AMS</p>
              <p className="text-gray-500 text-sm mt-1">Thu, July 27th</p>
              <p className="text-gray-500 text-sm">8:30 AM</p>
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-6"></div>

          <div className="grid grid-cols-5 gap-6 text-sm">
            <div>
              <p className="text-gray-500 text-xs uppercase">Passenger</p>
              <p className="font-bold text-gray-800">Nikita Sharma</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase">Seat</p>
              <p className="font-bold text-gray-800">4A</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase">Terminal</p>
              <p className="font-bold text-gray-800">D</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase">Gate</p>
              <p className="font-bold text-gray-800">32</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase">Boarding</p>
              <p className="font-bold text-gray-800">12:40 PM</p>
            </div>
          </div>
        </div>

        <div className="flex-none w-16 bg-[#182C61] flex flex-col justify-between items-center py-6 text-white">
          <span className="transform rotate-90 text-xs tracking-wider">
            Boarding Pass
          </span>
          <div className="flex flex-col items-center mt-6 relative" style={{height: '60px'}}>
            <Plane size={18} className="mb-0 absolute top-0 left-1/2 -translate-x-1/2" />
            <span className="transform rotate-90 absolute bottom-0 left-1/2 -translate-x-1/2 mt-1 text-[10px] font-semibold tracking-wider">JET AIRWAYS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;





