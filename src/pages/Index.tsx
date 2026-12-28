import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HomeGames from '../components/HomeGames';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* The page's main heading for search engines and screen readers. Each game below is an h2. */}
        <h1 className="sr-only">Nepali board games and card games by Tumlet</h1>
        <HomeGames />

        <section className="container mx-auto px-4 md:px-12 mt-12 mb-16">
          <div className="text-center">
            <p className="text-lg md:text-xl text-gray-700 mb-4">
              Explore our online games: <Link to="/ladbad/" className="underline hover:text-tumlet-text/80 text-tumlet-text">ladbad</Link>, <Link to="/bichitra/" className="underline hover:text-tumlet-text/80 text-tumlet-text">bichitra</Link>, <Link to="/ganthan/" className="underline hover:text-tumlet-text/80 text-tumlet-text">ganthan</Link>, <Link to="/thug/" className="underline hover:text-tumlet-text/80 text-tumlet-text">thug</Link>, and <Link to="/wavelength/" className="underline hover:text-tumlet-text/80 text-tumlet-text">wavelength</Link>. Or race through Kathmandu with <Link to="/tundikhel/" className="underline hover:text-tumlet-text/80 text-tumlet-text">race to tundikhel</Link>.
            </p>
          </div>
        </section>
        
        {/* <section className="container mx-auto px-4 md:px-12 mt-8">
          <GameHero 
            backgroundClass="ganthan-background"
            logoSrc="/ganthan.svg"
            imageSrc="/questions.png"
            imageClass="w-[75%] md:w-[36%] self-center rounded-2xl"
            description="ganthan is a nudge for you and your friends to dive into conversations that truly connect. we are talking about the chats that spark unexpected laughter, and bring out thoughts you didn't even know you had."
            metaItems={[]}
            ctaLink="http://ganthan.tumlet.com/"
            ctaText="spark connection"
            ctaIcon="/spark.svg"
            ctaColorClass="color-red"
            textColorClass="text-white"
          />
        </section>
         */}
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;