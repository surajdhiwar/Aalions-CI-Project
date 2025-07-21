'use client';

import React from 'react';
import { Card, CardContent } from '~/components/ui/card';

const TrainerSection = () => {
  return (
    <section className="py-12 bg-white text-center" id="trainer">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Your Trainer</h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4">
        {/* Trainer Bio Card */}
        <Card className="w-full shadow-md">
          <CardContent className="p-6 md:p-8 text-left">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <img
                src="/trainer.jpg" // Replace with your trainer image
                alt="Trainer"
                className="w-32 h-32 rounded-full object-cover shadow mb-4"
              />
              <h3 className="text-2xl font-semibold text-gray-800">Ms. Priya D. Choudhary</h3>
              <p className="text-gray-600 mb-3">12+ years as a Communication Coach | Trained 2000+ learners</p>
              <p className="text-gray-700">
                A seasoned language and soft skills coach, Priya has helped students, professionals, and corporate teams master fluent English and high-impact communication. Her sessions blend expertise with empathy, ensuring real transformation.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* YouTube Video Embed */}
        <Card className="w-full overflow-hidden shadow-md">
          <CardContent className="p-0">
            <div className="w-full aspect-video">
              <iframe
                className="w-full h-full rounded-b-xl"
                src="https://www.youtube.com/embed/YOUR_VIDEO_ID" // Replace with actual YouTube video ID
                title="Trainer Introduction"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TrainerSection;
