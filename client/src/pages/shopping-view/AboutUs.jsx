import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
    HeartHandshake,
    ShieldCheck,
    Truck,
    Star,
    ShoppingBag,
    Users,
    ShoppingCart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/shopping-view/Footer";

const AboutUs = () => {
    return (
        <>
            <div className="min-h-screen bg-white px-6 py-16 flex flex-col items-center">
                <div className="max-w-6xl text-center">
                    {/* Header Section */}
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6 flex justify-center items-center gap-2">
                        About   <ShoppingCart className="h-10 w-10 ml-5 text-green-500" />
                        <span className="font-bold">
                            <span className="text-green-500">Urban</span>
                            <span className="text-yellow-500">Cart</span>
                        </span>
                    </h1>
                    <p className="text-gray-600 text-lg leading-relaxed mb-12">
                        Welcome to{" "}
                        <span className="font-semibold text-gray-900">UrbanCart</span> — your
                        one-stop online shopping destination where quality meets convenience.
                        We bring you the best of style, essentials, and trends to elevate your
                        everyday living.
                    </p>

                    {/* Mission Card */}
                    <Card className="bg-gradient-to-r from-green-50 to-yellow-50 border-none shadow-sm hover:shadow-md transition-all duration-300 mb-16">
                        <CardHeader>
                            <h2 className="text-2xl font-semibold text-gray-800">
                                Our Mission
                            </h2>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 leading-relaxed text-base">
                                At{" "}
                                <span className="font-semibold text-gray-900">UrbanCart</span>,
                                our goal is to provide high-quality products at fair prices —
                                making shopping simple, secure, and enjoyable for everyone. We
                                focus on trust, innovation, and customer satisfaction at every
                                step.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Core Values Section */}
                    <h2 className="text-3xl font-bold mb-10 text-gray-800">
                        Our Core Values
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <ShieldCheck className="h-12 w-12 text-green-500 mx-auto" />,
                                title: "Quality You Can Trust",
                                desc: "Every product on UrbanCart is handpicked for quality, durability, and style.",
                            },
                            {
                                icon: <HeartHandshake className="h-12 w-12 text-yellow-500 mx-auto" />,
                                title: "Customer First",
                                desc: "We believe in creating happy customers through seamless service and genuine care.",
                            },
                            {
                                icon: <Truck className="h-12 w-12 text-green-500 mx-auto" />,
                                title: "Fast & Reliable Delivery",
                                desc: "From checkout to your doorstep — your orders arrive quickly and safely.",
                            },
                        ].map((item, index) => (
                            <Card
                                key={index}
                                className="border-none shadow hover:shadow-lg hover:scale-105 transition-all duration-300 text-center py-10"
                            >
                                <CardContent>
                                    {item.icon}
                                    <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-800">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Why Choose Us Section */}
                    <h2 className="text-3xl font-bold mt-20 mb-10 text-gray-800">
                        Why Choose UrbanCart?
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Star className="h-10 w-10 text-yellow-400 mx-auto" />,
                                title: "Top-Rated Products",
                                desc: "We partner only with trusted brands to bring you premium quality.",
                            },
                            {
                                icon: <Users className="h-10 w-10 text-green-500 mx-auto" />,
                                title: "Trusted Community",
                                desc: "Thousands of happy customers rely on UrbanCart for their daily needs.",
                            },
                            {
                                icon: <ShoppingBag className="h-10 w-10 text-yellow-500 mx-auto" />,
                                title: "Hassle-Free Shopping",
                                desc: "From search to checkout, enjoy a smooth and secure shopping experience.",
                            },
                        ].map((item, index) => (
                            <Card
                                key={index}
                                className="border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center py-10"
                            >
                                <CardContent>
                                    {item.icon}
                                    <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-800">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Closing Note */}
                    <p className="mt-20 text-gray-600 text-base leading-relaxed">
                        Thank you for choosing{" "}
                        <span className="font-semibold text-gray-900">UrbanCart</span>. We're
                        dedicated to making your shopping experience easier, faster, and
                        better every day.
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default AboutUs;
