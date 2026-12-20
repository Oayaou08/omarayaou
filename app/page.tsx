import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Story } from "@/components/sections/Story";
import { Context } from "@/components/sections/Context";
import { Statement } from "@/components/sections/Statement";
import { Press } from "@/components/sections/Press";
import { Message } from "@/components/sections/Message";
import { CallToAction } from "@/components/sections/CallToAction";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="contenido">
        <Hero />
        <Intro />
        <Story />
        <Context />
        <Statement />
        <Press />
        <Message />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
