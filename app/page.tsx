import Image from "next/image";
import Header from "@/components/Header";
import Dashboard from "@/components/dashboard";
import Automotive from "@/components/Automotive";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
export default function Home() {
  return (    
<div>
<Header />
<Dashboard/>
<Automotive />
<Contact/>
<Footer/>
</div>
  );
}
 