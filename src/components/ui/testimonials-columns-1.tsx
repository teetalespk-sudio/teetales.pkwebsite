"use client";
import React from "react";
import { motion } from "motion/react";

const testimonials = [
  {
    text: "The DTF printing quality is insane. The colors are vibrant and the print feels like it's part of the fabric. Best custom tees in Pakistan.",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    name: "Zaid Khan",
    role: "Streetwear Enthusiast",
  },
  {
    text: "Ordered a custom hoodie and the fit is exactly what I wanted. The extra slim tapered line is perfect for my build.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Bilal Ahmed",
    role: "Fitness Coach",
  },
  {
    text: "The WhatsApp ordering process was so smooth. I sent my design, got a mockup in minutes, and confirmed the order instantly.",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    name: "Saman Malik",
    role: "Graphic Designer",
  },
  {
    text: "Teetales.pk is my go-to for oversized drop shoulder tees. The fabric quality is premium and doesn't shrink after wash.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Omar Raza",
    role: "Content Creator",
  },
  {
    text: "The 50% advance payment was a bit new to me, but the transparency and fast delivery made it totally worth it.",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
    name: "Zain Hussain",
    role: "Entrepreneur",
  },
  {
    text: "I used the Personal Shopper video call to pick my colors. The advice was spot on and the final product looks amazing.",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    name: "Ali Khan",
    role: "Marketing Executive",
  },
  {
    text: "Finally found a brand that does custom fits for XXXL. The quality commitment is real. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Farhan Siddiqui",
    role: "Tech Lead",
  },
  {
    text: "The Spring Summer 2026 collection is fire. The Cuban collar shirts are exactly what I needed for my vacation.",
    image: "https://randomuser.me/api/portraits/men/8.jpg",
    name: "Saad Sheikh",
    role: "Travel Vlogger",
  },
  {
    text: "Fastest delivery for custom prints. I got my order in 48 hours. The packaging was also very premium.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Hassan Ali",
    role: "E-commerce Specialist",
  },
];

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-background"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div className="p-10 rounded-3xl border shadow-lg shadow-primary/10 max-w-xs w-full" key={i}>
                  <div className="text-sm text-text-secondary">{text}</div>
                  <div className="flex items-center gap-2 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="flex flex-col">
                      <div className="font-medium tracking-tight leading-5 text-text-primary">{name}</div>
                      <div className="leading-5 opacity-60 tracking-tight text-text-secondary text-xs">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials = () => {
  return (
    <section className="bg-background my-20 relative overflow-hidden">
      <div className="container z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-12"
        >
          <div className="flex justify-center">
            <div className="border border-gray-200 py-1 px-4 rounded-lg text-[10px] font-bold uppercase tracking-widest">Testimonials</div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mt-5 text-center uppercase">
            What our users say
          </h2>
          <p className="text-center mt-5 text-text-secondary text-sm">
            See what our customers have to say about us.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};
