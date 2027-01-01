function initForgeAccordion() {
  var forgeNodes = Array.from(document.querySelectorAll(".forge-node"));
  if (!forgeNodes.length) {
    return;
  }

  forgeNodes.forEach(function (node) {
    var trigger = node.querySelector(".forge-trigger");
    var panel = node.querySelector(".forge-subgrid");
    if (!trigger || !panel) {
      return;
    }

    trigger.addEventListener("click", function () {
      var willOpen = !node.classList.contains("is-open");

      forgeNodes.forEach(function (otherNode) {
        otherNode.classList.remove("is-open");
        var otherTrigger = otherNode.querySelector(".forge-trigger");
        if (otherTrigger) {
          otherTrigger.setAttribute("aria-expanded", "false");
        }
      });

      if (willOpen) {
        node.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initVgmVideoCards() {
  var watchButtons = Array.from(document.querySelectorAll(".vgm-watch-btn"));
  if (!watchButtons.length) {
    return;
  }

  var activeButton = null;

  function closeVideo(button) {
    var targetId = button.getAttribute("aria-controls");
    var slot = targetId ? document.getElementById(targetId) : null;
    var card = button.closest(".vgm-session-card");
    var watchLabel = button.getAttribute("data-watch-label") || "Watch Session";

    if (slot) {
      slot.innerHTML = "";
      slot.hidden = true;
    }

    if (card) {
      card.classList.remove("is-open");
    }

    button.textContent = watchLabel;
    button.setAttribute("aria-expanded", "false");
  }

  function openVideo(button) {
    var videoId = button.getAttribute("data-video-id");
    var videoTitle = button.getAttribute("data-video-title") || "Session Video";
    var targetId = button.getAttribute("aria-controls");
    var slot = targetId ? document.getElementById(targetId) : null;
    var card = button.closest(".vgm-session-card");
    var videoWrap;
    var frame;

    if (!videoId || !slot) {
      return;
    }

    videoWrap = document.createElement("div");
    videoWrap.className = "video";

    frame = document.createElement("iframe");
    frame.src = "https://www.youtube.com/embed/" + videoId + "?rel=0&autoplay=1";
    frame.title = videoTitle;
    frame.loading = "eager";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;

    videoWrap.appendChild(frame);
    slot.innerHTML = "";
    slot.appendChild(videoWrap);
    slot.hidden = false;

    if (card) {
      card.classList.add("is-open");
    }

    button.textContent = "Close Video";
    button.setAttribute("aria-expanded", "true");
  }

  watchButtons.forEach(function (button) {
    button.setAttribute("data-watch-label", button.textContent.trim() || "Watch Session");

    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";

      if (activeButton && activeButton !== button) {
        closeVideo(activeButton);
        activeButton = null;
      }

      if (isOpen) {
        closeVideo(button);
        activeButton = null;
        return;
      }

      openVideo(button);
      activeButton = button;
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initForgeAccordion();
  initVgmVideoCards();
});

/* Anonymous VGM activity totals; no identifiers, query strings or referrer URLs. */
(function(){
 if(!['valiantguardianministries.org','www.valiantguardianministries.org'].includes(location.hostname)||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
 const endpoint='https://discipleship.valiantguardianministries.org/api/vgm-usage';
 const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,96);
 const pathKey=u=>slug(u.pathname.replace(/\.(html?|pdf|docx?|xlsx?|zip|png|webp|jpe?g)$/i,''))||'home';
 const send=(event,key)=>{if(!key)return;void fetch(endpoint,{method:'POST',credentials:'omit',mode:'cors',referrerPolicy:'no-referrer',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({event,key})}).catch(()=>{});};
 function source(){
  if(!document.referrer)return 'direct';
  try{const h=new URL(document.referrer).hostname;if(h===location.hostname)return null;
   if(h.endsWith('valiantguardianministries.org'))return 'ministry';
   if(/(^|\.)(google|bing|duckduckgo|yahoo)\./i.test(h))return 'search';
   if(/(^|\.)(facebook|instagram|youtube|tiktok|twitter|x)\.com$/i.test(h))return 'social';
  }catch{}return 'other';
 }
 const page=pathKey(new URL(location.href));if(/^(admin|api|account|sign-in|privacy)(-|$)/.test(page))return;
 send('page',page);const entry=source();if(entry)send('entry',entry);
 document.addEventListener('click',event=>{
  if(!event.isTrusted||!(event.target instanceof Element))return;
  const watch=event.target.closest('.vgm-watch-btn');
  if(watch){if(watch.getAttribute('aria-expanded')!=='true')send('video-start','video:'+slug(watch.getAttribute('data-video-title')||watch.getAttribute('data-video-id')));return;}
  const link=event.target.closest('a[href]');if(!link)return;
  let u;try{u=new URL(link.href)}catch{return}if(!['https:','http:'].includes(u.protocol))return;
  if(u.hostname==='discipleship.valiantguardianministries.org')send('outbound','discipleship');
  if(u.hostname==='kids.valiantguardianministries.org')send('outbound','kids');
  if(u.pathname.match(/^\/offering(?:\.html)?\/?$/))send('outbound','giving');
  if(u.pathname.match(/^\/contact(?:\.html)?\/?$/))send('outbound','contact');
  if(u.hostname.includes('myshopify.com'))send('outbound','shop');
  const id=link.dataset.vgmResourceId;
  if(id&&/^[a-f0-9-]{36}$/.test(id)){send('resource','forge:'+id);return;}
  const local=['valiantguardianministries.org','www.valiantguardianministries.org'].includes(u.hostname);
  if(local&&/\.(pdf|docx?|xlsx?|zip|png|webp|jpe?g)$/i.test(u.pathname)){send('download','file:'+pathKey(u));return;}
  if(local&&u.pathname.startsWith('/resources/')){send('resource','resource:'+pathKey(u).replace(/^resources-/,''));return;}
  if(link.matches('.room-link,.sub-tile,.forge-trigger')&&link.querySelector('h3'))send('resource','link:'+slug(link.querySelector('h3').textContent));
 },true);
})();
