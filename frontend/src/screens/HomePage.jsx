import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { SparklesIcon, UserGroupIcon, BookmarkIcon } from '@heroicons/react/24/outline';

const HomePage = () => {

  const features = [
    {
      icon: <SparklesIcon className="h-8 w-8 text-blue-600" />,
      title: 'Discover New Recipes',
      description: 'Explore thousands of recipes from a community of home cooks and professional chefs.'
    },
    {
      icon: <BookmarkIcon className="h-8 w-8 text-blue-600" />,
      title: 'Save Your Favorites',
      description: 'Keep track of recipes you love and create your own personal cookbooks for any occasion.'
    },
    {
      icon: <UserGroupIcon className="h-8 w-8 text-blue-600" />,
      title: 'Share with the Community',
      description: 'Add your own recipes, share tips, and connect with other food lovers around the world.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header />
      <main>
        <Hero 
          title="Find Your Next Favorite Meal"
          subtitle="Welcome to FlavorFiesta, the ultimate destination for discovering, creating, and sharing delicious recipes. Whether you're a beginner or a seasoned chef, your next culinary adventure starts here."
          primaryAction={{ text: 'Explore Recipes', href: '/dashboard' }}
          secondaryAction={{ text: 'Learn More', href: '#features' }}
        />
        
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Everything You Need to Cook with Confidence</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">From meal planning to sharing your creations, we've got you covered.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Ready to start cooking?</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">Join FlavorFiesta today and unlock a world of culinary delights. It's free to get started!</p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button href="/register" size="lg">Get Started For Free</Button>
                <Button href="/login" variant="secondary" size="lg">Sign In</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;