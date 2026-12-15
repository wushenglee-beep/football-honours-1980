'use strict';
// One player per dialog. Closing the dialog or switching feeds releases all media.
function playVideo(host,clip,alternate,heading,isGoal){
  const [name,channel,videoId,poster]=alternate;
  const hasBackup=/^[\w-]{11}$/.test(videoId);
  const replayLabel=isGoal?'重播进球':'重新播放';
  const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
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
    iframe.title=name+' · '+channel;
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
    status.textContent='正在加载视频…';
    const {start,end}=clip;
    caption.innerHTML='视频来源 · '+link(clip.page,clip.label)+
      (clip.episode!==heading?'<br>'+clip.episode:'')+
      (end?' <span class="period">'+stamp(start)+' – '+stamp(end)+'</span>':'');
    let hls,disposed=false,failed=false,done=false;
    const timer=setTimeout(()=>{
      if(!disposed&&!failed&&video.readyState<3) status.textContent='视频加载较慢，可轻点重新播放。';
    },12000);
    const fail=()=>{
      if(disposed||failed)return;
      failed=true;
      hls?.stopLoad();
      video.pause();
      status.textContent=hasBackup?'当前视频加载失败，请重试或切换备用视频。':'当前视频加载失败，请检查网络后重试。';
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
    const replay=control(replayLabel,primary);
    if(hasBackup){
      const backup=control(name.includes('颁奖')?'颁奖现场 · YouTube':'切换备用视频',secondary);
      backup.title=channel+' · '+name;
    }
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
      replay.textContent=replayLabel;
    });
    // Some entries show a particular chapter in a longer programme.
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
      status.textContent='播放结束，轻点「'+replayLabel+'」可再看一次。';
    }
    video.addEventListener('ended',finished);
    if(end)video.addEventListener('timeupdate',()=>{
      if(!video.seeking&&video.currentTime>=end)finished();
    });
    // Safari handles native HLS. Some Chromium builds advertise HLS support
    // but cannot decode every broadcast, so use Media Source there first.
    const native=video.canPlayType('application/vnd.apple.mpegurl');
    if(window.Hls?.isSupported() && (!native || !('webkitSupportsPresentationMode' in video))){
      hls=new Hls({startPosition:start,maxBufferLength:45,maxMaxBufferLength:50});
      hls.on(Hls.Events.ERROR,(_,e)=>{
        if(e.fatal){console.warn('Playback',e.details);fail()}
      });
      hls.loadSource(clip.url);
      hls.attachMedia(video);
    }else if(native){
      video.src=clip.url;
    }else{
      fail();
      return;
    }
    startPlay();
  }
  primary();
  return reset;
}
