// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/a7a1c84f249b159a.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/107ae12fa6dc34d0.svg`;
const imgEllipse1 = `${import.meta.env.BASE_URL}assets/figma/085e6a67fe746bba.svg`;
const imgEllipse2 = `${import.meta.env.BASE_URL}assets/figma/103ff6f241cbd105.svg`;
const imgEllipse3 = `${import.meta.env.BASE_URL}assets/figma/8523aebc68032389.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/d38699a4e9001246.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/d8126e982fc07c87.svg`;
const imgEllipse4 = `${import.meta.env.BASE_URL}assets/figma/9c8b94e1a93389e2.svg`;
const imgFrame4 = `${import.meta.env.BASE_URL}assets/figma/ad9ec78aa729fcf7.svg`;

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

export default function Node_152_783() {
  return (
    <div className="bg-[#fff8e8] relative size-full" data-node-id="152:783" data-name="27 · TRAVELNEST — 08 User Flow">
      <div className="absolute h-[900px] left-0 top-0 w-[1440px]" data-node-id="152:784" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[58px]" label="08 · USER FLOW" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[44px]" number="08" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[56px] left-[96px] text-[#073b75] text-[54px] text-shadow-[0px_10px_22px_#083b7524] top-[112px] whitespace-nowrap" data-node-id="152:823">
        END-TO-END BOOKING USER FLOW
      </p>
      <div className="absolute h-[22px] left-[96px] top-[176px] w-[450px]" data-node-id="152:824" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <div className="absolute bg-white border-[#087de5] border-[1.8px] border-dashed content-stretch flex gap-[16px] items-center left-[768px] overflow-clip px-[18px] py-[10px] rounded-[16px] top-[58px]" data-node-id="152:826" data-name="Frame">
        <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="152:827" data-name="Frame">
          <div className="relative shrink-0 size-[12px]" data-node-id="152:828" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
          </div>
          <p className="[word-break:break-word] font-['Manrope'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[12px] whitespace-nowrap" data-node-id="152:829">
            Start / Confirm
          </p>
        </div>
        <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="152:830" data-name="Frame">
          <div className="relative shrink-0 size-[12px]" data-node-id="152:831" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
          </div>
          <p className="[word-break:break-word] font-['Manrope'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[12px] whitespace-nowrap" data-node-id="152:832">
            Action Screen
          </p>
        </div>
        <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="152:833" data-name="Frame">
          <div className="relative shrink-0 size-[12px]" data-node-id="152:834" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
          </div>
          <p className="[word-break:break-word] font-['Manrope'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[12px] whitespace-nowrap" data-node-id="152:835">
            Decision Gate
          </p>
        </div>
      </div>
      <div className="absolute bg-[#fffffff0] border-[#087de5] border-[2.5px] border-dashed h-[530px] left-[96px] overflow-clip rounded-[30px] shadow-[0px_10px_22px_0px_#083b7524] top-[224px] w-[1248px]" data-node-id="152:836" data-name="User Flow Canvas">
        <div className="absolute h-[530px] left-[-2.5px] top-[-2.5px] w-[1248px]" data-node-id="152:837" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
        </div>
        <div className="[word-break:break-word] absolute bg-[#158458] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[31.5px] overflow-clip px-[10px] rounded-[36px] shadow-[0px_10px_22px_0px_#083b7524] top-[65.5px] w-[136px] whitespace-nowrap" data-node-id="152:866" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:867">
            OPEN APP
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:868">
            01–03 · Entry
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[215.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[65.5px] w-[148px] whitespace-nowrap" data-node-id="152:869" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:870">
            EXPLORE HOME
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:871">
            04–05 · Curated
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[411.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[65.5px] w-[152px] whitespace-nowrap" data-node-id="152:872" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:873">
            SEARCH DEST
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:874">{`06 · Query & Tags`}</p>
        </div>
        <div className="absolute h-[98px] left-[615.5px] overflow-clip top-[52.5px] w-[136px]" data-node-id="152:875" data-name="Frame">
          <div className="absolute h-[98px] left-0 top-0 w-[136px]" data-node-id="152:876" data-name="Frame">
            <div className="absolute inset-[-10.71%_-14.34%_-31.12%_-14.34%]">
              <img alt="" className="block max-w-none size-full" src={imgFrame3} />
            </div>
          </div>
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[15px] left-[68px] text-[#073b75] text-[12px] text-center top-[42px] w-[108px]" data-node-id="152:878">
            Match Found?
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[803.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[65.5px] w-[160px] whitespace-nowrap" data-node-id="152:879" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:880">
            DEST DETAILS
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:881">{`07 · Guide & Gallery`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#073b75] border-[#ffc928] border-[2.5px] border-solid content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[1015.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[65.5px] w-[186px] whitespace-nowrap" data-node-id="152:882" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:883">
            CHOOSE PACKAGE
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:884">{`08 · Rooms & Stays`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#e04f3e] border-[2.5px] border-solid content-stretch flex flex-col gap-[2px] h-[54px] items-center justify-center leading-[normal] left-[411.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[210.5px] w-[152px] whitespace-nowrap" data-node-id="152:885" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#e04f3e] text-[13px]" data-node-id="152:886">
            REFINE FILTERS
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#4b6280] text-[10.5px]" data-node-id="152:887">{`17–18 · Price & Map`}</p>
        </div>
        <p className="[word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[normal] left-[763.5px] text-[#158458] text-[11px] top-[79.5px] whitespace-nowrap" data-node-id="152:888">
          YES
        </p>
        <p className="[word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[normal] left-[693.5px] text-[#e04f3e] text-[11px] top-[187.5px] whitespace-nowrap" data-node-id="152:889">
          NO · RETRY
        </p>
        <p className="[word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[normal] left-[961.5px] text-[#073b75] text-[11px] top-[233.5px] whitespace-nowrap" data-node-id="152:890">
          CONTINUE TO BOOKING
        </p>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[1015.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[353.5px] w-[186px] whitespace-nowrap" data-node-id="152:891" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:892">
            SELECT DATES
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:893">{`09 / 30 · Room & Dates`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[803.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[353.5px] w-[160px] whitespace-nowrap" data-node-id="152:894" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:895">
            TRAVELLER INFO
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:896">
            34 · Guest Details
          </p>
        </div>
        <div className="absolute h-[98px] left-[615.5px] overflow-clip top-[340.5px] w-[136px]" data-node-id="152:897" data-name="Frame">
          <div className="absolute h-[98px] left-0 top-0 w-[136px]" data-node-id="152:898" data-name="Frame">
            <div className="absolute inset-[-10.71%_-14.34%_-31.12%_-14.34%]">
              <img alt="" className="block max-w-none size-full" src={imgFrame3} />
            </div>
          </div>
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[15px] left-[68px] text-[#073b75] text-[12px] text-center top-[42px] w-[108px]" data-node-id="152:900">
            Promo Code?
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[411.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[353.5px] w-[152px] whitespace-nowrap" data-node-id="152:901" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:902">
            BOOK SUMMARY
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:903">
            35 · Live Total
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-[2.5px] border-solid border-white content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[215.5px] overflow-clip px-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[353.5px] w-[148px] whitespace-nowrap" data-node-id="152:904" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:905">
            PAYMENT
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:906">{`10 / 37 · Card & UPI`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#158458] border-[#ffc928] border-[2.5px] border-solid content-stretch flex flex-col gap-[2px] h-[72px] items-center justify-center leading-[normal] left-[31.5px] overflow-clip px-[10px] rounded-[36px] shadow-[0px_10px_22px_0px_#083b7524] top-[353.5px] w-[136px] whitespace-nowrap" data-node-id="152:907" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[13px] text-white" data-node-id="152:908">
            CONFIRMED
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[10.5px]" data-node-id="152:909">
            11 / 40 · QR Pass
          </p>
        </div>
        <p className="[word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[normal] left-[581.5px] text-[#4b6280] text-[11px] top-[365.5px] whitespace-nowrap" data-node-id="152:910">
          NO
        </p>
        <p className="[word-break:break-word] absolute font-['Manrope'] font-extrabold font-extrabold leading-[normal] left-[493.5px] text-[#158458] text-[11px] top-[491.5px] whitespace-nowrap" data-node-id="152:911">
          YES · APPLY INSTANT DISCOUNT
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[20px] items-start left-[96px] overflow-clip top-[768px]" data-node-id="152:912" data-name="Frame">
        <div className="bg-white border-2 border-[#ffc928] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-[402px]" data-node-id="152:913" data-name="Frame">
          <div className="relative shrink-0 size-[10px]" data-node-id="152:914" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[14px] overflow-clip relative shrink-0" data-node-id="152:915" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[11px] w-[344px]" data-node-id="152:916">
              ZERO DEAD-END SEARCH
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#4b6280] text-[10.5px] w-[344px]" data-node-id="152:917">{`Zero matches route immediately to smart filter presets & map discovery.`}</p>
          </div>
        </div>
        <div className="bg-white border-2 border-[#ffc928] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-[402px]" data-node-id="152:918" data-name="Frame">
          <div className="relative shrink-0 size-[10px]" data-node-id="152:919" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[14px] overflow-clip relative shrink-0" data-node-id="152:920" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[11px] w-[344px]" data-node-id="152:921">
              PRICE TRANSPARENCY
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#4b6280] text-[10.5px] w-[344px]" data-node-id="152:922">{`Taxes, room upgrades & promo savings calculate live before payment.`}</p>
          </div>
        </div>
        <div className="bg-white border-2 border-[#ffc928] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-[402px]" data-node-id="152:923" data-name="Frame">
          <div className="relative shrink-0 size-[10px]" data-node-id="152:924" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[14px] overflow-clip relative shrink-0" data-node-id="152:925" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[11px] w-[344px]" data-node-id="152:926">
              INSTANT OFFLINE TICKET
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#4b6280] text-[10.5px] w-[344px]" data-node-id="152:927">
              Completed checkout generates a downloadable QR travel pass in one tap.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[816px] w-[1440px]" data-node-id="152:928" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
      </div>
    </div>
  );
}
