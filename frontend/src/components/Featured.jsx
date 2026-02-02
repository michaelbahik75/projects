import { Link } from "react-router-dom";

function Featured() {
    return (
        <>
            <div className="p-10 grid grid-cols-3  items-stretch gap-4 text-white">

                {/* first column */}
                <div className="flex flex-col h-[800px] ">
                    <h1 className="font-bold text-8xl">Featured <br />Collection </h1>
                    <p className="mt-5 mb-5">Discover our curated selection of premium corporate wear and accessories</p>

                    <div className="relative w-full  rounded-xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1705909237050-7a7625b47fac?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="bag-img"
                            className="rounded-xl w-full h-[600px] object-cover"
                        />
                        {/* TEXT */}
                        <div className="absolute inset-0 flex flex-col justify-end px-6">
                            <h2 className="font-bold text-xl">Bags</h2>
                            <p>Stylish and functional bags designed for the modern professional—crafted to complement your daily hustle with ease, durability, and timeless design.</p>
                            <Link to="/about" className="px-4 py-2 hover:text-blue-400">
                                View All
                            </Link>
                        </div>
                    </div>
                </div>

                {/* second grid */}
                <div className=" grid grid-rows-2 h-[800px] gap-4">

                    {/* Image */}
                    <div className="relative rounded-xl h-[390px] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1577212017184-80cc0da11082?q=80&w=687&auto=format&fit=crop"
                            alt="bag-img"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Text */}
                    <div className="relative border bg-white text-black rounded-xl p-6 flex flex-col justify-center items-center">
                        <h2 className="font-bold text-4xl">50% sale in Shoes</h2>
                        <p className="text-2xl mt-2">
                            Designed for movement and style, these shoes deliver all-day comfort and a sleek look for any occasion.                        </p>
                        <button className="px-4 py-2 border border-solid border-black mt-10">
                            View All Products
                        </button>
                         <div className="absolute inset-0 bg-black/30"></div>
                    </div>

                </div>


                {/* third column */}
                <div>
                    <div className="relative w-full h-[800px] rounded-xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8amVhbnN8ZW58MHx8MHx8fDA%3D"
                            alt="bag-img"
                            className="rounded-xl w-full h-full object-cover"
                        />
                        {/* TEXT */}
                        <div className="absolute inset-0 flex flex-col justify-end p-6">
                            <h2 className="font-bold text-xl">Denims</h2>
                            <p>Elevate your wardrobe with premium denims designed for durability, confidence, and effortless style.</p>

                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
export default Featured