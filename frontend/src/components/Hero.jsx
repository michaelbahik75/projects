import React from 'react'
import Card from "./Card.jsx";
import AllProducts from "./AllProducts.jsx";
import Featured from "./Featured.jsx"
import Partner from "./Partner.jsx"
import Customization from "./Customization.jsx"
import Client from "./Client.jsx"

function Hero() {
  return (
    <>
      <div className="">
        <Card />
        <AllProducts />
        <Featured />
        <Partner />
        {/* <Brand /> */}
        <Customization />
        <Client />
      </div>
    </>
  )
}

export default Hero