import React from "react";

export default function Gallery() {
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>

            {/* Header Section */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-gray-800">UrbanCert <span className="text-green-500 ">Gallery</span></h1>
                    <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
                        Explore our latest styles and premium fashion pieces crafted for trendsetters.
                    </p>
                </div>

                {/* Gallery Section */}
                <div className="flex items-center gap-6 h-[400px] w-full max-w-6xl mt-10 mx-auto">
                    {/* Card 1 */}
                    <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
                        <img
                            className="h-full w-full object-cover object-center"
                            src="https://images.unsplash.com/photo-1617032869698-583c00770254?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8U3RyZWV0d2VhciUyMEphY2tldHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                            alt="Streetwear Jacket"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <h1 className="text-3xl font-semibold">Urban Streetwear</h1>
                            <p className="text-sm text-gray-200">
                                Bold, comfortable, and made to stand out in every crowd.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
                        <img
                            className="h-full w-full object-cover object-center"
                            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&h=400&auto=format&fit=crop"
                            alt="Denim Collection"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <h1 className="text-3xl font-semibold">Denim Essentials</h1>
                            <p className="text-sm text-gray-200">
                                Classic fits and sustainable denim that defines modern fashion.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
                        <img
                            className="h-full w-full object-cover object-center"
                            src="https://images.unsplash.com/photo-1586878341341-b2fe743d5ddf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687 "
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <h1 className="text-3xl font-semibold">Luxury Accessories</h1>
                            <p className="text-sm text-gray-200">
                                Elevate your look with handpicked pieces that speak sophistication.
                            </p>
                        </div>
                    </div>
                    {/* card 4 */}
                    <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
                        <img
                            className="h-full w-full object-cover object-center"
                            src="https://plus.unsplash.com/premium_photo-1667161529094-16ba30fa00a0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8THV4dXJ5JTIwQWNjZXNzb3JpZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
                            alt="Luxury Accessories"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <h1 className="text-3xl font-semibold">Modern Footwear</h1>
                            <p className="text-sm text-gray-200">
                                Step up your street style with premium sneakers and urban kicks.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
