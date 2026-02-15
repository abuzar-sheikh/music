import React from "react";

const page = () => {
   return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0b1324] px-4">
      <div className="w-full max-w-3xl text-center">
        
        {/* Heading */}
        <h1 className="text-white text-4xl md:text-5xl font-semibold mb-4">
          Contact Us
        </h1>

        {/* Paragraph */}
        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mb-8">
          We're here to help with any questions about our courses, programs, or
          events. Reach out and let us know how we can assist you in your musical
          journey.
        </p>

        {/* Form */}
        <form className="space-y-5">
          
          {/* Email */}
          <input
            type="email"
            placeholder="Your email address"
            className="w-full h-14 rounded-lg bg-black/70 border border-white/10 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
          />

          {/* Message */}
          <textarea
            placeholder="Your message"
            rows={5}
            className="w-full rounded-lg bg-black/70 border border-white/10 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition resize-none"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full h-14 rounded-lg bg-cyan-500 text-black font-medium hover:bg-cyan-400 transition"
          >
            Send message
          </button>

        </form>
      </div>
    </div>
  );
};

export default page;
