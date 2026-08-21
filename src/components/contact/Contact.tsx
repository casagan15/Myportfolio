import { Mail, Phone, AtSign, MessageSquare, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [fname, setFname] = useState<string>("");
  const [lname, setLname] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fname || !lname || !email || !message) {
      return toast.error("Please complete the required fields.");
    }

    toast.success(`Thank you for messaging Mr./Ms. ${fname} ${lname}`);
  };

  return (
    <section className="bg-gray-100 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 dark:bg-gray-900 text-black dark:text-white transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Let's get in touch!</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3 sm:mt-4">
            You can reach me at the following
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-r from-black to-gray-900 p-5 text-white shadow-lg sm:p-6 md:p-8">
              <h3 className="flex items-center gap-3 text-xl font-semibold mb-4">
                <span className="bg-white/20 p-2 rounded-lg">
                  <Mail size={18} />
                </span>
                Email
              </h3>
              <p className="text-base sm:text-lg mb-3 hover:text-gray-500">
                info.johncasagan23@gmail.com
              </p>
              <p className="mb-4 flex items-start gap-2 text-sm text-gray-600 sm:text-base">
                <MessageSquare size={15} /> I usually email you back within an hour.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-black to-gray-900 p-5 text-white shadow-lg sm:p-6 md:p-8">
              <h3 className="flex items-center gap-3 text-xl font-semibold mb-4">
                <span className="bg-white/20 p-2 rounded-lg">
                  <Phone size={16} />
                </span>
                Phone
              </h3>
              <p className="text-base sm:text-lg mb-3 hover:text-gray-500">+639927934939</p>
              <p className="mb-4 flex items-start gap-2 text-sm text-gray-600 sm:text-base">
                <Clock size={16} /> I'm available weekdays from 9AM to 6PM
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-black to-gray-900 p-5 text-white shadow-lg sm:p-6 md:p-8">
              <h3 className="flex items-center gap-3 text-xl font-semibold mb-6">
                <span className="bg-white/20 p-2 rounded-full">
                  <AtSign size={18} />
                </span>
                Connect with me
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-4">
                <div className="border border-gray-700 p-2 sm:p-4 rounded-xl hover:bg-gray-800 cursor-pointer text-sm sm:text-base">
                  <a href="#">LinkedIn</a>
                </div>
                <div className="border border-gray-700 p-2 sm:p-4 rounded-xl hover:bg-gray-800 cursor-pointer text-sm sm:text-base">
                  <a href="https://github.com/casagan15/">Github</a>
                </div>
                <div className="border border-gray-700 p-2 sm:p-4 rounded-xl hover:bg-gray-800 cursor-pointer text-sm sm:text-base">
                  <a href="https://www.instagram.com/sungjohunn?igsh=MWZ3Nnh5Mmk3enI5dQ==">
                    Instagram
                  </a>
                </div>
                <div className="border border-gray-700 p-2 sm:p-4 rounded-xl hover:bg-gray-800 cursor-pointer text-sm sm:text-base">
                  <a href="https://www.facebook.com/john.escuadro.casagan/">
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8 md:p-10">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">Let's get in touch</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
              Whether you have a project in mind or just want to connect, I'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="border rounded-lg p-2 sm:p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black"
                  value={fname}
                  onChange={(e) => setFname(e.target.value)}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="border rounded-lg p-2 sm:p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black"
                  value={lname}
                  onChange={(e) => setLname(e.target.value)}
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border rounded-lg p-2 sm:p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <textarea
                name="message"
                rows={5}
                placeholder="Write your message here..."
                className="w-full border rounded-lg p-2 sm:p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>

              <button
                type="submit"
                className="min-h-11 w-full rounded-xl bg-gradient-to-r from-black to-gray-900 py-3 text-sm font-medium text-white transition hover:opacity-90 sm:py-4 sm:text-base"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}