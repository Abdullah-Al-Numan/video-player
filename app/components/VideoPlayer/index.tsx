"use client"
import React from 'react';
import VideoJS from '../Video'

const VideoPlayer = () => {
  const playerRef = React.useRef(null);

  const videoJsOptions = {
    autoplay: false,
    controls: true,
    responsive: true,
    fluid: true,
    muted: true,
    preload: 'auto',
    poster: '/video-thumbnail.jpg',
    controlBar: {
      remainingTimeDisplay: true,
    },
    playbackRates: [0.5, 1, 1.25, 1.5, 2],
    sources: [{
      src: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      type: 'application/x-mpegURL'
    }]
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
  };

  return (
    <div className='w-full max-h-screen  flex justify-center items-center '>
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </div>
  );
}

export default VideoPlayer;