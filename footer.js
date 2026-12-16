(function(){
  const mount=document.getElementById("shared-book-footer");
  if(!mount)return;
  const base=new URL("./",window.location.href);
  const css=document.createElement("link");
  css.rel="stylesheet";
  css.href=new URL("footer.css",base).href;
  document.head.appendChild(css);
  fetch(new URL("footer.html",base).href,{cache:"no-store"})
    .then(response=>{if(!response.ok)throw new Error("Footer request failed: "+response.status);return response.text();})
    .then(markup=>{mount.innerHTML=markup;})
    .catch(error=>{console.error("Unable to load shared footer:",error);});
})();