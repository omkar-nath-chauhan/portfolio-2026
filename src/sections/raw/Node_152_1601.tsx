// @ts-nocheck
const imgSealBase = `${import.meta.env.BASE_URL}assets/figma/1b5d009e12aa8a9e.svg`;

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

export default function Node_152_1601() {
  return <SbStickerNumberBadge className="drop-shadow-[0px_10px_11px_#083b7524] relative size-full" number="11" />;
}
