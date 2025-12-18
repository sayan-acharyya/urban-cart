import React, { useState } from "react";
import axios from "axios";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { User, Mail, MessageSquare, MapPin, Phone, Facebook, Instagram, Twitter } from "lucide-react";
import { Footer } from "@/components/shopping-view/Footer";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (!formData.name || !formData.email || !formData.message) {
      setError("All fields are required.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:4000/api/message/send-message",
        formData
      );

      if (res.data.success) {
        setSuccess("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-gray-50 to-green-50">
        {/* Left Side - Form */}
        <div className="flex-1 flex flex-col justify-center items-center p-10">
          <div className="max-w-lg w-full">
            <h1 className="text-4xl font-extrabold mb-3 text-gray-900 text-center">
              Get in Touch
            </h1>
            <p className="text-gray-600 text-center mb-8">
              We’d love to hear from you! Send us a message and we’ll respond as soon as possible.
            </p>

            <Card className="border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <h2 className="text-2xl font-semibold text-center text-gray-800 flex items-center justify-center gap-2">
                  <MessageSquare className="h-6 w-6 text-green-500" />
                  Contact Form
                </h2>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-4">
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10"
                    />
                  </div>

                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                  />

                  {error && <p className="text-red-500 text-sm">{error}</p>}
                  {success && <p className="text-green-500 text-sm">{success}</p>}

                  <Button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition-all"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Side - Map & Icons */}
        <div className="flex-1 bg-white flex flex-col justify-center items-center p-8 relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1709562193079-d84611f6a32d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8a29sa2F0YSUyMHNhbHRsYWtlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
            alt="Map"
            className="rounded-2xl shadow-lg w-full h-80 object-cover mb-6"
          />
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-green-500" /> Kolkata Salt-Lake sector-V 710009, India
            </h3>
            <p className="text-gray-600 flex items-center justify-center gap-2 mb-1">
              <Phone className="h-4 w-4 text-green-500" /> +91 98765 43210
            </p>
            <p className="text-gray-600">urbancart@gmail.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-6">
            <a href="#" className="p-2 bg-green-100 hover:bg-green-200 rounded-full transition-all">
              <Facebook className="h-6 w-6 text-green-600" />
            </a>
            <a href="#" className="p-2 bg-green-100 hover:bg-green-200 rounded-full transition-all">
              <Instagram className="h-6 w-6 text-green-600" />
            </a>
            <a href="#" className="p-2 bg-green-100 hover:bg-green-200 rounded-full transition-all">
              <Twitter className="h-6 w-6 text-green-600" />
            </a>
          </div>

          {/* Company Logos */}
          {/* <div className="flex justify-center items-center gap-8 mt-10 opacity-70">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" className="h-10" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg" alt="Node" className="h-10" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg" alt="MongoDB" className="h-10" />
        </div> */}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
