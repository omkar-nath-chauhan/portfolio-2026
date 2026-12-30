// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgRectangle = `${import.meta.env.BASE_URL}assets/figma/7cba2b2a4e18aaa0.png`;
const imgRectangle1 = `${import.meta.env.BASE_URL}assets/figma/6786dad6909bc9a8.png`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/e91bd1b22623cce0.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/257f8678fba6e89f.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/93d1b92c2cc36608.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/59fc4363e652444a.svg`;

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

export default function Node_151_827() {
  return (
    <div className="bg-[#073b75] relative size-full" data-node-id="151:827" data-name="24 · TRAVELNEST — 05 User Persona">
      <div className="absolute h-[1060px] left-0 top-0 w-[1440px]" data-node-id="151:828" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[64px]" label="05 · USER PERSONAS" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[50px]" number="05" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[60px] left-[96px] text-[58px] text-shadow-[0px_10px_22px_#083b7524] text-white top-[122px] whitespace-nowrap" data-node-id="151:869">
        MEET OUR TRAVELLERS
      </p>
      <div className="absolute h-[22px] left-[96px] top-[188px] w-[380px]" data-node-id="151:870" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <div className="absolute content-stretch flex gap-[32px] items-start left-[96px] overflow-clip top-[244px]" data-node-id="151:872" data-name="Frame">
        <div className="bg-[#fff8e8] border-5 border-solid border-white content-stretch flex flex-col gap-[16px] h-[690px] items-start overflow-clip p-[28px] relative rounded-[28px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] shrink-0 w-[608px]" data-node-id="151:873" data-name="Frame">
          <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-node-id="151:874" data-name="Frame">
            <div className="flex h-[185.474px] items-center justify-center relative shrink-0 w-[166.184px]" data-node-id="151:875">
              <div className="flex-none rotate-2">
                <div className="h-[180px] overflow-clip relative w-[160px]" data-name="Frame">
                  <div className="absolute h-[180px] left-0 top-0 w-[160px]" data-node-id="151:876" data-name="Frame">
                    <div className="absolute inset-[-5.56%_-12.5%_-13.89%_-13.75%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame2} />
                    </div>
                  </div>
                  <div className="absolute h-[156px] left-[12px] rounded-[8px] top-[12px] w-[136px]" data-node-id="151:878" data-name="Rectangle">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgRectangle} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="151:879" data-name="Frame">
              <div className="bg-[#ffc928] content-stretch flex items-start overflow-clip px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="151:880" data-name="Frame">
                <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[11px] whitespace-nowrap" data-node-id="151:881">
                  SOLO EXPLORER
                </p>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[28px] whitespace-nowrap" data-node-id="151:882">
                Aarav Mehta · 27
              </p>
              <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[20px] relative shrink-0 text-[#4b6280] text-[14px] w-[350px]" data-node-id="151:883">
                Young Solo Traveller · Tech Lead, Mumbai
              </p>
            </div>
          </div>
          <div className="bg-white border-[#073b75] border-[1.4px] border-dashed content-stretch flex flex-col items-start overflow-clip px-[18px] py-[14px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:884" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[22px] relative shrink-0 text-[#142b49] text-[14.5px] w-[516px]" data-node-id="151:885">{`"Give me authentic coastal spots, map transit clarity, and checkout in under 4 taps so I spend weekends exploring — not researching."`}</p>
          </div>
          <div className="[word-break:break-word] content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:886" data-name="Frame">
            <div className="bg-[#e6f6ef] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip px-[16px] py-[14px] relative rounded-[16px]" data-node-id="151:887" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#158458] text-[11px] whitespace-nowrap" data-node-id="151:888">
                GOALS
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:889">
                • Discover high-rated escapes in 15 mins between workdays.
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:890">
                • Keep flights, stays, and QR passes in one pocket view.
              </p>
            </div>
            <div className="bg-[#ffe8e4] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip px-[16px] py-[14px] relative rounded-[16px]" data-node-id="151:891" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[11px] whitespace-nowrap" data-node-id="151:892">
                FRUSTRATIONS
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:893">
                • Endless scattered travel blog links with no live availability.
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:894">
                • Hidden local taxes surfacing right on the card screen.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#dce6f4] border-solid content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[16px] py-[11px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:895" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[11px] whitespace-nowrap" data-node-id="151:896">
              KEY NEEDS
            </p>
            <p className="font-['Manrope'] font-normal font-normal leading-[20px] relative shrink-0 text-[#142b49] text-[13.5px] w-[520px]" data-node-id="151:897">
              Quick Category Hubs, Interactive Price Map, Apple Pay / Card Vault.
            </p>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#dce6f4] border-solid content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[16px] py-[11px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:898" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[11px] whitespace-nowrap" data-node-id="151:899">
              TRAVEL BEHAVIOUR
            </p>
            <p className="font-['Manrope'] font-normal font-normal leading-[20px] relative shrink-0 text-[#142b49] text-[13.5px] w-[520px]" data-node-id="151:900">
              Travels solo 5–6× per year; books light boutiques within 7 days of departure.
            </p>
          </div>
        </div>
        <div className="bg-[#fff8e8] border-5 border-solid border-white content-stretch flex flex-col gap-[16px] h-[690px] items-start overflow-clip p-[28px] relative rounded-[28px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] shrink-0 w-[608px]" data-node-id="151:901" data-name="Frame">
          <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-node-id="151:902" data-name="Frame">
            <div className="flex h-[185.474px] items-center justify-center relative shrink-0 w-[166.184px]" data-node-id="151:903">
              <div className="flex-none rotate-2">
                <div className="h-[180px] overflow-clip relative w-[160px]" data-name="Frame">
                  <div className="absolute h-[180px] left-0 top-0 w-[160px]" data-node-id="151:904" data-name="Frame">
                    <div className="absolute inset-[-5.56%_-12.5%_-13.89%_-13.75%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame2} />
                    </div>
                  </div>
                  <div className="absolute h-[156px] left-[12px] rounded-[8px] top-[12px] w-[136px]" data-node-id="151:906" data-name="Rectangle">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgRectangle1} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="151:907" data-name="Frame">
              <div className="bg-[#087de5] content-stretch flex items-start overflow-clip px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="151:908" data-name="Frame">
                <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="151:909">
                  COUPLE PLANNERS
                </p>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[28px] whitespace-nowrap" data-node-id="151:910">{`Meera & Kabir · 25 & 28`}</p>
              <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[20px] relative shrink-0 text-[#4b6280] text-[14px] w-[350px]" data-node-id="151:911">
                Couple Planning A Holiday · Architects, Pune
              </p>
            </div>
          </div>
          <div className="bg-white border-[#073b75] border-[1.4px] border-dashed content-stretch flex flex-col items-start overflow-clip px-[18px] py-[14px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:912" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[22px] relative shrink-0 text-[#142b49] text-[14.5px] w-[516px]" data-node-id="151:913">{`"We save 6 romantic cliffside stays in Wishlist, compare complimentary breakfast + weather months, and apply seasonal codes together."`}</p>
          </div>
          <div className="[word-break:break-word] content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:914" data-name="Frame">
            <div className="bg-[#e6f6ef] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip px-[16px] py-[14px] relative rounded-[16px]" data-node-id="151:915" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#158458] text-[11px] whitespace-nowrap" data-node-id="151:916">
                GOALS
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:917">
                • Compare sunset views, plunge pools, and included airport pickups.
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:918">
                • Ensure 100% penalty-free cancellation windows before committing.
              </p>
            </div>
            <div className="bg-[#ffe8e4] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip px-[16px] py-[14px] relative rounded-[16px]" data-node-id="151:919" data-name="Frame">
              <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[11px] whitespace-nowrap" data-node-id="151:920">
                FRUSTRATIONS
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:921">
                • Unverified stock hotel photos that hide cramped room sizes.
              </p>
              <p className="font-['Manrope'] font-medium font-medium leading-[19px] relative shrink-0 text-[#142b49] text-[13px] w-[236px]" data-node-id="151:922">
                • Clunky coupon fields that fail silently during checkout.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#dce6f4] border-solid content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[16px] py-[11px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:923" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[11px] whitespace-nowrap" data-node-id="151:924">
              KEY NEEDS
            </p>
            <p className="font-['Manrope'] font-normal font-normal leading-[20px] relative shrink-0 text-[#142b49] text-[13.5px] w-[520px]" data-node-id="151:925">
              Wishlist Shortlists, Verified Room Details, Transparent Refund Timeline.
            </p>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#dce6f4] border-solid content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[16px] py-[11px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:926" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[11px] whitespace-nowrap" data-node-id="151:927">
              TRAVEL BEHAVIOUR
            </p>
            <p className="font-['Manrope'] font-normal font-normal leading-[20px] relative shrink-0 text-[#142b49] text-[13.5px] w-[520px]" data-node-id="151:928">{`Plans 3–4 weeks out; reviews climate highs, guest ratings & total package value.`}</p>
          </div>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[976px] w-[1440px]" data-node-id="151:929" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
      </div>
    </div>
  );
}
