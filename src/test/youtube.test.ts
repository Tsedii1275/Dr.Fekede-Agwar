import { describe, expect, it } from 'vitest';
import { getYouTubeId } from '@/lib/youtube';

describe('YouTube video URL support', () => {
  it('supports standard YouTube watch URLs', () => {
    expect(getYouTubeId('https://www.youtube.com/watch?v=abcdefghijk')).toBe('abcdefghijk');
  });
  it('supports YouTube Shorts URLs', () => {
    expect(getYouTubeId('https://www.youtube.com/shorts/abcdefghijk')).toBe('abcdefghijk');
  });
  it('supports shortened YouTube URLs', () => {
    expect(getYouTubeId('https://youtu.be/abcdefghijk?t=15')).toBe('abcdefghijk');
  });
  it('rejects invalid and non-YouTube links rather than showing fake video cards', () => {
    expect(getYouTubeId('https://example.com/watch?v=abcdefghijk')).toBeNull();
    expect(getYouTubeId('https://youtube.com/watch?v=invalid')).toBeNull();
    expect(getYouTubeId('javascript:alert(1)')).toBeNull();
  });
});
