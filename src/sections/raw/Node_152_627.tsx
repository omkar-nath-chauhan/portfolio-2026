// @ts-nocheck
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/2b6aa17d3038af8b.svg`;
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/2a75e2726b388d33.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/e6dd6a9e79d75420.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/1b829db965c77537.svg`;
const imgFrame4 = `${import.meta.env.BASE_URL}assets/figma/078b8d23535e7844.svg`;

function SbAirplaneDoodle({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[44px]"} data-node-id="134:457" data-name="SB/Airplane Doodle">
      <div className="absolute left-0 size-[44px] top-0" data-node-id="134:458" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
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

export default function Node_152_627() {
  return (
    <div className="bg-[#dceeff] relative size-full" data-node-id="152:627" data-name="26 · TRAVELNEST — 07 Information Architecture">
      <div className="absolute h-[960px] left-0 top-0 w-[1440px]" data-node-id="152:628" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[60px]" label="07 · INFORMATION ARCHITECTURE" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[46px]" number="07" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[56px] left-[96px] text-[#073b75] text-[54px] text-shadow-[0px_10px_22px_#083b7524] top-[114px] whitespace-nowrap" data-node-id="152:667">
        APP INFORMATION ARCHITECTURE
      </p>
      <div className="absolute h-[22px] left-[96px] top-[178px] w-[440px]" data-node-id="152:668" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
      </div>
      <div className="absolute bg-[#fff8e8] border-2 border-[#087de5] border-dashed content-stretch flex items-center left-[954px] overflow-clip px-[18px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[124px]" data-node-id="152:670" data-name="Frame">
        <p className="[word-break:break-word] font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[13px] whitespace-nowrap" data-node-id="152:671">
          12 CORE APP NODES · 5 HUBS
        </p>
      </div>
      <div className="absolute bg-[#fffffff0] border-[#087de5] border-[2.5px] border-dashed h-[636px] left-[96px] overflow-clip rounded-[30px] shadow-[0px_10px_22px_0px_#083b7524] top-[224px] w-[1248px]" data-node-id="152:672" data-name="IA Sitemap Board">
        <div className="absolute h-[636px] left-[-2.5px] top-[-2.5px] w-[1248px]" data-node-id="152:673" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
        </div>
        <div className="[word-break:break-word] absolute bg-[#ffc928] border-2 border-[#073b75] border-solid content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center leading-[normal] left-[139.5px] overflow-clip px-[18px] py-[10px] rounded-[18px] top-[25.5px] w-[210px] whitespace-nowrap" data-node-id="152:698" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[12px]" data-node-id="152:699">{`ENTRY · SPLASH & AUTH`}</p>
          <p className="font-['Manrope'] font-semibold font-semibold relative shrink-0 text-[#142b49] text-[11px]" data-node-id="152:700">{`01–03 · Onboarding & Login`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#073b75] border-3 border-[#ffc928] border-solid content-stretch flex flex-col gap-[2px] h-[68px] items-center justify-center leading-[normal] left-[473.5px] overflow-clip px-[24px] py-[12px] rounded-[22px] shadow-[0px_10px_22px_0px_#083b7524] top-[21.5px] w-[296px] whitespace-nowrap" data-node-id="152:701" data-name="Frame">
          <p className="font-['Baloo_2'] font-extrabold font-extrabold relative shrink-0 text-[22px] text-white" data-node-id="152:702">
            TRAVELNEST APP
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[12px]" data-node-id="152:703">{`Root Navigation & Booking Core`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-2 border-solid border-white content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center leading-[normal] left-[37.5px] overflow-clip px-[12px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[169.5px] w-[216px] whitespace-nowrap" data-node-id="152:704" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[14px] text-white" data-node-id="152:705">
            04 · HOME HUB
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[11px]" data-node-id="152:706">
            Discovery Dashboard
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[37.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[255.5px] w-[216px]" data-node-id="152:707" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:708">
            Featured Picks
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:709">
            Hero destination Spotlight
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[37.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[345.5px] w-[216px]" data-node-id="152:710" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:711">
            Category Filters
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:712">
            Beach, Mountain, City, Food
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[37.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[435.5px] w-[216px]" data-node-id="152:713" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:714">
            Curated Travel Deals
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:715">
            Seasonal offer cards
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[37.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[525.5px] w-[216px]" data-node-id="152:716" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:717">
            Quick Search Trigger
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:718">
            Jump directly to query
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-2 border-solid border-white content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center leading-[normal] left-[275.5px] overflow-clip px-[12px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[169.5px] w-[216px] whitespace-nowrap" data-node-id="152:719" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[14px] text-white" data-node-id="152:720">
            05–06 · EXPLORE
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[11px]" data-node-id="152:721">{`Search & Map Discovery`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[275.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[255.5px] w-[216px]" data-node-id="152:722" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:723">
            Destination Grid
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:724">
            Explore all regions
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[275.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[345.5px] w-[216px]" data-node-id="152:725" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:726">{`Search & Recent`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:727">
            History + live query
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[275.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[435.5px] w-[216px]" data-node-id="152:728" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:729">
            Advanced Filters
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:730">
            Budget, dates, ratings
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[275.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[525.5px] w-[216px]" data-node-id="152:731" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:732">{`Search Results & Map`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:733">
            List or interactive pins
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#073b75] border-2 border-solid border-white content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center leading-[normal] left-[513.5px] overflow-clip px-[12px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[169.5px] w-[216px] whitespace-nowrap" data-node-id="152:734" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[14px] text-white" data-node-id="152:735">
            07–11 · BOOKING
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[11px]" data-node-id="152:736">
            Core Conversion Flow
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fffdf5] border-[#ffc928] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[513.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[255.5px] w-[216px]" data-node-id="152:737" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:738">
            Destination Details
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:739">
            Overview, photos, weather
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fffdf5] border-[#ffc928] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[513.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[345.5px] w-[216px]" data-node-id="152:740" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:741">{`Packages & Rooms`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:742">{`Stays, amenities & tiers`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fffdf5] border-[#ffc928] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[513.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[435.5px] w-[216px]" data-node-id="152:743" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:744">{`Traveller & Promo`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:745">
            Guest form + coupon code
          </p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fffdf5] border-[#ffc928] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[513.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[525.5px] w-[216px]" data-node-id="152:746" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:747">{`Payment & Pass`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:748">{`Card/UPI checkout & ticket`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-2 border-solid border-white content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center leading-[normal] left-[751.5px] overflow-clip px-[12px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[169.5px] w-[216px] whitespace-nowrap" data-node-id="152:749" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[14px] text-white" data-node-id="152:750">
            12–13 · TRIPS
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[11px]" data-node-id="152:751">{`Saved & Itineraries`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[751.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[255.5px] w-[216px]" data-node-id="152:752" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:753">
            Wishlist Collection
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:754">{`Saved destinations & stays`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[751.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[345.5px] w-[216px]" data-node-id="152:755" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:756">
            Upcoming Trips
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:757">{`Live countdown & gate info`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[751.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[435.5px] w-[216px]" data-node-id="152:758" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:759">
            Downloadable Ticket
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:760">{`Offline QR pass & receipt`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[751.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[525.5px] w-[216px]" data-node-id="152:761" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:762">{`Past & Cancellations`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:763">{`History & refund drawer`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#087de5] border-2 border-solid border-white content-stretch flex flex-col gap-[2px] h-[60px] items-center justify-center leading-[normal] left-[989.5px] overflow-clip px-[12px] py-[10px] rounded-[16px] shadow-[0px_10px_22px_0px_#083b7524] top-[169.5px] w-[216px] whitespace-nowrap" data-node-id="152:764" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[14px] text-white" data-node-id="152:765">
            14 · PROFILE
          </p>
          <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#dceeff] text-[11px]" data-node-id="152:766">{`Account & Support`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[989.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[255.5px] w-[216px]" data-node-id="152:767" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:768">
            User Profile
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:769">{`Stats, badges & edit`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[989.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[345.5px] w-[216px]" data-node-id="152:770" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:771">
            Notifications
          </p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:772">{`Price drops & flight alerts`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[989.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[435.5px] w-[216px]" data-node-id="152:773" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:774">{`Help & Chat Support`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:775">{`24/7 FAQ & live agent`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#fff8e8] border-[#087de5] border-[1.8px] border-solid content-stretch flex flex-col gap-[3px] h-[74px] items-start left-[989.5px] overflow-clip px-[14px] py-[11px] rounded-[16px] top-[525.5px] w-[216px]" data-node-id="152:776" data-name="Frame">
          <p className="font-['Manrope'] font-extrabold font-extrabold leading-[17px] relative shrink-0 text-[#073b75] text-[13px] w-[188px]" data-node-id="152:777">{`Preferences & Locale`}</p>
          <p className="font-['Manrope'] font-medium font-medium leading-[16px] relative shrink-0 text-[#4b6280] text-[11.5px] w-[188px]" data-node-id="152:778">{`Currency, language & theme`}</p>
        </div>
        <SbAirplaneDoodle className="absolute flex items-center justify-center left-[46.35px] size-[52.187px] top-[33.5px]" />
      </div>
      <div className="absolute h-[84px] left-0 top-[876px] w-[1440px]" data-node-id="152:780" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
      </div>
    </div>
  );
}
