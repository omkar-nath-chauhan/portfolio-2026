// @ts-nocheck
const imgSbStarDoodle = `${import.meta.env.BASE_URL}assets/figma/36bdcd35ef198234.svg`;
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgRectangle = `${import.meta.env.BASE_URL}assets/figma/2cfe9960cf98c067.png`;
const imgRectangle1 = `${import.meta.env.BASE_URL}assets/figma/0d2ec0bf7074bad6.png`;
const imgRectangle2 = `${import.meta.env.BASE_URL}assets/figma/a0ce75be2b45a600.png`;
const imgRectangle3 = `${import.meta.env.BASE_URL}assets/figma/f9603cf63e82b111.png`;
const imgRectangle4 = `${import.meta.env.BASE_URL}assets/figma/ce098082c5062d6f.png`;
const imgPhotoFrame = `${import.meta.env.BASE_URL}assets/figma/f8b2696c8ef0f9c3.png`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/f4e05eae2fbe6b57.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/981cb3da724c1a98.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/1176dec408f55f16.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/653a7564e7941d7d.svg`;
const imgFrame4 = `${import.meta.env.BASE_URL}assets/figma/7647bd70aaa47fca.svg`;
const imgTnIconArrowLeft = `${import.meta.env.BASE_URL}assets/figma/7be04fe7166073ea.svg`;
const imgTnIconShare = `${import.meta.env.BASE_URL}assets/figma/239ad08d709c75da.svg`;
const imgTnIconPlane = `${import.meta.env.BASE_URL}assets/figma/b05073232d417177.svg`;
const imgFrame5 = `${import.meta.env.BASE_URL}assets/figma/5fffb3cda18bed5d.svg`;
const imgTnIconHeart = `${import.meta.env.BASE_URL}assets/figma/92c5d90bf339d9ac.svg`;
const imgTnIconStar = `${import.meta.env.BASE_URL}assets/figma/246e47e17b9ed0f4.svg`;
const imgTnIconMapPin = `${import.meta.env.BASE_URL}assets/figma/e61b02b204055b5c.svg`;
const imgFrame6 = `${import.meta.env.BASE_URL}assets/figma/88cee320c9c3f759.svg`;
const imgTnIconMapPin1 = `${import.meta.env.BASE_URL}assets/figma/037afaa2303cb9d5.svg`;
const imgTnIconBell = `${import.meta.env.BASE_URL}assets/figma/98eff84bcbe7df2e.svg`;
const imgEllipse1 = `${import.meta.env.BASE_URL}assets/figma/64c57d3ef717fb81.svg`;
const imgTnIconSearch = `${import.meta.env.BASE_URL}assets/figma/f2ae16503ef1b572.svg`;
const imgTnIconSliders = `${import.meta.env.BASE_URL}assets/figma/5de20fbad2ebd634.svg`;
const imgTnIconPlane1 = `${import.meta.env.BASE_URL}assets/figma/43852bbaeea56732.svg`;
const imgTnIconHotel = `${import.meta.env.BASE_URL}assets/figma/51c4dc2196be6b78.svg`;
const imgTnIconCompass = `${import.meta.env.BASE_URL}assets/figma/ca3ae4d6d17b3323.svg`;
const imgTnIconCalendar = `${import.meta.env.BASE_URL}assets/figma/f79b96f1efc9f54c.svg`;
const imgTnIconHeart1 = `${import.meta.env.BASE_URL}assets/figma/0a1a6fa9e64bc2ad.svg`;
const imgTnIconMapPin2 = `${import.meta.env.BASE_URL}assets/figma/8405b6fa3408ba62.svg`;
const imgTnIconStar1 = `${import.meta.env.BASE_URL}assets/figma/f90b82fc664a839f.svg`;
const imgTnIconHome = `${import.meta.env.BASE_URL}assets/figma/43611863d19e6c3d.svg`;
const imgTnIconCompass1 = `${import.meta.env.BASE_URL}assets/figma/f3cfaf9db570d341.svg`;
const imgTnIconBriefcase = `${import.meta.env.BASE_URL}assets/figma/6e593af2d0f806c9.svg`;
const imgTnIconHeart2 = `${import.meta.env.BASE_URL}assets/figma/1d9e4ace4b27d686.svg`;
const imgTnIconUser = `${import.meta.env.BASE_URL}assets/figma/f7ea3912a21728cd.svg`;
const imgFrame7 = `${import.meta.env.BASE_URL}assets/figma/e465ebc91da4354a.svg`;
const imgFrame8 = `${import.meta.env.BASE_URL}assets/figma/f63c20bba2a2c99a.svg`;
const imgFrame9 = `${import.meta.env.BASE_URL}assets/figma/3d13387cd10eca55.svg`;
const imgTnIconCheck = `${import.meta.env.BASE_URL}assets/figma/afc8fccabdbfc830.svg`;
const imgPortfolioSeamWave = `${import.meta.env.BASE_URL}assets/figma/9a3dbf3230b2847f.svg`;

function SbStarDoodle({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[36px]"} data-node-id="134:455" data-name="SB/Star Doodle">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSbStarDoodle} />
    </div>
  );
}

type SbStickerNumberBadgeProps = {
  className?: string;
  number?: string;
};

function SbStickerNumberBadge({ className, number = "01" }: SbStickerNumberBadgeProps) {
  return (
    <div className={className || "drop-shadow-[0px_10px_11px_#083b7524] relative size-[96px]"} data-node-id="134:447" data-name="SB/Sticker Number Badge">
      <div className="absolute left-[3px] size-[90px] top-[3px]" data-node-id="134:448" data-name="SealBase">
        <div className="absolute inset-[-3.41%]">
          <img alt="" className="block max-w-none size-full" src={imgSealBase} />
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold h-[38px] leading-[normal] left-[48px] text-[#073b75] text-[30px] text-center top-[29px] w-[64px]" data-node-id="134:449">
        {number}
      </p>
    </div>
  );
}

type SbSectionTagProps = {
  className?: string;
  label?: string;
};

function SbSectionTag({ className, label = "SECTION TAG" }: SbSectionTagProps) {
  return (
    <div className={className || "bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[999px]"} data-node-id="134:450" data-name="SB/Section Tag">
      <div className="relative shrink-0 size-[8px]" data-node-id="134:451" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
      </div>
      <p className="[word-break:break-word] font-['Manrope'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[12px] whitespace-nowrap" data-node-id="134:452">
        {label}
      </p>
    </div>
  );
}

export default function Node_152_2762() {
  return (
    <div className="bg-[#073b75] relative size-full" data-node-id="152:2762" data-name="31 · TRAVELNEST — 12 Final Presentation">
      <div className="absolute h-[1140px] left-0 top-0 w-[1440px]" data-node-id="152:2763" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[60px]" label="12 · FINAL PRESENTATION" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[46px]" number="12" />
      <div className="absolute bg-[#0e4e93] border-[#087de5] border-[2.5px] border-dashed h-[736px] left-[84px] overflow-clip rounded-[42px] top-[216px] w-[656px]" data-node-id="152:2805" data-name="Hero 3D Mockup Stage">
        <div className="absolute left-[25.5px] size-[600px] top-[65.5px]" data-node-id="152:2806" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
        </div>
        <div className="absolute flex h-[202.336px] items-center justify-center left-[-2.44px] top-[29.5px] w-[251.699px]" data-node-id="152:2809">
          <div className="flex-none rotate-8">
            <div className="h-[172px] overflow-clip relative w-[230px]" data-name="Frame">
              <div className="absolute h-[172px] left-0 top-0 w-[230px]" data-node-id="152:2810" data-name="Frame">
                <div className="absolute inset-[-5.81%_-8.7%_-16.28%_-9.57%]">
                  <img alt="" className="block max-w-none size-full" src={imgFrame2} />
                </div>
              </div>
              <div className="absolute h-[152px] left-[10px] rounded-[6px] top-[10px] w-[210px]" data-node-id="152:2812" data-name="Rectangle">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[198.748px] items-center justify-center left-[405.5px] top-[509.47px] w-[249.247px]" data-node-id="152:2813">
          <div className="-rotate-7 flex-none">
            <div className="h-[172px] overflow-clip relative w-[230px]" data-name="Frame">
              <div className="absolute h-[172px] left-0 top-0 w-[230px]" data-node-id="152:2814" data-name="Frame">
                <div className="absolute inset-[-5.81%_-8.7%_-16.28%_-9.57%]">
                  <img alt="" className="block max-w-none size-full" src={imgFrame2} />
                </div>
              </div>
              <div className="absolute h-[152px] left-[10px] rounded-[6px] top-[10px] w-[210px]" data-node-id="152:2816" data-name="Rectangle">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle1} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[140px] left-[45.5px] top-[35.5px] w-[560px]" data-node-id="152:2817" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
        </div>
        <div className="absolute flex h-[532.376px] items-center justify-center left-[-58.87px] top-[145.5px] w-[315.419px]" data-node-id="152:2819">
          <div className="flex-none rotate-9">
            <div className="bg-[#0f1e34] border-[2.5px] border-solid border-white h-[501px] overflow-clip relative rounded-[31px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] w-[240px]" data-name="Frame">
              <div className="absolute bg-white h-[485px] left-[5.5px] overflow-clip rounded-[22px] top-[5.5px] w-[224px]" data-node-id="152:2820" data-name="Frame">
                <div className="absolute bg-[#102a43] h-[484.759px] left-0 overflow-clip rounded-[21.826px] shadow-[0px_6.892px_16.082px_0px_#102a431f] top-0 w-[224px]" data-node-id="152:2821" data-name="40 · Downloadable Travel Ticket">
                  <div className="absolute content-stretch flex h-[25.272px] items-center justify-between left-0 px-[13.785px] top-0 w-[224px]" data-node-id="152:2822" data-name="TN/Status Bar">
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[11.487px] not-italic relative shrink-0 text-[8.041px] text-white whitespace-nowrap" data-node-id="I152:2822;101:323">
                      9:41
                    </p>
                    <div className="h-[8.041px] relative shrink-0 w-[37.908px]" data-node-id="I152:2822;101:324" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                    </div>
                  </div>
                  <div className="absolute content-stretch flex h-[27.569px] items-center justify-between left-0 overflow-clip px-[11.487px] top-[27.57px] w-[224px]" data-node-id="152:2823" data-name="TopBar">
                    <button className="bg-[var(--tn-card,white)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[573.785px] shrink-0 size-[21.826px]" data-node-id="152:2824" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.764px]" data-node-id="152:2825" data-name="TN/Icon/ArrowLeft">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconArrowLeft} />
                      </div>
                    </button>
                    <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[11.487px] relative shrink-0 text-[8.615px] text-white tracking-[-0.005em] whitespace-nowrap" data-node-id="152:2826">
                      Mobile Travel Pass
                    </p>
                    <div className="bg-[var(--tn-card,white)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[573.785px] shrink-0 size-[21.826px]" data-node-id="152:2827" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.764px]" data-node-id="152:2828" data-name="TN/Icon/Share">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconShare} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute bg-[var(--tn-card,white)] content-stretch flex flex-col gap-[8.041px] items-start left-[11.49px] overflow-clip pb-[11.487px] pt-[10.338px] px-[10.338px] rounded-[13.785px] shadow-[0px_6.892px_16.082px_0px_#102a431f] top-[62.03px] w-[201.026px]" data-node-id="152:2829" data-name="Frame">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="152:2830" data-name="Frame">
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-start overflow-clip px-[5.744px] py-[2.297px] relative rounded-[573.785px] shrink-0" data-node-id="152:2831" data-name="Frame">
                        <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[8.041px] not-italic relative shrink-0 text-[#0d6efd] text-[5.744px] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2832">
                          TRAVELNEST PRIORITY
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[#172033] text-[6.892px] whitespace-nowrap" data-node-id="152:2833">
                        #TN-89420
                      </p>
                    </div>
                    <div className="content-stretch flex items-center justify-between overflow-clip py-[2.297px] relative shrink-0 w-full" data-node-id="152:2834" data-name="Frame">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[1.149px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="152:2835" data-name="Frame">
                        <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[16.082px] relative shrink-0 text-[#102a43] text-[12.636px] tracking-[-0.015em]" data-node-id="152:2836">
                          JTR
                        </p>
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] not-italic relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em]" data-node-id="152:2837">
                          Santorini Port
                        </p>
                      </div>
                      <div className="overflow-clip relative shrink-0 size-[12.636px]" data-node-id="152:2838" data-name="TN/Icon/Plane">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconPlane} />
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[1.149px] items-end overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="152:2839" data-name="Frame">
                        <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[16.082px] relative shrink-0 text-[#0d6efd] text-[12.636px] tracking-[-0.015em]" data-node-id="152:2840">
                          OIA
                        </p>
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] not-italic relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em]" data-node-id="152:2841">
                          Canaves Suites
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex gap-[5.744px] items-start not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="152:2842" data-name="Frame">
                      <div className="bg-[#f7f9fc] content-stretch flex flex-[1_0_0] flex-col gap-[1.149px] items-start min-w-px overflow-clip px-[5.744px] py-[4.595px] relative rounded-[6.892px]" data-node-id="152:2843" data-name="Frame">
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em]" data-node-id="152:2844">
                          GUEST
                        </p>
                        <p className="font-['Inter'] font-medium font-medium leading-[9.19px] relative shrink-0 text-[#172033] text-[6.892px]" data-node-id="152:2845">
                          Aarav Sharma
                        </p>
                      </div>
                      <div className="bg-[#f7f9fc] content-stretch flex flex-[1_0_0] flex-col gap-[1.149px] items-start min-w-px overflow-clip px-[5.744px] py-[4.595px] relative rounded-[6.892px]" data-node-id="152:2846" data-name="Frame">
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em]" data-node-id="152:2847">
                          CHECK-IN
                        </p>
                        <p className="font-['Inter'] font-medium font-medium leading-[9.19px] relative shrink-0 text-[#172033] text-[6.892px]" data-node-id="152:2848">
                          Aug 12 · 2:00 PM
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex gap-[5.744px] items-start not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="152:2849" data-name="Frame">
                      <div className="bg-[#f7f9fc] content-stretch flex flex-[1_0_0] flex-col gap-[1.149px] items-start min-w-px overflow-clip px-[5.744px] py-[4.595px] relative rounded-[6.892px]" data-node-id="152:2850" data-name="Frame">
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em]" data-node-id="152:2851">
                          ROOM TYPE
                        </p>
                        <p className="font-['Inter'] font-medium font-medium leading-[9.19px] relative shrink-0 text-[#16865c] text-[6.892px]" data-node-id="152:2852">
                          Cave Suite #402
                        </p>
                      </div>
                      <div className="bg-[#f7f9fc] content-stretch flex flex-[1_0_0] flex-col gap-[1.149px] items-start min-w-px overflow-clip px-[5.744px] py-[4.595px] relative rounded-[6.892px]" data-node-id="152:2853" data-name="Frame">
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em]" data-node-id="152:2854">
                          STATUS
                        </p>
                        <p className="font-['Inter'] font-medium font-medium leading-[9.19px] relative shrink-0 text-[#16865c] text-[6.892px]" data-node-id="152:2855">
                          Paid · 5 Nights
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#dce4f0] h-[0.574px] relative shrink-0 w-full" data-node-id="152:2856" data-name="Rectangle" />
                    <div className="content-stretch flex flex-col gap-[3.446px] items-center overflow-clip relative shrink-0 w-full" data-node-id="152:2857" data-name="Frame">
                      <div className="relative shrink-0 size-[82.708px]" data-node-id="152:2858" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[8.041px] not-italic relative shrink-0 text-[#7b8495] text-[5.744px] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2883">
                        Scan at Canaves Reception or Port Chauffeur
                      </p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex h-[52.841px] items-start left-0 overflow-clip pb-[14.933px] pt-[8.041px] px-[11.487px] top-[431.92px] w-[224px]" data-node-id="152:2884" data-name="Frame">
                    <div className="bg-[var(--tn-primary,#0d6efd)] content-stretch flex h-[29.867px] items-center justify-center px-[12.636px] relative rounded-[var(--tn-radius-md,8.041px)] shrink-0 w-[201.026px]" data-node-id="152:2885" data-name="TN/Button">
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[11.487px] not-italic relative shrink-0 text-[8.041px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="I152:2885;101:337">
                        Download PDF Pass ↓
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[532.376px] items-center justify-center left-[391.5px] top-[107.96px] w-[315.419px]" data-node-id="152:2886">
          <div className="-rotate-9 flex-none">
            <div className="bg-[#0f1e34] border-[2.5px] border-solid border-white h-[501px] overflow-clip relative rounded-[31px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] w-[240px]" data-name="Frame">
              <div className="absolute bg-white h-[485px] left-[5.5px] overflow-clip rounded-[22px] top-[5.5px] w-[224px]" data-node-id="152:2887" data-name="Frame">
                <div className="absolute bg-[var(--tn-card,white)] h-[484.759px] left-0 overflow-clip rounded-[21.826px] shadow-[0px_6.892px_16.082px_0px_#102a431f] top-0 w-[224px]" data-node-id="152:2888" data-name="07 · Destination Details">
                  <div className="absolute h-[181.497px] left-0 overflow-clip top-0 w-[224px]" data-node-id="152:2889" data-name="HeroGalleryCanvas">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle} />
                    <div className="absolute bg-gradient-to-b from-[#0f29428c] h-[68.923px] left-0 to-[#0f294200] top-0 w-[224px]" data-node-id="152:2890" data-name="Rectangle" />
                  </div>
                  <div className="absolute content-stretch flex h-[25.272px] items-center justify-between left-0 px-[13.785px] top-0 w-[224px]" data-node-id="152:2891" data-name="TN/Status Bar">
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[11.487px] not-italic relative shrink-0 text-[8.041px] text-white whitespace-nowrap" data-node-id="I152:2891;101:323">
                      9:41
                    </p>
                    <div className="h-[8.041px] relative shrink-0 w-[37.908px]" data-node-id="I152:2891;101:324" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                    </div>
                  </div>
                  <div className="absolute content-stretch flex h-[25.272px] items-center justify-between left-0 overflow-clip px-[11.487px] top-[29.87px] w-[224px]" data-node-id="152:2892" data-name="HeroActions">
                    <button className="bg-[#ffffffeb] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[573.785px] shrink-0 size-[21.826px]" data-node-id="152:2893" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.764px]" data-node-id="152:2894" data-name="TN/Icon/ArrowLeft">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconArrowLeft} />
                      </div>
                    </button>
                    <div className="content-stretch flex gap-[4.595px] items-start overflow-clip relative shrink-0" data-node-id="152:2895" data-name="Frame">
                      <div className="bg-[#ffffffeb] content-stretch flex items-center justify-center overflow-clip relative rounded-[573.785px] shrink-0 size-[21.826px]" data-node-id="152:2896" data-name="Frame">
                        <div className="overflow-clip relative shrink-0 size-[9.764px]" data-node-id="152:2897" data-name="TN/Icon/Share">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconShare} />
                        </div>
                      </div>
                      <div className="bg-[#ffffffeb] content-stretch flex items-center justify-center overflow-clip relative rounded-[573.785px] shrink-0 size-[21.826px]" data-node-id="152:2898" data-name="Frame">
                        <div className="overflow-clip relative shrink-0 size-[9.764px]" data-node-id="152:2899" data-name="TN/Icon/Heart">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bg-[#102a43b8] content-stretch flex gap-[4.595px] items-start left-[11.49px] overflow-clip p-[3.446px] rounded-[8.041px] top-[128.66px]" data-node-id="152:2900" data-name="PhotoGalleryStrip">
                    <div className="border-[1.149px] border-solid border-white relative rounded-[5.169px] shrink-0 size-[25.272px]" data-node-id="152:2901" data-name="Rectangle">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[5.169px] size-full" src={imgRectangle} />
                    </div>
                    <div className="relative rounded-[5.169px] shrink-0 size-[25.272px]" data-node-id="152:2902" data-name="Rectangle">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[5.169px] size-full" src={imgRectangle2} />
                    </div>
                    <div className="relative rounded-[5.169px] shrink-0 size-[25.272px]" data-node-id="152:2903" data-name="Rectangle">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[5.169px] size-full" src={imgRectangle3} />
                    </div>
                    <div className="relative rounded-[5.169px] shrink-0 size-[25.272px]" data-node-id="152:2904" data-name="Rectangle">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[5.169px] size-full" src={imgRectangle4} />
                    </div>
                  </div>
                  <div className="absolute bg-[var(--tn-card,white)] content-stretch flex flex-col gap-[6.318px] h-[267.651px] items-start left-0 overflow-clip pt-[10.338px] px-[11.487px] rounded-tl-[14.933px] rounded-tr-[14.933px] top-[164.27px] w-[224px]" data-node-id="152:2905" data-name="DetailSheet">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="152:2906" data-name="Frame">
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-start overflow-clip px-[5.744px] py-[2.872px] relative rounded-[573.785px] shrink-0" data-node-id="152:2907" data-name="Frame">
                        <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[8.041px] not-italic relative shrink-0 text-[5.744px] text-[color:var(--tn-primary,#0d6efd)] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2908">
                          Summer Best · Beaches
                        </p>
                      </div>
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex gap-[2.297px] items-center px-[5.744px] py-[2.872px] relative rounded-[573.785px] shrink-0" data-node-id="152:2909" data-name="TN/Rating Pill">
                        <div className="overflow-clip relative shrink-0 size-[7.467px]" data-node-id="I152:2909;101:391" data-name="TN/Icon/Star">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconStar} />
                        </div>
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[6.892px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="I152:2909;101:394">
                          4.9 (1,284)
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[1.723px] items-start overflow-clip relative shrink-0" data-node-id="152:2910" data-name="Frame">
                      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[16.082px] relative shrink-0 text-[12.636px] text-[color:var(--tn-text,#172033)] tracking-[-0.015em] whitespace-nowrap" data-node-id="152:2911">
                        Santorini, Greece
                      </p>
                      <div className="content-stretch flex gap-[2.297px] items-center overflow-clip relative shrink-0" data-node-id="152:2912" data-name="Frame">
                        <div className="overflow-clip relative shrink-0 size-[8.041px]" data-node-id="152:2913" data-name="TN/Icon/MapPin">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin} />
                        </div>
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[6.892px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="152:2914">
                          Cyclades Archipelago · Airport JTR
                        </p>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-normal font-normal leading-[12.062px] not-italic relative shrink-0 text-[8.041px] text-[color:var(--tn-text-muted,#7b8495)] w-[201.026px]" data-node-id="152:2915">
                      Whitewashed cliffside villages overlooking crystalline Aegean caldera waters, volcanic coves, and tranquil evening sunsets.
                    </p>
                    <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[11.487px] relative shrink-0 text-[8.615px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em] whitespace-nowrap" data-node-id="152:2916">
                      Popular Attractions
                    </p>
                    <div className="content-stretch flex gap-[4.595px] items-start overflow-clip relative shrink-0" data-node-id="152:2917" data-name="AttractionsRow">
                      <div className="bg-[var(--tn-bg,#f7f9fc)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex items-start overflow-clip px-[6.892px] py-[4.595px] relative rounded-[6.892px] shrink-0" data-node-id="152:2918" data-name="Frame">
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[6.892px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="152:2919">
                          Oia Sunset Walk
                        </p>
                      </div>
                      <div className="bg-[var(--tn-bg,#f7f9fc)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex items-start overflow-clip px-[6.892px] py-[4.595px] relative rounded-[6.892px] shrink-0" data-node-id="152:2920" data-name="Frame">
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[6.892px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="152:2921">
                          Skaros Rock
                        </p>
                      </div>
                      <div className="bg-[var(--tn-bg,#f7f9fc)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex items-start overflow-clip px-[6.892px] py-[4.595px] relative rounded-[6.892px] shrink-0" data-node-id="152:2922" data-name="Frame">
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[6.892px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="152:2923">
                          Amoudi Cove
                        </p>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[11.487px] relative shrink-0 text-[8.615px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em] whitespace-nowrap" data-node-id="152:2924">
                      Available Sanctuary Stay
                    </p>
                    <div className="bg-[var(--tn-bg,#f7f9fc)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex gap-[6.892px] items-center overflow-clip pl-[5.744px] pr-[6.892px] py-[5.744px] relative rounded-[9.19px] shrink-0 w-full" data-node-id="152:2925" data-name="AvailableHotelCard">
                      <div className="relative rounded-[6.892px] shrink-0 size-[28.718px]" data-node-id="152:2926" data-name="Rectangle">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6.892px] size-full" src={imgRectangle4} />
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.149px] items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="152:2927" data-name="Frame">
                        <p className="font-['Inter'] font-medium font-medium leading-[9.19px] relative shrink-0 text-[6.892px] text-[color:var(--tn-text,#172033)]" data-node-id="152:2928">
                          Thera Horizon Sanctuary
                        </p>
                        <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] relative shrink-0 text-[5.744px] text-[color:var(--tn-text-muted,#7b8495)] tracking-[0.02em]" data-node-id="152:2929">
                          ★ 4.9 · $340 / night · Free Cancel
                        </p>
                      </div>
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex h-[22.974px] items-center justify-center px-[9.19px] relative rounded-[var(--tn-radius-md,8.041px)] shrink-0" data-node-id="152:2930" data-name="TN/Button">
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.19px] not-italic relative shrink-0 text-[6.892px] text-[color:var(--tn-primary,#0d6efd)] whitespace-nowrap" data-node-id="I152:2930;101:343">
                          View
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bg-[var(--tn-card,white)] border-[0.574px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex gap-[9.19px] h-[52.841px] items-center left-0 overflow-clip pb-[14.933px] pt-[8.041px] px-[11.487px] top-[431.92px] w-[224px]" data-node-id="152:2931" data-name="StickyBookBar">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.574px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="152:2932" data-name="Frame">
                      <p className="font-['Inter'] font-semibold font-semibold leading-[8.041px] not-italic relative shrink-0 text-[5.744px] text-[color:var(--tn-text-muted,#7b8495)] tracking-[0.02em]" data-node-id="152:2933">
                        Est. from
                      </p>
                      <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[13.785px] relative shrink-0 text-[10.338px] text-[color:var(--tn-primary,#0d6efd)] tracking-[-0.01em]" data-node-id="152:2934">
                        $680
                      </p>
                    </div>
                    <div className="bg-[var(--tn-primary,#0d6efd)] content-stretch flex h-[29.867px] items-center justify-center px-[12.636px] relative rounded-[var(--tn-radius-md,8.041px)] shrink-0 w-[163.692px]" data-node-id="152:2935" data-name="TN/Button">
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[11.487px] not-italic relative shrink-0 text-[8.041px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="I152:2935;101:337">{`Explore & Book →`}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#0f1e34] border-[2.5px] border-solid border-white h-[574px] left-[188.5px] overflow-clip rounded-[35px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] top-[83.5px] w-[274px]" data-node-id="152:2936" data-name="Frame">
          <div className="absolute bg-white h-[558px] left-[5.5px] overflow-clip rounded-[25px] top-[5.5px] w-[258px]" data-node-id="152:2937" data-name="Frame">
            <div className="absolute bg-[var(--tn-bg,#f7f9fc)] h-[558.338px] left-0 overflow-clip rounded-[25.138px] shadow-[0px_7.938px_18.523px_0px_#102a431f] top-0 w-[258px]" data-node-id="152:2938" data-name="04 · Home Dashboard">
              <div className="absolute content-stretch flex h-[29.108px] items-center justify-between left-0 px-[15.877px] top-0 w-[258px]" data-node-id="152:2939" data-name="TN/Status Bar">
                <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[13.231px] not-italic relative shrink-0 text-[#172033] text-[9.262px] whitespace-nowrap" data-node-id="I152:2939;101:310">
                  9:41
                </p>
                <div className="h-[9.262px] relative shrink-0 w-[43.662px]" data-node-id="I152:2939;101:311" data-name="Frame">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame6} />
                </div>
              </div>
              <div className="absolute content-stretch flex h-[29.108px] items-center justify-between left-0 overflow-clip px-[13.231px] top-[31.75px] w-[258px]" data-node-id="152:2940" data-name="HomeHeader">
                <div className="bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex gap-[3.969px] items-center overflow-clip px-[7.938px] py-[4.631px] relative rounded-[660.877px] shrink-0" data-node-id="152:2941" data-name="LocationPill">
                  <div className="overflow-clip relative shrink-0 size-[9.262px]" data-node-id="152:2942" data-name="TN/Icon/MapPin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="152:2943">
                    New York, NY ▾
                  </p>
                </div>
                <div className="content-stretch flex gap-[5.292px] items-center overflow-clip relative shrink-0" data-node-id="152:2944" data-name="ProfileActions">
                  <div className="bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid overflow-clip relative rounded-[660.877px] shrink-0 size-[25.138px]" data-node-id="152:2945" data-name="BellBtn">
                    <div className="absolute left-[5.95px] overflow-clip size-[11.908px] top-[5.95px]" data-node-id="152:2946" data-name="TN/Icon/Bell">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconBell} />
                    </div>
                    <div className="absolute left-[15.21px] size-[4.631px] top-[5.29px]" data-node-id="152:2947" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
                    </div>
                  </div>
                  <div className="bg-[var(--tn-navy,#102a43)] content-stretch flex items-center justify-center overflow-clip relative rounded-[660.877px] shrink-0 size-[25.138px]" data-node-id="152:2948" data-name="Avatar">
                    <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="152:2949">
                      AN
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[1.323px] items-start left-[13.23px] overflow-clip top-[66.15px] whitespace-nowrap" data-node-id="152:2950" data-name="Greeting">
                <p className="font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-muted,#7b8495)]" data-node-id="152:2951">
                  Good afternoon, Aarav
                </p>
                <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[18.523px] relative shrink-0 text-[14.554px] text-[color:var(--tn-text,#172033)] tracking-[-0.015em]" data-node-id="152:2952">
                  Where to next?
                </p>
              </div>
              <div className="absolute bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch drop-shadow-[0px_3.969px_5.954px_#102a430f] flex h-[35.723px] items-center justify-between left-[13.23px] pl-[10.585px] pr-[5.292px] rounded-[11.908px] top-[100.55px] w-[231.538px]" data-node-id="152:2953" data-name="TN/Search Bar">
                <div className="content-stretch flex gap-[6.615px] items-center overflow-clip relative shrink-0" data-node-id="I152:2953;101:372" data-name="Search Prompt">
                  <div className="overflow-clip relative shrink-0 size-[11.908px]" data-node-id="I152:2953;101:373" data-name="TN/Icon/Search">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSearch} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-normal font-normal leading-[13.892px] not-italic relative shrink-0 text-[9.262px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="I152:2953;101:377">
                    Where would you like to wake up?
                  </p>
                </div>
                <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7.938px] shrink-0 size-[25.138px]" data-node-id="I152:2953;101:378" data-name="FilterTrigger">
                  <div className="overflow-clip relative shrink-0 size-[11.908px]" data-node-id="I152:2953;101:379" data-name="TN/Icon/Sliders">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSliders} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[6.615px] items-start left-[13.23px] overflow-clip top-[144.22px]" data-node-id="152:2954" data-name="CategoryShortcuts">
                <div className="bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.308px] h-[43.662px] items-center justify-center overflow-clip py-[6.615px] relative rounded-[10.585px] shrink-0 w-[52.923px]" data-node-id="152:2955" data-name="Shortcut/Flights">
                  <div className="bg-[#eaf5ff] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.615px] shrink-0 size-[18.523px]" data-node-id="152:2956" data-name="Frame">
                    <div className="overflow-clip relative shrink-0 size-[9.923px]" data-node-id="152:2957" data-name="TN/Icon/Plane">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconPlane1} />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2958">
                    Flights
                  </p>
                </div>
                <div className="bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.308px] h-[43.662px] items-center justify-center overflow-clip py-[6.615px] relative rounded-[10.585px] shrink-0 w-[52.923px]" data-node-id="152:2959" data-name="Shortcut/Hotels">
                  <div className="bg-[#eaf5ff] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.615px] shrink-0 size-[18.523px]" data-node-id="152:2960" data-name="Frame">
                    <div className="overflow-clip relative shrink-0 size-[9.923px]" data-node-id="152:2961" data-name="TN/Icon/Hotel">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHotel} />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2962">
                    Hotels
                  </p>
                </div>
                <div className="bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.308px] h-[43.662px] items-center justify-center overflow-clip py-[6.615px] relative rounded-[10.585px] shrink-0 w-[52.923px]" data-node-id="152:2963" data-name="Shortcut/Beaches">
                  <div className="bg-[#fef3e1] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.615px] shrink-0 size-[18.523px]" data-node-id="152:2964" data-name="Frame">
                    <div className="overflow-clip relative shrink-0 size-[9.923px]" data-node-id="152:2965" data-name="TN/Icon/Compass">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass} />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2966">
                    Beaches
                  </p>
                </div>
                <div className="bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.308px] h-[43.662px] items-center justify-center overflow-clip py-[6.615px] relative rounded-[10.585px] shrink-0 w-[52.923px]" data-node-id="152:2967" data-name="Shortcut/Planner">
                  <div className="bg-[#e6f6ef] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.615px] shrink-0 size-[18.523px]" data-node-id="152:2968" data-name="Frame">
                    <div className="overflow-clip relative shrink-0 size-[9.923px]" data-node-id="152:2969" data-name="TN/Icon/Calendar">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCalendar} />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="152:2970">
                    Planner
                  </p>
                </div>
              </div>
              <div className="absolute bg-[var(--tn-navy,#102a43)] content-stretch flex h-[54.246px] items-center justify-between left-[13.23px] overflow-clip px-[10.585px] py-[9.262px] rounded-[11.908px] top-[197.14px] w-[231.538px]" data-node-id="152:2971" data-name="SpecialOfferCard">
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter'] font-semibold font-semibold gap-[1.985px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="152:2972" data-name="Copy">
                  <p className="leading-[9.262px] relative shrink-0 text-[6.615px] text-[color:var(--tn-secondary,#1c9cf0)] tracking-[0.02em]" data-node-id="152:2973">
                    SUMMER ESCAPES · CODE NEST15
                  </p>
                  <p className="leading-[13.231px] relative shrink-0 text-[9.262px] text-[color:var(--tn-text-inverse,white)]" data-node-id="152:2974">
                    Save 15% on curated boutique stays
                  </p>
                </div>
                <div className="bg-[var(--tn-primary,#0d6efd)] content-stretch flex items-start overflow-clip px-[7.938px] py-[5.292px] relative rounded-[7.938px] shrink-0" data-node-id="152:2975" data-name="ClaimBtn">
                  <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="152:2976">
                    Apply
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] absolute content-stretch flex h-[15.877px] items-center justify-between left-[13.23px] overflow-clip top-[261.97px] w-[231.538px] whitespace-nowrap" data-node-id="152:2977" data-name="TrendingHeader">
                <p className="font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[13.231px] relative shrink-0 text-[9.923px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em]" data-node-id="152:2978">
                  Trending Destinations
                </p>
                <p className="font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-primary,#0d6efd)]" data-node-id="152:2979">
                  Explore All →
                </p>
              </div>
              <div className="absolute content-stretch flex gap-[9.262px] items-start left-[13.23px] overflow-clip top-[280.49px]" data-node-id="152:2980" data-name="TrendingCarousel">
                <div className="bg-[var(--tn-card,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--tn-radius-card,11.908px)] shadow-[0px_3.969px_11.908px_0px_#102a430f] shrink-0 w-[156.123px]" data-node-id="152:2981" data-name="TN/Destination Card">
                  <div className="h-[97.908px] overflow-clip relative shrink-0 w-full" data-node-id="I152:2981;104:217" data-name="Photo Frame">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle} />
                    <div className="absolute bg-[#102a43d6] content-stretch flex items-start left-[7.94px] overflow-clip px-[6.615px] py-[2.646px] rounded-[660.877px] top-[7.94px]" data-node-id="I152:2981;104:218" data-name="SeasonBadge">
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-text-inverse,white)] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2981;104:219">
                        Summer Best
                      </p>
                    </div>
                    <div className="absolute bg-[#ffffffeb] content-stretch flex items-center justify-center left-[127.02px] overflow-clip rounded-[660.877px] size-[21.169px] top-[7.94px]" data-node-id="I152:2981;104:220" data-name="HeartBtn">
                      <div className="overflow-clip relative shrink-0 size-[9.923px]" data-node-id="I152:2981;104:221" data-name="TN/Icon/Heart">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6.615px] items-start overflow-clip p-[9.262px] relative shrink-0 w-full" data-node-id="I152:2981;104:224" data-name="Body">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I152:2981;104:225" data-name="HeaderRow">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.985px] items-start min-w-px overflow-clip relative" data-node-id="I152:2981;104:226" data-name="Titles">
                        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[13.231px] relative shrink-0 text-[9.923px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em] whitespace-nowrap" data-node-id="I152:2981;104:227">
                          Santorini
                        </p>
                        <div className="content-stretch flex gap-[2.646px] items-center overflow-clip relative shrink-0" data-node-id="I152:2981;104:228" data-name="LocationRow">
                          <div className="overflow-clip relative shrink-0 size-[7.938px]" data-node-id="I152:2981;104:229" data-name="TN/Icon/MapPin">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin2} />
                          </div>
                          <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="I152:2981;104:233">
                            Cyclades, Greece
                          </p>
                        </div>
                      </div>
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex gap-[2.646px] items-center px-[6.615px] py-[3.308px] relative rounded-[660.877px] shrink-0" data-node-id="I152:2981;104:234" data-name="TN/Rating Pill">
                        <div className="overflow-clip relative shrink-0 size-[8.6px]" data-node-id="I152:2981;104:234;101:391" data-name="TN/Icon/Star">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconStar1} />
                        </div>
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="I152:2981;104:234;101:394">
                          4.9
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I152:2981;104:239" data-name="Footer">
                      <div className="[word-break:break-word] content-stretch flex gap-[2.646px] items-baseline relative shrink-0 whitespace-nowrap" data-node-id="I152:2981;104:240" data-name="TN/Price Tag">
                        <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[15.877px] relative shrink-0 text-[11.908px] text-[color:var(--tn-primary,#0d6efd)] tracking-[-0.01em]" data-node-id="I152:2981;104:240;101:396">
                          $680
                        </p>
                        <p className="font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-muted,#7b8495)]" data-node-id="I152:2981;104:240;101:397">
                          / guest
                        </p>
                      </div>
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-start overflow-clip px-[6.615px] py-[3.308px] relative rounded-[6.615px] shrink-0" data-node-id="I152:2981;104:243" data-name="TagPill">
                        <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-primary,#0d6efd)] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2981;104:244">
                          View →
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--tn-card,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--tn-radius-card,11.908px)] shadow-[0px_3.969px_11.908px_0px_#102a430f] shrink-0 w-[156.123px]" data-node-id="152:2982" data-name="TN/Destination Card">
                  <div className="h-[97.908px] overflow-clip relative shrink-0 w-full" data-node-id="I152:2982;104:217" data-name="Photo Frame">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotoFrame} />
                    <div className="absolute bg-[#102a43d6] content-stretch flex items-start left-[7.94px] overflow-clip px-[6.615px] py-[2.646px] rounded-[660.877px] top-[7.94px]" data-node-id="I152:2982;104:218" data-name="SeasonBadge">
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-text-inverse,white)] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2982;104:219">
                        Summer Best
                      </p>
                    </div>
                    <div className="absolute bg-[#ffffffeb] content-stretch flex items-center justify-center left-[127.02px] overflow-clip rounded-[660.877px] size-[21.169px] top-[7.94px]" data-node-id="I152:2982;104:220" data-name="HeartBtn">
                      <div className="overflow-clip relative shrink-0 size-[9.923px]" data-node-id="I152:2982;104:221" data-name="TN/Icon/Heart">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6.615px] items-start overflow-clip p-[9.262px] relative shrink-0 w-full" data-node-id="I152:2982;104:224" data-name="Body">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I152:2982;104:225" data-name="HeaderRow">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.985px] items-start min-w-px overflow-clip relative" data-node-id="I152:2982;104:226" data-name="Titles">
                        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[13.231px] relative shrink-0 text-[9.923px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em] whitespace-nowrap" data-node-id="I152:2982;104:227">
                          Kyoto
                        </p>
                        <div className="content-stretch flex gap-[2.646px] items-center overflow-clip relative shrink-0" data-node-id="I152:2982;104:228" data-name="LocationRow">
                          <div className="overflow-clip relative shrink-0 size-[7.938px]" data-node-id="I152:2982;104:229" data-name="TN/Icon/MapPin">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin2} />
                          </div>
                          <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="I152:2982;104:233">
                            Kansai, Japan
                          </p>
                        </div>
                      </div>
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex gap-[2.646px] items-center px-[6.615px] py-[3.308px] relative rounded-[660.877px] shrink-0" data-node-id="I152:2982;104:234" data-name="TN/Rating Pill">
                        <div className="overflow-clip relative shrink-0 size-[8.6px]" data-node-id="I152:2982;104:234;101:391" data-name="TN/Icon/Star">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconStar1} />
                        </div>
                        <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="I152:2982;104:234;101:394">
                          4.9
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I152:2982;104:239" data-name="Footer">
                      <div className="[word-break:break-word] content-stretch flex gap-[2.646px] items-baseline relative shrink-0 whitespace-nowrap" data-node-id="I152:2982;104:240" data-name="TN/Price Tag">
                        <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[15.877px] relative shrink-0 text-[11.908px] text-[color:var(--tn-primary,#0d6efd)] tracking-[-0.01em]" data-node-id="I152:2982;104:240;101:396">
                          $680
                        </p>
                        <p className="font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-text-muted,#7b8495)]" data-node-id="I152:2982;104:240;101:397">
                          / guest
                        </p>
                      </div>
                      <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-start overflow-clip px-[6.615px] py-[3.308px] relative rounded-[6.615px] shrink-0" data-node-id="I152:2982;104:243" data-name="TagPill">
                        <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[6.615px] text-[color:var(--tn-primary,#0d6efd)] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2982;104:244">
                          View →
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[var(--tn-card,white)] content-stretch flex gap-[7.938px] h-[47.631px] items-center left-[13.23px] overflow-clip pl-[6.615px] pr-[7.938px] py-[6.615px] rounded-[10.585px] shadow-[0px_3.969px_11.908px_0px_#102a430f] top-[448.52px] w-[231.538px]" data-node-id="152:2983" data-name="RecommendedHotelMini">
                <div className="relative rounded-[7.938px] shrink-0 size-[34.4px]" data-node-id="152:2984" data-name="Rectangle">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7.938px] size-full" src={imgRectangle4} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.323px] items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="152:2985" data-name="Info">
                  <p className="font-['Inter'] font-medium font-medium leading-[10.585px] relative shrink-0 text-[7.938px] text-[color:var(--tn-text,#172033)]" data-node-id="152:2986">
                    Thera Horizon Sanctuary
                  </p>
                  <p className="font-['Inter'] font-semibold font-semibold leading-[9.262px] relative shrink-0 text-[6.615px] text-[color:var(--tn-text-muted,#7b8495)] tracking-[0.02em]" data-node-id="152:2987">
                    ★ 4.9 · Imerovigli · Free Cancel
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.585px] not-italic relative shrink-0 text-[7.938px] text-[color:var(--tn-primary,#0d6efd)] whitespace-nowrap" data-node-id="152:2988">
                  $340/nt
                </p>
              </div>
              <div className="absolute bg-[var(--tn-card,white)] border-[0.662px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[5.292px] h-[54.246px] items-center left-0 pb-[5.292px] pt-[6.615px] px-[7.938px] top-[504.09px] w-[258px]" data-node-id="152:2989" data-name="TN/Bottom Nav">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I152:2989;104:277" data-name="TabsRow">
                  <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex flex-col gap-[1.985px] items-center overflow-clip px-[7.938px] py-[3.969px] relative rounded-[9.262px] shrink-0" data-node-id="I152:2989;104:278" data-name="Tab/Home">
                    <div className="overflow-clip relative shrink-0 size-[13.231px]" data-node-id="I152:2989;104:279" data-name="TN/Icon/Home">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHome} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[#0d6efd] text-[6.615px] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2989;104:283">
                      Home
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[1.985px] items-center overflow-clip px-[7.938px] py-[3.969px] relative rounded-[9.262px] shrink-0" data-node-id="I152:2989;104:284" data-name="Tab/Explore">
                    <div className="overflow-clip relative shrink-0 size-[13.231px]" data-node-id="I152:2989;104:285" data-name="TN/Icon/Compass">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass1} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[#7b8495] text-[6.615px] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2989;104:289">
                      Explore
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[1.985px] items-center overflow-clip px-[7.938px] py-[3.969px] relative rounded-[9.262px] shrink-0" data-node-id="I152:2989;104:290" data-name="Tab/Trips">
                    <div className="overflow-clip relative shrink-0 size-[13.231px]" data-node-id="I152:2989;104:291" data-name="TN/Icon/Briefcase">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconBriefcase} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[#7b8495] text-[6.615px] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2989;104:295">
                      Trips
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[1.985px] items-center overflow-clip px-[7.938px] py-[3.969px] relative rounded-[9.262px] shrink-0" data-node-id="I152:2989;104:296" data-name="Tab/Wishlist">
                    <div className="overflow-clip relative shrink-0 size-[13.231px]" data-node-id="I152:2989;104:297" data-name="TN/Icon/Heart">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart2} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[#7b8495] text-[6.615px] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2989;104:300">
                      Wishlist
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[1.985px] items-center overflow-clip px-[7.938px] py-[3.969px] relative rounded-[9.262px] shrink-0" data-node-id="I152:2989;104:301" data-name="Tab/Profile">
                    <div className="overflow-clip relative shrink-0 size-[13.231px]" data-node-id="I152:2989;104:302" data-name="TN/Icon/User">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconUser} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.262px] not-italic relative shrink-0 text-[#7b8495] text-[6.615px] tracking-[0.02em] whitespace-nowrap" data-node-id="I152:2989;104:306">
                      Profile
                    </p>
                  </div>
                </div>
                <div className="bg-[#17203338] h-[2.646px] relative rounded-[660.877px] shrink-0 w-[88.646px]" data-node-id="I152:2989;104:307" data-name="Home Indicator" />
              </div>
            </div>
          </div>
        </div>
        <SbStarDoodle className="absolute left-[41.5px] size-[34px] top-[637.5px]" />
        <div className="absolute flex items-center justify-center left-[553.5px] size-[55.443px] top-[17.9px]" data-node-id="152:2991">
          <div className="-rotate-18 flex-none">
            <div className="relative size-[44px]" data-name="SB/Airplane Doodle">
              <div className="absolute left-0 size-[44px] top-0" data-node-id="I152:2991;134:458" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[56px] left-[786px] text-[54px] text-shadow-[0px_10px_22px_#083b7524] text-white top-[142px] whitespace-nowrap" data-node-id="152:2992">
        THANK YOU FOR
      </p>
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[62px] left-[786px] text-[#ffc928] text-[60px] text-shadow-[0px_10px_22px_#083b7524] top-[200px] whitespace-nowrap" data-node-id="152:2993">
        WATCHING!
      </p>
      <div className="absolute h-[22px] left-[786px] top-[270px] w-[400px]" data-node-id="152:2994" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
      </div>
      <div className="absolute bg-white border-3 border-[#ffc928] border-solid content-stretch flex gap-[16px] items-center left-[786px] overflow-clip pl-[20px] pr-[24px] py-[12px] rounded-[20px] shadow-[0px_10px_22px_0px_#083b7524] top-[314px]" data-node-id="152:2996" data-name="Frame">
        <div className="content-stretch flex gap-[7.5px] items-center p-[3px] relative shrink-0" data-node-id="152:2997" data-name="TN/Brand Logo">
          <div className="bg-[var(--tn-primary,#0d6efd)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[27px]" data-node-id="I152:2997;101:297" data-name="LogoMark">
            <div className="relative shrink-0 size-[15px]" data-node-id="I152:2997;101:298" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[18px] relative shrink-0 text-[13.5px] text-[color:var(--tn-text,#172033)] tracking-[-0.01em] whitespace-nowrap" data-node-id="I152:2997;101:301">
            TRAVELNEST
          </p>
        </div>
        <div className="bg-[#dceeff] h-[28px] relative shrink-0 w-[2px]" data-node-id="152:2998" data-name="Rectangle" />
        <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="152:2999">
          Discover More. Travel Better.
        </p>
      </div>
      <div className="absolute bg-[#fff8e8] border-3 border-solid border-white content-stretch flex flex-col gap-[14px] h-[356px] items-start left-[786px] overflow-clip px-[26px] py-[24px] rounded-[28px] shadow-[0px_10px_22px_0px_#083b7524] top-[398px] w-[558px]" data-node-id="152:3000" data-name="Frame">
        <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[24px] whitespace-nowrap" data-node-id="152:3001">{`KEY UX & DESIGN HIGHLIGHTS`}</p>
        <div className="content-stretch flex gap-[12px] h-[56px] items-start overflow-clip relative shrink-0 w-[506px]" data-node-id="152:3002" data-name="Frame">
          <div className="bg-[#158458] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="152:3003" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="152:3004" data-name="TN/Icon/Check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCheck} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0" data-node-id="152:3005" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[18px] relative shrink-0 text-[#073b75] text-[13.5px] w-[464px]" data-node-id="152:3006">
              Unified End-to-End Discovery to Ticket Flow
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[12px] w-[464px]" data-node-id="152:3007">{`Search, weather, room tiers & QR pass inside one connected rhythm.`}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[56px] items-start overflow-clip relative shrink-0 w-[506px]" data-node-id="152:3008" data-name="Frame">
          <div className="bg-[#158458] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="152:3009" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="152:3010" data-name="TN/Icon/Check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCheck} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0" data-node-id="152:3011" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[18px] relative shrink-0 text-[#073b75] text-[13.5px] w-[464px]" data-node-id="152:3012">
              Transparent Pricing Before Checkout
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[12px] w-[464px]" data-node-id="152:3013">{`Zero surprise fees — live tax breakdown & coupon validation upfront.`}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[56px] items-start overflow-clip relative shrink-0 w-[506px]" data-node-id="152:3014" data-name="Frame">
          <div className="bg-[#158458] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="152:3015" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="152:3016" data-name="TN/Icon/Check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCheck} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0" data-node-id="152:3017" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[18px] relative shrink-0 text-[#073b75] text-[13.5px] w-[464px]" data-node-id="152:3018">
              Illustrative Scrapbook Storytelling System
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[12px] w-[464px]" data-node-id="152:3019">
              12 handcrafted sections pairing real UI screens with authentic context.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[56px] items-start overflow-clip relative shrink-0 w-[506px]" data-node-id="152:3020" data-name="Frame">
          <div className="bg-[#158458] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="152:3021" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="152:3022" data-name="TN/Icon/Check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCheck} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0" data-node-id="152:3023" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[18px] relative shrink-0 text-[#073b75] text-[13.5px] w-[464px]" data-node-id="152:3024">
              Complete Multi-Screen Design System
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[12px] w-[464px]" data-node-id="152:3025">{`51 functional Figma screens powered by reusable tokens & components.`}</p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#ffc928] border-[3.5px] border-solid border-white content-stretch flex gap-[18px] h-[122px] items-center left-[786px] overflow-clip px-[26px] py-[18px] rounded-[26px] shadow-[0px_10px_22px_0px_#083b7524] top-[782px] w-[558px]" data-node-id="152:3026" data-name="Frame">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="152:3027" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[16px] relative shrink-0 text-[#073b75] text-[12px] w-[360px]" data-node-id="152:3028">
            UI/UX PORTFOLIO CASE STUDY · TRAVELNEST
          </p>
          <p className="font-['Baloo_2'] font-extrabold font-extrabold leading-[28px] relative shrink-0 text-[#073b75] text-[22px] w-[360px]" data-node-id="152:3029">{`Designed & Engineered End-to-End in Figma`}</p>
          <p className="font-['Manrope'] font-bold font-bold leading-[16px] relative shrink-0 text-[#142b49] text-[11.5px] w-[360px]" data-node-id="152:3030">
            12 Editorial Chapters · 22 Key Mockups · 51 App Screens
          </p>
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[18px] shrink-0" data-node-id="152:3031" data-name="Frame">
          <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="152:3032">
            FIN · 2026
          </p>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[1056px] w-[1440px]" data-node-id="152:3040" data-name="Portfolio Seam Wave">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPortfolioSeamWave} />
      </div>
    </div>
  );
}
