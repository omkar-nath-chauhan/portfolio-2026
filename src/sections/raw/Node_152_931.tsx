// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/0e841e611a1bca93.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/f63c20bba2a2c99a.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/c11b99b80e4053a7.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/c438d2e0b9068b7a.svg`;
const imgFrame4 = `${import.meta.env.BASE_URL}assets/figma/b8464b1314ca529e.svg`;
const imgFrame5 = `${import.meta.env.BASE_URL}assets/figma/08d6c3b352608ad4.svg`;
const imgFrame6 = `${import.meta.env.BASE_URL}assets/figma/cf56a3681aa404e2.svg`;
const imgFrame7 = `${import.meta.env.BASE_URL}assets/figma/9ffd39e584375da5.svg`;
const imgFrame8 = `${import.meta.env.BASE_URL}assets/figma/5bd3b28bb41797fd.svg`;
const imgFrame9 = `${import.meta.env.BASE_URL}assets/figma/9c3c8b4c8ebb6285.svg`;
const imgFrame10 = `${import.meta.env.BASE_URL}assets/figma/4d23341ca8b58ef4.svg`;
const imgFrame11 = `${import.meta.env.BASE_URL}assets/figma/5c279ab254d1a589.svg`;
const imgFrame12 = `${import.meta.env.BASE_URL}assets/figma/1b657c77a98b158c.svg`;
const imgFrame13 = `${import.meta.env.BASE_URL}assets/figma/3400fd9fe92f0388.svg`;
const imgFrame14 = `${import.meta.env.BASE_URL}assets/figma/6f545261977fbfd1.svg`;
const imgFrame15 = `${import.meta.env.BASE_URL}assets/figma/dd57cafefe65edde.svg`;
const imgFrame16 = `${import.meta.env.BASE_URL}assets/figma/bde55302cf1a257a.svg`;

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

export default function Node_152_931() {
  return (
    <div className="bg-[#f6f3eb] relative size-full" data-node-id="152:931" data-name="28 · TRAVELNEST — 09 Wireframes">
      <div className="absolute h-[1240px] left-0 top-0 w-[1440px]" data-node-id="152:932" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[58px]" label="09 · WIREFRAMES" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[44px]" number="09" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[56px] left-[96px] text-[#073b75] text-[54px] text-shadow-[0px_10px_22px_#083b7524] top-[112px] whitespace-nowrap" data-node-id="152:976">
        LOW-FIDELITY WIREFRAMES
      </p>
      <div className="absolute h-[22px] left-[96px] top-[176px] w-[400px]" data-node-id="152:977" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <div className="absolute bg-white border-[#4b5563] border-[1.8px] border-dashed content-stretch flex items-center left-[696px] overflow-clip px-[18px] py-[10px] rounded-[16px] top-[60px]" data-node-id="152:979" data-name="Frame">
        <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#374151] text-[12px] whitespace-nowrap" data-node-id="152:980">
          14 ANNOTATED GRAYSCALE SCREENS · LAYOUT HIERARCHY BEFORE COLOR
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[81px] overflow-clip top-[226px] w-[168px]" data-node-id="152:981" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:982" data-name="WF · 01 · Splash">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:983" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid left-[53.6px] overflow-clip rounded-[16px] size-[56px] top-[109.6px]" data-node-id="152:984" data-name="Frame">
            <div className="absolute left-[-1.4px] size-[56px] top-[-1.4px]" data-node-id="152:985" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[12px] left-[35.6px] rounded-[4px] top-[179.6px] w-[92px]" data-node-id="152:988" data-name="Rectangle" />
          <div className="absolute bg-[#d1d5db] h-[7px] left-[26.6px] rounded-[4px] top-[199.6px] w-[110px]" data-node-id="152:989" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[5px] left-[61.6px] rounded-[4px] top-[301.6px] w-[40px]" data-node-id="152:990" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:991" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:992">
            01 · Splash
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:993" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:994">{`Centered brand mark & tagline anchor`}</p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[266px] overflow-clip top-[226px] w-[168px]" data-node-id="152:995" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:996" data-name="WF · 02 · Onboarding">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:997" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[168px] left-[9.6px] overflow-clip rounded-[14px] top-[25.6px] w-[144px]" data-node-id="152:998" data-name="Frame">
            <div className="absolute h-[168px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:999" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[12px] left-[9.6px] rounded-[4px] top-[209.6px] w-[124px]" data-node-id="152:1002" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[9.6px] rounded-[4px] top-[231.6px] w-[136px]" data-node-id="152:1003" data-name="Rectangle" />
          <div className="absolute bg-[#d1d5db] h-[7px] left-[9.6px] rounded-[4px] top-[244.6px] w-[104px]" data-node-id="152:1004" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[30px] left-[9.6px] rounded-[10px] top-[283.6px] w-[144px]" data-node-id="152:1005" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1006" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1007">
            02 · Onboarding
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1008" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1009">
            Full-bleed visual + 1 clear CTA
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[451px] overflow-clip top-[226px] w-[168px]" data-node-id="152:1010" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1011" data-name="WF · 03 · Login / Signup">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1012" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[12px] left-[9.6px] rounded-[4px] top-[35.6px] w-[88px]" data-node-id="152:1013" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[9.6px] rounded-[4px] top-[55.6px] w-[120px]" data-node-id="152:1014" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[28px] left-[9.6px] overflow-clip rounded-[8px] top-[83.6px] w-[144px]" data-node-id="152:1015" data-name="Frame">
            <div className="absolute h-[28px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1016" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[28px] left-[9.6px] overflow-clip rounded-[8px] top-[121.6px] w-[144px]" data-node-id="152:1019" data-name="Frame">
            <div className="absolute h-[28px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1020" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[32px] left-[9.6px] rounded-[10px] top-[169.6px] w-[144px]" data-node-id="152:1023" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[2px] left-[9.6px] rounded-[4px] top-[221.6px] w-[144px]" data-node-id="152:1024" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[26px] left-[9.6px] overflow-clip rounded-[8px] top-[239.6px] w-[144px]" data-node-id="152:1025" data-name="Frame">
            <div className="absolute h-[26px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1026" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[26px] left-[9.6px] overflow-clip rounded-[8px] top-[273.6px] w-[144px]" data-node-id="152:1029" data-name="Frame">
            <div className="absolute h-[26px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1030" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
            </div>
          </div>
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1033" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1034">
            03 · Login / Signup
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1035" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1036">
            Minimal form + fast social login
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[636px] overflow-clip top-[226px] w-[168px]" data-node-id="152:1037" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1038" data-name="WF · 04 · Home">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1039" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[25.6px] w-[92px]" data-node-id="152:1040" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[26px] left-[9.6px] overflow-clip rounded-[12px] top-[45.6px] w-[144px]" data-node-id="152:1041" data-name="Frame">
            <div className="absolute h-[26px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1042" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[86px] left-[9.6px] overflow-clip rounded-[12px] top-[81.6px] w-[144px]" data-node-id="152:1045" data-name="Frame">
            <div className="absolute h-[86px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1046" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame6} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[8px] left-[9.6px] rounded-[4px] top-[179.6px] w-[84px]" data-node-id="152:1049" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[68px] left-[9.6px] overflow-clip rounded-[8px] top-[195.6px] w-[44px]" data-node-id="152:1050" data-name="Frame">
            <div className="absolute h-[68px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1051" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[68px] left-[59.6px] overflow-clip rounded-[8px] top-[195.6px] w-[44px]" data-node-id="152:1054" data-name="Frame">
            <div className="absolute h-[68px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1055" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[68px] left-[109.6px] overflow-clip rounded-[8px] top-[195.6px] w-[44px]" data-node-id="152:1058" data-name="Frame">
            <div className="absolute h-[68px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1059" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] h-[26px] left-[9.6px] rounded-[10px] top-[295.6px] w-[144px]" data-node-id="152:1062" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1063" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1064">
            04 · Home
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1065" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1066">
            Search top + hero deal + curated picks
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[821px] overflow-clip top-[226px] w-[168px]" data-node-id="152:1067" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1068" data-name="WF · 05 · Explore">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1069" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[25.6px] w-[92px]" data-node-id="152:1070" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[26px] left-[9.6px] overflow-clip rounded-[12px] top-[45.6px] w-[144px]" data-node-id="152:1071" data-name="Frame">
            <div className="absolute h-[26px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1072" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[18px] left-[9.6px] rounded-[9px] top-[81.6px] w-[44px]" data-node-id="152:1075" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[18px] left-[59.6px] rounded-[9px] top-[81.6px] w-[44px]" data-node-id="152:1076" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[18px] left-[109.6px] rounded-[9px] top-[81.6px] w-[44px]" data-node-id="152:1077" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[78px] left-[9.6px] overflow-clip rounded-[10px] top-[111.6px] w-[68px]" data-node-id="152:1078" data-name="Frame">
            <div className="absolute h-[78px] left-[-1.4px] top-[-1.4px] w-[68px]" data-node-id="152:1079" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[78px] left-[85.6px] overflow-clip rounded-[10px] top-[111.6px] w-[68px]" data-node-id="152:1082" data-name="Frame">
            <div className="absolute h-[78px] left-[-1.4px] top-[-1.4px] w-[68px]" data-node-id="152:1083" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[78px] left-[9.6px] overflow-clip rounded-[10px] top-[199.6px] w-[68px]" data-node-id="152:1086" data-name="Frame">
            <div className="absolute h-[78px] left-[-1.4px] top-[-1.4px] w-[68px]" data-node-id="152:1087" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[78px] left-[85.6px] overflow-clip rounded-[10px] top-[199.6px] w-[68px]" data-node-id="152:1090" data-name="Frame">
            <div className="absolute h-[78px] left-[-1.4px] top-[-1.4px] w-[68px]" data-node-id="152:1091" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] h-[26px] left-[9.6px] rounded-[10px] top-[295.6px] w-[144px]" data-node-id="152:1094" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1095" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1096">
            05 · Explore
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1097" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1098">
            Scrollable filter pills + grid
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[1006px] overflow-clip top-[226px] w-[168px]" data-node-id="152:1099" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1100" data-name="WF · 06 · Search Results">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1101" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[27.6px] w-[96px]" data-node-id="152:1102" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[22px] left-[9.6px] rounded-[8px] top-[47.6px] w-[144px]" data-node-id="152:1103" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[81.6px] w-[52px]" data-node-id="152:1104" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1105" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[87.6px] w-[82px]" data-node-id="152:1108" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[103.6px] w-[64px]" data-node-id="152:1109" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[119.6px] w-[46px]" data-node-id="152:1110" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[149.6px] w-[52px]" data-node-id="152:1111" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1112" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[155.6px] w-[82px]" data-node-id="152:1115" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[171.6px] w-[64px]" data-node-id="152:1116" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[187.6px] w-[46px]" data-node-id="152:1117" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[217.6px] w-[52px]" data-node-id="152:1118" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1119" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[223.6px] w-[82px]" data-node-id="152:1122" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[239.6px] w-[64px]" data-node-id="152:1123" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[255.6px] w-[46px]" data-node-id="152:1124" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[26px] left-[9.6px] rounded-[10px] top-[295.6px] w-[144px]" data-node-id="152:1125" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1126" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1127">
            06 · Search Results
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1128" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1129">
            Filter count + sorted stay rows
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[1191px] overflow-clip top-[226px] w-[168px]" data-node-id="152:1130" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1131" data-name="WF · 07 · Dest Details">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1132" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[118px] left-[9.6px] overflow-clip rounded-[12px] top-[25.6px] w-[144px]" data-node-id="152:1133" data-name="Frame">
            <div className="absolute h-[118px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1134" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame10} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[11px] left-[9.6px] rounded-[4px] top-[155.6px] w-[110px]" data-node-id="152:1137" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[9.6px] rounded-[4px] top-[175.6px] w-[144px]" data-node-id="152:1138" data-name="Rectangle" />
          <div className="absolute bg-[#d1d5db] h-[7px] left-[9.6px] rounded-[4px] top-[188.6px] w-[118px]" data-node-id="152:1139" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[42px] left-[9.6px] overflow-clip rounded-[8px] top-[209.6px] w-[44px]" data-node-id="152:1140" data-name="Frame">
            <div className="absolute h-[42px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1141" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[42px] left-[59.6px] overflow-clip rounded-[8px] top-[209.6px] w-[44px]" data-node-id="152:1144" data-name="Frame">
            <div className="absolute h-[42px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1145" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[42px] left-[109.6px] overflow-clip rounded-[8px] top-[209.6px] w-[44px]" data-node-id="152:1148" data-name="Frame">
            <div className="absolute h-[42px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1149" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[30px] left-[9.6px] rounded-[10px] top-[289.6px] w-[144px]" data-node-id="152:1152" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1153" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1154">
            07 · Dest Details
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1155" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1156">
            Gallery + weather + fixed Book CTA
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[81px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1157" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1158" data-name="WF · 08 · Package Details">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1159" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[118px] left-[9.6px] overflow-clip rounded-[12px] top-[25.6px] w-[144px]" data-node-id="152:1160" data-name="Frame">
            <div className="absolute h-[118px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1161" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame10} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[11px] left-[9.6px] rounded-[4px] top-[155.6px] w-[110px]" data-node-id="152:1164" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[9.6px] rounded-[4px] top-[175.6px] w-[144px]" data-node-id="152:1165" data-name="Rectangle" />
          <div className="absolute bg-[#d1d5db] h-[7px] left-[9.6px] rounded-[4px] top-[188.6px] w-[118px]" data-node-id="152:1166" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[42px] left-[9.6px] overflow-clip rounded-[8px] top-[209.6px] w-[44px]" data-node-id="152:1167" data-name="Frame">
            <div className="absolute h-[42px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1168" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[42px] left-[59.6px] overflow-clip rounded-[8px] top-[209.6px] w-[44px]" data-node-id="152:1171" data-name="Frame">
            <div className="absolute h-[42px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1172" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[42px] left-[109.6px] overflow-clip rounded-[8px] top-[209.6px] w-[44px]" data-node-id="152:1175" data-name="Frame">
            <div className="absolute h-[42px] left-[-1.4px] top-[-1.4px] w-[44px]" data-node-id="152:1176" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[30px] left-[9.6px] rounded-[10px] top-[289.6px] w-[144px]" data-node-id="152:1179" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1180" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1181">
            08 · Package Details
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1182" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1183">
            Tier compare + amenity icons
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[266px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1184" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1185" data-name="WF · 09 · Booking">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1186" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[29.6px] w-[104px]" data-node-id="152:1187" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[64px] left-[9.6px] overflow-clip rounded-[10px] top-[53.6px] w-[144px]" data-node-id="152:1188" data-name="Frame">
            <div className="absolute h-[64px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1189" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame12} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[74px] left-[9.6px] overflow-clip rounded-[10px] top-[129.6px] w-[144px]" data-node-id="152:1192" data-name="Frame">
            <div className="absolute h-[74px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1193" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame13} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] h-[48px] left-[9.6px] rounded-[10px] top-[215.6px] w-[144px]" data-node-id="152:1196" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[32px] left-[9.6px] rounded-[10px] top-[285.6px] w-[144px]" data-node-id="152:1197" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1198" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1199">
            09 · Booking
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1200" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1201">
            Date stepper + guest fare split
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[451px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1202" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1203" data-name="WF · 10 · Payment">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1204" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[29.6px] w-[104px]" data-node-id="152:1205" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[64px] left-[9.6px] overflow-clip rounded-[10px] top-[53.6px] w-[144px]" data-node-id="152:1206" data-name="Frame">
            <div className="absolute h-[64px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1207" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame12} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[74px] left-[9.6px] overflow-clip rounded-[10px] top-[129.6px] w-[144px]" data-node-id="152:1210" data-name="Frame">
            <div className="absolute h-[74px] left-[-1.4px] top-[-1.4px] w-[144px]" data-node-id="152:1211" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame13} />
            </div>
          </div>
          <div className="absolute bg-[#e5e7eb] h-[48px] left-[9.6px] rounded-[10px] top-[215.6px] w-[144px]" data-node-id="152:1214" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[32px] left-[9.6px] rounded-[10px] top-[285.6px] w-[144px]" data-node-id="152:1215" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1216" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1217">
            10 · Payment
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1218" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1219">
            Saved card / UPI + pay CTA
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[636px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1220" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1221" data-name="WF · 11 · Confirmation">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1222" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid left-[54.6px] overflow-clip rounded-[27px] size-[54px] top-[35.6px]" data-node-id="152:1223" data-name="Frame">
            <div className="absolute left-[-1.4px] size-[54px] top-[-1.4px]" data-node-id="152:1224" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame14} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[10px] left-[27.6px] rounded-[4px] top-[101.6px] w-[108px]" data-node-id="152:1227" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid left-[25.6px] overflow-clip rounded-[12px] size-[112px] top-[125.6px]" data-node-id="152:1228" data-name="Frame">
            <div className="absolute left-[-1.4px] size-[112px] top-[-1.4px]" data-node-id="152:1229" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame15} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[30px] left-[9.6px] rounded-[10px] top-[285.6px] w-[144px]" data-node-id="152:1232" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1233" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1234">
            11 · Confirmation
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1235" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1236">
            QR pass + trip summary card
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[821px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1237" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1238" data-name="WF · 12 · Wishlist">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1239" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[27.6px] w-[96px]" data-node-id="152:1240" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[22px] left-[9.6px] rounded-[8px] top-[47.6px] w-[144px]" data-node-id="152:1241" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[81.6px] w-[52px]" data-node-id="152:1242" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1243" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[87.6px] w-[82px]" data-node-id="152:1246" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[103.6px] w-[64px]" data-node-id="152:1247" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[119.6px] w-[46px]" data-node-id="152:1248" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[149.6px] w-[52px]" data-node-id="152:1249" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1250" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[155.6px] w-[82px]" data-node-id="152:1253" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[171.6px] w-[64px]" data-node-id="152:1254" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[187.6px] w-[46px]" data-node-id="152:1255" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[217.6px] w-[52px]" data-node-id="152:1256" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1257" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[223.6px] w-[82px]" data-node-id="152:1260" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[239.6px] w-[64px]" data-node-id="152:1261" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[255.6px] w-[46px]" data-node-id="152:1262" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[26px] left-[9.6px] rounded-[10px] top-[295.6px] w-[144px]" data-node-id="152:1263" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1264" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1265">
            12 · Wishlist
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1266" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1267">
            Hearted stays ready to book
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[1006px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1268" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1269" data-name="WF · 13 · My Trips">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1270" data-name="Rectangle" />
          <div className="absolute bg-[#374151] h-[10px] left-[9.6px] rounded-[4px] top-[27.6px] w-[96px]" data-node-id="152:1271" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[22px] left-[9.6px] rounded-[8px] top-[47.6px] w-[144px]" data-node-id="152:1272" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[81.6px] w-[52px]" data-node-id="152:1273" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1274" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[87.6px] w-[82px]" data-node-id="152:1277" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[103.6px] w-[64px]" data-node-id="152:1278" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[119.6px] w-[46px]" data-node-id="152:1279" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[149.6px] w-[52px]" data-node-id="152:1280" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1281" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[155.6px] w-[82px]" data-node-id="152:1284" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[171.6px] w-[64px]" data-node-id="152:1285" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[187.6px] w-[46px]" data-node-id="152:1286" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid h-[54px] left-[9.6px] overflow-clip rounded-[8px] top-[217.6px] w-[52px]" data-node-id="152:1287" data-name="Frame">
            <div className="absolute h-[54px] left-[-1.4px] top-[-1.4px] w-[52px]" data-node-id="152:1288" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[9px] left-[69.6px] rounded-[4px] top-[223.6px] w-[82px]" data-node-id="152:1291" data-name="Rectangle" />
          <div className="absolute bg-[#9ca3af] h-[7px] left-[69.6px] rounded-[4px] top-[239.6px] w-[64px]" data-node-id="152:1292" data-name="Rectangle" />
          <div className="absolute bg-[#6b7280] h-[10px] left-[69.6px] rounded-[4px] top-[255.6px] w-[46px]" data-node-id="152:1293" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[26px] left-[9.6px] rounded-[10px] top-[295.6px] w-[144px]" data-node-id="152:1294" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1295" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1296">
            13 · My Trips
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1297" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1298">
            Upcoming / Past tab switch
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[444px] items-center left-[1191px] overflow-clip top-[694px] w-[168px]" data-node-id="152:1299" data-name="Frame">
        <div className="bg-white border-[#4b5563] border-[2.4px] border-solid h-[336px] overflow-clip relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[168px]" data-node-id="152:1300" data-name="WF · 14 · Profile">
          <div className="absolute bg-[#374151] h-[10px] left-[57.6px] rounded-[5px] top-[5.6px] w-[48px]" data-node-id="152:1301" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] border-[#9ca3af] border-[1.4px] border-solid left-[53.6px] overflow-clip rounded-[28px] size-[56px] top-[35.6px]" data-node-id="152:1302" data-name="Frame">
            <div className="absolute left-[-1.4px] size-[56px] top-[-1.4px]" data-node-id="152:1303" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
            </div>
          </div>
          <div className="absolute bg-[#374151] h-[10px] left-[38.6px] rounded-[4px] top-[101.6px] w-[86px]" data-node-id="152:1306" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[28px] left-[9.6px] rounded-[8px] top-[131.6px] w-[144px]" data-node-id="152:1307" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[28px] left-[9.6px] rounded-[8px] top-[167.6px] w-[144px]" data-node-id="152:1308" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[28px] left-[9.6px] rounded-[8px] top-[203.6px] w-[144px]" data-node-id="152:1309" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[28px] left-[9.6px] rounded-[8px] top-[239.6px] w-[144px]" data-node-id="152:1310" data-name="Rectangle" />
          <div className="absolute bg-[#e5e7eb] h-[26px] left-[9.6px] rounded-[10px] top-[295.6px] w-[144px]" data-node-id="152:1311" data-name="Rectangle" />
        </div>
        <div className="bg-[#073b75] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[10px] shrink-0" data-node-id="152:1312" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="152:1313">
            14 · Profile
          </p>
        </div>
        <div className="bg-white border-[#9ca3af] border-[1.2px] border-dashed content-stretch flex flex-col h-[44px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[10px] shrink-0 w-[168px]" data-node-id="152:1314" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[14px] relative shrink-0 text-[#374151] text-[10.5px] text-center w-[152px]" data-node-id="152:1315">
            Avatar + preferences + help
          </p>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[1156px] w-[1440px]" data-node-id="152:1316" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame16} />
      </div>
    </div>
  );
}
