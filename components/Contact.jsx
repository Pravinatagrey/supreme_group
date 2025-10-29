"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for contacting us!");
  };

  return (
    <section className="bg-[#0071c5] text-white min-h-screen flex justify-center items-center py-16 px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-semibold mb-6">Get in touch</h2>
          <div className="h-[2px] w-16 bg-white mb-8"></div>
          <p className="text-lg mb-10 text-gray-100">For general enquiries</p>

          <div className="space-y-6 text-gray-100">
            <div>
              <p className="font-semibold text-white">Address :</p>
              <p>110, 16th Road, Chembur, Mumbai - 400071</p>
            </div>

            <div>
              <p className="font-semibold text-white">Phone :</p>
              <p>+91 22 25208822</p>
            </div>

            <div>
              <p className="font-semibold text-white">Email :</p>
              <p>info@supremegroup.co.in</p>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-8 max-w-md w-full"
        >
          <input
            type="text"
            name="fullName"
            placeholder="Full name"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="bg-transparent border-b border-white focus:outline-none py-2 placeholder:text-gray-200"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-transparent border-b border-white focus:outline-none py-2 placeholder:text-gray-200"
          />

          <input
            type="text"
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            className="bg-transparent border-b border-white focus:outline-none py-2 placeholder:text-gray-200"
          />

          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            rows="3"
            className="bg-transparent border-b border-white focus:outline-none py-2 placeholder:text-gray-200 resize-none"
          ></textarea>

          <button
            type="submit"
            className="self-start border border-white rounded-full px-8 py-2 mt-4 hover:bg-white hover:text-[#0071c5] transition duration-300"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
