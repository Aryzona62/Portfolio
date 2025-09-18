import Image from "next/image";
import Lanyard from "./components/Lanyard/Lanyard";
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText.tsx";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";
import DarkVeil from "./components/DarkVeil/DarkVeil";
import GlassIcons from "./components/GlassIcons/GlassIcons";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Home() {
  const items = [
    { icon: <FaGithub className="text-xl" />, color: "gray", label: "GitHub", href: "https://github.com/Aryzona62" },
    { icon: <FaLinkedin className="text-xl" />, color: "blue", label: "LinkedIn", href: "https://www.linkedin.com/in/malvian-fikra-raifa/" },
    { icon: <FaInstagram className="text-xl" />, color: "pink", label: "Instagram", href: "https://www.instagram.com/mfr62_" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#19222D] text-white">
      <div className="absolute inset-0 pointer-events-none">
        {/* <DarkVeil speed={1.5} warpAmount={5} /> */}
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto py-12 min-h-screen flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">
          <div className="col-span-1 md:col-span-6 flex items-center">
            <div className="w-full">
              <div className="flex flex-col gap-6">
                <AnimatedContent
                  distance={150}
                  direction="horizontal"
                  reverse={false}
                  duration={1.2}
                  ease="bounce.out"
                  initialOpacity={0.2}
                  animateOpacity
                  scale={1.1}
                  threshold={0.2}
                  delay={0.3}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-base sm:text-lg md:text-2xl font-bold">I'm into</h1>

                    <RotatingText
                      texts={['Computer Network', 'DevOps', 'Cyber Security']}
                      staggerFrom={"last"}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-120%" }}
                      staggerDuration={0.025}
                      splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                      transition={{ type: "spring", damping: 30, stiffness: 400 }}
                      rotationInterval={2000}
                      mainClassName="px-2 sm:px-2 md:px-3 bg-[#C6F10E] text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg text-sm sm:text-lg md:text-2xl font-bold inline-flex transition-all"
                    />
                  </div>
                </AnimatedContent>

                <div className="flex flex-col items-start space-y-4">
                  <SplitText
                    className="text-2xl sm:text-3xl md:text-4xl font-semibold"
                    text="I'm Malvian Fikra Raifa"
                    delay={50}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                  />

                  <SplitText
                    className="text-lg sm:text-xl md:text-2xl font-semibold text-[#C6F10E]"
                    text="DevOps | Cyber Security | Web3 enthusiast"
                    delay={100}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                  />
                </div>

                <div>
                  <BlurText
                    text="As a recent graduate of IPB University with a degree in Software Engineering Technology, I am passionate about being part of the constant evolution of technology. I have a strong  interest in cybersecurity, blockchain, Web3, networking, and DevOps, and I believe that secure, decentralized technologies are the future.
                    During my studies, I interned as an IT Core Banking & Integration specialist at NanoBank Syariah and completed an independent study as an IT Network & Cybersecurity Specialist at Course-Net. Additionally, I have actively contributed to Testnets for various Web3 & Blockchain projects to deepen my understanding of decentralized systems. I am ready to learn and collaborate to build a better technological future."
                    delay={65}
                    animateBy="words"
                    direction="top"
                    className="text-sm sm:text-base md:text-lg mb-8 text-justify"
                  />
                    <GlassIcons items={items}  />

                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-lg md:max-w-none h-40 sm:h-56 md:h-[80vh] flex items-center justify-center">
              {/* restore Lanyard (responsive: small canvas on phones, full on desktop) */}
              <div className="w-full h-full">
                <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
