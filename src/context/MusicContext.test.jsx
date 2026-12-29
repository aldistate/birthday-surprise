import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';
import { MusicProvider } from './MusicContext';
import MusicToggle from '../components/MusicToggle';

let play;
let pause;

// Mimic the browser: play()/pause() flip `paused` and fire the matching media event.
const setPaused = (el, value) => Object.defineProperty(el, 'paused', { value, configurable: true });
beforeEach(() => {
  play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function () {
    setPaused(this, false);
    this.dispatchEvent(new Event('play'));
    return Promise.resolve();
  });
  pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function () {
    setPaused(this, true);
    this.dispatchEvent(new Event('pause'));
  });
});
afterEach(() => vi.restoreAllMocks());

const setup = (src = '/music/song.mp3') =>
  render(
    <MusicProvider src={src} volume={0.35}>
      <MusicToggle />
      <button type="button">elsewhere</button>
    </MusicProvider>,
  );
const leaveSafari = (hidden) => {
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(hidden);
  document.dispatchEvent(new Event('visibilitychange'));
};
const elsewhere = () => fireEvent.click(screen.getByText('elsewhere'));

describe('background music', () => {
  it('stays silent until she interacts', () => {
    setup();
    expect(play).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Play music' })).toBeInTheDocument();
  });

  it('starts on the first tap anywhere, at a gentle volume, only once', async () => {
    const { container } = setup();
    await act(async () => elsewhere());
    expect(play).toHaveBeenCalledTimes(1);
    expect(container.querySelector('audio').volume).toBe(0.35);
    expect(screen.getByRole('button', { name: 'Pause music' })).toBeInTheDocument();
    await act(async () => elsewhere());
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('a first tap on the music button itself just plays (no play-then-pause)', async () => {
    setup();
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Play music' })));
    expect(play).toHaveBeenCalledTimes(1);
    expect(pause).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Pause music' })).toBeInTheDocument();
  });

  it('remembers that she paused it', async () => {
    setup();
    await act(async () => elsewhere());
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Pause music' })));
    expect(pause).toHaveBeenCalledTimes(1);
    cleanup();
    setup();
    await act(async () => elsewhere());
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Play music' })).toBeInTheDocument();
  });

  it('rests while she is in another app, and carries on when she returns', async () => {
    setup();
    await act(async () => elsewhere());
    await act(async () => leaveSafari(true));
    expect(pause).toHaveBeenCalledTimes(1);
    await act(async () => leaveSafari(false));
    expect(play).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('button', { name: 'Pause music' })).toBeInTheDocument();
  });

  it('does not start by itself when she returns to a song she never started or paused', async () => {
    setup();
    await act(async () => leaveSafari(true));
    await act(async () => leaveSafari(false));
    expect(play).not.toHaveBeenCalled();
    await act(async () => elsewhere());
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Pause music' })));
    await act(async () => leaveSafari(true));
    await act(async () => leaveSafari(false));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('hides the control when the music file cannot load', () => {
    const { container } = setup();
    fireEvent.error(container.querySelector('audio'));
    expect(screen.queryByRole('button', { name: /music/i })).not.toBeInTheDocument();
  });

  it('renders no control and no audio when no music is configured', () => {
    const { container } = setup('');
    expect(container.querySelector('audio')).toBeNull();
    expect(screen.queryByRole('button', { name: /music/i })).not.toBeInTheDocument();
  });

  it('a blocked play() leaves the control in the paused state without throwing', async () => {
    play.mockImplementation(() => Promise.reject(new DOMException('blocked', 'NotAllowedError')));
    setup();
    await act(async () => elsewhere());
    expect(screen.getByRole('button', { name: 'Play music' })).toBeInTheDocument();
  });
});
