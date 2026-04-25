"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ServiceItem {
  title: string;
  ico: string;
  desc: string;
}

interface ServiceSectionProps {
  id: string;
  title: string;
  items: ServiceItem[];
  imageSrc: string;
  imageAlt: string;
  bgColor: string;
  imagePosition?: "left" | "right";
  reverseOnMobile?: boolean;
  itemGap?: string;
  iconContainerClass?: string;
  imageWrapperClass?: string;
  imageSize?: number;
}

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

// Variant 1: Detailed service sections (Custom Dev, Product, Smart Consultant, A.I. Cloud, Private Training)
export default function ServiceSection({
  id,
  title,
  items,
  imageSrc,
  imageAlt,
  bgColor,
  imagePosition = "right",
  reverseOnMobile = false,
  itemGap = "space-y-6 md:space-y-9",
  iconContainerClass = "",
  imageWrapperClass = "",
  imageSize = 280,
}: ServiceSectionProps) {
  const isImageOnLeft = imagePosition === "left";

  const getOrderClass = (isForImage: boolean) => {
    if (reverseOnMobile) {
      if (isImageOnLeft) {
        return isForImage ? "order-2 md:order-1" : "order-1 md:order-2";
      } else {
        return isForImage ? "order-1 md:order-2" : "order-2 md:order-1";
      }
    }
    return isForImage
      ? isImageOnLeft
        ? "order-1 md:order-1"
        : "order-2 md:order-2"
      : isImageOnLeft
        ? "order-2 md:order-2"
        : "order-1 md:order-1";
  };

  const imageOrder = getOrderClass(true);
  const contentOrder = getOrderClass(false);

  const renderImage = () => (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeRight}
      className="flex justify-center"
    >
      <div
        className={`rounded-3xl w-full overflow-hidden relative ${imageWrapperClass}`}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageSize}
          height={imageSize}
          loading="eager"
          priority
          className="w-full h-auto object-contain"
        />
      </div>
    </motion.div>
  );

  const renderContent = () => (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeLeft}
    >
      <h2 className="text-3xl md:text-6xl mb-8 md:mb-16 leading-tight">
        <span className="font-bold text-gray-900">{title}</span>
      </h2>
      <div className={itemGap}>
        {items.map((item) => (
          <div
            key={item.title}
            className={`rounded-2xl md:rounded-[28px] flex flex-row items-center gap-3 md:gap-8 min-h-[120px] md:min-h-auto group hover:border-[#6C63FF]/30 hover:bg-white/[0.02] transition-all duration-500 cursor-pointer ${iconContainerClass}`}
            style={{ background: "rgba(255,255,255,0.015)" }}
          >
            <div className="w-[80px] md:w-[100px] h-[80px] md:h-[100px] rounded-2xl md:rounded-3xl flex items-center justify-center shrink-0 overflow-hidden transition-transform group-hover:scale-110 bg-white">
              <Image
                src={item.ico}
                alt={item.title}
                width={100}
                height={100}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0 overflow-hidden">
              <h4 className="text-gray-900 font-semibold text-lg md:text-2xl mb-1 truncate">
                {item.title}
              </h4>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed line-clamp-2">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section
      id={id}
      className="py-10 md:py-14 px-4 md:px-16"
      style={{ background: bgColor }}
    >
      <div className="max-w-6xl mx-auto px-0 md:px-0">
        <div className="flex flex-col md:grid md:grid-cols-2 md:gap-20 md:items-center">
          <div className={imageOrder}>{renderImage()}</div>
          <div
            className={`flex-1 w-full text-left ${contentOrder}`}
          >
            {renderContent()}
          </div>
        </div>
      </div>
    </section>
  );
}
