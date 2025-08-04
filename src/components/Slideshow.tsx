import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Publication } from '../types/Publication';
import TitleWithBudoux from './TitleWithBudoux';
import { QRCodeSVG } from 'qrcode.react';

interface SlideshowProps {
  publications: Publication[];
  interval?: number;
}

const Slideshow: React.FC<SlideshowProps> = ({ publications, interval = 20000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Request audio permission on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      setHasUserInteracted(true);
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };

    if (!hasUserInteracted) {
      document.addEventListener('click', handleFirstInteraction);
      document.addEventListener('touchstart', handleFirstInteraction);
    }

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [hasUserInteracted]);

  useEffect(() => {
    const currentPublication = publications[currentIndex];
    const hasVideo = currentPublication?.video?.url;
    
    if (!isPaused && publications.length > 0 && (videoEnded || !hasVideo)) {
      const timer = setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % publications.length);
        setVideoEnded(false);
      }, interval);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, isPaused, publications.length, interval, videoEnded]);

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? publications.length - 1 : prevIndex - 1
    );
    setVideoEnded(false);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % publications.length);
    setVideoEnded(false);
  };

  const handleVideoEnded = () => {
    setVideoEnded(true);
  };

  const currentPublication = publications[currentIndex] || null;

  // YouTube iframe APIのための処理
  useEffect(() => {
    if (currentPublication?.video?.url) {
      const videoUrl = currentPublication.video.url;
      const youtubeMatch = videoUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/|youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/);
      
      if (youtubeMatch) {
        // YouTube動画の場合、20秒後に次へ
        const timer = setTimeout(() => {
          if (!isPaused) {
            handleNext();
          }
        }, interval);
        
        return () => clearTimeout(timer);
      }
    }
  }, [currentIndex, currentPublication?.video?.url, interval, isPaused, handleNext]);

  if (publications.length === 0) {
    return null;
  }
  
  // デバッグ用ログ
  console.log('Current publication:', currentPublication);
  console.log('Has video:', currentPublication?.video?.url);
  if (currentPublication?.video?.url) {
    const videoUrl = currentPublication.video.url;
    const youtubeMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
    console.log('YouTube match:', youtubeMatch);
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-background">
      
      <AnimatePresence initial={false} custom={1} mode="wait">
        <motion.div
          key={currentIndex}
          custom={1}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 p-6 lg:p-12">
            {/* Media Section - Left Side */}
            <div className="flex items-center justify-center order-2 lg:order-1 px-16 lg:px-0">
              {(currentPublication.video?.url || currentPublication.thumbnail?.url || currentPublication.image?.url) ? (
                <>
                  {currentPublication.video?.url ? (
                    <div className="relative w-full max-w-[800px] rounded-lg overflow-hidden shadow-2xl bg-black">
                      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                        {(() => {
                          const videoUrl = currentPublication.video.url;
                          console.log('Video URL in render:', videoUrl);
                          
                          // YouTubeのURLからvideo IDを抽出（より包括的なパターン）
                          const youtubeMatch = videoUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/|youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/);
                          console.log('YouTube match in render:', youtubeMatch);
                          
                          if (youtubeMatch) {
                            const videoId = youtubeMatch[1];
                            console.log('YouTube video ID:', videoId);
                            return (
                              <iframe
                                className="absolute inset-0 w-full h-full"
                                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0`}
                                title={currentPublication.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                              />
                            );
                          } else {
                            console.log('Not a YouTube URL, treating as direct video');
                            // 通常の動画ファイルの場合
                            return (
                              <video
                                ref={videoRef}
                                src={videoUrl}
                                className="absolute inset-0 w-full h-full object-contain"
                                autoPlay
                                muted
                                playsInline
                                onEnded={handleVideoEnded}
                                key={currentPublication.id}
                              />
                            );
                          }
                        })()}
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full max-w-[800px] rounded-lg overflow-hidden shadow-2xl group">
                      <img 
                        src={currentPublication.thumbnail?.url || currentPublication.image?.url} 
                        alt={currentPublication.title} 
                        className="block w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg" />
                    </div>
                  )}
                </>
              ) : (
                <div className="hidden lg:block" />
              )}
            </div>
            
            {/* Content Section - Right Side */}
            <div className="flex items-center justify-center order-1 lg:order-2">
              <div className="w-full max-w-2xl"
                   onMouseEnter={() => setIsPaused(true)}
                   onMouseLeave={() => setIsPaused(false)}>
                <motion.h1 
                  className="text-h2-sm md:text-h2 font-bold-inter text-foreground mb-4 md:mb-6"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <TitleWithBudoux text={currentPublication.title} />
                </motion.h1>
                
                {currentPublication.authors && currentPublication.authors.length > 0 && (
                  <motion.p 
                    className="text-h4-sm md:text-h4 text-darkgray mb-4 md:mb-6 font-regular-ryo"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    {currentPublication.authors.map(author => author.name_jp || author.name_en).join('、')}
                  </motion.p>
                )}
                
                <motion.div 
                  className="flex flex-wrap gap-4 mb-6 text-h4-sm md:text-h4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {currentPublication.journal && (
                    <span className="text-primary font-regular-inter italic">{currentPublication.journal}</span>
                  )}
                  {currentPublication.year && (
                    <span className="text-primary font-bold-inter">{currentPublication.year}</span>
                  )}
                </motion.div>
                
                {currentPublication.abstract && (
                  <motion.div 
                    className="mb-6 md:mb-8"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  >
                    <p className="text-h4-sm md:text-h4 text-gray text-justify max-h-[35vh] overflow-y-auto custom-scrollbar pr-4">
                      {currentPublication.abstract}
                    </p>
                  </motion.div>
                )}
                
                {currentPublication.tags && currentPublication.tags.length > 0 && (
                  <motion.div 
                    className="flex flex-wrap gap-2 mb-6 md:mb-8"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    {currentPublication.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1 bg-lightgray text-foreground rounded-md text-caption-sm md:text-caption font-regular-inter transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-md hover:-translate-y-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </motion.div>
                )}
                
                {/* View Publication Button and QR Code */}
                <motion.div 
                  className="flex items-center gap-6"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  {currentPublication.url && (
                    <motion.a
                      href={currentPublication.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-h4-sm md:text-h4 px-6 py-3 rounded-lg shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>View Publication</span>
                      <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </motion.a>
                  )}
                  
                  {/* QR Code */}
                  <div className="bg-white p-3 rounded-lg shadow-lg">
                    <QRCodeSVG 
                      value={`https://keita-lab.jp/publications/${currentPublication.id}`}
                      size={120}
                      level="H"
                      includeMargin={false}
                    />
                    <p className="text-caption-sm text-center mt-2 text-gray">QR Code</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button 
        className="absolute top-1/2 -translate-y-1/2 left-4 lg:left-8 bg-white border border-lightgray text-foreground w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md hover:bg-primary hover:text-white hover:border-primary hover:scale-110 hover:shadow-lg z-20" 
        onClick={handlePrevious}
        aria-label="Previous slide"
      >
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      
      <button 
        className="absolute top-1/2 -translate-y-1/2 right-4 lg:right-8 bg-white border border-lightgray text-foreground w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md hover:bg-primary hover:text-white hover:border-primary hover:scale-110 hover:shadow-lg z-20" 
        onClick={handleNext}
        aria-label="Next slide"
      >
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 18l6-6-6-6"/>
        </svg>
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-lightgray/30">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: "0%" }}
          animate={{ width: isPaused ? "0%" : "100%" }}
          transition={{ 
            duration: isPaused ? 0 : interval / 1000, 
            ease: "linear",
            repeat: 0
          }}
          key={`${currentIndex}-${isPaused}`}
        />
      </div>
    </div>
  );
};

export default Slideshow;