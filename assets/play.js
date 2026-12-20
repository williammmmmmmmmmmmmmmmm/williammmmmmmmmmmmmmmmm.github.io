document.querySelectorAll('.project').forEach(article => {
  const video = article.querySelector('video');
  if (!video) return;
  const cover = article.querySelector('.play');
  const jumps = article.querySelector('.seek');
  function start(time) {
    cover.hidden = true;
    video.controls = true;
    if (video.readyState >= 1) video.currentTime = time;
    else video.addEventListener('loadedmetadata', () => {video.currentTime = time;}, {once:true});
    video.play().catch(() => {video.controls=true;});
    const b = video.getBoundingClientRect();
    if (b.top < 0 || b.bottom > innerHeight) video.scrollIntoView({block:'center'});
  }
  function reset() {
    cover.hidden=false;
    video.controls=false;
  }
  cover.addEventListener('click', () => start(0));
  if (jumps) {
    jumps.hidden=false;
    jumps.querySelectorAll('button').forEach(button =>
      button.addEventListener('click', () => start(Number(button.dataset.time))));
  }
  video.addEventListener('play', () => {cover.hidden=true;video.controls=true;});
  video.addEventListener('ended', () => {video.load();reset();});
  video.addEventListener('error', () => {
    if (video.error) {
      cover.hidden=true;
      if(jumps) jumps.hidden=true;
      video.controls=true;
      const link = article.querySelector('h3 a');
      const fallback=document.createElement('a');
      fallback.href=link.href;
      fallback.textContent=document.documentElement.lang==='en'?'Watch on the project page ↗':'前往项目页观看 ↗';
      video.replaceWith(fallback);
      fallback.className='fallback';
    }
  });
  reset();
});
