"use client"
import React from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import 'videojs-contrib-quality-menu';
import 'videojs-contrib-eme';
import "../../videojs-matrix.css";

export const VideoJS = (props: any) => {
  const videoRef = React.useRef<any>(null);
  const playerRef = React.useRef<any>(null);
  const {options, onReady} = props;

  React.useEffect(() => {

    // Make sure Video.js player is only initialized once
    if (!playerRef.current) {
      // The Video.js player needs to be _inside_ the component el for React 18 Strict Mode. 
      const videoElement = document.createElement("video-js");

      videoElement.classList.add('vjs-big-play-centered');
      videoElement.classList.add('vjs-modern-theme');
      if (videoRef.current) {
        videoRef.current.appendChild(videoElement);
      }

      const player = playerRef.current = videojs(videoElement, options, () => {
        videojs.log('player is ready');
        
        const bigPlayButton = (player as any).bigPlayButton;
        
        // Show big play button when video is paused
        player.on('pause', () => {
          console.log('Video paused - showing button');
          bigPlayButton.show();
          bigPlayButton.removeClass('vjs-hidden');
          bigPlayButton.el().style.display = '';
        });

        // Add custom backward and forward buttons
        const controlBar = (player as any).controlBar;
        
        // Create backward button
        const backwardButton = controlBar.addChild('button', {
          className: 'vjs-backward-control vjs-control vjs-button'
        });
        backwardButton.el().innerHTML = '<span class="vjs-icon-placeholder"></span>';
        backwardButton.el().setAttribute('title', 'Backward 10 seconds');
        backwardButton.on('click', () => {
          const currentTime = player.currentTime() || 0;
          player.currentTime(Math.max(0, currentTime - 10));
        });

        // Create forward button
        const forwardButton = controlBar.addChild('button', {
          className: 'vjs-forward-control vjs-control vjs-button'
        });
        forwardButton.el().innerHTML = '<span class="vjs-icon-placeholder"></span>';
        forwardButton.el().setAttribute('title', 'Forward 10 seconds');
        forwardButton.on('click', () => {
          const currentTime = player.currentTime() || 0;
          const duration = player.duration() || 0;
          player.currentTime(Math.min(duration, currentTime + 10));
        });

        // Position buttons after play button
        const playButton = controlBar.getChild('playToggle');
        if (playButton) {
          controlBar.el().insertBefore(
            backwardButton.el(),
            playButton.el().nextSibling
          );
          controlBar.el().insertBefore(
            forwardButton.el(),
            backwardButton.el().nextSibling
          );
        }

        // Move remaining time to progress control
        const remainingTimeDisplay = controlBar.getChild('remainingTimeDisplay');
        const progressControl = controlBar.getChild('progressControl');
        
        if (remainingTimeDisplay && progressControl) {
          // Move the remaining time element to the progress control
          progressControl.el().appendChild(remainingTimeDisplay.el());
        }

        // Initialize EME (DRM support)
        if (typeof (player as any).eme === 'function') {
          (player as any).eme();
        }

        // Initialize quality menu plugin
        if (typeof (player as any).qualityMenu === 'function') {
          (player as any).qualityMenu();
        }
        
        if (onReady) {
          onReady(player);
        }
      });

    // You could update an existing player in the `else` block here
    // on prop change, for example:
    } else {
      const player = playerRef.current;

      player.autoplay(options.autoplay);
      player.src(options.sources);
    }
  }, [options, onReady]);

  // Dispose the Video.js player when the functional component unmounts
  React.useEffect(() => {
    const player = playerRef.current;

    return () => {
      if (player && !player.isDisposed()) {
        player.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  return (
    <div data-vjs-player style={{ width: '100%', height: 'auto' }}>
      <div ref={videoRef} style={{ width: '100%', height: 'auto' }} />
    </div>
  );
}

export default VideoJS;