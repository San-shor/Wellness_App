 
import { 
  Dumbbell, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Send
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="w-6 h-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">
                FIT<span className="text-orange-500">FORCE</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Elite training programs designed to transform your body and mindset.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 hover:bg-orange-100 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 hover:bg-orange-100 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 hover:bg-orange-100 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {['Programs', 'Approach', 'Success Stories', 'FAQ'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-orange-500 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="w-4 h-4 text-orange-400" />
                support@fitforce.com
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="w-4 h-4 text-orange-400" />
                +880 1234 567 890
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4 text-orange-400" />
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Stay Updated</h3>
            <p className="text-sm text-gray-500 mb-4">
              Get training tips and program updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-gray-50 border border-gray-200 px-4 py-2 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <button className="bg-orange-500 text-white px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} FITFORCE. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;