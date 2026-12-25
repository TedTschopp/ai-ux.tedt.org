(()=>{
  const allowed=['javascript','react','angular','vue'];
  const host=new URLSearchParams(location.search).get('host');
  const src=new URL((allowed.includes(host)?host:'javascript')+'.js',document.currentScript.src);
  const script=document.createElement('script');
  script.src=src.href;
  script.onerror=()=>{document.querySelector('#runtime').textContent='The example could not load. Open the unpacked folder or reload the page.'};
  document.head.append(script);
})();
