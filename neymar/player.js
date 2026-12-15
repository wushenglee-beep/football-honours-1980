'use strict';
// One player per dialog. Closing the dialog or switching feeds releases all media.
function playGoal(host,clip,alternate,heading){
  const [name,channel,videoId,poster]=alternate;
  const frame = document.createElement('div');
  frame.className='container replay-frame';
  const status = document.createElement('div');
  status.setAttribute('role','status');
  status.className='replay-status';
  const caption=document.createElement('div');
  caption.className='replay-caption';
  const controls=document.createElement('div');
  controls.className='replay-actions';
  host.append(frame,controls,status,caption);
  let release=()=>{};
  const control=(label,fn)=>{
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=fn;
    controls.append(b);
    return b;
  };
  function reset(){
    release();
    release=()=>{};
    frame.replaceChildren();
    controls.replaceChildren();
    status.textContent='';
  }
  function secondary(){
    reset();
    const iframe=document.createElement('iframe');
    iframe.className='container';
    iframe.title=heading+' · '+channel;
    iframe.src=`https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&autoplay=1&rel=0`;
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen=true;
    frame.append(iframe);
    caption.innerHTML='视频来源 · '+link('https://www.youtube.com/watch?v='+videoId,channel+' / YouTube')+'　'+name;
    control('返回主视频',primary);
    status.textContent='备用视频来自 YouTube，内容和时长可能与主视频不同。';
  }
  function primary(){
    reset();
    const video=document.createElement('video');
    video.setAttribute('aria-label',heading);
    video.controls=true;
    video.playsInline=true;
    video.setAttribute('webkit-playsinline','');
    video.setAttribute('x5-playsinline','');
    video.preload='metadata';
    video.poster=`assets/${poster}.jpg`;
    frame.append(video);
    status.textContent='正在加载进球回放…';
    caption.innerHTML='视频来源 · '+link(clip.page,clip.label)+'　'+clip.episode;
    const {start,end}=clip;
    let hls,disposed=false,failed=false,done=false;
    const timer=setTimeout(()=>{
      if(!disposed&&!failed&&video.readyState<3) status.textContent='加载较慢，可以重试或在本页切换视频。';
    },12000);
    const fail=()=>{
      if(disposed||failed)return;
      failed=true;
      hls?.stopLoad();
      video.pause();
      status.textContent='当前视频加载失败，请重试或切换备用视频。';
      replay.textContent='重新加载';
    };
    function startPlay(){
      video.play()?.catch(err=>{
        if(disposed||failed||err.name==='AbortError')return;
        if(err.name==='NotAllowedError'){
          status.textContent='请轻点画面中的播放键。';
          replay.textContent='点击播放';
        }else fail();
      });
    }
    // A completed MSE stream can have evicted its opening frames. Reopen the
    // programme at the clip position on replay, including the native play key.
    const replay=control('重播进球',primary);
    control('切换备用视频',secondary);
    release=()=>{
      disposed=true;
      clearTimeout(timer);
      video.pause();
      hls?.destroy();
      video.removeAttribute('src');
      video.load();
    };
    video.addEventListener('error',fail);
    video.addEventListener('playing',()=>{
      if(failed||disposed)return;
      clearTimeout(timer);
      status.textContent='';
      replay.textContent='重播进球';
    });
    // The provider's timeline may contain multiple goals. Clamp seeking to this one.
    video.addEventListener('loadedmetadata',()=>{
      if(start && Math.abs(video.currentTime-start)>.25)video.currentTime=start;
    },{once:true});
    video.addEventListener('seeking',()=>{
      if(disposed||failed)return;
      if(video.currentTime<start-.35 || (end && video.currentTime>end+.5)) video.currentTime=start;
    });
    video.addEventListener('play',()=>{
      if(done&&!disposed)primary();
    });
    function finished(){
      if(done||disposed||failed)return;
      done=true;
      video.pause();
      status.textContent='回放结束，轻点重播可再看一次。';
    }
    video.addEventListener('ended',finished);
    if(end)video.addEventListener('timeupdate',()=>{
      if(!video.seeking&&video.currentTime>=end)finished();
    });
    const stream=clip.url.includes('.m3u8');
    if(!stream || video.canPlayType('application/vnd.apple.mpegurl')){
      video.src=clip.url;
    }else if(window.Hls?.isSupported()){
      hls=new Hls({startPosition:start,maxBufferLength:45,maxMaxBufferLength:50});
      hls.on(Hls.Events.ERROR,(_,e)=>{
        if(e.fatal){console.warn('Playback',e.details);fail()}
      });
      hls.loadSource(clip.url);
      hls.attachMedia(video);
    }else{
      fail();
      return;
    }
    startPlay();
  }
  primary();
  return reset;
}
