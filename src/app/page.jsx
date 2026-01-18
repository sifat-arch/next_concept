import Banner from "@/components/home/Banner";
import LatestPosts from "@/components/home/LatestPosts";
import LatestProducts from "@/components/home/LatestProducts";
import Newsletter from "@/components/home/NewsLetter";
import Services from "@/components/home/Services";
import SixProducts from "@/components/home/SixProducts";
import Testimonials from "@/components/home/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <section>
      <Banner></Banner>
      <SixProducts></SixProducts>
      <Services></Services>
      <LatestPosts></LatestPosts>
      <Testimonials></Testimonials>
      <LatestProducts></LatestProducts>
      <Newsletter></Newsletter>
    </section>
  );
}
