import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
<footer className="bg-gradient-to-b from-white align-center to-blue-50 text-gray-800 py-10 px-6 md:px-20">
   
   <div className="w-container max-w-screen-lg">
    <div> 
      <div>
        <a href="/">
          <span>
            <img
              src="https://supreme-group.vercel.app/static/media/logo.68f5b8493efb88f7cd65756bf67a1f5b.svg"
              className="h-10 md:h-12 xlg:h-12"
              alt="Supreme logo"
              title="logo"
            />
          </span>
        </a>
      </div>

<div
    className="md:flex hidden md:flex-row flex-col items-start justify-between md:pr-10 lg:gap-20 sm:gap-10 gap-4 2xl:mt-10 mt-8"
      >
        
        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="mb-2 sg-translate font-semibold uppercase text-opacity-90">
            Applications
          </li>
          <li>
            <a
              href="/applications/apparel"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Apparel</span></a
            >
          </li>
          <li>
            <a
              href="/applications/automotive"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Automotive</span></a
            >
          </li>
          <li>
            <a
              href="/applications/filtration"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Filtration</span></a>
          </li>
          <li>
            <a
              href="/applications/customised-nonwoven"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Customised Nonwoven</span></a>
          </li>
        </ul>

     
        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="mb-2 sg-translate uppercase font-bold">Company</li>
          <li>
            <a
              href="/who-we-are"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Who We Are</span></a>
          </li>
          <li>
            <a
              href="/global-competency"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Global Competency</span></a>
          </li>
          <li>
            <a
              href="/innovation"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Innovation</span></a>
          </li>
          <li>
            <a
              href="/esg-impact"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">ESG Impact</span></a>
          </li>
        </ul>

        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="mb-2 sg-translate font-semibold uppercase text-opacity-90">
            More
          </li>
          <li>
            <a
              href="/contact-us"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Contact Us</span></a>
          </li>
          <li>
            <a
              href="/careers"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100 focus:outline-none decoration-from-font underline-offset-4 focus:text-opacity-100"
              ><span className="sg-translate">Careers</span></a>
          </li>
        </ul>

      
        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="mb-2 sg-translate font-semibold uppercase text-opacity-90">
            Follow Us
          </li>
          <li>
            <a
              href="https://www.linkedin.com/company/supreme-group-company/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-black text-opacity-70 hover:text-opacity-100 whitespace-nowrap xl:text-base text-sm font-normal transition-all duration-300"
              >LinkedIn</a>            
          </li>
        </ul>
      </div>

      <div
        className="grid grid-cols-2 md:hidden items-start justify-between md:pr-10 lg:gap-20 sm:gap-10 gap-6 2xl:mt-10 mt-8"
      >
      
        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="font-semibold uppercase text-opacity-90">
            Applications
          </li>
          <li>
            <a
              href="/applications/apparel"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Apparel</span></a
            >
          </li>
          <li>
            <a
              href="/applications/automotive"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Automotive</span></a
            >
          </li>
          <li>
            <a
              href="/applications/filtration"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Filtration</span></a
            >
          </li>
          <li>
            <a
              href="/applications/customised-nonwoven"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Customized Nonwoven</span></a
            >
          </li>
        </ul>

       
        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="uppercase font-bold">Company</li>
          <li>
            <a
              href="/who-we-are"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Who We Are</span></a
            >
          </li>
          <li>
            <a
              href="/global-competency"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Global Competency</span></a
            >
          </li>
          <li>
            <a
              href="/innovation"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Innovation</span></a
            >
          </li>
          <li>
            <a
              href="/esg-impact"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">ESG Impact</span></a
            >
          </li>
        </ul>

   
        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="font-semibold uppercase text-opacity-90">More</li>
          <li>
            <a
              href="/contact-us"
              className="xl:text-base text-sm text-black text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Contact Us</span></a
            >
          </li>
          <li>
            <a
              href="/careers"
              className="xl:text-base text-sm text-black block whitespace-nowrap text-opacity-70 hover:text-opacity-100"
              ><span className="sg-translate">Careers</span></a>
          </li>
        </ul>

        <ul className="grid sm:gap-5 gap-3 text-black list-none">
          <li className="font-semibold uppercase text-opacity-90">Follow Us</li>
          <li>
            <a
              href="https://www.linkedin.com/company/supreme-group-company/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-black text-opacity-70 hover:text-opacity-100 whitespace-nowrap xl:text-base text-sm font-normal transition-all duration-300"
              >LinkedIn</a>
          </li>
        </ul>
      </div>
    </div>

 
    <div
      className="flex gap-3 md:flex-row flex-col justify-between items-center blade-top-padding-xl"
    >
      <h6 className="md:block hidden text-sm text-black whitespace-nowrap">
        ©2024. All Rights Reserved.
      </h6>
      <h6 className="md:block hidden text-sm text-black whitespace-nowrap">
        Supreme House, 110, 16th Road, Chembur, Mumbai – 400071.
      </h6>
      <h6 className="md:hidden block text-sm text-black whitespace-nowrap">
        ©2024. All Rights Reserved.
      </h6>
    </div>
  </div>
    </footer>
  );
}
