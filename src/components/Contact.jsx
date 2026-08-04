import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhone ,FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-300"
    >
      <div className="container mx-auto my-20 px-6 ">
        <h2 className="text-3xl font-bold text-center mb-8">
          Contact <span className="text-3xl  font-bold text-purple">Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact form  */}
          <div>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2 ">
                  Name
                </label>
                <input
                  className="w-full bg-dark-200 border-dark-200 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  id="name" autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 ">
                  Email
                </label>
                <input
                  className="w-full bg-dark-200 border-dark-200 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  id="email" autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="mobile" className="block text-gray-300 mb-2 ">
                  Mobile No.
                </label>
                <input
                  className="w-full bg-dark-200 border-dark-200 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  id="mobile" autoComplete="mobile"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>

          {/* contact information */}
          <div className="space-y-8">
            <div className="flex items-start ">
              <div className="text-purple text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-400">Tatanagar, JH</p>
              </div>
            </div>

            <div className="flex items-start ">
              <div className="text-purple text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-400">humeraofficial2211@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start ">
              <div className="text-purple text-2xl mr-4">
                <FaPhone />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Mobile</h3>
                <p className="text-gray-400">+91 9616479732</p>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-4">Follow me</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-white hover:text-purple transition duration-300"
                >
                  <FaGithub />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-white hover:text-purple transition duration-300"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-white hover:text-purple transition duration-300"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-white hover:text-purple transition duration-300"
                >
                  <FaTwitter />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
