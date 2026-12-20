import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, Video } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { videos, youtubeChannelUrl, type ProfileVideo } from '@/data/profile';
import { getYouTubeId } from '@/lib/youtube';

export function MediaGallery() {
  const [selected, setSelected] = useState<ProfileVideo | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const validVideos = videos.filter((video) => getYouTubeId(video.url));
  const featured = validVideos[0];
  const moreVideos = validVideos.slice(1);
  const selectedId = selected ? getYouTubeId(selected.url) : null;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState, moreVideos.length]);

  function slide(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const distance = Math.max(el.clientWidth * 0.78, 280) * direction;
    el.scrollBy({ left: distance, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function videoCard(video: ProfileVideo, featuredCard = false) {
    const id = getYouTubeId(video.url);
    return (
      <article key={video.url} className={featuredCard ? 'featured-video' : 'video-card'}>
        <button
          type="button"
          className="video-thumbnail"
          onClick={() => setSelected(video)}
          aria-label={`Play ${video.title}`}
        >
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={video.title} loading="lazy" />
          <span className="play-circle">
            <Play size={featuredCard ? 24 : 18} fill="currentColor" />
          </span>
        </button>
        <div className="video-information">
          <span className="eyebrow">
            {featuredCard ? 'FEATURED CONVERSATION' : (video.publisher ?? 'INTERVIEW & CONVERSATION')}
          </span>
          <h3>{video.title}</h3>
          {featuredCard && (video.publisher || video.date) && (
            <p className="video-meta">{[video.publisher, video.date].filter(Boolean).join(' · ')}</p>
          )}
          {!featuredCard && video.date && <p className="video-meta">{video.date}</p>}
          {video.description && <p>{video.description}</p>}
          <a
            className="text-link"
            href={`https://www.youtube.com/watch?v=${id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch on YouTube <ArrowUpRight size={15} />
          </a>
        </div>
      </article>
    );
  }

  return (
    <>
      {featured ? (
        <>
          <div className="featured-video-wrap">{videoCard(featured, true)}</div>
          {moreVideos.length > 0 && (
            <div className="video-slider-section">
              <div className="video-slider-header">
                <span className="eyebrow">MORE CONVERSATIONS</span>
                <div className="video-slider-controls">
                  <button
                    type="button"
                    className="slider-arrow"
                    onClick={() => slide(-1)}
                    disabled={!canPrev}
                    aria-label="Scroll videos left"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="slider-arrow"
                    onClick={() => slide(1)}
                    disabled={!canNext}
                    aria-label="Scroll videos right"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
              <div
                ref={trackRef}
                className="video-slider"
                onScroll={updateScrollState}
                role="region"
                aria-label="Additional video interviews"
              >
                {moreVideos.map((video) => videoCard(video))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="media-empty">
          <div className="media-art" aria-hidden="true">
            <div className="media-orbit orbit-one" />
            <div className="media-orbit orbit-two" />
            <span className="play-circle">
              <Play size={24} />
            </span>
            <span className="media-art-label">IN CONVERSATION</span>
          </div>
          <div>
            <span className="eyebrow">
              <Video size={14} /> THE VIDEO COLLECTION
            </span>
            <h3>
              A space for ideas.
              <br />A platform for perspective.
            </h3>
            <p>
              Interviews, educational discussions, and public conversations will be gathered here.
              Explore the collection when verified video links become available.
            </p>
            <span className="availability">
              <span /> Collection forthcoming
            </span>
          </div>
        </div>
      )}
      {youtubeChannelUrl && (
        <a
          className="button button-outline"
          href={youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View All Videos on YouTube <ArrowUpRight size={16} />
        </a>
      )}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="video-dialog">
          <DialogTitle>{selected?.title ?? 'Video conversation'}</DialogTitle>
          <DialogDescription>
            {selected?.publisher
              ? `${selected.publisher} — interview or public conversation featuring Dr. Fekede Agwar Debel.`
              : 'Interview or public conversation featuring Dr. Fekede Agwar Debel.'}
          </DialogDescription>
          {selectedId && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${selectedId}?autoplay=1`}
              title={selected?.title ?? 'Video conversation'}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
