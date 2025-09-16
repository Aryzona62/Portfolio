import Image from "next/image";
import Lanyard from "./components/Lanyard/Lanyard";
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText.tsx";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";
import DarkVeil from "./components/DarkVeil/DarkVeil";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#19222D]">
      <div className="absolute top-0 left-0 w-full h-full">
      <DarkVeil 
      speed={1.5}
      warpAmount={5}
      />

      </div>
      <div className="container mx-auto h-screen">
        <div className="grid grid-cols-12">
          <div className="col-span-6">
            <div className="flex items-center h-full">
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
              <div className="flex items-center gap-2">
              <h1 className="text-2xl text-white font-bold"> I'm Ready For Job</h1>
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
                mainClassName="px-2 sm:px-2 md:px-3 bg-[#C6F10E] text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg text-2xl font-bold inline-flex transition-all"
              />

              </div>

              </AnimatedContent>
            

            <div className="flex flex-col items-start">
              <SplitText 
              className="text-4xl font-semibold text-start"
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
              className="text-4xl font-semibold text-start text-[#C6F10E]"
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
              text="As a recent graduate of IPB University with a degree in Software Engineering Technology, I am passionate about being part of the constant evolution of technology. I have a strong interest in cybersecurity, blockchain, Web3, networking, and DevOps, and I believe that secure, decentralized technologies are the future.

              During my studies, I interned as an IT Core Banking & Integration specialist at NanoBank Syariah and completed an independent study as an IT Network & Cybersecurity Specialist at Course-Net. Additionally, I have actively contributed to Testnets for various Web3 & Blockchain projects to deepen my understanding of decentralized systems. I am ready to learn and collaborate to build a better technological future."
              delay={65}
              animateBy="words"
              direction="top"
              className="text-xl mb-8"
              />
            </div>
            </div>

            </div>

          </div>
          <div className="col-span-6">
            <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
          </div>
        </div>
      </div>
    </div>
  );
}
