function Cta() {
  return (
    <section className="bg-[#3A3054] pt-[57px] pb-[57px] bg-[url('./cta-top-left.svg'),url('./cta-bottom-left.svg'),url(./cta-top-right.svg)] bg-no-repeat bg-[position:top_left,bottom_left,top_right]">
      <div className="container">
        <div className="flex flex-col gap-[32px] items-center justify-center">
          <h2 className="font-[700] text-[40px] leading-[48px] tracking-[-1px] text-white">
            Boost your links today
          </h2>
          <button className="w-[197px] h-[56px] bg-[#2BD0D0] rounded-[28px] font-[700] text-[20px] text-[#FFFFFF] cursor-pointer">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cta;
