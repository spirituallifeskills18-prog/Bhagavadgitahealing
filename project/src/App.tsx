import { useState, useEffect } from 'react';
import {
  Sunrise,
  Sun,
  Sunset,
  Heart,
  TrendingUp,
  DollarSign,
  Sparkles,
  BookOpen,
  Wind,
  Target,
  Users,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

function App() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [registrationError, setRegistrationError] = useState('');

  useEffect(() => {
    // Check if user is already registered (stored in localStorage)
    const registered = localStorage.getItem('userRegistered');
    if (registered === 'true') {
      setIsRegistered(true);
    }
  }, []);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setRegistrationError('');

    try {
      // Open Google Form in a new tab
      const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeF04gQxFR9ulPYCFZrajWslf7Nzr3aSwiE2d21AmkhJeeC_Q/viewform?usp=header';
      window.open(googleFormUrl, '_blank');

      // Mark as registered after opening the form
      setTimeout(() => {
        localStorage.setItem('userRegistered', 'true');
        setIsRegistered(true);
        setIsSubmitting(false);
      }, 500);
    } catch (err) {
      setRegistrationError('Failed to open registration form. Please try again.');
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Show registration prompt first if not registered
  if (!isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 flex items-center justify-center px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-center">
            <img src="/loge copy copy copy.png" alt="Logo" className="w-32 h-32 mx-auto mb-6" />
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Welcome to Bhagavad Gita Healing
            </h1>
            <p className="text-xl text-gray-600 mb-4">
              12-Day Online Program
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Transform your life through ancient wisdom and divine energy practice. Please register to access complete program details and reserve your spot.
            </p>

            <div className="space-y-4">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-5 rounded-xl font-bold text-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
              >
                {isSubmitting ? 'Opening Registration...' : 'Register Now'}
                <ArrowRight className="w-6 h-6" />
              </button>

              {registrationError && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl">
                  {registrationError}
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">What You'll Get:</h3>
              <div className="grid gap-3 text-left">
                {[
                  'Live sessions with Kriyayogi Bhargousarma',
                  'Practical Bhagavad Gita teachings for daily life',
                  'Energy healing techniques for health & wealth',
                  'Flexible batch timings (Morning, Afternoon, Evening)'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-gray-500 text-sm mt-8">
              Click the button above to complete your registration and unlock full access
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Cosmic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-300 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl animate-pulse delay-700"></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-300 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <div className="mb-8">
            <img
              src="/loge.png"
              alt="Bhagavad Gita Healing Logo"
              className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-4 animate-pulse drop-shadow-2xl"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Bhagavad Gita Healing
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-yellow-300 mb-8">
            12-Day Online Program
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Heal Your Life, Manifest Success & Attract Wealth through Bhagavad Gita Teachings
          </p>
          <button
            onClick={scrollToForm}
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-12 py-4 rounded-full text-xl font-bold hover:from-yellow-300 hover:to-yellow-400 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center gap-2 mx-auto"
          >
            Join Now <ArrowRight className="w-6 h-6" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About the Program */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-900 mb-12">
            About the Program
          </h2>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl mb-16">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center max-w-4xl mx-auto">
              In this 12-Day Bhagavad Gita Healing Online Program, you'll learn how to heal yourself physically, mentally, and financially through the timeless wisdom of the Bhagavad Gita. We teach how to activate inner energy, manifest success, and attract wealth using Law of Attraction techniques rooted in the divine Slokas of the Gita.
            </p>
          </div>

          {/* Three Highlights */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-green-500">
              <div className="bg-gradient-to-br from-green-100 to-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4 text-center">
                Heal Your Health Naturally
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Balance your energy and revitalize your body through ancient Gita wisdom.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-500">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4 text-center">
                Manifest Success & Peace
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Discover how thoughts shape your reality and attract positivity.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-yellow-500">
              <div className="bg-gradient-to-br from-yellow-100 to-yellow-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4 text-center">
                Attract Wealth & Abundance
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Learn Law of Attraction through Gita's universal principles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Batch Timings */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-6">
            Choose Your Batch
          </h2>
          <p className="text-xl text-blue-200 text-center mb-16 max-w-3xl mx-auto">
            Choose your convenient time slot and start your 12-day journey of divine healing and manifestation.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="bg-gradient-to-br from-orange-400 to-yellow-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Sunrise className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 text-center">
                Morning Batch
              </h3>
              <p className="text-5xl font-bold text-yellow-300 text-center mb-4">6 AM</p>
              <p className="text-blue-200 text-center">Start your day with divine energy</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Sun className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 text-center">
                Day Batch
              </h3>
              <p className="text-5xl font-bold text-yellow-300 text-center mb-4">11 AM</p>
              <p className="text-blue-200 text-center">Midday spiritual transformation</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Sunset className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 text-center">
                Evening Batch
              </h3>
              <p className="text-5xl font-bold text-yellow-300 text-center mb-4">6 PM</p>
              <p className="text-blue-200 text-center">End your day with peace</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Kriyayogi Bhargousarma */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-900 mb-12">
            About Kriyayogi Bhargousarma
          </h2>
          <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-yellow-50 rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3">
                <div className="relative">
                  <img
                    src="/loge copy.png"
                    alt="Kriyayogi Bhargousarma"
                    className="w-64 h-64 mx-auto shadow-2xl"
                  />
                </div>
              </div>
              <div className="md:w-2/3">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  I am <span className="font-bold text-blue-900">Kriyayogi Bhargousarma</span>, a practitioner and teacher of Kriya Yoga, dedicated to spreading the secret healing science hidden in the Bhagavad Gita.
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  For over 15 years, I have researched how the Gita's divine knowledge can transform health, wealth, and consciousness.
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  My mission is to help every soul live with joy, energy, and prosperity through the union of breath and divine wisdom.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-900 mb-16">
            What You'll Learn
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: BookOpen, text: 'The hidden healing power of each Gita Sloka', color: 'from-blue-500 to-blue-600' },
              { icon: Wind, text: 'Energy activation through breath and sound', color: 'from-purple-500 to-purple-600' },
              { icon: Target, text: 'How to manifest wealth and success by aligning with universal energy', color: 'from-yellow-500 to-yellow-600' },
              { icon: Sparkles, text: 'Law of Attraction methods based on spiritual truths', color: 'from-green-500 to-green-600' },
              { icon: Heart, text: 'Daily meditation and self-healing techniques', color: 'from-red-500 to-red-600' }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-start gap-4">
                <div className={`bg-gradient-to-br ${item.color} w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-lg text-gray-700 leading-relaxed pt-2">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-900 mb-16">
            Why Join This Program
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Easy to understand, practical teachings from Bhagavad Gita',
              'Real-life methods to improve health, wealth, and relationships',
              'Live sessions with personal guidance from Kriyayogi Bhargousarma',
              'Supportive spiritual community for 12 days of transformation'
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700 leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
        <div className="container mx-auto max-w-4xl text-center">
          <img src="/loge copy copy copy.png" alt="Logo" className="w-32 h-32 mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            You're All Set!
          </h2>
          <p className="text-xl md:text-2xl text-blue-200 mb-12 leading-relaxed">
            Thank you for registering! You now have full access to all program information. We'll contact you soon with further details about your selected batch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://youtu.be/suSWnrmmk0c?si=HvIH1bXvUgWJzNiW"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-10 py-4 rounded-full text-xl font-bold hover:from-yellow-300 hover:to-yellow-400 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center gap-2 justify-center"
            >
              Join Now <ArrowRight className="w-6 h-6" />
            </a>
            <a
              href="https://wa.me/916301066498"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-full text-xl font-bold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center gap-2 justify-center"
            >
              Contact on WhatsApp <ArrowRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <img
              src="/loge copy copy copy copy.png"
              alt="Bhagavad Gita Healing"
              className="w-24 h-24 mx-auto mb-4"
            />
            <h3 className="text-2xl font-bold mb-2">Bhagavad Gita Healing</h3>
            <p className="text-blue-200 text-lg">
              Transform Your Life Through Divine Knowledge and Energy Practice
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-3 text-yellow-300">Contact</h4>
              <div className="flex flex-col gap-2">
                <a href="tel:7416852211" className="hover:text-yellow-300 transition-colors">7416852211</a>
                <a href="tel:7416879900" className="hover:text-yellow-300 transition-colors">7416879900</a>
                <a href="https://wa.me/916301066498" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">WhatsApp: 6301066498</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-yellow-300">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/Kundaliniyogam/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">Facebook</a>
                <a href="https://youtu.be/suSWnrmmk0c?si=GIDxO7Vm3QyDluYx" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">YouTube</a>
              </div>
            </div>
          </div>

          <div className="text-center text-blue-200 text-sm pt-8 border-t border-white/20">
            <p>© 2025 Bhagavad Gita Healing. All rights reserved.</p>
            <p className="mt-2">Conducted by Kriyayogi Bhargousarma</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
