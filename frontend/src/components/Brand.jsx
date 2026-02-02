import custom1 from "../customize-brands/custom1.jpg"
// import custom2 from "../customize-brands/custom2.jpg"
// import custom3 from "../customize-brands/custom3.jpg"


const Brand = () => {
return( 
<div className="p-20">
    <h2>Customize Your Brand Experience</h2>
    <p>Tailor colors, packaging, and themes to perfectly match your corporate identity</p>
    
    <div className="h-[240px]">
        <img src={custom1} alt="" className="w-full h-full object-cover"/>
    </div>
    
</div>
)
}
export default Brand