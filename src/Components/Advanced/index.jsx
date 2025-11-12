import { useEffect, useState } from "react";

function Advanced() {
  const [lang, setLang] = useState("uz");
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch(`https://json-api.uz/api/project/shortly/${lang}`)
      .then((res) => res.json())
      .then((res) => {
        setCards(res.data);
      })
      .catch((error) => {
        alert(error.message);
      });
  }, [lang]);

  return (
    <section className="pt-[100px] bg-[#EFF1F7] pb-[120px]">
      <div className="container mx-auto px-4">
        {/* Info parent */}
        <div className="flex flex-col items-center justify-center gap-4 pb-12 text-center">
          <h2 className="font-bold text-4xl text-[#34313D] tracking-[-1px] leading-[48px]">
            Advanced Statistics
          </h2>
          <p className="font-medium text-lg text-[#9E9AA8] leading-[28px] tracking-[0.12px] max-w-2xl">
            Track how your links are performing across the web with our advanced
            statistics dashboard.
          </p>
        </div>

        {/* Tilni tanlash */}
        <div className="flex justify-center mb-[70px] items-center gap-[5px]">
          <h4 className="text-[20px] font-[700]">Language: </h4>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="border-[2px] border-black rounded-[4px] p-[4px] cursor-pointer"
          >
            <option value="uz">Uzbek</option>
            <option value="en">English</option>
            <option value="ru">Russian</option>
            <option value="ko">Kores</option>
          </select>
        </div>

        {/*  API dan kelayotgan cardlar yani (tillar desak ham bo'vuradi) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="w-[350px] flex flex-col rounded-[5px] bg-[#FFFFFF] pt-[77px] relative pb-[41px] pl-[32px] pr-[32px] gap-[12px]"
            >
              <div className="absolute w-[88px] h-[88px] bg-[#3A3054] rounded-[50%] flex items-center justify-center top-[-40px] left-[25px] ">
                <img src="./advanced-img.svg" alt="" />
              </div>
              <h3 className="font-[700] text-[22px] text-[#34313D] ">
                {card.title}
              </h3>
              <p className="text-[#9E9AA8] text-[15px] leading-[26px] font-[500]">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Advanced;
