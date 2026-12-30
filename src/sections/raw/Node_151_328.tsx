// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;
const imgFrame = `${import.meta.env.BASE_URL}assets/figma/2b6aa17d3038af8b.svg`;
const imgPhotoCanvas = `${import.meta.env.BASE_URL}assets/figma/2cfe9960cf98c067.png`;
const imgPhotoFrame = `${import.meta.env.BASE_URL}assets/figma/f8b2696c8ef0f9c3.png`;
const imgRectangle = `${import.meta.env.BASE_URL}assets/figma/ce098082c5062d6f.png`;
const imgGraphPaperGrid = `${import.meta.env.BASE_URL}assets/figma/9a0c56b9a2fb3d5e.svg`;
const imgTnIconPlane = `${import.meta.env.BASE_URL}assets/figma/c55e10e6573d3a83.svg`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/figma/ac15cd835e14df3d.svg`;
const imgSbStarDoodle = `${import.meta.env.BASE_URL}assets/figma/ae919800f38cfb74.svg`;
const imgFrame2 = `${import.meta.env.BASE_URL}assets/figma/8e60382edd01a567.svg`;
const imgFrame3 = `${import.meta.env.BASE_URL}assets/figma/c936efa8fd748efd.svg`;
const imgFrame4 = `${import.meta.env.BASE_URL}assets/figma/4f66db3177dbc6e6.svg`;
const imgFrame5 = `${import.meta.env.BASE_URL}assets/figma/ee9cb598a3c7780d.svg`;
const imgFrame6 = `${import.meta.env.BASE_URL}assets/figma/6c1128673e162ccd.svg`;
const imgTnIconMapPin = `${import.meta.env.BASE_URL}assets/figma/1fbf30d66fccaecb.svg`;
const imgTnIconBell = `${import.meta.env.BASE_URL}assets/figma/23437d14c7ab8d21.svg`;
const imgEllipse = `${import.meta.env.BASE_URL}assets/figma/0fe575c4039a3606.svg`;
const imgTnIconSearch = `${import.meta.env.BASE_URL}assets/figma/2b7c9cb6da0ef4a2.svg`;
const imgTnIconSliders = `${import.meta.env.BASE_URL}assets/figma/0696180b24c6171c.svg`;
const imgTnIconPlane1 = `${import.meta.env.BASE_URL}assets/figma/d8f2f63ba390a525.svg`;
const imgTnIconHotel = `${import.meta.env.BASE_URL}assets/figma/181490a1db01ac5a.svg`;
const imgTnIconCompass = `${import.meta.env.BASE_URL}assets/figma/5a209e2c78811858.svg`;
const imgTnIconCalendar = `${import.meta.env.BASE_URL}assets/figma/a90b0806cdefe4a6.svg`;
const imgTnIconHeart = `${import.meta.env.BASE_URL}assets/figma/2ac23edb596221ad.svg`;
const imgTnIconMapPin1 = `${import.meta.env.BASE_URL}assets/figma/ecf24a554222f24b.svg`;
const imgTnIconStar = `${import.meta.env.BASE_URL}assets/figma/7af2b7659f24381e.svg`;
const imgTnIconHome = `${import.meta.env.BASE_URL}assets/figma/9a1b2f8abc8b1ebe.svg`;
const imgTnIconCompass1 = `${import.meta.env.BASE_URL}assets/figma/f908a06863b165e8.svg`;
const imgTnIconBriefcase = `${import.meta.env.BASE_URL}assets/figma/36eb826a6d6c58a5.svg`;
const imgTnIconHeart1 = `${import.meta.env.BASE_URL}assets/figma/16808ca0cb3e337a.svg`;
const imgTnIconUser = `${import.meta.env.BASE_URL}assets/figma/aa4bb25cd5760d35.svg`;
const imgFrame7 = `${import.meta.env.BASE_URL}assets/figma/e6dd6a9e79d75420.svg`;
const imgFrame8 = `${import.meta.env.BASE_URL}assets/figma/73601c78b9028f16.svg`;
const imgTnIconUser1 = `${import.meta.env.BASE_URL}assets/figma/91464b8d5880ab98.svg`;
const imgTnIconSliders1 = `${import.meta.env.BASE_URL}assets/figma/76b67e0a1cf77435.svg`;
const imgTnIconCompass2 = `${import.meta.env.BASE_URL}assets/figma/7105dff65a707d45.svg`;
const imgTnIconCheck = `${import.meta.env.BASE_URL}assets/figma/0900e9f79ce5dadb.svg`;
const imgFrame9 = `${import.meta.env.BASE_URL}assets/figma/d13706eadfe2ed56.svg`;
const imgFrame10 = `${import.meta.env.BASE_URL}assets/figma/eb3c01f7bec6efff.svg`;
const imgFrame11 = `${import.meta.env.BASE_URL}assets/figma/28cac4574aebd257.svg`;
const imgFrame12 = `${import.meta.env.BASE_URL}assets/figma/1a1b4203504bb2ac.svg`;
const imgWaveTransition = `${import.meta.env.BASE_URL}assets/figma/0224c25b9386a66e.svg`;

type SbCtaStickerButtonProps = {
  className?: string;
  label?: string;
};

function SbCtaStickerButton({ className, label = "Let's Explore →" }: SbCtaStickerButtonProps) {
  return (
    <div className={className || "bg-[#073b75] border-4 border-solid border-white content-stretch drop-shadow-[0px_10px_11px_#083b7524] flex items-center px-[22px] py-[12px] relative rounded-[999px]"} data-node-id="134:453" data-name="SB/CTA Sticker Button">
      <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[normal] relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="134:454">
        {label}
      </p>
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

function SbAirplaneDoodle({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[44px]"} data-node-id="134:457" data-name="SB/Airplane Doodle">
      <div className="absolute left-0 size-[44px] top-0" data-node-id="134:458" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
    </div>
  );
}

export default function Node_151_328() {
  return (
    <div className="bg-[#fff8e8] relative size-full" data-node-id="151:328" data-name="20 · TRAVELNEST — 01 Cover Page">
      <div className="absolute h-[1340px] left-0 top-0 w-[1440px]" data-node-id="151:329" data-name="GraphPaperGrid">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGraphPaperGrid} />
      </div>
      <div className="absolute bg-white border-[#073b75] border-[1.8px] border-dashed content-stretch flex gap-[14px] items-center left-[80px] overflow-clip pl-[20px] pr-[22px] py-[12px] rounded-[18px] shadow-[0px_10px_22px_0px_#083b7524] top-[52px]" data-node-id="151:372" data-name="Frame">
        <div className="overflow-clip relative shrink-0 size-[30px]" data-node-id="151:373" data-name="TN/Icon/Plane">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconPlane} />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:374" data-name="Frame">
          <p className="font-['Baloo_2'] font-extrabold font-extrabold leading-[26px] relative shrink-0 text-[#073b75] text-[24px]" data-node-id="151:375">
            TravelNest
          </p>
          <p className="font-['Manrope'] font-semibold font-semibold leading-[15px] relative shrink-0 text-[#142b49] text-[12px]" data-node-id="151:376">
            Discover More. Travel Better.
          </p>
        </div>
      </div>
      <div className="absolute h-[140px] left-[610px] top-[40px] w-[620px]" data-node-id="151:377" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
      </div>
      <SbAirplaneDoodle className="absolute flex items-center justify-center left-[964.85px] size-[52.187px] top-[56px]" />
      <div className="absolute left-[1110px] size-[39.6px] top-[104px]" data-node-id="151:380" data-name="SB/Star Doodle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSbStarDoodle} />
      </div>
      <SbStickerNumberBadge className="absolute drop-shadow-[0px_10px_11px_#083b7524] left-[1260px] size-[96px] top-[48px]" />
      <div className="absolute h-[680px] left-[64px] top-[170px] w-[560px]" data-node-id="151:382" data-name="Frame">
        <div className="absolute inset-[-1.13%_-1.02%_-1.63%_-2.61%]">
          <img alt="" className="block max-w-none size-full" src={imgFrame2} />
        </div>
      </div>
      <div className="absolute left-[90px] size-[46px] top-[266px]" data-node-id="151:385" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
      </div>
      <div className="absolute left-[532px] size-[46px] top-[678px]" data-node-id="151:387" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
      </div>
      <div className="absolute flex h-[545.741px] items-center justify-center left-[275.78px] top-[264px] w-[301.063px]" data-node-id="151:389">
        <div className="flex-none rotate-[5.5deg]">
          <div className="bg-[#0b1b30] border-3 border-solid border-white h-[524px] overflow-clip relative rounded-[32px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] w-[252px]" data-name="Phone/02A · Onboarding 01 — Discover">
            <div className="absolute bg-white h-[506px] left-[6px] overflow-clip rounded-[23px] top-[6px] w-[234px]" data-node-id="151:390" data-name="Frame">
              <div className="absolute bg-white h-[506.4px] left-0 overflow-clip rounded-[22.8px] shadow-[0px_7.2px_16.8px_0px_#102a431f] top-0 w-[234px]" data-node-id="151:391" data-name="02A · Onboarding 01 — Discover">
                <div className="absolute content-stretch flex h-[26.4px] items-center justify-between left-0 px-[14.4px] top-0 w-[234px]" data-node-id="151:392" data-name="TN/Status Bar">
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[12px] not-italic relative shrink-0 text-[#172033] text-[8.4px] whitespace-nowrap" data-node-id="I151:392;101:310">
                    9:41
                  </p>
                  <div className="h-[8.4px] relative shrink-0 w-[39.6px]" data-node-id="I151:392;101:311" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                  </div>
                </div>
                <div className="absolute h-[228px] left-[9.6px] overflow-clip rounded-[15.6px] top-[33.6px] w-[214.8px]" data-node-id="151:393" data-name="PhotoCanvas">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15.6px] size-full" src={imgPhotoCanvas} />
                  <div className="absolute bg-[#ffffffeb] content-stretch flex items-start left-[171.6px] overflow-clip px-[8.4px] py-[4.2px] rounded-[599.4px] top-[8.4px]" data-node-id="151:394" data-name="SkipPill">
                    <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[9.6px] not-italic relative shrink-0 text-[7.2px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="151:395">
                      Skip
                    </p>
                  </div>
                  <div className="absolute bg-[#102a43d9] content-stretch flex items-start left-[9.6px] overflow-clip px-[7.2px] py-[3.6px] rounded-[599.4px] top-[220.8px]" data-node-id="151:396" data-name="FloatLoc">
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[8.4px] not-italic relative shrink-0 text-[6px] text-white tracking-[0.02em] whitespace-pre" data-node-id="151:397">{`Santorini · Greece  ★ 4.9`}</p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[7.2px] items-start left-0 overflow-clip px-[14.4px] top-[273.6px] w-[234px]" data-node-id="151:398" data-name="Content">
                  <div className="content-stretch flex gap-[3.6px] items-start overflow-clip relative shrink-0" data-node-id="151:399" data-name="StepDots">
                    <div className="bg-[var(--tn-primary,#0d6efd)] h-[3.6px] relative rounded-[599.4px] shrink-0 w-[15.6px]" data-node-id="151:400" data-name="Rectangle" />
                    <div className="bg-[var(--tn-border,#e4eaf3)] h-[3.6px] relative rounded-[599.4px] shrink-0 w-[4.8px]" data-node-id="151:401" data-name="Rectangle" />
                    <div className="bg-[var(--tn-border,#e4eaf3)] h-[3.6px] relative rounded-[599.4px] shrink-0 w-[4.8px]" data-node-id="151:402" data-name="Rectangle" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[8.4px] not-italic relative shrink-0 text-[6px] text-[color:var(--tn-primary,#0d6efd)] tracking-[0.02em] whitespace-nowrap" data-node-id="151:403">
                    01 · CURATED DESTINATIONS
                  </p>
                  <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[16.8px] relative shrink-0 text-[13.2px] text-[color:var(--tn-text,#172033)] tracking-[-0.015em] w-[205.2px]" data-node-id="151:404">{`Explore sunlit coasts & alpine retreats`}</p>
                  <p className="[word-break:break-word] font-['Inter'] font-normal font-normal leading-[12.6px] not-italic relative shrink-0 text-[8.4px] text-[color:var(--tn-text-muted,#7b8495)] w-[205.2px]" data-node-id="151:405">
                    Browse editorial neighborhood guides, weather windows, top attractions, and transparent budgets before picking dates.
                  </p>
                  <div className="bg-[var(--tn-primary,#0d6efd)] content-stretch flex h-[31.2px] items-center justify-center px-[13.2px] relative rounded-[var(--tn-radius-md,8.4px)] shrink-0 w-[205.2px]" data-node-id="151:406" data-name="TN/Button">
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[12px] not-italic relative shrink-0 text-[8.4px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="I151:406;101:337">
                      Next →
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[593.704px] items-center justify-center left-[128px] top-[192.12px] w-[322.81px]" data-node-id="151:407">
        <div className="-rotate-5 flex-none">
          <div className="bg-[#0b1b30] border-3 border-solid border-white h-[572px] overflow-clip relative rounded-[34px] shadow-[0px_8px_18px_0px_#087de524,0px_24px_44px_-4px_#0829573d] w-[274px]" data-name="Phone/04 · Home Dashboard">
            <div className="absolute bg-white h-[554px] left-[6px] overflow-clip rounded-[25px] top-[6px] w-[256px]" data-node-id="151:408" data-name="Frame">
              <div className="absolute bg-[var(--tn-bg,#f7f9fc)] h-[554.01px] left-0 overflow-clip rounded-[24.944px] shadow-[0px_7.877px_18.379px_0px_#102a431f] top-0 w-[256px]" data-node-id="151:409" data-name="04 · Home Dashboard">
                <div className="absolute content-stretch flex h-[28.882px] items-center justify-between left-0 px-[15.754px] top-0 w-[256px]" data-node-id="151:410" data-name="TN/Status Bar">
                  <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[13.128px] not-italic relative shrink-0 text-[#172033] text-[9.19px] whitespace-nowrap" data-node-id="I151:410;101:310">
                    9:41
                  </p>
                  <div className="h-[9.19px] relative shrink-0 w-[43.323px]" data-node-id="I151:410;101:311" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame6} />
                  </div>
                </div>
                <div className="absolute content-stretch flex h-[28.882px] items-center justify-between left-0 overflow-clip px-[13.128px] top-[31.51px] w-[256px]" data-node-id="151:411" data-name="HomeHeader">
                  <div className="bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex gap-[3.938px] items-center overflow-clip px-[7.877px] py-[4.595px] relative rounded-[655.754px] shrink-0" data-node-id="151:412" data-name="LocationPill">
                    <div className="overflow-clip relative shrink-0 size-[9.19px]" data-node-id="151:413" data-name="TN/Icon/MapPin">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="151:414">
                      New York, NY ▾
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[5.251px] items-center overflow-clip relative shrink-0" data-node-id="151:415" data-name="ProfileActions">
                    <div className="bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid overflow-clip relative rounded-[655.754px] shrink-0 size-[24.944px]" data-node-id="151:416" data-name="BellBtn">
                      <div className="absolute left-[5.91px] overflow-clip size-[11.815px] top-[5.91px]" data-node-id="151:417" data-name="TN/Icon/Bell">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconBell} />
                      </div>
                      <div className="absolute left-[15.1px] size-[4.595px] top-[5.25px]" data-node-id="151:418" data-name="Ellipse">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                      </div>
                    </div>
                    <div className="bg-[var(--tn-navy,#102a43)] content-stretch flex items-center justify-center overflow-clip relative rounded-[655.754px] shrink-0 size-[24.944px]" data-node-id="151:419" data-name="Avatar">
                      <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="151:420">
                        AN
                      </p>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[1.313px] items-start left-[13.13px] overflow-clip top-[65.64px] whitespace-nowrap" data-node-id="151:421" data-name="Greeting">
                  <p className="font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-muted,#7b8495)]" data-node-id="151:422">
                    Good afternoon, Aarav
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[18.379px] relative shrink-0 text-[14.441px] text-[color:var(--tn-text,#172033)] tracking-[-0.015em]" data-node-id="151:423">
                    Where to next?
                  </p>
                </div>
                <div className="absolute bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch drop-shadow-[0px_3.938px_5.908px_#102a430f] flex h-[35.446px] items-center justify-between left-[13.13px] pl-[10.503px] pr-[5.251px] rounded-[11.815px] top-[99.77px] w-[229.744px]" data-node-id="151:424" data-name="TN/Search Bar">
                  <div className="content-stretch flex gap-[6.564px] items-center overflow-clip relative shrink-0" data-node-id="I151:424;101:372" data-name="Search Prompt">
                    <div className="overflow-clip relative shrink-0 size-[11.815px]" data-node-id="I151:424;101:373" data-name="TN/Icon/Search">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSearch} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-normal font-normal leading-[13.785px] not-italic relative shrink-0 text-[9.19px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="I151:424;101:377">
                      Where would you like to wake up?
                    </p>
                  </div>
                  <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7.877px] shrink-0 size-[24.944px]" data-node-id="I151:424;101:378" data-name="FilterTrigger">
                    <div className="overflow-clip relative shrink-0 size-[11.815px]" data-node-id="I151:424;101:379" data-name="TN/Icon/Sliders">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSliders} />
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[6.564px] items-start left-[13.13px] overflow-clip top-[143.1px]" data-node-id="151:425" data-name="CategoryShortcuts">
                  <div className="bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.282px] h-[43.323px] items-center justify-center overflow-clip py-[6.564px] relative rounded-[10.503px] shrink-0 w-[52.513px]" data-node-id="151:426" data-name="Shortcut/Flights">
                    <div className="bg-[#eaf5ff] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.564px] shrink-0 size-[18.379px]" data-node-id="151:427" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.846px]" data-node-id="151:428" data-name="TN/Icon/Plane">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconPlane1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="151:429">
                      Flights
                    </p>
                  </div>
                  <div className="bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.282px] h-[43.323px] items-center justify-center overflow-clip py-[6.564px] relative rounded-[10.503px] shrink-0 w-[52.513px]" data-node-id="151:430" data-name="Shortcut/Hotels">
                    <div className="bg-[#eaf5ff] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.564px] shrink-0 size-[18.379px]" data-node-id="151:431" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.846px]" data-node-id="151:432" data-name="TN/Icon/Hotel">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHotel} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="151:433">
                      Hotels
                    </p>
                  </div>
                  <div className="bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.282px] h-[43.323px] items-center justify-center overflow-clip py-[6.564px] relative rounded-[10.503px] shrink-0 w-[52.513px]" data-node-id="151:434" data-name="Shortcut/Beaches">
                    <div className="bg-[#fef3e1] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.564px] shrink-0 size-[18.379px]" data-node-id="151:435" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.846px]" data-node-id="151:436" data-name="TN/Icon/Compass">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="151:437">
                      Beaches
                    </p>
                  </div>
                  <div className="bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[3.282px] h-[43.323px] items-center justify-center overflow-clip py-[6.564px] relative rounded-[10.503px] shrink-0 w-[52.513px]" data-node-id="151:438" data-name="Shortcut/Planner">
                    <div className="bg-[#e6f6ef] content-stretch flex items-center justify-center overflow-clip relative rounded-[6.564px] shrink-0 size-[18.379px]" data-node-id="151:439" data-name="Frame">
                      <div className="overflow-clip relative shrink-0 size-[9.846px]" data-node-id="151:440" data-name="TN/Icon/Calendar">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCalendar} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-text,#172033)] tracking-[0.02em] whitespace-nowrap" data-node-id="151:441">
                      Planner
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--tn-navy,#102a43)] content-stretch flex h-[53.826px] items-center justify-between left-[13.13px] overflow-clip px-[10.503px] py-[9.19px] rounded-[11.815px] top-[195.61px] w-[229.744px]" data-node-id="151:442" data-name="SpecialOfferCard">
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter'] font-semibold font-semibold gap-[1.969px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:443" data-name="Copy">
                    <p className="leading-[9.19px] relative shrink-0 text-[6.564px] text-[color:var(--tn-secondary,#1c9cf0)] tracking-[0.02em]" data-node-id="151:444">
                      SUMMER ESCAPES · CODE NEST15
                    </p>
                    <p className="leading-[13.128px] relative shrink-0 text-[9.19px] text-[color:var(--tn-text-inverse,white)]" data-node-id="151:445">
                      Save 15% on curated boutique stays
                    </p>
                  </div>
                  <div className="bg-[var(--tn-primary,#0d6efd)] content-stretch flex items-start overflow-clip px-[7.877px] py-[5.251px] relative rounded-[7.877px] shrink-0" data-node-id="151:446" data-name="ClaimBtn">
                    <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-inverse,white)] whitespace-nowrap" data-node-id="151:447">
                      Apply
                    </p>
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex h-[15.754px] items-center justify-between left-[13.13px] overflow-clip top-[259.94px] w-[229.744px] whitespace-nowrap" data-node-id="151:448" data-name="TrendingHeader">
                  <p className="font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[13.128px] relative shrink-0 text-[9.846px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em]" data-node-id="151:449">
                    Trending Destinations
                  </p>
                  <p className="font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-primary,#0d6efd)]" data-node-id="151:450">
                    Explore All →
                  </p>
                </div>
                <div className="absolute content-stretch flex gap-[9.19px] items-start left-[13.13px] overflow-clip top-[278.32px]" data-node-id="151:451" data-name="TrendingCarousel">
                  <div className="bg-[var(--tn-card,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--tn-radius-card,11.815px)] shadow-[0px_3.938px_11.815px_0px_#102a430f] shrink-0 w-[154.913px]" data-node-id="151:452" data-name="TN/Destination Card">
                    <div className="h-[97.149px] overflow-clip relative shrink-0 w-full" data-node-id="I151:452;104:217" data-name="Photo Frame">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotoCanvas} />
                      <div className="absolute bg-[#102a43d6] content-stretch flex items-start left-[7.88px] overflow-clip px-[6.564px] py-[2.626px] rounded-[655.754px] top-[7.88px]" data-node-id="I151:452;104:218" data-name="SeasonBadge">
                        <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-text-inverse,white)] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:452;104:219">
                          Summer Best
                        </p>
                      </div>
                      <div className="absolute bg-[#ffffffeb] content-stretch flex items-center justify-center left-[126.03px] overflow-clip rounded-[655.754px] size-[21.005px] top-[7.88px]" data-node-id="I151:452;104:220" data-name="HeartBtn">
                        <div className="overflow-clip relative shrink-0 size-[9.846px]" data-node-id="I151:452;104:221" data-name="TN/Icon/Heart">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[6.564px] items-start overflow-clip p-[9.19px] relative shrink-0 w-full" data-node-id="I151:452;104:224" data-name="Body">
                      <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I151:452;104:225" data-name="HeaderRow">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.969px] items-start min-w-px overflow-clip relative" data-node-id="I151:452;104:226" data-name="Titles">
                          <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[13.128px] relative shrink-0 text-[9.846px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em] whitespace-nowrap" data-node-id="I151:452;104:227">
                            Santorini
                          </p>
                          <div className="content-stretch flex gap-[2.626px] items-center overflow-clip relative shrink-0" data-node-id="I151:452;104:228" data-name="LocationRow">
                            <div className="overflow-clip relative shrink-0 size-[7.877px]" data-node-id="I151:452;104:229" data-name="TN/Icon/MapPin">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin1} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="I151:452;104:233">
                              Cyclades, Greece
                            </p>
                          </div>
                        </div>
                        <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex gap-[2.626px] items-center px-[6.564px] py-[3.282px] relative rounded-[655.754px] shrink-0" data-node-id="I151:452;104:234" data-name="TN/Rating Pill">
                          <div className="overflow-clip relative shrink-0 size-[8.533px]" data-node-id="I151:452;104:234;101:391" data-name="TN/Icon/Star">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconStar} />
                          </div>
                          <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="I151:452;104:234;101:394">
                            4.9
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I151:452;104:239" data-name="Footer">
                        <div className="[word-break:break-word] content-stretch flex gap-[2.626px] items-baseline relative shrink-0 whitespace-nowrap" data-node-id="I151:452;104:240" data-name="TN/Price Tag">
                          <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[15.754px] relative shrink-0 text-[11.815px] text-[color:var(--tn-primary,#0d6efd)] tracking-[-0.01em]" data-node-id="I151:452;104:240;101:396">
                            $680
                          </p>
                          <p className="font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-muted,#7b8495)]" data-node-id="I151:452;104:240;101:397">
                            / guest
                          </p>
                        </div>
                        <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-start overflow-clip px-[6.564px] py-[3.282px] relative rounded-[6.564px] shrink-0" data-node-id="I151:452;104:243" data-name="TagPill">
                          <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-primary,#0d6efd)] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:452;104:244">
                            View →
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--tn-card,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--tn-radius-card,11.815px)] shadow-[0px_3.938px_11.815px_0px_#102a430f] shrink-0 w-[154.913px]" data-node-id="151:453" data-name="TN/Destination Card">
                    <div className="h-[97.149px] overflow-clip relative shrink-0 w-full" data-node-id="I151:453;104:217" data-name="Photo Frame">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotoFrame} />
                      <div className="absolute bg-[#102a43d6] content-stretch flex items-start left-[7.88px] overflow-clip px-[6.564px] py-[2.626px] rounded-[655.754px] top-[7.88px]" data-node-id="I151:453;104:218" data-name="SeasonBadge">
                        <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-text-inverse,white)] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:453;104:219">
                          Summer Best
                        </p>
                      </div>
                      <div className="absolute bg-[#ffffffeb] content-stretch flex items-center justify-center left-[126.03px] overflow-clip rounded-[655.754px] size-[21.005px] top-[7.88px]" data-node-id="I151:453;104:220" data-name="HeartBtn">
                        <div className="overflow-clip relative shrink-0 size-[9.846px]" data-node-id="I151:453;104:221" data-name="TN/Icon/Heart">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[6.564px] items-start overflow-clip p-[9.19px] relative shrink-0 w-full" data-node-id="I151:453;104:224" data-name="Body">
                      <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I151:453;104:225" data-name="HeaderRow">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.969px] items-start min-w-px overflow-clip relative" data-node-id="I151:453;104:226" data-name="Titles">
                          <p className="[word-break:break-word] font-['Plus_Jakarta_Sans'] font-semibold font-semibold leading-[13.128px] relative shrink-0 text-[9.846px] text-[color:var(--tn-text,#172033)] tracking-[-0.005em] whitespace-nowrap" data-node-id="I151:453;104:227">
                            Kyoto
                          </p>
                          <div className="content-stretch flex gap-[2.626px] items-center overflow-clip relative shrink-0" data-node-id="I151:453;104:228" data-name="LocationRow">
                            <div className="overflow-clip relative shrink-0 size-[7.877px]" data-node-id="I151:453;104:229" data-name="TN/Icon/MapPin">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconMapPin1} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-muted,#7b8495)] whitespace-nowrap" data-node-id="I151:453;104:233">
                              Kansai, Japan
                            </p>
                          </div>
                        </div>
                        <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex gap-[2.626px] items-center px-[6.564px] py-[3.282px] relative rounded-[655.754px] shrink-0" data-node-id="I151:453;104:234" data-name="TN/Rating Pill">
                          <div className="overflow-clip relative shrink-0 size-[8.533px]" data-node-id="I151:453;104:234;101:391" data-name="TN/Icon/Star">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconStar} />
                          </div>
                          <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text,#172033)] whitespace-nowrap" data-node-id="I151:453;104:234;101:394">
                            4.9
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I151:453;104:239" data-name="Footer">
                        <div className="[word-break:break-word] content-stretch flex gap-[2.626px] items-baseline relative shrink-0 whitespace-nowrap" data-node-id="I151:453;104:240" data-name="TN/Price Tag">
                          <p className="font-['Plus_Jakarta_Sans'] font-bold font-bold leading-[15.754px] relative shrink-0 text-[11.815px] text-[color:var(--tn-primary,#0d6efd)] tracking-[-0.01em]" data-node-id="I151:453;104:240;101:396">
                            $680
                          </p>
                          <p className="font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-text-muted,#7b8495)]" data-node-id="I151:453;104:240;101:397">
                            / guest
                          </p>
                        </div>
                        <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex items-start overflow-clip px-[6.564px] py-[3.282px] relative rounded-[6.564px] shrink-0" data-node-id="I151:453;104:243" data-name="TagPill">
                          <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[6.564px] text-[color:var(--tn-primary,#0d6efd)] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:453;104:244">
                            View →
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[var(--tn-card,white)] content-stretch flex gap-[7.877px] h-[47.262px] items-center left-[13.13px] overflow-clip pl-[6.564px] pr-[7.877px] py-[6.564px] rounded-[10.503px] shadow-[0px_3.938px_11.815px_0px_#102a430f] top-[445.05px] w-[229.744px]" data-node-id="151:454" data-name="RecommendedHotelMini">
                  <div className="relative rounded-[7.877px] shrink-0 size-[34.133px]" data-node-id="151:455" data-name="Rectangle">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7.877px] size-full" src={imgRectangle} />
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.313px] items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="151:456" data-name="Info">
                    <p className="font-['Inter'] font-medium font-medium leading-[10.503px] relative shrink-0 text-[7.877px] text-[color:var(--tn-text,#172033)]" data-node-id="151:457">
                      Thera Horizon Sanctuary
                    </p>
                    <p className="font-['Inter'] font-semibold font-semibold leading-[9.19px] relative shrink-0 text-[6.564px] text-[color:var(--tn-text-muted,#7b8495)] tracking-[0.02em]" data-node-id="151:458">
                      ★ 4.9 · Imerovigli · Free Cancel
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Inter'] font-medium font-medium leading-[10.503px] not-italic relative shrink-0 text-[7.877px] text-[color:var(--tn-primary,#0d6efd)] whitespace-nowrap" data-node-id="151:459">
                    $340/nt
                  </p>
                </div>
                <div className="absolute bg-[var(--tn-card,white)] border-[0.656px] border-[var(--tn-border,#e4eaf3)] border-solid content-stretch flex flex-col gap-[5.251px] h-[53.826px] items-center left-0 pb-[5.251px] pt-[6.564px] px-[7.877px] top-[500.18px] w-[256px]" data-node-id="151:460" data-name="TN/Bottom Nav">
                  <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I151:460;104:277" data-name="TabsRow">
                    <div className="bg-[var(--tn-sky-soft,#eaf5ff)] content-stretch flex flex-col gap-[1.969px] items-center overflow-clip px-[7.877px] py-[3.938px] relative rounded-[9.19px] shrink-0" data-node-id="I151:460;104:278" data-name="Tab/Home">
                      <div className="overflow-clip relative shrink-0 size-[13.128px]" data-node-id="I151:460;104:279" data-name="TN/Icon/Home">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHome} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[#0d6efd] text-[6.564px] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:460;104:283">
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[1.969px] items-center overflow-clip px-[7.877px] py-[3.938px] relative rounded-[9.19px] shrink-0" data-node-id="I151:460;104:284" data-name="Tab/Explore">
                      <div className="overflow-clip relative shrink-0 size-[13.128px]" data-node-id="I151:460;104:285" data-name="TN/Icon/Compass">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass1} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[#7b8495] text-[6.564px] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:460;104:289">
                        Explore
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[1.969px] items-center overflow-clip px-[7.877px] py-[3.938px] relative rounded-[9.19px] shrink-0" data-node-id="I151:460;104:290" data-name="Tab/Trips">
                      <div className="overflow-clip relative shrink-0 size-[13.128px]" data-node-id="I151:460;104:291" data-name="TN/Icon/Briefcase">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconBriefcase} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[#7b8495] text-[6.564px] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:460;104:295">
                        Trips
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[1.969px] items-center overflow-clip px-[7.877px] py-[3.938px] relative rounded-[9.19px] shrink-0" data-node-id="I151:460;104:296" data-name="Tab/Wishlist">
                      <div className="overflow-clip relative shrink-0 size-[13.128px]" data-node-id="I151:460;104:297" data-name="TN/Icon/Heart">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconHeart1} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[#7b8495] text-[6.564px] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:460;104:300">
                        Wishlist
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[1.969px] items-center overflow-clip px-[7.877px] py-[3.938px] relative rounded-[9.19px] shrink-0" data-node-id="I151:460;104:301" data-name="Tab/Profile">
                      <div className="overflow-clip relative shrink-0 size-[13.128px]" data-node-id="I151:460;104:302" data-name="TN/Icon/User">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconUser} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter'] font-semibold font-semibold leading-[9.19px] not-italic relative shrink-0 text-[#7b8495] text-[6.564px] tracking-[0.02em] whitespace-nowrap" data-node-id="I151:460;104:306">
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#17203338] h-[2.626px] relative rounded-[655.754px] shrink-0 w-[87.959px]" data-node-id="I151:460;104:307" data-name="Home Indicator" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[82px] left-[668px] text-[#073b75] text-[82px] text-shadow-[0px_10px_22px_#083b7524] top-[178px] whitespace-nowrap" data-node-id="151:461">
        TRAVELNEST
      </p>
      <p className="[word-break:break-word] absolute font-['Baloo_2'] font-extrabold font-extrabold leading-[76px] left-[668px] text-[#073b75] text-[76px] text-shadow-[0px_10px_22px_#083b7524] top-[264px] whitespace-nowrap" data-node-id="151:462">
        CASE STUDY
      </p>
      <div className="absolute h-[22px] left-[674px] top-[354px] w-[440px]" data-node-id="151:463" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
      </div>
      <div className="absolute bg-white border-2 border-[#073b75] border-dashed content-stretch flex flex-col items-start left-[672px] overflow-clip px-[28px] py-[22px] rounded-[24px] shadow-[0px_10px_22px_0px_#083b7524] top-[408px] w-[560px]" data-node-id="151:465" data-name="Frame">
        <p className="[word-break:break-word] font-['Manrope'] font-semibold font-semibold leading-[27px] relative shrink-0 text-[#142b49] text-[18px] w-[504px]" data-node-id="151:466">
          A modern Travel Booking App that helps you discover amazing destinations, plan your trips and book with ease — engineered for clarity from first spark to boarding pass.
        </p>
      </div>
      <div className="absolute h-[120px] left-[1270px] top-[456px] w-[96px]" data-node-id="151:467" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame8} />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[14px] items-start left-[94px] overflow-clip top-[886px]" data-node-id="151:471" data-name="Frame">
        <div className="bg-white border-[#073b75] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[68px] items-center overflow-clip pl-[14px] pr-[22px] py-[10px] relative rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[476px]" data-node-id="151:472" data-name="Frame">
          <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:473" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:474" data-name="TN/Icon/User">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconUser1} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:475" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[13px]" data-node-id="151:476">
              ROLE
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#142b49] text-[15px]" data-node-id="151:477">
              UI/UX Designer
            </p>
          </div>
        </div>
        <div className="bg-white border-[#073b75] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[68px] items-center overflow-clip pl-[14px] pr-[22px] py-[10px] relative rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[476px]" data-node-id="151:478" data-name="Frame">
          <div className="bg-[#ffc928] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:479" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:480" data-name="TN/Icon/Sliders">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconSliders1} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:481" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[13px]" data-node-id="151:482">
              PLATFORM
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#142b49] text-[15px]" data-node-id="151:483">
              Mobile Application (390 × 844)
            </p>
          </div>
        </div>
        <div className="bg-white border-[#073b75] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[68px] items-center overflow-clip pl-[14px] pr-[22px] py-[10px] relative rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[476px]" data-node-id="151:484" data-name="Frame">
          <div className="bg-[#087de5] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:485" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:486" data-name="TN/Icon/Compass">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCompass2} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:487" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[13px]" data-node-id="151:488">
              TOOLS
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#142b49] text-[15px]" data-node-id="151:489">
              Figma · Auto Layout · Prototype
            </p>
          </div>
        </div>
        <div className="bg-white border-[#073b75] border-[1.6px] border-dashed content-stretch flex gap-[16px] h-[68px] items-center overflow-clip pl-[14px] pr-[22px] py-[10px] relative rounded-[999px] shadow-[0px_10px_22px_0px_#083b7524] shrink-0 w-[476px]" data-node-id="151:490" data-name="Frame">
          <div className="bg-[#ffc928] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[46px]" data-node-id="151:491" data-name="Frame">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="151:492" data-name="TN/Icon/Check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTnIconCheck} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:493" data-name="Frame">
            <p className="font-['Manrope'] font-extrabold font-extrabold relative shrink-0 text-[#073b75] text-[13px]" data-node-id="151:494">
              GOAL
            </p>
            <p className="font-['Manrope'] font-medium font-medium relative shrink-0 text-[#142b49] text-[15px]" data-node-id="151:495">
              Seamless travel planning experience
            </p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[394.851px] items-center justify-center left-[682.95px] top-[740px] w-[616.684px]" data-node-id="151:496">
        <div className="flex-none rotate-2">
          <div className="h-[374px] overflow-clip relative w-[604px]" data-name="TornPhotoCard">
            <div className="absolute h-[374px] left-0 top-0 w-[604px]" data-node-id="151:497" data-name="Frame">
              <div className="absolute inset-[-2.77%_-3.28%_-7.22%_-3.64%]">
                <img alt="" className="block max-w-none size-full" src={imgFrame9} />
              </div>
            </div>
            <div className="absolute h-[342px] left-[16px] rounded-[6px] top-[16px] w-[572px]" data-node-id="151:499" data-name="Rectangle">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgPhotoCanvas} />
            </div>
            <div className="absolute h-[58px] left-[540px] top-[-18px] w-[34px]" data-node-id="151:500" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame10} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[141.936px] items-center justify-center left-[731.39px] top-[816px] w-[291.432px]" data-node-id="151:502">
        <div className="flex-none rotate-2">
          <div className="bg-[#fff8e8eb] content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[20px] py-[14px] relative rounded-[18px]" data-name="Frame">
            <p className="[word-break:break-word] font-['Baloo_2'] font-bold font-bold leading-[32px] relative shrink-0 text-[#142b49] text-[30px] whitespace-nowrap" data-node-id="151:503">
              From Discover to
            </p>
            <p className="[word-break:break-word] font-['Baloo_2'] font-extrabold font-extrabold leading-[46px] relative shrink-0 text-[#087de5] text-[46px] whitespace-nowrap" data-node-id="151:504">
              Destination
            </p>
            <div className="h-[22px] relative shrink-0 w-[230px]" data-node-id="151:505" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame11} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[692px] size-[78px] top-[1044px]" data-node-id="151:507" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame12} />
      </div>
      <SbCtaStickerButton className="absolute flex h-[67.092px] items-center justify-center left-[1089.38px] top-[1048px] w-[167.995px]" />
      <div className="absolute h-[84px] left-0 top-[1256px] w-[1440px]" data-node-id="151:512" data-name="WaveTransition">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWaveTransition} />
      </div>
    </div>
  );
}
