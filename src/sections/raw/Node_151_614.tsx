// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgGraphPaperGrid = `${import.meta.env.BASE_URL}assets/figma/71029fe4bef8a79f.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/7f74667f89636b43.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/4429e17ea8443834.svg`;
const imgTnIconSearch = `${import.meta.env.BASE_URL}assets/figma/f1f7e846d4668ee3.svg`;
const imgTnIconBriefcase = `${import.meta.env.BASE_URL}assets/figma/1b5ce154f8bbad9d.svg`;
const imgTnIconCreditCard = `${import.meta.env.BASE_URL}assets/figma/5fae0bbae0ad69f8.svg`;
const imgTnIconMapPin = `${import.meta.env.BASE_URL}assets/figma/3ee4bf5245f8f732.svg`;
const imgWaveTransition = `${import.meta.env.BASE_URL}assets/figma/20237e840f8ccb90.svg`;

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

export default function Node_151_614() {
  return (
    <div className="bg-[#fff8e8] relative size-full" data-node-id="151:614" data-name="22 · TRAVELNEST — 03 Problem & Solution">
      <div className="absolute h-[1080px] left-0 top-0 w-[1440px]" data-node-id="151:615" data-name="GraphPaperGrid">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGraphPaperGrid} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[64px]" label="03 · PROBLEM & SOLUTION" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[50px]" number="03" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[60px] left-[96px] text-[#073b75] text-[56px] text-shadow-[0px_10px_22px_#083b7524] top-[120px] whitespace-nowrap" data-node-id="151:656">
        SOLVING REAL TRAVEL FRICTION
      </p>
      <div className="absolute h-[22px] left-[96px] top-[186px] w-[450px]" data-node-id="151:657" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex font-['Manrope'] font-extrabold font-extrabold h-[36px] items-center justify-between leading-[normal] left-[96px] overflow-clip text-[14px] top-[226px] w-[1248px] whitespace-nowrap" data-node-id="151:659" data-name="Frame">
        <p className="relative shrink-0 text-[#f05d47]" data-node-id="151:660">
          TRAVELLER PAIN POINTS
        </p>
        <p className="relative shrink-0 text-[#087de5]" data-node-id="151:661">
          TRAVELNEST DESIGN SOLUTIONS
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[96px] overflow-clip top-[272px]" data-node-id="151:662" data-name="Frame">
        <div className="content-stretch flex gap-[22px] items-center overflow-clip relative shrink-0" data-node-id="151:663" data-name="Frame">
          <div className="bg-white border-[#e98a7a] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:664" data-name="Frame">
            <div className="bg-[#ffe8e4] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:665" data-name="Frame">
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[20px] whitespace-nowrap" data-node-id="151:666">
                01
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:667" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[462px]" data-node-id="151:668">
                Difficulty Discovering Destinations
              </p>
              <p className="font-['Manrope'] font-normal font-normal leading-[21px] relative shrink-0 text-[#4b6280] text-[14px] w-[462px]" data-node-id="151:669">
                Generic search tables give zero visual sense of coastal vs alpine ambiance before clicking.
              </p>
            </div>
          </div>
          <div className="h-[32px] relative shrink-0 w-[72px]" data-node-id="151:670" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
          </div>
          <div className="bg-[#dceeff] border-2 border-[#087de5] border-solid content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:673" data-name="Frame">
            <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:674" data-name="Frame">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:675" data-name="TN/Icon/Search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSearch} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:676" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[456px]" data-node-id="151:677">{`Curated Mood Hubs & Story Cards`}</p>
              <p className="font-['Manrope'] font-medium font-medium leading-[21px] relative shrink-0 text-[#142b49] text-[14px] w-[456px]" data-node-id="151:678">{`Dedicated Beach, Mountain & Adventure feeds pair imagery, scores & best months cleanly.`}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[22px] items-center overflow-clip relative shrink-0" data-node-id="151:679" data-name="Frame">
          <div className="bg-white border-[#e98a7a] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:680" data-name="Frame">
            <div className="bg-[#ffe8e4] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:681" data-name="Frame">
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[20px] whitespace-nowrap" data-node-id="151:682">
                02
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:683" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[462px]" data-node-id="151:684">
                Complicated Booking Processes
              </p>
              <p className="font-['Manrope'] font-normal font-normal leading-[21px] relative shrink-0 text-[#4b6280] text-[14px] w-[462px]" data-node-id="151:685">
                Scattered 7-step web forms drop selected dates and force repetitive guest re-entry.
              </p>
            </div>
          </div>
          <div className="h-[32px] relative shrink-0 w-[72px]" data-node-id="151:686" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
          </div>
          <div className="bg-[#dceeff] border-2 border-[#087de5] border-solid content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:689" data-name="Frame">
            <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:690" data-name="Frame">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:691" data-name="TN/Icon/Briefcase">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconBriefcase} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:692" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[456px]" data-node-id="151:693">
                Guided 3-Step Booking Wizard
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[21px] relative shrink-0 text-[#142b49] text-[14px] w-[456px]" data-node-id="151:694">{`Clear Room Selection -> Guest Info -> Checkout progress bar retains dates from tap one.`}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[22px] items-center overflow-clip relative shrink-0" data-node-id="151:695" data-name="Frame">
          <div className="bg-white border-[#e98a7a] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:696" data-name="Frame">
            <div className="bg-[#ffe8e4] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:697" data-name="Frame">
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[20px] whitespace-nowrap" data-node-id="151:698">
                03
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:699" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[462px]" data-node-id="151:700">
                Unclear Hidden Pricing
              </p>
              <p className="font-['Manrope'] font-normal font-normal leading-[21px] relative shrink-0 text-[#4b6280] text-[14px] w-[462px]" data-node-id="151:701">
                Surprise taxes and service surcharges appear right before final payment confirmation.
              </p>
            </div>
          </div>
          <div className="h-[32px] relative shrink-0 w-[72px]" data-node-id="151:702" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
          </div>
          <div className="bg-[#dceeff] border-2 border-[#087de5] border-solid content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:705" data-name="Frame">
            <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:706" data-name="Frame">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:707" data-name="TN/Icon/CreditCard">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCreditCard} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:708" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[456px]" data-node-id="151:709">
                Upfront Itemized Price Summary
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[21px] relative shrink-0 text-[#142b49] text-[14px] w-[456px]" data-node-id="151:710">
                Total stay cost, transfer perks, and promo discounts (SUMMER15) appear before paying.
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[22px] items-center overflow-clip relative shrink-0" data-node-id="151:711" data-name="Frame">
          <div className="bg-white border-[#e98a7a] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:712" data-name="Frame">
            <div className="bg-[#ffe8e4] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:713" data-name="Frame">
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[20px] whitespace-nowrap" data-node-id="151:714">
                04
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:715" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[462px]" data-node-id="151:716">
                Poor Trip Planning Experience
              </p>
              <p className="font-['Manrope'] font-normal font-normal leading-[21px] relative shrink-0 text-[#4b6280] text-[14px] w-[462px]" data-node-id="151:717">
                Booking codes, hotel phone details, and cancellation limits scatter across email inboxes.
              </p>
            </div>
          </div>
          <div className="h-[32px] relative shrink-0 w-[72px]" data-node-id="151:718" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
          </div>
          <div className="bg-[#dceeff] border-2 border-[#087de5] border-solid content-stretch flex gap-[16px] h-[154px] items-center overflow-clip px-[22px] py-[18px] relative rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[566px]" data-node-id="151:721" data-name="Frame">
            <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:722" data-name="Frame">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:723" data-name="TN/Icon/MapPin">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="151:724" data-name="Frame">
              <p className="font-['Baloo_2'] font-bold font-bold leading-[26px] relative shrink-0 text-[#073b75] text-[21px] w-[456px]" data-node-id="151:725">{`All-in-One Trips Pass & Guide`}</p>
              <p className="font-['Manrope'] font-medium font-medium leading-[21px] relative shrink-0 text-[#142b49] text-[14px] w-[456px]" data-node-id="151:726">{`Saved bookings surface QR boarding passes, refund timelines, weather charts & live support.`}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[996px] w-[1440px]" data-node-id="151:727" data-name="WaveTransition">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWaveTransition} />
      </div>
    </div>
  );
}
