import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import OccasionNav from '../components/OccasionNav';
import HomeClient from '../components/HomeClient';
import HowToOrder from '../components/HowToOrder';
import DeliveryInfo from '../components/DeliveryInfo';
import Contacts from '../components/Contacts';
import Reviews from '../components/Reviews';
import Vacancy from '../components/Vacancy';
import Faq from '../components/Faq';
import IntroOverlay from '../components/IntroOverlay';
import { getFeaturedPromos } from '../lib/catalog';

export const metadata = {
  description:
    'Цветочный магазин AZALIYA flowers two в Бишкеке на Московской, 163. Розы поштучно, пионы, авторские букеты. Работаем круглосуточно, доставка по городу.',
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const featured = await getFeaturedPromos();

  return (
    <>
      <IntroOverlay />
      <div className="page">
        <Hero />
        <Advantages />
        <OccasionNav />
        <HomeClient featured={featured}>
            <HowToOrder />
            <DeliveryInfo />
            <Contacts />
          <Reviews />
            <Vacancy />
            <Faq />
          </HomeClient>
      </div>
    </>
  );
}
