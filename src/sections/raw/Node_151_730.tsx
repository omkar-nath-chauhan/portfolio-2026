// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/46eb102ffad48520.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/f63c20bba2a2c99a.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/29c950373cb30d45.svg`;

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

export default function Node_151_730() {
  return (
    <div className="bg-[#dceeff] relative size-full" data-node-id="151:730" data-name="23 · TRAVELNEST — 04 User Research">
      <div className="absolute h-[1040px] left-0 top-0 w-[1440px]" data-node-id="151:731" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[64px]" label="04 · USER RESEARCH" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[50px]" number="04" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[58px] left-[96px] text-[#073b75] text-[56px] text-shadow-[0px_10px_22px_#083b7524] top-[120px] whitespace-nowrap" data-node-id="151:772">
        UNDERSTANDING TRAVELLERS
      </p>
      <div className="absolute h-[22px] left-[96px] top-[186px] w-[400px]" data-node-id="151:773" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex items-center left-[746px] overflow-clip px-[18px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[64px]" data-node-id="151:775" data-name="Frame">
        <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[12px] whitespace-nowrap" data-node-id="151:776">
          SAMPLE RESEARCH INSIGHTS · ILLUSTRATIVE UX ASSUMPTIONS
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[24px] items-start left-[96px] overflow-clip top-[240px]" data-node-id="151:777" data-name="Frame">
        <div className="[word-break:break-word] bg-[#fff8e8] border-[#073b75] border-[1.6px] border-dashed content-stretch flex flex-col gap-[12px] h-[316px] items-start overflow-clip px-[26px] py-[24px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[612px]" data-node-id="151:778" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[12px] whitespace-nowrap" data-node-id="151:779">{`USER RESEARCH OVERVIEW & INTERVIEW INSIGHTS (SAMPLE)`}</p>
          <p className="font-['Baloo_2'] font-bold font-bold leading-[29px] relative shrink-0 text-[#073b75] text-[24px] w-[560px]" data-node-id="151:780">
            Why bookings stall right after destination inspiration.
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[22px] relative shrink-0 text-[#142b49] text-[14.5px] w-[560px]" data-node-id="151:781">
            • Explorers crave quick seasonal clarity before investing time reading 20 reviews.
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[22px] relative shrink-0 text-[#142b49] text-[14.5px] w-[560px]" data-node-id="151:782">
            • Switching tabs to verify map distances drops momentum mid-session.
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[22px] relative shrink-0 text-[#142b49] text-[14.5px] w-[560px]" data-node-id="151:783">
            • Travelers hesitate when cancellation dates and taxes appear late at checkout.
          </p>
        </div>
        <div className="bg-white border-2 border-[#087de5] border-solid content-stretch flex flex-col gap-[14px] h-[316px] items-start overflow-clip px-[26px] py-[24px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[612px]" data-node-id="151:784" data-name="Frame">
          <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[12px] whitespace-nowrap" data-node-id="151:785">
            KEY DECISION FACTORS · SAMPLE SIGNAL INDEX
          </p>
          <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[22px] whitespace-nowrap" data-node-id="151:786">
            What Travellers Prioritize Most Before Booking
          </p>
          <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:787" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="151:788" data-name="Frame">
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[13px]" data-node-id="151:789">
                Transparent Total Stay Pricing
              </p>
              <p className="font-['Manrope'] font-bold font-bold relative shrink-0 text-[#087de5] text-[11px]" data-node-id="151:790">
                High Impact
              </p>
            </div>
            <div className="bg-[#eef4fb] h-[12px] overflow-clip relative rounded-[999px] shrink-0 w-[560px]" data-node-id="151:791" data-name="Frame">
              <div className="absolute bg-[#087de5] h-[12px] left-0 rounded-[999px] top-0 w-[504px]" data-node-id="151:792" data-name="Rectangle" />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:793" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="151:794" data-name="Frame">
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[13px]" data-node-id="151:795">
                Curated Photos + Map Proximity
              </p>
              <p className="font-['Manrope'] font-bold font-bold relative shrink-0 text-[#073b75] text-[11px]" data-node-id="151:796">
                High Impact
              </p>
            </div>
            <div className="bg-[#eef4fb] h-[12px] overflow-clip relative rounded-[999px] shrink-0 w-[560px]" data-node-id="151:797" data-name="Frame">
              <div className="absolute bg-[#073b75] h-[12px] left-0 rounded-[999px] top-0 w-[459px]" data-node-id="151:798" data-name="Rectangle" />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:799" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="151:800" data-name="Frame">
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[13px]" data-node-id="151:801">
                Flexible Free Cancellation Badge
              </p>
              <p className="font-['Manrope'] font-bold font-bold relative shrink-0 text-[#9a6b00] text-[11px]" data-node-id="151:802">
                Core Trust
              </p>
            </div>
            <div className="bg-[#eef4fb] h-[12px] overflow-clip relative rounded-[999px] shrink-0 w-[560px]" data-node-id="151:803" data-name="Frame">
              <div className="absolute bg-[#ffc928] h-[12px] left-0 rounded-[999px] top-0 w-[426px]" data-node-id="151:804" data-name="Rectangle" />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:805" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="151:806" data-name="Frame">
              <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[13px]" data-node-id="151:807">
                Accessible Digital Trip Pass / QR
              </p>
              <p className="font-['Manrope'] font-bold font-bold relative shrink-0 text-[#087de5] text-[11px]" data-node-id="151:808">
                Calm UX
              </p>
            </div>
            <div className="bg-[#eef4fb] h-[12px] overflow-clip relative rounded-[999px] shrink-0 w-[560px]" data-node-id="151:809" data-name="Frame">
              <div className="absolute bg-[#087de5] h-[12px] left-0 rounded-[999px] top-0 w-[381px]" data-node-id="151:810" data-name="Rectangle" />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[24px] items-start left-[96px] overflow-clip top-[584px]" data-node-id="151:811" data-name="Frame">
        <div className="bg-white border-[#f05d47] border-[1.8px] border-dashed content-stretch flex flex-col gap-[12px] h-[304px] items-start overflow-clip px-[26px] py-[22px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[612px]" data-node-id="151:812" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[12px] whitespace-nowrap" data-node-id="151:813">
            TRAVELLER PAIN POINTS (SAMPLE)
          </p>
          <p className="font-['Baloo_2'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[24px] whitespace-nowrap" data-node-id="151:814">
            Where Current Platforms Break Focus
          </p>
          <p className="font-['Manrope'] font-normal font-normal leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[560px]" data-node-id="151:815">
            01 · Multi-tab switching across Inspiration Blogs, Maps, and Hotel Sites.
          </p>
          <p className="font-['Manrope'] font-normal font-normal leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[560px]" data-node-id="151:816">{`02 · Hidden taxes and ambiguous "Breakfast / Shuttle" inclusions.`}</p>
          <p className="font-['Manrope'] font-normal font-normal leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[560px]" data-node-id="151:817">
            03 · Losing saved shortlists and coupon options when switching devices.
          </p>
        </div>
        <div className="bg-white border-[#087de5] border-[1.8px] border-dashed content-stretch flex flex-col gap-[12px] h-[304px] items-start overflow-clip px-[26px] py-[22px] relative rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[612px]" data-node-id="151:818" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[12px] whitespace-nowrap" data-node-id="151:819">{`CORE USER NEEDS & FINDINGS`}</p>
          <p className="font-['Baloo_2'] font-bold font-bold leading-[normal] relative shrink-0 text-[#073b75] text-[24px] whitespace-nowrap" data-node-id="151:820">
            How TRAVELNEST Responds Directly
          </p>
          <p className="font-['Manrope'] font-normal font-normal leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[560px]" data-node-id="151:821">
            01 · Mood-based categories + instant map price pins on one canvas.
          </p>
          <p className="font-['Manrope'] font-normal font-normal leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[560px]" data-node-id="151:822">
            02 · Step-tracked 3-screen booking wizard with transparent total breakdown.
          </p>
          <p className="font-['Manrope'] font-normal font-normal leading-[23px] relative shrink-0 text-[#142b49] text-[15px] w-[560px]" data-node-id="151:823">
            03 · Instant digital E-Ticket Pass + 24/7 Concierge support thread inside Trips.
          </p>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[956px] w-[1440px]" data-node-id="151:824" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
      </div>
    </div>
  );
}
