import USER from './assets/user.png'
import LOGO from './assets/logo.jpg'
import ILL1 from './assets/Illustration 1.png'
import LOCATION from './assets/location.png'
import SERVER from './assets/Server.png'
import ILL2 from './assets/Illustration 2.png'
import GROUP1 from './assets/Group 1120.png'
import FREE from './assets/Free.png'
import GROUP2 from './assets/Group 1223.png'
import GLOBAL from './assets/Huge Global.png'
import SPONSOR1 from './assets/Mask Group.png'
import SPONSOR2 from './assets/Mask Group (1).png'
import SPONSOR3 from './assets/Mask Group (2).png'
import SPONSOR4 from './assets/Mask Group (3).png'
import SPONSOR5 from './assets/Mask Group (4).png'
import PROFILE_1 from './assets/profile_1.png'
import PROFILE_2 from './assets/profile_2.png'
import PROFILE_3 from './assets/profile_3.png'
import { useState } from 'react'


const App = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white mx-4 lg:mx-20 lg:my-14">
      <section className="sticky top-0 z-50 bg-amber-50 flex justify-between items-center px-4 lg:grid lg:grid-cols-[1fr_3fr_2fr] h-16">
        {/* Logo */}
        <div>
          <img src={LOGO} alt="logo" className="h-10" />
        </div>

        {/* Menu List */}
        <div
          className={`${open ? "flex flex-col absolute top-16 left-0 w-full bg-amber-50 p-4 space-y-4" : "hidden"} lg:flex lg:flex-row lg:justify-center lg:space-x-8 lg:relative lg:top-0 lg:w-auto lg:bg-transparent lg:p-0`}
        >
          <ul className="flex flex-col lg:flex-row justify-center items-center space-y-4 lg:space-y-0 lg:space-x-8 text-gray-700 font-bold text-lg">
            <li className="relative group">
              <a href="" className="pb-1">About</a>
              <span className="absolute w-0 left-0 bottom-0 h-0.5 bg-red-500 group-hover:w-full transition-all"></span>
            </li>
            <li className="relative group">
              <a href="" className="pb-1">Features</a>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all"></span>
            </li>
            <li className="relative group">
              <a href="" className="pb-1">Pricing</a>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all"></span>
            </li>
            <li className="relative group">
              <a href="" className="pb-1">Testimonials</a>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all"></span>
            </li>
            <li className="relative group">
              <a href="" className="pb-1">Help</a>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all"></span>
            </li>
          </ul>
        </div>

        {/* Sign Up & Menu */}
        <div className="flex items-center space-x-4">
          <a href="" className="font-bold">Sign In</a>
          <a href="" className="px-5 py-2 font-bold border border-red-500 rounded-3xl hover:border-2">Sign Up</a>

          {/* Hamburger */}
          <div
            className="lg:hidden w-6 h-6 flex flex-col justify-center space-y-1 cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <span className={`block h-0.5 bg-black transition-transform duration-300 ${open ? "rotate-45 translate-y-1.5" : ""}`}></span>
            <span className={`block h-0.5 bg-black transition-all duration-300 ${open ? "opacity-0" : ""}`}></span>
            <span className={`block h-0.5 bg-black transition-transform duration-300 ${open ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
          </div>
        </div>
      </section>

      <section className='grid sm:grid-cols-1 lg:grid-cols-2 gap-4 mt-20'>
        <div>
          <h1 className='text-gray-950 font-serif text-4xl sm:text-3xl'>Want anything to be easy with <span className='font-bold'>LaslesVPN</span>.</h1>
          <p className='mt-10 mb-20 text-gray-700'>Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.</p>
          <a href="" className='bg-red-500 text-white lg:px-10 lg:py-3.5 px-6 py-2.5 rounded-lg hover:bg-red-600 font-bold uppercase shadow-xl'>Get Started</a>
        </div>
        <div>
          <img src={ILL1} alt="" />
        </div>
      </section>
      <section className='grid grid-cols-3 px-4 py-6 mt-8 md:px-8 md:py-10 lg:px-10 lg:py-16'>
        <div className='flex items-center space-x-4'>
          <img src={USER} alt="user" />
          <ul>
            <li className='font-bold text-2xl'>90+</li>
            <li className='text-gray-500 font-bold'>Users</li>
          </ul>
        </div>
        <div className='flex items-center space-x-4'>
          <img src={LOCATION} alt="location" />
          <ul>
            <li className='font-bold text-2xl'>30+</li>
            <li className='text-gray-500 font-bold'>Locations</li>
          </ul>
        </div>
        <div className='flex items-center space-x-4'>
          <img src={SERVER} alt="Server" />
          <ul>
            <li className='font-bold text-2xl '>50+</li>
            <li className='text-gray-500 font-bold'>Servers</li>
          </ul>
        </div>

      </section>
      <section className='grid grid-cols-1 lg:grid-cols-2 gap-4 mt-20'>
        <div>
          <img src={ILL2} alt="Illustration 2" />
        </div>
        <div>
          <h1 className='font-bold text-3xl font-serif'>We Provide Many Features You Can Use</h1>
          <p className='mt-10 text-gray-500'>You can explore the features that we provide with fun and have their own functions each feature.</p>
          <ul className='mt-10 space-y-2 text-gray-500'>
            <li className='flex space-x-2.5 py-2'><img src={GROUP1} alt="Group 1120" /><p>Powerfull online protection.</p></li>
            <li className='flex space-x-2.5 py-2'><img src={GROUP1} alt="Group 1120" /><p>Internet without borders.</p></li>
            <li className='flex space-x-2.5 py-2'><img src={GROUP1} alt="Group 1120" /><p>Supercharged VPN</p></li>
            <li className='flex space-x-2.5 py-2'><img src={GROUP1} alt="Group 1120" /><p>No specific time limits.</p></li>
          </ul>
        </div>
      </section>
      <section className='py-10 mt-5 lg:mt-10 lg:py-20'>
        <div className='flex flex-col justify-center items-center space-x-4'>
          <h1 className='text-3xl font-bold font-serif'>Choose Your Plan</h1>
          <p className='text-gray-500 mt-5'>Let's choose the package that is best for you and explore it happily and cheerfully.</p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10'>
          <div className=' flex items-center flex-col w-full bg-gray-100 border border-gray-300 rounded-xl p-8'>
            <img src={FREE} alt="Free" className='' />
            <h1 className='text-2xl font-bold font-serif mt-8'>Free Plan</h1>
            <ul className='mt-8 space-y-2'>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Unlimited Bandwitch</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Encrypted Connection</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>No Traffic Logs</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Works on All Devices</p></li>
            </ul>
            <h1 className='font-bold text-2xl mt-8'>Free</h1>
            <a href="" className='mt-10 border text-red-500 py-1.5 px-10 font-bold border-red-500 rounded-3xl hover:border-2'>Select</a>
          </div>
          <div className=' flex items-center flex-col w-full bg-gray-100 border border-gray-300 rounded-xl p-8'>
            <img src={FREE} alt="Free" className='' />
            <h1 className='text-2xl font-bold font-serif mt-8'>Standard Plan</h1>
            <ul className='mt-8 space-y-2'>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Unlimited Bandwitch</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Encrypted Connection</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Yes Traffic Logs</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Works on All Devices</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Connect Anyware</p></li>
            </ul>
            <h1 className='font-bold text-2xl mt-8'>9$ <span className='text-gray-500'>/Mo</span></h1>
            <a href="" className='mt-10 border text-red-500 py-1.5 px-10 font-bold border-red-500 rounded-3xl hover:border-2'>Select</a>
          </div>
          <div className=' flex items-center flex-col w-full bg-gray-100 border border-gray-300 rounded-xl p-8'>
            <img src={FREE} alt="Free" className='' />
            <h1 className='text-2xl font-bold font-serif mt-8'>Perimium Plan</h1>
            <ul className='mt-8 space-y-2'>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Unlimited Bandwitch</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Encrypted Connection</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Yes Traffic Logs</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Works on All Devices</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Connect Anyware</p></li>
              <li className='flex space-x-2'><img src={GROUP2} alt="Group 1223" /><p>Get New Features</p></li>
            </ul>
            <div> 
            </div>
            <h1 className='font-bold text-2xl mt-8'>12$<span className='text-gray-500'>/Mo</span></h1>
            <a href="" className='mt-10 border bg-red-500 text-white py-1.5 px-10 font-bold border-red-500 rounded-3xl hover:bg-red-600'>Select</a>
          </div>
        </div>
      </section>
      <section className='py-20 mt-10'>
        <div className='flex flex-col justify-center items-center space-x-4  space-y-8'>
          <h1 className='mt-10 text-3xl font-bold font-serif'>Huge Global Network of Fast VPN</h1>
          <p className='text-gray-500'>See <span className='font-bold'>LaslesVPN</span> everywhere to make it easier for you when you move locations.</p>
        </div>
        <div className='mt-40'>
          <img src={GLOBAL} alt="Huge Global" />
        </div>
        <div className='flex justify-center items-center mt-20 space-x-4'>
          <img src={SPONSOR1} alt="Sponsor 1" />
          <img src={SPONSOR2} alt="Sponsor 1" />
          <img src={SPONSOR3} alt="Sponsor 1" />
          <img src={SPONSOR4} alt="Sponsor 1" />
          <img src={SPONSOR5} alt="Sponsor 1" />
      </div>
      </section>
      <section className="mt-16">
        {/* Heading */}
        <div className="flex flex-col items-center text-center px-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Trusted by Thousands of Happy Customer
          </h1>
          <p className="text-gray-500 mt-4 max-w-2xl">
            These are the stories of our customers who have joined us with great
            pleasure when using this crazy feature.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Card */}
          <div className="border border-red-500 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              {/* Profile */}
              <div className="flex items-center space-x-4">
                <img
                  src={PROFILE_1}
                  alt="Profile 1"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">Viezh Robert</h3>
                  <p className="text-sm text-gray-500">Warsaw, Poland</p>
                </div>
              </div>
              {/* Rating */}
              <div className="flex items-center space-x-1">
                <p className="text-gray-800 font-medium">4.5</p>
                <span className="text-orange-400">★</span>
              </div>
            </div>

            {/* Content */}
            <p className="text-gray-600 mt-4 leading-relaxed">
              “Wow... I am very happy to use this VPN, it turned out to be more than
              my expectations and so far there have been no problems. LaslesVPN always
              the best”.
            </p>
          </div>

          {/* Example of a gray-bordered card */}
          <div className="border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <img
                  src={PROFILE_2}
                  alt="Profile 2"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">Yessica Christy</h3>
                  <p className="text-sm text-gray-500">Shanxi, China</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <p className="text-gray-800 font-medium">4.5</p>
                <span className="text-orange-400">★</span>
              </div>
            </div>
            <p className="text-gray-600 mt-4 leading-relaxed">
              “I like it because I like to travel far and still can connect with high
              speed.”.
            </p>
          </div>

          {/* Another gray-bordered card */}
          <div className="border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <img
                  src={PROFILE_3}
                  alt="Profile 3"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">Kim Young Jou</h3>
                  <p className="text-sm text-gray-500">Seoul, South Korea</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <p className="text-gray-800 font-medium">4.5</p>
                <span className="text-orange-400">★</span>
              </div>
            </div>
            <p className="text-gray-600 mt-4 leading-relaxed">
              “This is very unusual for my business that currently requires a virtual
              private network that has high security.”.
            </p>
          </div>
        </div>

        {/* Slider Controls (bottom dots + arrows) */}
        <div className="flex justify-between items-center mt-8 px-4">
          {/* Dots */}
          <div className="flex space-x-2">
            <span className="w-6 h-2 bg-red-500 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          </div>

          {/* Arrows */}
          <div className="flex space-x-4">
            <button className="w-10 h-10 rounded-full border border-red-500 flex items-center justify-center text-red-500 hover:bg-red-50">
              ←
            </button>
            <button className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white">
              →
            </button>
          </div>
        </div>
      </section>

      <section className="mt-20">
      {/* Subscribe Banner */}
      <div className="bg-white shadow-md rounded-xl p-10 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Subscribe Now for <br /> Get Special Features!
          </h2>
          <p className="text-gray-500 mt-2">
            Let's subscribe with us and find the fun.
          </p>
        </div>
        <button className="mt-6 md:mt-0 bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-3 rounded-lg shadow-md">
          Subscribe Now
        </button>
      </div>
      
      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2">
              <img src={LOGO} alt="LaslesVPN Logo" className="w-6 h-2" />
              <h3 className="font-bold text-lg text-gray-800">LaslesVPN</h3>
            </div>
            <p className="text-gray-500 mt-4">
              <span className="font-semibold text-gray-800">LaslesVPN</span> is a
              private virtual network that has unique features and has high security.
            </p>
      
            {/* Social icons */}
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
      
            <p className="text-gray-400 text-sm mt-6">©2020 LaslesVPN</p>
          </div>
      
          {/* Product */}
          <div>
            <h4 className="font-semibold text-gray-800">Product</h4>
            <ul className="mt-4 space-y-2 text-gray-500">
              <li><a href="#">Download</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Locations</a></li>
              <li><a href="#">Server</a></li>
              <li><a href="#">Countries</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
      
          {/* Engage */}
          <div>
            <h4 className="font-semibold text-gray-800">Engage</h4>
            <ul className="mt-4 space-y-2 text-gray-500">
              <li><a href="#">LaslesVPN ?</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Tutorials</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
      
          {/* Earn Money */}
          <div>
            <h4 className="font-semibold text-gray-800">Earn Money</h4>
            <ul className="mt-4 space-y-2 text-gray-500">
              <li><a href="#">Affiliate</a></li>
              <li><a href="#">Become Partner</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </section>


      
    </div>
  )
}

export default App
