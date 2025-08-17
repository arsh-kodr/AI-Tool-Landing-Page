
import { Mail, Twitter, Github, Linkedin, Facebook, Copyright } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0f] text-gray-400 pt-20 pb-10 px-6 sm:px-12 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
  
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            NovaAI
          </h2>
          <p className="mt-4 text-sm text-gray-500">
            Supercharge your workflow with the power of AI. Built for
            creators, developers, and teams who want to move faster.
          </p>

          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-white transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

     
        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Features</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
            <li><a href="#" className="hover:text-white">Integrations</a></li>
            <li><a href="#" className="hover:text-white">API</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Guides</a></li>
            <li><a href="#" className="hover:text-white">Community</a></li>
            <li><a href="#" className="hover:text-white">Docs</a></li>
          </ul>
        </div>
      </div>


      <div className="max-w-7xl mx-auto mt-16 border-t border-white/10 pt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h4 className="text-lg font-semibold text-white mb-2">Subscribe to our newsletter</h4>
          <p className="text-sm text-gray-500">
            Stay in the loop with product updates, tips, and exclusive offers.
          </p>
        </div>
        <form className="flex w-full max-w-md gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-md hover:opacity-90 transition"
          >
            <Mail className="w-5 h-5 inline mr-1" />
            Subscribe
          </button>
        </form>
      </div>

    
      <div className="max-w-7xl mx-auto mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p> <Copyright />  <span> {new Date().getFullYear()} NovaAI. All rights reserved.</span></p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
