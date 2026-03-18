import bannerImg from "../assets/banner.png";

export default function Banner() {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center">

      <img
        src={bannerImg}
        alt="banner background"
        className="absolute w-full h-full object-cover"
      />

 
      <div className="absolute inset-0 bg-black/25"></div>


      <div className="relative z-10 text-center text-white max-w-2xl">
        <h1 className="text-5xl font-bold leading-snug">
          Best food for your taste
        </h1>
        <p className="mt-4 text-lg">
          Discover delectable cuisine and unforgettable moments in our
          welcoming, culinary haven.
        </p>
        <div className="mt-6 flex justify-center gap-4">
         <button
  className="bg-[#800000] text-white px-6 py-3 rounded-full 
             hover:bg-black 
             transition-colors duration-400 ease-in-out"
>
  Book A Table
</button>

          <button
  className="border border-white px-6 py-3 rounded-full 
             hover:bg-red-600 hover:text-white 
             transition-colors duration-500 ease-in-out
             hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-500"
>
  Explore Menu
</button>

        </div>
      </div>
    </section>
  );
}
