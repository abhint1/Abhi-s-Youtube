# Abhi YouTube — Premium local-first roadmap

## Product decisions
- Premium dark-first interface
- Local-first, no mandatory account
- Shorts discovery from supported sources
- Ad-free app interface (does not remove ads served inside third-party video playback)
- Distraction-free mode, sleep timer, smart queue, data saver, watch statistics, transcript search
- Offline downloads only where the content provider explicitly permits them
- Android Picture-in-Picture and background playback are native Android milestones

## Implemented in this branch (foundation milestone)
- Premium responsive app shell and mobile bottom navigation
- Home, Shorts, Library and Settings routes
- Local device storage for watch later, liked videos, history, queue and preferences
- Video detail actions for Watch later, Like and Add to queue
- Basic Shorts discovery using the configured video search provider
- Distraction-free, data-saver and Shorts visibility preferences
- GitHub Actions APK build on this feature branch

## Next milestones
### Player and Android integration
- Native Android MediaSession and foreground playback service
- Android Picture-in-Picture with lifecycle and permission handling
- In-app mini-player and playback queue controls
- Sleep timer that remains reliable during supported background playback
- Playback speed, captions and quality only where the provider/player exposes them

### Discovery and personal library
- Real short-form source adapters and vertical-video validation
- Better recommendation and pagination strategy
- Queue management and playlist CRUD
- Watch-time tracking with actual playback progress (not just page opens)
- Transcript search when captions/transcripts are available

### Offline and sync
- Provider-authorized offline download adapter only; no DRM or access-control bypass
- Local download manager, storage controls and expiry handling where required
- Optional cloud sync only if the product direction changes

## Provider and platform constraints
- RapidAPI search results are metadata/discovery, not a guarantee that a video is embeddable or downloadable.
- A search query containing "shorts" does not guarantee vertical Shorts content.
- Background playback and PiP are not guaranteed by the current ReactPlayer YouTube embed. They require a compatible native playback source and Android implementation.
- App-level ad-free design does not suppress advertisements inserted by third-party playback providers.
- Data Saver preferences can limit app-side preloading; actual playback bitrate is controlled by the source/player.
- Offline support must respect source terms, copyright, DRM and download permissions.
