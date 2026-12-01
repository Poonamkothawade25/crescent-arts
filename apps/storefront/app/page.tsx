import Hero from "../components/home/Hero";
import JewelleryEditorial from "../components/home/JewelleryEditorial";
import LightAndShadow from "../components/home/LightAndShadow";
import MiniatureArt from "../components/home/MiniatureArt";
import MeaningfulGifts from "../components/home/MeaningfulGifts";
import EverydayBeauty from "../components/home/EverydayBeauty";
import BrandStory from "../components/home/BrandStory";
import BrandHighlights from "../components/home/BrandHighlights";
import Newsletter from "../components/home/Newsletter";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <JewelleryEditorial />

      <LightAndShadow />

      <MiniatureArt />

      <MeaningfulGifts />

      <EverydayBeauty />

      <BrandStory />

      <BrandHighlights />

      <Newsletter />
    </main>
  );
}