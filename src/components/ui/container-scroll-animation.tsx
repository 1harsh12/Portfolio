"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, useReducedMotion, motion, MotionValue } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    if (reduceMotion) return [1, 1];
    return isMobile ? [0.96, 1] : [1.02, 1];
  };

  const rotate = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [10, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -28]);

  return (
    <div
      className="relative flex h-[44rem] items-center justify-center px-3 md:h-[58rem] md:px-16"
      ref={containerRef}
    >
      <div
        className="relative w-full py-6 md:py-16"
        style={{
          perspective: "1100px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>;
  titleComponent: string | React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="mx-auto max-w-5xl text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
      }}
      className="mx-auto -mt-4 h-[32rem] w-full max-w-5xl rounded-[22px] border-2 border-[#17181c] bg-[#1a1c23] p-2 dark:border-[#363a49] md:-mt-6 md:h-[40rem] md:p-3"
    >
      <div className="h-full w-full overflow-hidden rounded-[14px] border border-[#313542] bg-[#14151a]">
        {children}
      </div>
    </motion.div>
  );
};
