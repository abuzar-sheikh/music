import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12">
      <div className="max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mx-auto px-2 sm:px-4 lg:px-6 gap-8">
        <div>
          <h3 className="font-bold text-white mb-3">About Us</h3>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia
            voluptas dicta vel alias, eos i sit amet consectetur adipisicing elit. Quia
            voluptas dicta vel alias, eos in.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-white mb-3">Quick Links</h3>
          <ul className="flex flex-col gap-1">
            <li>Home</li>
            <li>Courses</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white mb-3">Follow Us</h3>
          <p>Insta</p>
        </div>
        <div>
          <h3 className="font-bold text-white mb-3">Contact Us</h3>
          <ul className="flex flex-col gap-1">
            <li>+917525899794</li>
            <li>hindiabuzar@gmail.com</li>
            <li>yourlasthope.20</li>
          </ul>
        </div>
      </div>
      <p className="text-center text-gray-400 py-4 px-6 mt-4">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatem,
        aperiam.
      </p>
    </footer>
  );
};

export default Footer;
