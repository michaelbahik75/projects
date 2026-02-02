function Card() {
  return (
    <div className="relative w-full h-full overflow-hidden shadow-lg">
      {/* Image */}
      <img
        src="https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg"
        alt="card"
        className="w-full h-96 object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text */}
      <div className="absolute inset-0 flex flex-col justify-center gap-10 p-10 text-white">
        <h3 className="text-4xl font-semibold ">
          Premium Corporate Collection
        </h3>
        <p className="text-md opacity-80">
          Create custom apparel that speaks your language. From concept to
          creation,
          <br /> we bring your vision to life with premium quality and attention
          to detail.
        </p>
        <div className="flex gap-2">
          <button className="border border-solid bg-white text-black rounded-lg p-2">
            Customize Yours
          </button>
          <button className="border border-solid border-gray-50 bg-transparent rounded-lg p-2">
            Explore Collection
          </button>
        </div>
      </div>
    </div>
  );
}
export default Card;
