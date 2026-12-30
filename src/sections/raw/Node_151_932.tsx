// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/f3e160016bf3d473.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/acdef44ee436853a.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/e6dd6a9e79d75420.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/c2b374c235b8c855.svg`;
const imgTnIconCompass = `${import.meta.env.BASE_URL}assets/figma/d63f226f22fd56be.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/595fcc07c809b6a0.svg`;
const imgTnIconSearch = `${import.meta.env.BASE_URL}assets/figma/7ce62b65e8ddf26f.svg`;
const imgFrame4 = `${import.meta.env.BASE_URL}assets/figma/4449b4967993d17b.svg`;
const imgTnIconHeart = `${import.meta.env.BASE_URL}assets/figma/25c09d8772006da5.svg`;
const imgTnIconCreditCard = `${import.meta.env.BASE_URL}assets/figma/1fb9550d6451f3dc.svg`;
const imgTnIconCheck = `${import.meta.env.BASE_URL}assets/figma/e929f31b7a319562.svg`;
const imgTnIconPlane = `${import.meta.env.BASE_URL}assets/figma/de1dc7a121f8ab58.svg`;
const imgFrame5 = `${import.meta.env.BASE_URL}assets/figma/0224c25b9386a66e.svg`;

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

export default function Node_151_932() {
  return (
    <div className="bg-[#fff8e8] relative size-full" data-node-id="151:932" data-name="25 · TRAVELNEST — 06 User Journey Map">
      <div className="absolute h-[980px] left-0 top-0 w-[1440px]" data-node-id="151:933" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <SbSectionTag className="absolute bg-white border-[#087de5] border-[1.5px] border-dashed content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[999px] top-[64px]" label="06 · USER JOURNEY MAP" />
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1254px] size-[96px] top-[50px]" number="06" />
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[56px] left-[96px] text-[#073b75] text-[54px] text-shadow-[0px_10px_22px_#083b7524] top-[120px] whitespace-nowrap" data-node-id="151:973">
        DISCOVERY TO TRAVEL EXPERIENCE
      </p>
      <div className="absolute h-[22px] left-[96px] top-[186px] w-[440px]" data-node-id="151:974" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <div className="absolute h-[128px] left-[96px] top-[358.2px] w-[1248px]" data-node-id="151:976" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
      </div>
      <div className="absolute content-stretch flex gap-[16px] items-start left-[96px] overflow-clip top-[236px]" data-node-id="151:978" data-name="Frame">
        <div className="content-stretch flex flex-col gap-[12px] h-[620px] items-start overflow-clip relative shrink-0 w-[194px]" data-node-id="151:979" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.6px] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[14px] relative rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-full" data-node-id="151:980" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:981" data-name="Frame">
              <div className="bg-[#dceeff] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="151:982" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="151:983" data-name="TN/Icon/Compass">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="151:984">
                01
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[20px] relative shrink-0 text-[#073b75] text-[17px] w-[166px]" data-node-id="151:985">
              Discovery
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#087de5] text-[12px] w-[166px]" data-node-id="151:986">{`Home Feed & Category Hubs`}</p>
          </div>
          <div className="h-[128px] overflow-clip relative shrink-0 w-[194px]" data-node-id="151:987" data-name="Frame">
            <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex flex-col items-center justify-center left-[72px] overflow-clip px-[10px] py-[8px] rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] top-[46px]" data-node-id="151:988" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="151:989" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d8e2f0] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:994" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#4b6280] text-[10px] whitespace-nowrap" data-node-id="151:995">
              USER STATE
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[18px] relative shrink-0 text-[#142b49] text-[12.5px] w-[170px]" data-node-id="151:996">
              Curiosity sparked by clean destination visuals.
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#ffe8e4] content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:997" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[10px] whitespace-nowrap" data-node-id="151:998">
              PAIN POINT
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#142b49] text-[12px] w-[170px]" data-node-id="151:999">
              Too broad elsewhere
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#dceeff] border-[#087de5] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1000" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[10px] whitespace-nowrap" data-node-id="151:1001">
              OPPORTUNITY
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#073b75] text-[12px] w-[170px]" data-node-id="151:1002">{`Mood-filtered Beaches & Mountains`}</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] h-[620px] items-start overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1003" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.6px] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[14px] relative rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-full" data-node-id="151:1004" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:1005" data-name="Frame">
              <div className="bg-[#dceeff] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="151:1006" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="151:1007" data-name="TN/Icon/Search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSearch} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="151:1008">
                02
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[20px] relative shrink-0 text-[#073b75] text-[17px] w-[166px]" data-node-id="151:1009">
              Destination Research
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#087de5] text-[12px] w-[166px]" data-node-id="151:1010">{`Details, Guide & Weather`}</p>
          </div>
          <div className="h-[128px] overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1011" data-name="Frame">
            <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex flex-col items-center justify-center left-[72px] overflow-clip px-[10px] py-[8px] rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] top-[24px]" data-node-id="151:1012" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="151:1013" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d8e2f0] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:1018" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#4b6280] text-[10px] whitespace-nowrap" data-node-id="151:1019">
              USER STATE
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[18px] relative shrink-0 text-[#142b49] text-[12.5px] w-[170px]" data-node-id="151:1020">{`Checks climate highs & Santorini reviews.`}</p>
          </div>
          <div className="[word-break:break-word] bg-[#ffe8e4] content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1021" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[10px] whitespace-nowrap" data-node-id="151:1022">
              PAIN POINT
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#142b49] text-[12px] w-[170px]" data-node-id="151:1023">
              Checking external sites
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#dceeff] border-[#087de5] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1024" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[10px] whitespace-nowrap" data-node-id="151:1025">
              OPPORTUNITY
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#073b75] text-[12px] w-[170px]" data-node-id="151:1026">{`Built-in Climate & Pocket Guide`}</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] h-[620px] items-start overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1027" data-name="Frame">
          <div className="bg-[#ffc928] border-[#073b75] border-[1.6px] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[14px] relative rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-full" data-node-id="151:1028" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:1029" data-name="Frame">
              <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="151:1030" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="151:1031" data-name="TN/Icon/Heart">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="151:1032">
                03
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[20px] relative shrink-0 text-[#073b75] text-[17px] w-[166px]" data-node-id="151:1033">
              Trip Planning
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#087de5] text-[12px] w-[166px]" data-node-id="151:1034">{`Wishlist & Room Compare`}</p>
          </div>
          <div className="h-[128px] overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1035" data-name="Frame">
            <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex flex-col items-center justify-center left-[72px] overflow-clip px-[10px] py-[8px] rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] top-[64px]" data-node-id="151:1036" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="151:1037" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d8e2f0] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:1042" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#4b6280] text-[10px] whitespace-nowrap" data-node-id="151:1043">
              USER STATE
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[18px] relative shrink-0 text-[#142b49] text-[12.5px] w-[170px]" data-node-id="151:1044">{`Compares Plunge Villa & adds dates.`}</p>
          </div>
          <div className="[word-break:break-word] bg-[#ffe8e4] content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1045" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[10px] whitespace-nowrap" data-node-id="151:1046">
              PAIN POINT
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#142b49] text-[12px] w-[170px]" data-node-id="151:1047">
              Hidden fee fatigue
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#dceeff] border-[#087de5] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1048" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[10px] whitespace-nowrap" data-node-id="151:1049">
              OPPORTUNITY
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#073b75] text-[12px] w-[170px]" data-node-id="151:1050">{`Side-by-side perks & clear rates`}</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] h-[620px] items-start overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1051" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.6px] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[14px] relative rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-full" data-node-id="151:1052" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:1053" data-name="Frame">
              <div className="bg-[#dceeff] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="151:1054" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="151:1055" data-name="TN/Icon/CreditCard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCreditCard} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="151:1056">
                04
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[20px] relative shrink-0 text-[#073b75] text-[17px] w-[166px]" data-node-id="151:1057">
              Booking
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#087de5] text-[12px] w-[166px]" data-node-id="151:1058">{`Guest Info & Promo Pay`}</p>
          </div>
          <div className="h-[128px] overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1059" data-name="Frame">
            <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex flex-col items-center justify-center left-[72px] overflow-clip px-[10px] py-[8px] rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] top-[32px]" data-node-id="151:1060" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="151:1061" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d8e2f0] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:1066" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#4b6280] text-[10px] whitespace-nowrap" data-node-id="151:1067">
              USER STATE
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[18px] relative shrink-0 text-[#142b49] text-[12.5px] w-[170px]" data-node-id="151:1068">{`Enters info once & applies SUMMER15.`}</p>
          </div>
          <div className="[word-break:break-word] bg-[#ffe8e4] content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1069" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[10px] whitespace-nowrap" data-node-id="151:1070">
              PAIN POINT
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#142b49] text-[12px] w-[170px]" data-node-id="151:1071">
              Form drop-offs
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#dceeff] border-[#087de5] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1072" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[10px] whitespace-nowrap" data-node-id="151:1073">
              OPPORTUNITY
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#073b75] text-[12px] w-[170px]" data-node-id="151:1074">
              3-step progress bar + Saved cards
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] h-[620px] items-start overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1075" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.6px] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[14px] relative rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-full" data-node-id="151:1076" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:1077" data-name="Frame">
              <div className="bg-[#dceeff] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="151:1078" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="151:1079" data-name="TN/Icon/Check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCheck} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="151:1080">
                05
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[20px] relative shrink-0 text-[#073b75] text-[17px] w-[166px]" data-node-id="151:1081">
              Confirmation
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#087de5] text-[12px] w-[166px]" data-node-id="151:1082">{`Success & Mobile QR Pass`}</p>
          </div>
          <div className="h-[128px] overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1083" data-name="Frame">
            <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex flex-col items-center justify-center left-[72px] overflow-clip px-[10px] py-[8px] rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] top-[10px]" data-node-id="151:1084" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="151:1085" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d8e2f0] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:1090" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#4b6280] text-[10px] whitespace-nowrap" data-node-id="151:1091">
              USER STATE
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[18px] relative shrink-0 text-[#142b49] text-[12.5px] w-[170px]" data-node-id="151:1092">
              Feels relieved seeing #TN-89420 ready.
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#ffe8e4] content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1093" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[10px] whitespace-nowrap" data-node-id="151:1094">
              PAIN POINT
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#142b49] text-[12px] w-[170px]" data-node-id="151:1095">
              Lost email PDFs
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#dceeff] border-[#087de5] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1096" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[10px] whitespace-nowrap" data-node-id="151:1097">
              OPPORTUNITY
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#073b75] text-[12px] w-[170px]" data-node-id="151:1098">
              Instant in-app downloadable QR
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] h-[620px] items-start overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1099" data-name="Frame">
          <div className="bg-white border-[#073b75] border-[1.6px] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[14px] relative rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-full" data-node-id="151:1100" data-name="Frame">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:1101" data-name="Frame">
              <div className="bg-[#dceeff] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="151:1102" data-name="Frame">
                <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id="151:1103" data-name="TN/Icon/Plane">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconPlane} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#073b75] text-[18px] whitespace-nowrap" data-node-id="151:1104">
                06
              </p>
            </div>
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[20px] relative shrink-0 text-[#073b75] text-[17px] w-[166px]" data-node-id="151:1105">
              Travel Experience
            </p>
            <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#087de5] text-[12px] w-[166px]" data-node-id="151:1106">{`My Trips & Live Support`}</p>
          </div>
          <div className="h-[128px] overflow-clip relative shrink-0 w-[194px]" data-node-id="151:1107" data-name="Frame">
            <div className="absolute bg-[#ffc928] border-3 border-solid border-white content-stretch flex flex-col items-center justify-center left-[72px] overflow-clip px-[10px] py-[8px] rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] top-[12px]" data-node-id="151:1108" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="151:1109" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d8e2f0] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="151:1114" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#4b6280] text-[10px] whitespace-nowrap" data-node-id="151:1115">
              USER STATE
            </p>
            <p className="font-['Manrope'] font-medium font-medium leading-[18px] relative shrink-0 text-[#142b49] text-[12.5px] w-[170px]" data-node-id="151:1116">
              Scans QR at arrival, messages concierge.
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#ffe8e4] content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1117" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#f05d47] text-[10px] whitespace-nowrap" data-node-id="151:1118">
              PAIN POINT
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#142b49] text-[12px] w-[170px]" data-node-id="151:1119">
              Zero real-time help
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#dceeff] border-[#087de5] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="151:1120" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold leading-[normal] relative shrink-0 text-[#087de5] text-[10px] whitespace-nowrap" data-node-id="151:1121">
              OPPORTUNITY
            </p>
            <p className="font-['Manrope'] font-semibold font-semibold leading-[17px] relative shrink-0 text-[#073b75] text-[12px] w-[170px]" data-node-id="151:1122">
              Live Concierge chat in My Trips
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[84px] left-0 top-[896px] w-[1440px]" data-node-id="151:1123" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
      </div>
    </div>
  );
}
