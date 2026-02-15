import React from "react";

const page = () => {
  return (
    <div className="flex items-center justify-center flex-col">
      <h1 className="text-lg md:text-7xl mt-36 text-center font-sans font-bold mb-8  text-white">
        Contact Us
      </h1>
      <p className="text-sm max-w-sm mt-2 text-center text-neutral-500 dark:text-neutral-300">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
        debitis ad officia odit recusandae consectetur nostrum. Numquam minus
        aliquam nemo?
      </p>
      <form className="flex flex-col items-center mt-8 gap-3" action="">
        <input
          type="text"
          placeholder="Your email address..."
          className="boder px-4 py-2 bg-gray-100 active:bg-gray-400 text-sm"
        />
        <textarea
          name="textarea"
          id="textarea"
          className="boder px-4 py-2 bg-gray-100 active:bg-gray-400 text-sm"
        >
          Your message
        </textarea>

        <button
          className="px-4 py-2 bg-teal-300 hover:bg-teal-500 cursor-pointer dark:text-white text-sm font-normal"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default page;
