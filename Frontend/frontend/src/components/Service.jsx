import React from "react";
import {
  Leaf,
  Venus,
  Waves,
  Smile,
  Wind,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Homeopathic Care",
    description: "Natural & holistic healing for various health conditions",
    icon: Leaf,
    iconBg: "bg-green-50",
    iconColor: "text-green-500",
  },
  {
    title: "Women's Health",
    description: "Specialized care for women's health and hormonal balance",
    icon: Venus,
    iconBg: "bg-pink-50",
    iconColor: "text-pink-500",
  },
  {
    title: "Hair & Scalp Care",
    description: "Solutions for hair fall, dandruff, scalp & hair health",
    icon: Waves,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    title: "Skin Care",
    description: "Treatment for skin problems and overall skin wellness",
    icon: Smile,
    iconBg: "bg-green-50",
    iconColor: "text-green-500",
  },
  {
    title: "Respiratory Care",
    description: "Care for asthma, allergies, sinus and respiratory issues",
    icon: Wind,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-500",
  },
  {
    title: "General Wellness",
    description: "Lifestyle, stress, immunity & overall wellness support",
    icon: Sparkles,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
];

const Services = () => {
  return (
    <section className="bg-white px-6 py-12 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-[1400px]">

        {/* ================= SECTION HEADER ================= */}
        <div className="mb-8 text-center">

          {/* Small heading */}
          <div className="mb-2 flex items-center justify-center gap-2">
            <Leaf
              size={16}
              className="text-teal-600"
            />

            <span className="text-sm font-semibold uppercase tracking-[1.5px] text-teal-600">
              Our Services
            </span>
          </div>

          {/* Main heading */}
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-[32px]">
            How Can We Help You?
          </h2>

          {/* Subtitle */}
          <p className="mt-1 text-[15px] text-slate-500">
            Comprehensive healthcare solutions for your well-being
          </p>

        </div>

        {/* ================= SERVICES GRID ================= */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="
                  group
                  flex
                  min-h-[255px]
                  flex-col
                  items-center
                  rounded-2xl
                  border
                  border-slate-100
                  bg-white
                  px-5
                  py-5
                  text-center
                  shadow-[0_3px_15px_rgba(15,23,42,0.035)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]
                "
              >

                {/* Icon */}
                <div
                  className={`
                    mb-4
                    flex
                    h-[58px]
                    w-[58px]
                    items-center
                    justify-center
                    rounded-full
                    ${service.iconBg}
                  `}
                >
                  <Icon
                    size={29}
                    strokeWidth={1.8}
                    className={service.iconColor}
                  />
                </div>

                {/* Title */}
                <h3 className="text-[16px] font-bold text-slate-900">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-[190px] text-[13px] leading-6 text-slate-500">
                  {service.description}
                </p>

                {/* Learn More */}
                <button
                  className="
                    mt-auto
                    flex
                    items-center
                    gap-2
                    pt-4
                    text-[13px]
                    font-semibold
                    text-teal-600
                    transition-colors
                    group-hover:text-teal-700
                  "
                >
                  Learn More

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Services;