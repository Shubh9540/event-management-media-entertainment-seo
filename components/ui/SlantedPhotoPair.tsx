import Image from 'next/image';

interface SlantedPhotoPairProps {
  leftImage: string;
  leftAlt: string;
  rightImage: string;
  rightAlt: string;
  compact?: boolean;
  variant?: 'split' | 'overlap';
}

export function SlantedPhotoPair({
  leftImage,
  leftAlt,
  rightImage,
  rightAlt,
  compact = false,
  variant = 'split',
}: SlantedPhotoPairProps) {
  const isOverlap = variant === 'overlap';

  return (
    <div className="relative mx-auto w-full max-w-[560px] py-6 px-4">
      <div
        className={`flex items-center justify-center ${
          isOverlap ? '' : 'gap-3 sm:gap-4'
        }`}
      >
        {/* Left Slanted Card + Top-Left Hugging Gradient Ribbon */}
        <div
          style={{ transform: 'skew(-8deg, -5deg)' }}
          className={`relative shrink-0 ${
            isOverlap
              ? 'w-[62%] h-[250px] sm:h-[300px] z-10'
              : compact
                ? 'w-[52%] h-[210px] sm:h-[240px]'
                : 'w-[52%] h-[275px] sm:h-[330px]'
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute -top-3.5 -left-3.5 h-32 w-28 rounded-tl-[26px] rounded-tr-xl rounded-bl-xl bg-gradient-to-b from-[#7b1fa2] via-[#d81b60] to-[#ffb300] shadow-md"
          />
          <div
            className={`relative h-full w-full overflow-hidden rounded-[22px] bg-white shadow-[0_16px_38px_rgba(31,6,48,0.2)] ${
              isOverlap ? 'border-[4px] border-white' : ''
            }`}
          >
            <div
              style={{ transform: 'skew(8deg, 5deg) scale(1.26)' }}
              className="absolute inset-0"
            >
              <Image
                src={leftImage}
                alt={leftAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Slanted Card + Hugging Gradient Ribbons */}
        <div
          style={{ transform: 'skew(-8deg, -5deg)' }}
          className={`relative shrink-0 ${
            isOverlap
              ? 'w-[54%] -ml-14 sm:-ml-20 mt-24 h-[215px] sm:h-[260px] z-20'
              : compact
                ? 'w-[46%] mt-8 h-[185px] sm:h-[215px]'
                : 'w-[46%] mt-12 h-[240px] sm:h-[290px]'
          }`}
        >
          {isOverlap && (
            <div
              aria-hidden="true"
              className="absolute -top-3.5 right-6 h-12 w-28 rounded-xl bg-gradient-to-r from-[#9c27b0] via-[#e91e63] to-[#ffb300] shadow-md"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute -bottom-3.5 -right-3.5 h-28 w-24 rounded-br-[26px] rounded-tr-xl rounded-bl-xl bg-gradient-to-tr from-[#7b1fa2] via-[#e91e63] to-[#ffb300] shadow-md"
          />
          <div
            className={`relative h-full w-full overflow-hidden rounded-[22px] bg-white shadow-[0_16px_38px_rgba(31,6,48,0.22)] ${
              isOverlap ? 'border-[4px] border-white' : ''
            }`}
          >
            <div
              style={{ transform: 'skew(8deg, 5deg) scale(1.26)' }}
              className="absolute inset-0"
            >
              <Image
                src={rightImage}
                alt={rightAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
