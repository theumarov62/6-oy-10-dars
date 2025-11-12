function Hero() {
  return (
    <section className="pt-[140px] bg-[url(./hero-img.svg)] bg-no-repeat bg-[position:top_40px_right] pb-[222px]">
      <div className="container">
        {/* Hero left */}
        <div className="w-[564px] flex flex-col gap-[38px]">
          <div className="flex flex-col gap-[5px]">
            <h1 className="text-[80px] leading-[90px] tracking-[-2px] font-[700]">
              More than just shorter links
            </h1>
            <p className="font-[500] text-[22px] tracking-[0.15px] leading-[36px] text-[#9E9AA8]">
              Build your brand’s recognition and get detailed insights on how
              your links are performing.
            </p>
          </div>
          <a
            href="#"
            className="w-[197px] h-[56px] border-transparent rounded-[28px] bg-[#2BD0D0] text-[#fff] text-[20px] font-[700] flex items-center justify-center"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
