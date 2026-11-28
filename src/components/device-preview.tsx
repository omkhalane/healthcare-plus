'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, Mic, MicOff, Video, VideoOff, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function DevicePreview() {
  const stream = useRef<MediaStream | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const generation = useRef(0);
  const [active, setActive] = useState(false);
  const [pending, setPending] = useState(false);
  const [mic, setMic] = useState(false);
  const [camera, setCamera] = useState(false);
  const [error, setError] = useState('');

  function release() {
    generation.current++;
    stream.current?.getTracks().forEach(t => t.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  }
  useEffect(() => () => {
    generation.current++;
    stream.current?.getTracks().forEach(t => t.stop());
    stream.current = null;
  }, []);

  async function start() {
    if (pending || active) return;
    const attempt = ++generation.current;
    setPending(true); setError('');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Unavailable');
      const media = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (attempt !== generation.current) { media.getTracks().forEach(t => t.stop()); return; }
      stream.current = media;
      if (video.current) video.current.srcObject = media;
      setActive(true); setMic(true); setCamera(true);
      media.getTracks().forEach(track => track.addEventListener('ended', () => {
        if (attempt !== generation.current) return;
        release(); setActive(false); setMic(false); setCamera(false); setError('A media device disconnected. Restart the preview to try again.');
      }, { once: true }));
    } catch {
      if (attempt === generation.current) setError('Camera or microphone unavailable. Check browser permissions and use HTTPS or localhost.');
    } finally { if (attempt === generation.current) setPending(false); }
  }
  function stop() { release(); setActive(false); setPending(false); setMic(false); setCamera(false); }
  function toggle(kind: 'audio' | 'video') {
    const enabled = kind === 'audio' ? !mic : !camera;
    stream.current?.getTracks().filter(t => t.kind === kind).forEach(t => { t.enabled = enabled; });
    if (kind === 'audio') setMic(enabled); else setCamera(enabled);
  }
  return <div className="max-w-4xl space-y-6"><div><h1 className="text-3xl font-semibold tracking-tight">Camera and microphone preview</h1><p className="mt-2 text-muted-foreground">Check your devices before a future virtual visit integration. No participant is connected and nothing is transmitted or recorded.</p></div>
    <Card><CardHeader><CardTitle>Local preview</CardTitle><CardDescription>Media starts only after you grant permission.</CardDescription></CardHeader><CardContent className="space-y-4">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-950"><video ref={video} autoPlay playsInline muted className="h-full w-full object-contain" />{(!active || !camera) && <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-sm text-slate-300"><Camera className="h-8 w-8" />{pending ? 'Waiting for browser permission…' : 'Camera is off'}</div>}</div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-2">{!active && <Button onClick={start} disabled={pending}>Start preview</Button>}{(active || pending) && <Button onClick={stop} variant="outline"><Square className="mr-2 h-4 w-4" />{pending ? 'Cancel' : 'Stop preview'}</Button>}
      <Button variant="outline" disabled={!active} aria-pressed={mic} onClick={() => toggle('audio')}>{mic ? <Mic className="mr-2 h-4 w-4"/> : <MicOff className="mr-2 h-4 w-4"/>}Mic {mic ? 'on' : 'off'}</Button>
      <Button variant="outline" disabled={!active} aria-pressed={camera} onClick={() => toggle('video')}>{camera ? <Video className="mr-2 h-4 w-4"/> : <VideoOff className="mr-2 h-4 w-4"/>}Camera {camera ? 'on' : 'off'}</Button></div>
    </CardContent></Card></div>;
}
