import { useEffect, useState } from "react";
import logo from "./assets/branding/logo.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import shed1 from "./assets/images/shed1.jpeg";
import shed2 from "./assets/images/shed2.jpeg";
import shed3 from "./assets/images/shed3.jpeg";
import shed4 from "./assets/images/shed4.jpeg";
import shed5 from "./assets/images/shed5.jpeg";
import shed6 from "./assets/images/shed6.jpeg";
import shed7 from "./assets/images/shed7.jpeg";
import shed8 from "./assets/images/shed8.jpeg";
import shed9 from "./assets/images/shed9.jpeg";
import shed10 from "./assets/images/shed10.jpeg";
import shed11 from "./assets/images/shed11.jpeg";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  
  const [form, setForm] = useState({

  name: "",
  phone: "",
   location: "",
  projectType: "",
  message: ""
});

const [success, setSuccess] = useState("");
const [loading, setLoading] = useState(false);

const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
setLoading(true);
  try {
    console.log(form);
    const response = await fetch("http://localhost:5000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      
      body: JSON.stringify(form)
    });

    const data = await response.json();

    setSuccess("Enquiry submitted successfully!");
    setLoading(false);
    setForm({
      name: "",
      phone: "",
       location: "",
      projectType: "",
      message: ""
    });

  } catch (error) {
    setLoading(false);
    console.log(error);
    alert("Server error. Try again.");
  }
};

const [menuOpen, setMenuOpen] = useState(false);
useEffect(() => {
  AOS.init({
    duration: 1200,
    once: true,
  }); const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });
    const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("SUBMIT CLICKED");

  try {
    const response = await fetch(
      "http://localhost:5000/api/enquiries",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

    const data = await res.json();
    alert(data.message);

    // reset form after success
    setForm({
      name: "",
      phone: "",
       location: "",
      projectType: "",
      message: ""
    });

  } catch (error) {
    alert("Something went wrong");
  }
};
}, []);
  const heroImages = [
    shed1,
    shed2,
    shed3,
    shed4,
    shed5,
    shed6,
    shed7,
    shed8,
    shed9,
    shed10,
    shed11,
  ];
const projects = [
  {
    image: shed1,
    title: "Industrial Warehouse Shed",
    description: "Heavy-duty industrial warehouse construction with premium steel fabrication.",
  },

  {
    image: shed2,
    title: "Factory Roofing Structure",
    description: "Durable roofing solutions for factories and manufacturing units.",
  },

  {
    image: shed3,
    title: "Commercial Steel Shed",
    description: "Modern commercial shed design with long-lasting durability.",
  },

  {
    image: shed4,
    title: "Poultry Farm Shed",
    description: "Ventilated poultry shed construction for efficient farming operations.",
  },

  {
    image: shed5,
    title: "Warehouse Fabrication",
    description: "Custom warehouse steel fabrication and roofing systems.",
  },

  {
    image: shed6,
    title: "Industrial Roofing",
    description: "Premium industrial roofing and weather-resistant structures.",
  },
];
const reviews = [
  {
    name: "Rahul Sharma",
    review:
      "Excellent shed construction quality and timely delivery. Highly professional team.",
  },

  {
    name: "Amit Das",
    review:
      "Very satisfied with the warehouse roofing project. Strong materials and great workmanship.",
  },

  {
    name: "Sanjay Verma",
    review:
      "SD Enterprises delivered our factory shed exactly as promised. Recommended for industrial projects.",
  },
];
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-amber-50/65 backdrop-blur-md shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

         <div className="flex items-center gap-3">

  <img
    src={logo}
    alt="SD Enterprise"
className="w-14 h-14 object-cover rounded-full border-2 border-white shadow-lg"
  />

  <div>
    <h1 className="text-2xl font-bold text-blue-900">
      SD Enterprise
    </h1>

    <p className="text-sm text-gray-600">
      Sayantan Das
    </p>
  </div>

</div>

          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#" className="hover:text-yellow-500 transition">
              Home
            </a>

            <a href="#" className="hover:text-yellow-500 transition">
              Catalogue
            </a>

            <a href="#" className="hover:text-yellow-500 transition">
              Reviews
            </a>

            <a href="#" className="hover:text-yellow-500 transition">
              Contact
            </a>
          </nav><button
  className="md:hidden text-3xl"
  onClick={() => setMenuOpen(!menuOpen)}
>
  ☰
</button>

                </div>{/* Mobile Menu */}
{menuOpen && (

  <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-5 text-lg font-medium">

    <a
      href="#"
      className="block hover:text-orange-500"
    >
      Home
    </a>

    <a
      href="#"
      className="block hover:text-orange-500"
    >
      Catalogue
    </a>

    <a
      href="#"
      className="block hover:text-orange-500"
    >
      Reviews
    </a>

    <a
      href="#"
      className="block hover:text-orange-500"
    >
      Contact
    </a>
<a
  href="/login"
  className="hover:text-yellow-500 transition"
>
  Admin
</a>
  </div>

)}
      </header>

      {/* Hero Section */}
<section className="relative h-screen overflow-hidden flex items-center justify-center">
          {/* Carousel */}
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          speed={1200}
          loop={true}
          className="absolute inset-0 w-full h-full"
        >
          {heroImages.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image}
                alt={`shed-${index}`}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Dark Overlay */}

<div className="absolute inset-0 bg-black/45 z-10"></div>
        {/* Hero Content */}
<div className="absolute inset-0 z-30 flex items-center justify-center">
        <div
  data-aos="fade-up"
  className="max-w-5xl text-center px-6 text-white"
>
            <img
  src={logo}
  alt="SD Enterprises"
className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 object-cover rounded-full border-4 border-white shadow-2xl"/>
            <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-blue-400">
             SD ENTERPRISE
            </h2>

            <p className="text-lg md:text-2xl text-white mb-10 leading-relaxed">
      Industrial shed construction, warehouse fabrication,
roofing solutions, poultry sheds, and steel structures
built with modern engineering and trusted workmanship.
            </p>

            <div className="flex flex-wrap justify-center gap-5">

<button className="bg-blue-500 hover:bg-yellow-500 px-8 py-4 rounded-2xl text-lg font-semibold transition shadow-xl">
                  Explore Catalogue
              </button>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                className="bg-blue-500 hover:bg-yellow-500 px-8 py-4 rounded-2xl text-lg font-semibold transition shadow-xl"
              >
                Get Free Quote
              </a>

            </div>
          </div>
        </div>
      </section>
{/* Project Catalogue */}
<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <h2 className="text-5xl font-bold mb-5">
        Our Projects
      </h2>

      <p className="text-gray-600 text-lg max-w-3xl mx-auto">
        Explore our latest industrial shed construction,
        warehouse fabrication, roofing, and steel structure projects.
      </p>

    </div>

<div
  data-aos="fade-up"
  className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
>
      {projects.map((project, index) => (

        <div
          key={index}
          className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
        >

          <img
            src={project.image}
            alt={project.title}
            className="h-72 w-full object-cover"
          />

          <div className="p-6">

            <h3 className="text-2xl font-bold mb-3">
              {project.title}
            </h3>

            <p className="text-gray-600 mb-6">
              {project.description}
            </p>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition">
              View Details
            </button>

          </div>
        </div>

      ))}

    </div>

  </div>
</section>

{/* Customer Reviews */}
<section className="py-24 bg-gray-100">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <h2 className="text-5xl font-bold mb-5">
        Customer Reviews
      </h2>

      <p className="text-gray-600 text-lg">
        Trusted by industrial and commercial clients.
      </p>

    </div>

<div
  data-aos="fade-up"
  className="grid md:grid-cols-3 gap-10"
>

      {reviews.map((review, index) => (

        <div
          key={index}
          className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition duration-300"
        >

          <div className="flex mb-5 text-yellow-400 text-2xl">
            ★★★★★
          </div>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            "{review.review}"
          </p>

          <h3 className="text-xl font-bold text-orange-500">
            {review.name}
          </h3>

        </div>

      ))}

    </div>

  </div>
</section>
{/* Contact Section */}
<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <h2 className="text-5xl font-bold mb-5">
        Contact Us
      </h2>

      <p className="text-gray-600 text-lg">
        Get in touch for shed construction, warehouse fabrication,
        roofing solutions, and industrial projects.
      </p>

    </div>

<div
  data-aos="fade-up"
  className="grid md:grid-cols-2 gap-16 items-start"
>

      {/* Contact Info */}
      <div>

        <h3 className="text-3xl font-bold mb-8">
          SD Enterprises
        </h3>

        <div className="space-y-6 text-lg">

          <p>
            📞 <span className="font-semibold">Phone:</span> +91 9330519714
          </p>

          <p>
            📧 <span className="font-semibold">Email:</span> info@sdenterprises.com
          </p>

          <p>
            📍 <span className="font-semibold">Location:</span> West Bengal, India
          </p>

          <p>
            🏗️ Industrial sheds, roofing, steel fabrication,
            warehouse construction, poultry sheds, and custom projects.
          </p>

        </div>

      </div>

      {/* Contact Form */}
      <form  onSubmit={handleSubmit} className="bg-gray-100 p-10 rounded-3xl shadow-xl space-y-6">

        <input
        name="name"
        onChange={handleChange}
        value={form.name}
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-orange-500"
        />

        <input
          type="tel"
                  onChange={handleChange}
        value={form.phone}
        name="phone"
        onChange={handleChange}
          placeholder="Phone Number"
          className="w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-orange-500"
        />

<input
  type="text"
  name="location"
  value={form.location}
  onChange={handleChange}
  placeholder="Your Location"
  className="w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-orange-500"
/>


        <input  
        type="text"
  name="projectType"
  value={form.projectType}
  onChange={handleChange}
  placeholder="Project Type"
          className="w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-orange-500"
        />

    <textarea
  name="message"
  value={form.message}
  onChange={handleChange}
  placeholder="Message"
          className="w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-orange-500"
        ></textarea>
{success && (
  <p className="text-green-600 font-semibold text-center">
    {success}
  </p>
)}

        <button
          type="submit"   disabled={loading}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-lg font-semibold transition"
        >
          {loading ? "Sending..." : "Send Enquiry"}
        
        </button>

      </form>

    </div>

  </div>
</section>
      {/* About Section */}
      <section className="py-24 bg-blue-100">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <img
              src={shed3}
              alt="shed"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>

            <h3 className="text-5xl font-bold mb-6 text-blue-400">
              Trusted Shed Construction Experts
            </h3>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              We specialize in industrial shed construction,
              steel fabrication, warehouse roofing,
              poultry sheds, and commercial structures
              with long-lasting durability and modern designs.
            </p>

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h4 className="text-4xl font-bold text-blue-600">
                  10+
                </h4>

                <p className="mt-2 text-gray-600">
                  Years Experience
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h4 className="text-4xl font-bold text-blue-600">
                  500+
                </h4>

                <p className="mt-2 text-gray-600">
                  Projects Completed
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

<footer className="bg-black text-white py-6 text-center">

  <a
    href="/login"
    className="text-gray-400 hover:text-white transition"
  >
    Admin Login
  </a>

</footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/9330519714"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-full shadow-2xl font-bold z-50 transition"
      >
        WhatsApp
      </a>

    </div>
  );
}