function Footer() {
  return (
    <footer className="bg-[#232127] pt-[71px] pb-[71px]">
      <div className="container flex items-start justify-between">
        <img src="./footer-logo.svg" alt="Footer Logo Shortly" />

        <div className="flex items-start gap-[100px]">
          <div className="flex items-center justify-center gap-[78px]">
            {/* Links */}
            <ul className="flex flex-col gap-[10px] items-start justify-center">
              <li className="font-[700] text-[16px] tracking-[-0.25px] text-white mb-[22px]">
                Features
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Link Shortening</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Branded Links</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Analytics</a>
              </li>
            </ul>

            {/* Links */}
            <ul className="flex flex-col gap-[10px] items-start justify-center">
              <li className="font-[700] text-[16px] tracking-[-0.25px] text-white mb-[22px]">
                Resources
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Blog</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Developers</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Support</a>
              </li>
            </ul>

            {/* Links */}

            <ul className="flex flex-col gap-[10px] items-start justify-center">
              <li className="font-[700] text-[16px] tracking-[-0.25px] text-white mb-[5px]">
                Company
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF] ">
                <a href="#">About</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Our Team</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Careers</a>
              </li>
              <li className="text-[15px] font-[500] tracking-[-0.23px] text-[#BFBFBF]">
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="flex gap-[24px] items-center justify-center">
            <a href="#">
              <img src="./facebook.svg" alt="" />
            </a>
            <a href="">
              <img src="./twitter.svg" alt="" />
            </a>
            <a href="">
              <img src="./pinterest.svg" alt="" />
            </a>
            <a href="">
              <img src="./instagram.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
