// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgRectangle = `${import.meta.env.BASE_URL}assets/figma/a0ce75be2b45a600.png`;
const imgGraphPaperGrid = `${import.meta.env.BASE_URL}assets/figma/9f8df8d08fa562e9.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/107ae12fa6dc34d0.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/3c2b7e3046d79bd8.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/eb3c01f7bec6efff.svg`;
const imgTnIconCompass = `${import.meta.env.BASE_URL}assets/figma/7105dff65a707d45.svg`;
const imgTnIconUser = `${import.meta.env.BASE_URL}assets/figma/7893364273122f84.svg`;
const imgTnIconSliders = `${import.meta.env.BASE_URL}assets/figma/76b67e0a1cf77435.svg`;
const imgTnIconBriefcase = `${import.meta.env.BASE_URL}assets/figma/1b5ce154f8bbad9d.svg`;
const imgWaveTransition = `${import.meta.env.BASE_URL}assets/figma/59fc4363e652444a.svg`;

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

export default function Node_151_515() {
  return (
    <div className="bg-[#dceeff] relative size-full" data-node-id="151:515" data-name="21 · TRAVELNEST — 02 Project Overview">
      <div className="absolute h-[980px] left-0 top-0 w-[1440px]" data-node-id="151:516" data-name="GraphPaperGrid">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGraphPaperGrid} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[66px]" label="02 · PROJECT OVERVIEW" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[52px]" number="02" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[60px] left-[96px] text-[#073b75] text-[56px] text-shadow-[0px_10px_22px_#083b7524] top-[122px] whitespace-nowrap" data-node-id="151:556">
        THE STORY BEHIND TRAVELNEST
      </p>
      <div className="absolute h-[22px] left-[96px] top-[188px] w-[450px]" data-node-id="151:557" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <div className="absolute h-[620px] left-[96px] overflow-clip top-[236px] w-[520px]" data-node-id="151:559" data-name="Frame">
        <div className="absolute flex h-[285.007px] items-center justify-center left-[-5.35px] top-0 w-[501.053px]" data-node-id="151:560">
          <div className="flex-none rotate-2">
            <div className="h-[268px] overflow-clip relative w-[492px]" data-name="TornPhotoCard">
              <div className="absolute h-[268px] left-0 top-0 w-[492px]" data-node-id="151:561" data-name="Frame">
                <div className="absolute inset-[-3.83%_-4.07%_-8.86%_-4.47%]">
                  <img alt="" className="block max-w-none size-full" src={imgFrame1} />
                </div>
              </div>
              <div className="absolute h-[236px] left-[16px] rounded-[6px] top-[16px] w-[460px]" data-node-id="151:563" data-name="Rectangle">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle} />
              </div>
              <div className="absolute h-[58px] left-[428px] top-[-18px] w-[34px]" data-node-id="151:564" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#073b75] border-[1.8px] border-dashed content-stretch flex flex-col gap-[12px] items-start left-[12px] overflow-clip px-[26px] py-[24px] rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] top-[272px] w-[496px]" data-node-id="151:566" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[12px] whitespace-nowrap" data-node-id="151:567">{`INTRODUCTION & PROBLEM STATEMENT`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[444px]" data-node-id="151:568">
            Travel planning breaks down when users jump across inspiration blogs, map searches, hotel aggregators, and email receipts. TRAVELNEST unifies curated discovery, clear pricing tiers, and offline boarding passes into one calm mobile product.
          </p>
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[12px] whitespace-nowrap" data-node-id="151:569">
            PROJECT TIMELINE · 6-WEEK SPRINT
          </p>
          <div className="content-stretch flex gap-[8px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:570" data-name="Frame">
            <div className="bg-white border-[#087de5] border-[1.2px] border-solid content-stretch flex flex-col gap-px items-start overflow-clip px-[14px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="151:571" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[11px]" data-node-id="151:572">
                W1–2
              </p>
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[12px]" data-node-id="151:573">{`Research & IA`}</p>
            </div>
            <div className="bg-[#ffc928] content-stretch flex flex-col gap-px items-start overflow-clip px-[14px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="151:574" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[11px]" data-node-id="151:575">
                W3
              </p>
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[12px]" data-node-id="151:576">
                Wireframes
              </p>
            </div>
            <div className="bg-[#087de5] content-stretch flex flex-col gap-px items-start overflow-clip px-[14px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="151:577" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[11px] text-white" data-node-id="151:578">
                W4–6
              </p>
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#e3f1ff] text-[12px]" data-node-id="151:579">
                51 UI Screens
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[648px] overflow-clip top-[236px]" data-node-id="151:580" data-name="Frame">
        <div className="content-stretch flex gap-[22px] items-start overflow-clip relative shrink-0" data-node-id="151:581" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.5px] border-dashed content-stretch flex flex-col gap-[12px] h-[286px] items-start overflow-clip p-[24px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[336px]" data-node-id="151:582" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:583" data-name="Frame">
              <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:584" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:585" data-name="TN/Icon/Compass">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#c8dbf0] text-[24px] whitespace-nowrap" data-node-id="151:586">
                01
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[28px] relative shrink-0 text-[#073b75] text-[23px] w-[288px]" data-node-id="151:587">
              Project Objectives
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-normal font-normal leading-[22px] relative shrink-0 text-[#4b6280] text-[14.5px] w-[288px]" data-node-id="151:588">
              Streamline destination inspiration, side-by-side stay comparisons, transparent total costs, and fast mobile checkout.
            </p>
          </div>
          <div className="bg-white border-[#073b75] border-[1.5px] border-dashed content-stretch flex flex-col gap-[12px] h-[286px] items-start overflow-clip p-[24px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[336px]" data-node-id="151:589" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:590" data-name="Frame">
              <div className="bg-[#ffc928] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:591" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:592" data-name="TN/Icon/User">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconUser} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#c8dbf0] text-[24px] whitespace-nowrap" data-node-id="151:593">
                02
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[28px] relative shrink-0 text-[#073b75] text-[23px] w-[288px]" data-node-id="151:594">
              Target Audience
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-normal font-normal leading-[22px] relative shrink-0 text-[#4b6280] text-[14.5px] w-[288px]" data-node-id="151:595">
              Young solo city explorers and holiday planners comparing verified coastal, mountain, and adventure stays.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[22px] items-start overflow-clip relative shrink-0" data-node-id="151:596" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.5px] border-dashed content-stretch flex flex-col gap-[12px] h-[286px] items-start overflow-clip p-[24px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[336px]" data-node-id="151:597" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:598" data-name="Frame">
              <div className="bg-[#ffc928] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:599" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:600" data-name="TN/Icon/Sliders">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSliders} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#c8dbf0] text-[24px] whitespace-nowrap" data-node-id="151:601">
                03
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[28px] relative shrink-0 text-[#073b75] text-[23px] w-[288px]" data-node-id="151:602">{`Role & Responsibilities`}</p>
            <p className="[word-break:break-word] font-['Manrope'] font-normal font-normal leading-[22px] relative shrink-0 text-[#4b6280] text-[14.5px] w-[288px]" data-node-id="151:603">{`End-to-End UX Research, IA Tree, User Flows, Grayscale Wireframes, Visual Design System & Interactive Prototype.`}</p>
          </div>
          <div className="bg-white border-[#073b75] border-[1.5px] border-dashed content-stretch flex flex-col gap-[12px] h-[286px] items-start overflow-clip p-[24px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[336px]" data-node-id="151:604" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:605" data-name="Frame">
              <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:606" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:607" data-name="TN/Icon/Briefcase">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconBriefcase} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#c8dbf0] text-[24px] whitespace-nowrap" data-node-id="151:608">
                04
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[28px] relative shrink-0 text-[#073b75] text-[23px] w-[288px]" data-node-id="151:609">{`Scope & Scale`}</p>
            <p className="[word-break:break-word] font-['Manrope'] font-normal font-normal leading-[22px] relative shrink-0 text-[#4b6280] text-[14.5px] w-[288px]" data-node-id="151:610">{`51 complete 390×844 screens built cleanly with Figma Auto Layout, Tokens, Reusable Components & Clickable Flows.`}</p>
          </div>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[896px] w-[1440px]" data-node-id="151:611" data-name="WaveTransition">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWaveTransition} />
      </div>
    </div>
  );
}
