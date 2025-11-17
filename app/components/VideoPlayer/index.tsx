"use client"
import React from 'react';
import videojs from 'video.js';
import VideoJS from '../Video'

interface VideoPlayerProps {
  src?: string;
  type?: string;
  poster?: string;
  autoplay?: boolean;
  muted?: boolean;
  drmConfig?: {
    keySystems?: {
      [key: string]: {
        url?: string;
        getLicense?: (emeOptions: any, keyMessage: any, callback: any) => void;
        [key: string]: any;
      };
    };
  };
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src = 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
  type = 'application/x-mpegURL',
  poster = '/video-thumbnail.jpg',
  autoplay = false,
  muted = true,
  drmConfig
}) => {
  const playerRef = React.useRef(null);

  const videoJsOptions = {
    autoplay,
    controls: true,
    responsive: true,
    fluid: true,
    muted,
    preload: 'auto',
    poster,
    controlBar: {
      remainingTimeDisplay: true,
    },
    playbackRates: [0.5, 1, 1.25, 1.5, 2],
    sources: [{
      src,
      type,
      ...(drmConfig?.keySystems && { keySystems: drmConfig.keySystems })
    }],
    ...(drmConfig && { html5: { vhs: { overrideNative: !videojs.browser.IS_SAFARI } } })
  };

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    // You can handle player events here, for example:
    player.on('waiting', () => {
      console.log('player is waiting');
    });

    player.on('dispose', () => {
      console.log('player will dispose');
    });

    // Handle DRM errors
    if (drmConfig) {
      player.on('error', () => {
        const error = player.error();
        console.error('Player error:', error);
      });
    }
  };

  return (
    <div className='w-full max-h-screen  flex justify-center items-center '>
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </div>
  );
}

export default VideoPlayer;