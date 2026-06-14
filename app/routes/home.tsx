import type { Route } from "./+types/home";

import { Navbar } from "~/components/Navbar"
import { Hero } from "~/components/Hero"
import { Services } from "~/components/Services"
import { FeaturedDogs } from "~/components/FeaturedDogs"
import { Testimonials } from "~/components/Testimonials"
import { CTA } from "~/components/CTA";
import { Footer } from "~/components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "DoggyHub" },
    { name: "description", content: "Welcome to DoggyHub!" },
  ];
}


export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Services/>

      <FeaturedDogs/>

      <Testimonials/>

      <CTA/>
    
      <Footer/>
    </>
  )
}