import React from 'react';
import { FiUsers, FiTarget, FiAward, FiHeart } from 'react-icons/fi';

const AboutPage = () => {
  const team = [
    { name: 'Alex Johnson', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { name: 'Sarah Miller', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150' },
    { name: 'Mike Chen', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w-150' },
    { name: 'Emma Davis', role: 'Marketing Head', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  ];

  const values = [
    { icon: <FiTarget />, title: 'Innovation', desc: 'Pushing boundaries with cutting-edge solutions' },
    { icon: <FiUsers />, title: 'Collaboration', desc: 'Working together for exceptional results' },
    { icon: <FiHeart />, title: 'Passion', desc: 'Driven by love for what we do' },
    { icon: <FiAward />, title: 'Excellence', desc: 'Committed to delivering the best' },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About NexaSphere</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            We're a passionate team dedicated to creating digital excellence and helping businesses thrive in the modern world.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                Founded in 2023, NexaSphere began with a simple mission: to help businesses navigate the digital landscape with confidence and creativity.
              </p>
              <p>
                What started as a small team of passionate developers and designers has grown into a full-service digital agency serving clients worldwide.
              </p>
              <p>
                Today, we've worked with over 100 clients across various industries, delivering innovative solutions that drive growth and engagement.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="mb-6">
              To empower businesses with cutting-edge digital solutions that are both beautiful and functional.
            </p>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p>
              To be the leading digital partner for businesses seeking transformative growth in the digital age.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                  <div className="text-blue-600 dark:text-blue-400 text-2xl">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden bg-gray-200">
                  {/* Image would go here */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;