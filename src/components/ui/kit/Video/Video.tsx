'use client';

import React, { useRef, useEffect, useState } from 'react';

import Image from 'next/image';

import { VideoType } from '@/types/strapi';

import { styles } from './Video.styles';

export interface VideoProps {
  video: VideoType;
  className?: string;
}

export function Video({
  video,
  className
}: VideoProps) {
  const [isVideoPlay, setIsVideoPlay] = useState(false)
  const [isMuted, setIsMuted] = useState(video.autoplay)
  const videoRef = useRef<HTMLVideoElement>(null)
  const slots = styles();

  useEffect(() => {
    if (videoRef.current && video.autoplay) {
      videoRef.current.muted = true;
      videoRef.current.play()
    }
  }, [video.autoplay]);

  const handleVideoEnded = () => {
    setIsVideoPlay(false);
  };

  const handleClickPlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
        setIsVideoPlay(true)
      } else {
        videoRef.current.pause()
        setIsVideoPlay(false)
      }
    }
  }

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className={slots.base({ className })}>
      <div  className={slots.container()}>
        {video.title && (
          <h2 className={slots.heading()}>{video.title}</h2>
        )}
      
        {video.description && (
          <div className={slots.description()}>{video.description}</div>
        )}

        <div className={slots.videoWrap()}>
          <div className={slots.overlay({ isPlay: isVideoPlay })}></div>
          {!video.src && !video.autoplay && (
            <div 
              className={slots.poster()}
              onClick={() => videoRef.current?.play()}
              style={{ cursor: 'pointer' }}
            >
              <div className={slots.iconPlay()}>
                <svg width="19" height="22" viewBox="0 0 19 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.5 10.134C19.1667 10.5189 19.1667 11.4811 18.5 11.866L2 21.3923C1.33333 21.7772 0.499999 21.2961 0.499999 20.5263L0.5 1.47372C0.5 0.703921 1.33333 0.222794 2 0.607695L18.5 10.134Z" fill="white"/>
                </svg>
              </div>
              {video.poster && (
                <Image
                  src={video.poster.url}
                  alt='poster'
                  width={1230}
                  height={500}
                  className={slots.image()}
                />
              )}
              
            </div>
          )}

          <div className={slots.playBtn({ isPlay: isVideoPlay })} onClick={handleClickPlay}>
            {!isVideoPlay && (
              <svg width="19" height="22" viewBox="0 0 19 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 9.66132C18.6667 10.0462 18.6667 11.0085 18 11.3934L1.5 20.9197C0.833333 21.3046 -1.0183e-06 20.8234 -9.84655e-07 20.0536L-1.51841e-07 1.00106C-1.18192e-07 0.231265 0.833334 -0.249862 1.5 0.135038L18 9.66132Z" fill="white"/>
              </svg>
            )}
            {isVideoPlay && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="4" width="4" height="16" rx="1" fill="white"/>
                <rect x="14" y="4" width="4" height="16" rx="1" fill="white"/>
              </svg>
            )}
          </div>

          <button
            onClick={handleToggleMute}
            className={slots.mutedBtn()}
            aria-label={isMuted ? "Включить звук" : "Выключить звук"}
          >
            {isMuted ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23 9L17 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <path d="M17 9L23 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <path d="M15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 12C17.004 13.3308 16.4774 14.6024 15.54 15.54" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>

          <video
            ref={videoRef}
            className={slots.video()}
            muted={video.autoplay} 
            playsInline
            preload="auto"
            width={1230}
            height={500}
            controls={video.controls}
            onEnded={handleVideoEnded} 
            autoPlay={video.autoplay}
            loop={video.autoplay}
          >
            <source src={video.src.url} type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
}