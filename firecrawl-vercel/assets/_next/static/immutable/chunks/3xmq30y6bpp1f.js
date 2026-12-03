;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="1fca6810-bcd3-8875-72ff-abd9bea9271a")}catch(e){}}();
(globalThis["TURBOPACK_remote_chunk_loading_global_vercel-marketing"]||(globalThis["TURBOPACK_remote_chunk_loading_global_vercel-marketing"]=[])).push(["object"==typeof document?document.currentScript:void 0,8871233,a=>{"use strict";let b;var c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,aa,ab,ac,ad,ae,af,ag,ah,ai,aj,ak,al,am,an,ao,ap,aq,ar,as,at,au,av,aw,ax,ay,az,aA,aB,aC,aD,aE,aF,aG,aH,aI,aJ,aK,aL,aM,aN,aO,aP,aQ,aR,aS,aT,aU,aV,aW,aX,aY,aZ,a$,a_,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,ba,bb,bc,bd,be,bf,bg,bh,bi,bj,bk,bl,bm,bn,bo,bp,bq,br,bs,bt,bu,bv,bw,bx,by,bz,bA,bB,bC,bD,bE,bF,bG,bH,bI,bJ,bK,bL,bM,bN,bO,bP,bQ,bR,bS,bT,bU,bV,bW,bX,bY,bZ,b$,b_,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,ca,cb,cc,cd,ce,cf,cg,ch,ci,cj,ck,cl,cm,cn,co,cp,cq,cr,cs,ct,cu,cv,cw,cx,cy,cz,cA,cB,cC,cD,cE,cF,cG,cH,cI,cJ,cK,cL,cM,cN,cO,cP,cQ,cR,cS,cT,cU,cV,cW,cX,cY,cZ,c$,c_,c0,c1,c2,c3=a.i(8457307),c4=a.i(6417838),c5=Object.defineProperty,c6={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},c7={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},c8={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_WIDTH:"mediaWidth"},c9=Object.entries(c8),da=c9.reduce((a,[b,c])=>(a[b]=c.toLowerCase(),a),{}),db=c9.reduce((a,[b,c])=>(a[b]=c.toLowerCase(),a),{USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"});Object.entries(db).reduce((a,[b,c])=>{let d=da[b];return d&&(a[c]=d),a},{userinactivechange:"userinactive"});var dc=Object.entries(da).reduce((a,[b,c])=>{let d=db[b];return d&&(a[c]=d),a},{userinactive:"userinactivechange"}),dd="subtitles",de="captions",df="disabled",dg="showing",dh="unavailable",di="unsupported",dj={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"};function dk(a){if(a){let{id:b,width:c,height:d}=a;return[b,c,d].filter(a=>null!=a).join(":")}}function dl(a){if(a){let[b,c,d]=a.split(":");return{id:b,width:+c,height:+d}}}function dm(a){if(a){let{id:b,kind:c,language:d,label:e}=a;return[b,c,d,e].filter(a=>null!=a).join(":")}}function dn(a){if(a){let[b,c,d,e]=a.split(":");return{id:b,kind:c,language:d,label:e}}}function dp(a){return"number"==typeof a&&!Number.isNaN(a)&&Number.isFinite(a)}function dq(a){return"string"==typeof a&&!isNaN(a)&&!isNaN(parseFloat(a))}var dr=a=>new Promise(b=>setTimeout(b,a)),ds=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],dt=a=>{if(!dp(a))return"";let b=Math.abs(a),c=b!==a,d=new Date(0,0,0,0,0,b,0),e=[d.getHours(),d.getMinutes(),d.getSeconds()].map((a,b)=>{let c;return a&&(c=1===a?ds[b].singular:ds[b].plural,`${a} ${c}`)}).filter(a=>a).join(", ");return`${e}${c?" remaining":""}`};function du(a,b){let c=!1;a<0&&(c=!0,a=0-a);let d=Math.floor((a=a<0?0:a)%60),e=Math.floor(a/60%60),f=Math.floor(a/3600),g=Math.floor(b/60%60),h=Math.floor(b/3600);return(isNaN(a)||1/0===a)&&(f=e=d="0"),e=(((f=f>0||h>0?f+":":"")||g>=10)&&e<10?"0"+e:e)+":",(c?"-":"")+f+e+(d=d<10?"0"+d:d)}Object.freeze({length:0,start(a){let b=a>>>0;if(b>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${b}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(a){let b=a>>>0;if(b>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${b}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var dv={en:{"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it."}},dw=(null==(d=globalThis.navigator)?void 0:d.language)||"en",dx=(a,b={})=>(a=>{var b,c,d;let[e]=dw.split("-");return(null==(b=dv[dw])?void 0:b[a])||(null==(c=dv[e])?void 0:c[a])||(null==(d=dv.en)?void 0:d[a])||a})(a).replace(/\{(\w+)\}/g,(a,c)=>c in b?String(b[c]):`{${c}}`),dy=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},dz=class extends dy{},dA=class extends dz{constructor(){super(...arguments),this.role=null}},dB={createElement:function(){return new dC.HTMLElement},createElementNS:function(){return new dC.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent:a=>!1},dC={ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},document:dB,Node:dz,Element:dA,HTMLElement:class extends dA{constructor(){super(...arguments),this.innerHTML=""}get content(){return new dC.DocumentFragment}},DocumentFragment:class extends dy{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem:a=>null,setItem(a,b){},removeItem(a){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia:a=>({matches:!1,media:a}),DOMParser:class{parseFromString(a,b){return{body:{textContent:a}}}}},dD="u"<typeof window||void 0===window.customElements,dE=Object.keys(dC).every(a=>a in globalThis),dF=dD&&!dE?dC:globalThis,dG=dD&&!dE?dB:globalThis.document,dH=new WeakMap,dI=a=>{let b=dH.get(a);return b||dH.set(a,b=new Set),b},dJ=new dF.ResizeObserver(a=>{for(let b of a)for(let a of dI(b.target))a(b)});function dK(a,b){dI(a).add(b),dJ.observe(a)}function dL(a,b){let c=dI(a);c.delete(b),c.size||dJ.unobserve(a)}function dM(a){let b={};for(let c of a)b[c.name]=c.value;return b}function dN(a){var b;return null!=(b=dO(a))?b:dS(a,"media-controller")}function dO(a){var b;let{MEDIA_CONTROLLER:c}=c7,d=a.getAttribute(c);if(d)return null==(b=dU(a))?void 0:b.getElementById(d)}var dP=(a,b,c=".value")=>{let d=a.querySelector(c);d&&(d.textContent=b)},dQ=(a,b)=>{let c,d;return(c=`slot[name="${b}"]`,!(d=a.shadowRoot.querySelector(c))?[]:d.children)[0]},dR=(a,b)=>!!a&&!!b&&(null!=a&&!!a.contains(b)||dR(a,b.getRootNode().host)),dS=(a,b)=>{if(!a)return null;let c=a.closest(b);return c||dS(a.getRootNode().host,b)};function dT(a=document){var b;let c=null==a?void 0:a.activeElement;return c?null!=(b=dT(c.shadowRoot))?b:c:null}function dU(a){var b;let c=null==(b=null==a?void 0:a.getRootNode)?void 0:b.call(a);return c instanceof ShadowRoot||c instanceof Document?c:null}function dV(a,{depth:b=3,checkOpacity:c=!0,checkVisibilityCSS:d=!0}={}){if(a.checkVisibility)return a.checkVisibility({checkOpacity:c,checkVisibilityCSS:d});let e=a;for(;e&&b>0;){let a=getComputedStyle(e);if(c&&"0"===a.opacity||d&&"hidden"===a.visibility||"none"===a.display)return!1;e=e.parentElement,b--}return!0}function dW(a,b){let c=function(a,b){var c,d;let e;for(e of null!=(c=a.querySelectorAll("style:not([media])"))?c:[]){let a;try{a=null==(d=e.sheet)?void 0:d.cssRules}catch{continue}for(let c of null!=a?a:[])if(b(c.selectorText))return c}}(a,a=>a===b);return c||dX(a,b)}function dX(a,b){var c,d;let e=null!=(c=a.querySelectorAll("style:not([media])"))?c:[],f=null==e?void 0:e[e.length-1];return(null==f?void 0:f.sheet)?(null==f||f.sheet.insertRule(`${b}{}`,f.sheet.cssRules.length),null==(d=f.sheet.cssRules)?void 0:d[f.sheet.cssRules.length-1]):(console.warn("Media Chrome: No style sheet found on style tag of",a),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}})}function dY(a,b,c=0/0){let d=a.getAttribute(b);return null!=d?+d:c}function dZ(a,b,c){let d=+c;if(null==c||Number.isNaN(d)){a.hasAttribute(b)&&a.removeAttribute(b);return}dY(a,b,void 0)!==d&&a.setAttribute(b,`${d}`)}function d$(a,b){return a.hasAttribute(b)}function d_(a,b,c){if(null==c){a.hasAttribute(b)&&a.removeAttribute(b);return}d$(a,b)!=c&&a.toggleAttribute(b,c)}function d0(a,b,c=null){var d;return null!=(d=a.getAttribute(b))?d:c}function d1(a,b,c){if(null==c){a.hasAttribute(b)&&a.removeAttribute(b);return}let d=`${c}`;d0(a,b,void 0)!==d&&a.setAttribute(b,d)}var d2=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},d3=(a,b,c)=>(d2(a,b,"read from private field"),c?c.call(a):b.get(a)),d4=(a,b,c,d)=>(d2(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),d5=class extends dF.HTMLElement{constructor(){super();var a=e;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[c7.MEDIA_CONTROLLER,da.MEDIA_PAUSED]}attributeChangedCallback(a,b,c){var d,f,g,h,i;a===c7.MEDIA_CONTROLLER&&(b&&(null==(f=null==(d=d3(this,e))?void 0:d.unassociateElement)||f.call(d,this),d4(this,e,null)),c&&this.isConnected&&(d4(this,e,null==(g=this.getRootNode())?void 0:g.getElementById(c)),null==(i=null==(h=d3(this,e))?void 0:h.associateElement)||i.call(h,this)))}connectedCallback(){var a,b,c,d,f,g;let h;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),d4(this,e,(f=this,(h=f.getAttribute(c7.MEDIA_CONTROLLER))?null==(g=f.getRootNode())?void 0:g.getElementById(h):dS(f,"media-controller"))),this.getAttribute(c7.MEDIA_CONTROLLER)&&(null==(b=null==(a=d3(this,e))?void 0:a.associateElement)||b.call(a,this)),null==(c=d3(this,e))||c.addEventListener("pointerdown",this),null==(d=d3(this,e))||d.addEventListener("click",this)}disconnectedCallback(){var a,b,c,d;this.getAttribute(c7.MEDIA_CONTROLLER)&&(null==(b=null==(a=d3(this,e))?void 0:a.unassociateElement)||b.call(a,this)),null==(c=d3(this,e))||c.removeEventListener("pointerdown",this),null==(d=d3(this,e))||d.removeEventListener("click",this),d4(this,e,null)}handleEvent(a){var b;let c=null==(b=a.composedPath())?void 0:b[0];if(["video","media-controller"].includes(null==c?void 0:c.localName)){if("pointerdown"===a.type)this._pointerType=a.pointerType;else if("click"===a.type){let{clientX:b,clientY:c}=a,{left:d,top:e,width:f,height:g}=this.getBoundingClientRect(),h=b-d,i=c-e;if(h<0||i<0||h>f||i>g||0===f&&0===g)return;let{pointerType:j=this._pointerType}=a;if(this._pointerType=void 0,"touch"===j)return void this.handleTap(a);if("mouse"===j)return void this.handleMouseClick(a)}}}get mediaPaused(){return d$(this,da.MEDIA_PAUSED)}set mediaPaused(a){d_(this,da.MEDIA_PAUSED,a)}handleTap(a){}handleMouseClick(a){let b=this.mediaPaused?c6.MEDIA_PLAY_REQUEST:c6.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new dF.CustomEvent(b,{composed:!0,bubbles:!0}))}};e=new WeakMap,d5.shadowRootOptions={mode:"open"},d5.getTemplateHTML=function(a){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `},dF.customElements.get("media-gesture-receiver")||dF.customElements.define("media-gesture-receiver",d5);var d6=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},d7=(a,b,c)=>(d6(a,b,"read from private field"),c?c.call(a):b.get(a)),d8=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},d9=(a,b,c,d)=>(d6(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),ea=(a,b,c)=>(d6(a,b,"access private method"),c),eb="audio",ec="autohide",ed="breakpoints",ee="gesturesdisabled",ef="keyboardcontrol",eg="noautohide",eh="userinactive",ei="autohideovercontrols",ej=Object.values(da);function ek(a,b){var c,d,e;if(!a.isConnected)return;let f=Object.fromEntries((null!=(c=a.getAttribute(ed))?c:"sm:384 md:576 lg:768 xl:960").split(/\s+/).map(a=>a.split(":"))),g=(d=f,e=b,Object.keys(d).filter(a=>e>=parseInt(d[a]))),h=!1;if(Object.keys(f).forEach(b=>{if(g.includes(b)){a.hasAttribute(`breakpoint${b}`)||(a.setAttribute(`breakpoint${b}`,""),h=!0);return}a.hasAttribute(`breakpoint${b}`)&&(a.removeAttribute(`breakpoint${b}`),h=!0)}),h){let b=new CustomEvent(db.BREAKPOINTS_CHANGE,{detail:g});a.dispatchEvent(b)}a.breakpointsComputed||(a.breakpointsComputed=!0,a.dispatchEvent(new CustomEvent(db.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}var el=class extends dF.HTMLElement{constructor(){if(super(),d8(this,k),d8(this,o),d8(this,q),d8(this,s),d8(this,u),d8(this,w),d8(this,f,0),d8(this,g,null),d8(this,h,null),d8(this,i,void 0),this.breakpointsComputed=!1,d8(this,j,new MutationObserver(ea(this,k,l).bind(this))),d8(this,m,!1),d8(this,n,a=>{d7(this,m)||(setTimeout(()=>{ek(a.target,a.contentRect.width),d9(this,m,!1)},0),d9(this,m,!0))}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes),b=this.constructor.getTemplateHTML(a);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(b):this.shadowRoot.innerHTML=b}let a=this.querySelector(":scope > slot[slot=media]");a&&a.addEventListener("slotchange",()=>{if(!a.assignedElements({flatten:!0}).length){d7(this,g)&&this.mediaUnsetCallback(d7(this,g));return}this.handleMediaUpdated(this.media)})}static get observedAttributes(){return[ec,ee].concat(ej).filter(a=>![da.MEDIA_RENDITION_LIST,da.MEDIA_AUDIO_TRACK_LIST,da.MEDIA_CHAPTERS_CUES,da.MEDIA_WIDTH,da.MEDIA_HEIGHT,da.MEDIA_ERROR,da.MEDIA_ERROR_MESSAGE].includes(a))}attributeChangedCallback(a,b,c){a.toLowerCase()==ec&&(this.autohide=c)}get media(){let a=this.querySelector(":scope > [slot=media]");return(null==a?void 0:a.nodeName)=="SLOT"&&(a=a.assignedElements({flatten:!0})[0]),a}async handleMediaUpdated(a){a&&(d9(this,g,a),a.localName.includes("-")&&await dF.customElements.whenDefined(a.localName),this.mediaSetCallback(a))}connectedCallback(){var a;d7(this,j).observe(this,{childList:!0,subtree:!0}),dK(this,d7(this,n));let b=null!=this.getAttribute(eb)?dx("audio player"):dx("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",b),this.handleMediaUpdated(this.media),this.setAttribute(eh,""),ek(this,this.getBoundingClientRect().width),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),null==(a=dF.window)||a.addEventListener("mouseup",this)}disconnectedCallback(){var a;d7(this,j).disconnect(),dL(this,d7(this,n)),this.media&&this.mediaUnsetCallback(this.media),null==(a=dF.window)||a.removeEventListener("mouseup",this)}mediaSetCallback(a){}mediaUnsetCallback(a){d9(this,g,null)}handleEvent(a){switch(a.type){case"pointerdown":d9(this,f,a.timeStamp);break;case"pointermove":ea(this,o,p).call(this,a);break;case"pointerup":ea(this,q,r).call(this,a);break;case"mouseleave":ea(this,s,t).call(this);break;case"mouseup":this.removeAttribute(ef);break;case"keyup":ea(this,w,x).call(this),this.setAttribute(ef,"")}}set autohide(a){let b=Number(a);d9(this,i,isNaN(b)?0:b)}get autohide(){return(void 0===d7(this,i)?2:d7(this,i)).toString()}get breakpoints(){return d0(this,ed)}set breakpoints(a){d1(this,ed,a)}get audio(){return d$(this,eb)}set audio(a){d_(this,eb,a)}get gesturesDisabled(){return d$(this,ee)}set gesturesDisabled(a){d_(this,ee,a)}get keyboardControl(){return d$(this,ef)}set keyboardControl(a){d_(this,ef,a)}get noAutohide(){return d$(this,eg)}set noAutohide(a){d_(this,eg,a)}get autohideOverControls(){return d$(this,ei)}set autohideOverControls(a){d_(this,ei,a)}get userInteractive(){return d$(this,eh)}set userInteractive(a){d_(this,eh,a)}};f=new WeakMap,g=new WeakMap,h=new WeakMap,i=new WeakMap,j=new WeakMap,k=new WeakSet,l=function(a){let b=this.media;for(let c of a)if("childList"===c.type){for(let a of c.removedNodes){if("media"!=a.slot||c.target!=this)continue;let d=c.previousSibling&&c.previousSibling.previousElementSibling;if(d&&b){let b="media"!==d.slot;for(;null!==(d=d.previousSibling);)"media"==d.slot&&(b=!1);b&&this.mediaUnsetCallback(a)}else this.mediaUnsetCallback(a)}if(b)for(let a of c.addedNodes)a===b&&this.handleMediaUpdated(b)}},m=new WeakMap,n=new WeakMap,o=new WeakSet,p=function(a){if("mouse"!==a.pointerType&&a.timeStamp-d7(this,f)<250)return;ea(this,u,v).call(this),clearTimeout(d7(this,h));let b=this.hasAttribute(ei);([this,this.media].includes(a.target)||b)&&ea(this,w,x).call(this)},q=new WeakSet,r=function(a){if("touch"===a.pointerType){let b=!this.hasAttribute(eh);[this,this.media].includes(a.target)&&b?ea(this,s,t).call(this):ea(this,w,x).call(this)}else a.composedPath().some(a=>["media-play-button","media-fullscreen-button"].includes(null==a?void 0:a.localName))&&ea(this,w,x).call(this)},s=new WeakSet,t=function(){if(0>d7(this,i)||this.hasAttribute(eh))return;this.setAttribute(eh,"");let a=new dF.CustomEvent(db.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(a)},u=new WeakSet,v=function(){if(!this.hasAttribute(eh))return;this.removeAttribute(eh);let a=new dF.CustomEvent(db.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(a)},w=new WeakSet,x=function(){ea(this,u,v).call(this),clearTimeout(d7(this,h));let a=parseInt(this.autohide);a<0||d9(this,h,setTimeout(()=>{ea(this,s,t).call(this)},1e3*a))},el.shadowRootOptions={mode:"open"},el.getTemplateHTML=function(a){return`
    <style>
      
      :host([${da.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
      }

      :host(:not([${eb}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${eb}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${eb}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${eb}])[${ee}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${eb}])[${ee}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${eb}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${eb}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${eb}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${eb}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${eg}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${eh}]:not([${da.MEDIA_PAUSED}]):not([${da.MEDIA_IS_AIRPLAYING}]):not([${da.MEDIA_IS_CASTING}]):not([${eb}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${eg}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${eh}]:not([${eg}]):not([${da.MEDIA_PAUSED}]):not([${da.MEDIA_IS_CASTING}]):not([${eb}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${eh}][${ei}]:not([${eg}]):not([${da.MEDIA_PAUSED}]):not([${da.MEDIA_IS_CASTING}]):not([${eb}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      :host(:not([${eb}])[${da.MEDIA_HAS_PLAYED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${d5.shadowRootOptions.mode}">
          ${d5.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},dF.customElements.get("media-container")||dF.customElements.define("media-container",el);var em=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},en=(a,b,c)=>(em(a,b,"read from private field"),c?c.call(a):b.get(a)),eo=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},ep=(a,b,c,d)=>(em(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),eq=class{constructor(a,b,{defaultValue:c}={defaultValue:void 0}){eo(this,C),eo(this,y,void 0),eo(this,z,void 0),eo(this,A,void 0),eo(this,B,new Set),ep(this,y,a),ep(this,z,b),ep(this,A,new Set(c))}[Symbol.iterator](){return en(this,C,D).values()}get length(){return en(this,C,D).size}get value(){var a;return null!=(a=[...en(this,C,D)].join(" "))?a:""}set value(a){var b;a!==this.value&&(ep(this,B,new Set),this.add(...null!=(b=null==a?void 0:a.split(" "))?b:[]))}toString(){return this.value}item(a){return[...en(this,C,D)][a]}values(){return en(this,C,D).values()}forEach(a,b){en(this,C,D).forEach(a,b)}add(...a){var b,c;a.forEach(a=>en(this,B).add(a)),(""!==this.value||(null==(b=en(this,y))?void 0:b.hasAttribute(`${en(this,z)}`)))&&(null==(c=en(this,y))||c.setAttribute(`${en(this,z)}`,`${this.value}`))}remove(...a){var b;a.forEach(a=>en(this,B).delete(a)),null==(b=en(this,y))||b.setAttribute(`${en(this,z)}`,`${this.value}`)}contains(a){return en(this,C,D).has(a)}toggle(a,b){if(void 0!==b)if(b)return this.add(a),!0;else return this.remove(a),!1;return this.contains(a)?(this.remove(a),!1):(this.add(a),!0)}replace(a,b){return this.remove(a),this.add(b),a===b}};y=new WeakMap,z=new WeakMap,A=new WeakMap,B=new WeakMap,C=new WeakSet,D=function(){return en(this,B).size?en(this,B):en(this,A)};var er=(a="")=>{let[b,c,d]=a.split(":");return{kind:"cc"===b?de:dd,language:c,label:d?decodeURIComponent(d):void 0}},es=(a="",b={})=>((a="")=>a.split(/\s+/))(a).map(a=>{let c=er(a);return{...b,...c}}),et=a=>a?Array.isArray(a)?a.map(a=>"string"==typeof a?er(a):a):"string"==typeof a?es(a):[a]:[],eu=({kind:a,label:b,language:c}={kind:"subtitles"})=>b?`${"captions"===a?"cc":"sb"}:${c}:${encodeURIComponent(b)}`:c,ev=(a=[])=>Array.prototype.map.call(a,eu).join(" "),ew=a=>{let b=Object.entries(a).map(([a,b])=>c=>c[a]===b);return a=>b.every(b=>b(a))},ex=(a,b=[],c=[])=>{let d=et(c).map(ew);Array.from(b).filter(a=>d.some(b=>b(a))).forEach(b=>{b.mode=a})},ey=(a,b=()=>!0)=>{if(!(null==a?void 0:a.textTracks))return[];let c="function"==typeof b?b:ew(b);return Array.from(a.textTracks).filter(c)},ez=a=>{var b;return!!(null==(b=a.mediaSubtitlesShowing)?void 0:b.length)||a.hasAttribute(da.MEDIA_SUBTITLES_SHOWING)},eA="exitFullscreen"in dG?"exitFullscreen":"webkitExitFullscreen"in dG?"webkitExitFullscreen":"webkitCancelFullScreen"in dG?"webkitCancelFullScreen":void 0,eB="fullscreenElement"in dG?"fullscreenElement":"webkitFullscreenElement"in dG?"webkitFullscreenElement":void 0,eC="fullscreenEnabled"in dG?"fullscreenEnabled":"webkitFullscreenEnabled"in dG?"webkitFullscreenEnabled":void 0,eD=()=>{var a;return E||(E=null==(a=null==dG?void 0:dG.createElement)?void 0:a.call(dG,"video"))},eE=/.*Version\/.*Safari\/.*/.test(dF.navigator.userAgent),eF=(a=eD())=>(!dF.matchMedia("(display-mode: standalone)").matches||!eE)&&"function"==typeof(null==a?void 0:a.requestPictureInPicture),eG=(a=eD())=>(a=>{let{documentElement:b,media:c}=a;return!!(null==b?void 0:b[eC])||c&&"webkitSupportsFullscreen"in c})({documentElement:dG,media:a}),eH=eG(),eI=eF(),eJ=!!dF.WebKitPlaybackTargetAvailabilityEvent,eK=!!dF.chrome,eL=a=>ey(a.media,a=>[dd,de].includes(a.kind)).sort((a,b)=>a.kind>=b.kind?1:-1),eM=a=>ey(a.media,a=>a.mode===dg&&[dd,de].includes(a.kind)),eN=(a,b)=>{let c=eL(a),d=eM(a),e=!!d.length;if(c.length){if(!1===b||e&&!0!==b)ex(df,c,d);else if(!0===b||!e&&!1!==b){let b=c[0],{options:e}=a;if(!(null==e?void 0:e.noSubtitlesLangPref)){let a=globalThis.localStorage.getItem("media-chrome-pref-subtitles-lang"),d=a?[a,...globalThis.navigator.languages]:globalThis.navigator.languages,e=c.filter(a=>d.some(b=>a.language.toLowerCase().startsWith(b.split("-")[0]))).sort((a,b)=>d.findIndex(b=>a.language.toLowerCase().startsWith(b.split("-")[0]))-d.findIndex(a=>b.language.toLowerCase().startsWith(a.split("-")[0])));e[0]&&(b=e[0])}let{language:f,label:g,kind:h}=b;ex(df,c,d),ex(dg,c,[{language:f,label:g,kind:h}])}}},eO=(a,b)=>a===b||null!=a&&null!=b&&typeof a==typeof b&&(!!("number"==typeof a&&Number.isNaN(a)&&Number.isNaN(b))||"object"==typeof a&&(Array.isArray(a)?eP(a,b):Object.entries(a).every(([a,c])=>a in b&&eO(c,b[a])))),eP=(a,b)=>{let c=Array.isArray(a),d=Array.isArray(b);return c===d&&(!c&&!d||a.length===b.length&&a.every((a,c)=>eO(a,b[c])))},eQ=Object.values(dj),eR=(async(a=eD())=>{let b,c;if(!a)return!1;let d=a.volume;a.volume=d/2+.1;let e=new AbortController,f=await Promise.race([(b=a,c=e.signal,new Promise(a=>{b.addEventListener("volumechange",()=>a(!0),{signal:c})})),(async(a,b)=>{for(let c=0;c<10;c++){if(a.volume===b)return!1;await dr(10)}return a.volume!==b})(a,d)]);return e.abort(),f})().then(a=>F=a),eS=new dF.DOMParser,eT={mediaError:{get(a,b){let{media:c}=a;if((null==b?void 0:b.type)!=="playing")return null==c?void 0:c.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(a,b){var c;let{media:d}=a;if((null==b?void 0:b.type)!=="playing")return null==(c=null==d?void 0:d.error)?void 0:c.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(a,b){var c,d;let{media:e}=a;if((null==b?void 0:b.type)!=="playing")return null!=(d=null==(c=null==e?void 0:e.error)?void 0:c.message)?d:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.videoWidth)?b:0},mediaEvents:["resize"]},mediaHeight:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.videoHeight)?b:0},mediaEvents:["resize"]},mediaPaused:{get(a){var b;let{media:c}=a;return null==(b=null==c?void 0:c.paused)||b},set(a,b){var c;let{media:d}=b;d&&(a?d.pause():null==(c=d.play())||c.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(a,b){let{media:c}=a;return!!c&&(b?"playing"===b.type:!c.paused)},mediaEvents:["playing","emptied"]},mediaEnded:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.ended)&&b},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.playbackRate)?b:1},set(a,b){let{media:c}=b;!c||Number.isFinite(+a)&&(c.playbackRate=+a)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.muted)&&b},set(a,b){let{media:c}=b;if(c){try{dF.localStorage.setItem("media-chrome-pref-muted",a?"true":"false")}catch(a){console.debug("Error setting muted pref",a)}c.muted=a}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(a,b)=>{let{options:{noMutedPref:c}}=b,{media:d}=b;if(d&&!d.muted&&!c)try{let c="true"===dF.localStorage.getItem("media-chrome-pref-muted");eT.mediaMuted.set(c,b),a(c)}catch(a){console.debug("Error getting muted pref",a)}}]},mediaVolume:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.volume)?b:1},set(a,b){let{media:c}=b;if(c){try{null==a?dF.localStorage.removeItem("media-chrome-pref-volume"):dF.localStorage.setItem("media-chrome-pref-volume",a.toString())}catch(a){console.debug("Error setting volume pref",a)}Number.isFinite(+a)&&(c.volume=+a)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(a,b)=>{let{options:{noVolumePref:c}}=b;if(!c)try{let{media:c}=b;if(!c)return;let d=dF.localStorage.getItem("media-chrome-pref-volume");if(null==d)return;eT.mediaVolume.set(+d,b),a(+d)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(a){let{media:b}=a;return void 0===(null==b?void 0:b.volume)?"high":b.muted||0===b.volume?"off":b.volume<.5?"low":b.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.currentTime)?b:0},set(a,b){let{media:c}=b;c&&dp(a)&&(c.currentTime=a)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(a){let{media:b,options:{defaultDuration:c}={}}=a;return c&&(!b||!b.duration||Number.isNaN(b.duration)||!Number.isFinite(b.duration))?c:Number.isFinite(null==b?void 0:b.duration)?b.duration:0/0},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(a){let{media:b}=a;return(null==b?void 0:b.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(a){var b;let{media:c}=a;if(!(null==(b=null==c?void 0:c.seekable)?void 0:b.length))return;let d=c.seekable.start(0),e=c.seekable.end(c.seekable.length-1);if(d||e)return[Number(d.toFixed(3)),Number(e.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(a){var b;let{media:c}=a,d=null!=(b=null==c?void 0:c.buffered)?b:[];return Array.from(d).map((a,b)=>[Number(d.start(b).toFixed(3)),Number(d.end(b).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(a){let{media:b,options:{defaultStreamType:c}={}}=a,d=[dj.LIVE,dj.ON_DEMAND].includes(c)?c:void 0;if(!b)return d;let{streamType:e}=b;if(eQ.includes(e))return e===dj.UNKNOWN?d:e;let f=b.duration;return 1/0===f?dj.LIVE:Number.isFinite(f)?dj.ON_DEMAND:d},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(a){let{media:b}=a;if(!b)return 0/0;let{targetLiveWindow:c}=b,d=eT.mediaStreamType.get(a);return(null==c||Number.isNaN(c))&&d===dj.LIVE?0:c},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(a){let{media:b,options:{liveEdgeOffset:c=10}={}}=a;if(!b)return!1;if("number"==typeof b.liveEdgeStart)return!Number.isNaN(b.liveEdgeStart)&&b.currentTime>=b.liveEdgeStart;if(eT.mediaStreamType.get(a)!==dj.LIVE)return!1;let d=b.seekable;if(!d)return!0;if(!d.length)return!1;let e=d.end(d.length-1)-c;return b.currentTime>=e},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get:a=>eL(a).map(({kind:a,label:b,language:c})=>({kind:a,label:b,language:c})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get:a=>eM(a).map(({kind:a,label:b,language:c})=>({kind:a,label:b,language:c})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(a,b)=>{var c,d;let{media:e,options:f}=b;if(!e)return;let g=a=>{var c;f.defaultSubtitles&&(a&&![de,dd].includes(null==(c=null==a?void 0:a.track)?void 0:c.kind)||eN(b,!0))};return e.addEventListener("loadstart",g),null==(c=e.textTracks)||c.addEventListener("addtrack",g),null==(d=e.textTracks)||d.addEventListener("removetrack",g),()=>{var a,b;e.removeEventListener("loadstart",g),null==(a=e.textTracks)||a.removeEventListener("addtrack",g),null==(b=e.textTracks)||b.removeEventListener("removetrack",g)}}]},mediaChaptersCues:{get(a){var b;let{media:c}=a;if(!c)return[];let[d]=ey(c,{kind:"chapters"});return Array.from(null!=(b=null==d?void 0:d.cues)?b:[]).map(({text:a,startTime:b,endTime:c})=>({text:a&&eS.parseFromString(a,"text/html").body.textContent||a,startTime:b,endTime:c}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(a,b)=>{var c;let{media:d}=b;if(!d)return;let e=d.querySelector('track[kind="chapters"][default][src]'),f=null==(c=d.shadowRoot)?void 0:c.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return null==e||e.addEventListener("load",a),null==f||f.addEventListener("load",a),()=>{null==e||e.removeEventListener("load",a),null==f||f.removeEventListener("load",a)}}]},mediaIsPip:{get(a){var b,c;let{media:d,documentElement:e}=a;if(!d||!e||!e.pictureInPictureElement)return!1;if(e.pictureInPictureElement===d)return!0;if(e.pictureInPictureElement instanceof HTMLMediaElement)return!!(null==(b=d.localName)?void 0:b.includes("-"))&&dR(d,e.pictureInPictureElement);if(e.pictureInPictureElement.localName.includes("-")){let a=e.pictureInPictureElement.shadowRoot;for(;null==a?void 0:a.pictureInPictureElement;){if(a.pictureInPictureElement===d)return!0;a=null==(c=a.pictureInPictureElement)?void 0:c.shadowRoot}}return!1},set(a,b){let{media:c}=b;if(c)if(a){if(!dG.pictureInPictureEnabled)return void console.warn("MediaChrome: Picture-in-picture is not enabled");if(!c.requestPictureInPicture)return void console.warn("MediaChrome: The current media does not support picture-in-picture");let a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};c.requestPictureInPicture().catch(b=>{if(11===b.code){if(!c.src)return void console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");if(0===c.readyState&&"none"===c.preload){let b=()=>{c.removeEventListener("loadedmetadata",d),c.preload="none"},d=()=>{c.requestPictureInPicture().catch(a),b()};c.addEventListener("loadedmetadata",d),c.preload="metadata",setTimeout(()=>{0===c.readyState&&a(),b()},1e3)}else throw b}else throw b})}else dG.pictureInPictureElement&&dG.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(a){var b;let{media:c}=a;return[...null!=(b=null==c?void 0:c.videoRenditions)?b:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(a){var b,c,d;let{media:e}=a;return null==(d=null==(c=null==e?void 0:e.videoRenditions)?void 0:c[null==(b=e.videoRenditions)?void 0:b.selectedIndex])?void 0:d.id},set(a,b){let{media:c}=b;if(!(null==c?void 0:c.videoRenditions))return void console.warn("MediaController: Rendition selection not supported by this media.");let d=Array.prototype.findIndex.call(c.videoRenditions,b=>b.id==a);c.videoRenditions.selectedIndex!=d&&(c.videoRenditions.selectedIndex=d)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(a){var b;let{media:c}=a;return[...null!=(b=null==c?void 0:c.audioTracks)?b:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(a){var b,c;let{media:d}=a;return null==(c=[...null!=(b=null==d?void 0:d.audioTracks)?b:[]].find(a=>a.enabled))?void 0:c.id},set(a,b){let{media:c}=b;if(!(null==c?void 0:c.audioTracks))return void console.warn("MediaChrome: Audio track selection not supported by this media.");for(let b of c.audioTracks)b.enabled=a==b.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get:a=>(a=>{var b;let{media:c,documentElement:d,fullscreenElement:e=c}=a;if(!c||!d)return!1;let f=(a=>{let{documentElement:b,media:c}=a,d=null==b?void 0:b[eB];return!d&&"webkitDisplayingFullscreen"in c&&"webkitPresentationMode"in c&&c.webkitDisplayingFullscreen&&"fullscreen"===c.webkitPresentationMode?c:d})(a);if(!f)return!1;if(f===e||f===c)return!0;if(f.localName.includes("-")){let a=f.shadowRoot;if(!(eB in a))return dR(f,e);for(;null==a?void 0:a[eB];){if(a[eB]===e)return!0;a=null==(b=a[eB])?void 0:b.shadowRoot}}return!1})(a),set(a,b){a?(a=>{var b;let{media:c,fullscreenElement:d}=a;try{let a=d&&"requestFullscreen"in d?"requestFullscreen":d&&"webkitRequestFullScreen"in d?"webkitRequestFullScreen":void 0;if(a){let c=null==(b=d[a])?void 0:b.call(d);if(c instanceof Promise)return c.catch(()=>{})}else(null==c?void 0:c.webkitEnterFullscreen)?c.webkitEnterFullscreen():(null==c?void 0:c.requestFullscreen)&&c.requestFullscreen()}catch(a){console.error(a)}})(b):(a=>{var b;let{documentElement:c}=a;if(eA){let a=null==(b=null==c?void 0:c[eA])?void 0:b.call(c);if(a instanceof Promise)return a.catch(()=>{})}})(b)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(a){var b;let{media:c}=a;return!!(null==c?void 0:c.remote)&&(null==(b=c.remote)?void 0:b.state)!=="disconnected"&&!!c.remote.state},set(a,b){var c,d;let{media:e}=b;if(e&&(!a||(null==(c=e.remote)?void 0:c.state)==="disconnected")&&(a||(null==(d=e.remote)?void 0:d.state)==="connected")){if("function"!=typeof e.remote.prompt)return void console.warn("MediaChrome: Casting is not supported in this environment");e.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get:()=>!1,set(a,b){let{media:c}=b;if(c){if(!(c.webkitShowPlaybackTargetPicker&&dF.WebKitPlaybackTargetAvailabilityEvent))return void console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");c.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(a){let{media:b}=a;if(!eH||!eG(b))return di}},mediaPipUnavailable:{get(a){let{media:b}=a;if(!eI||!eF(b))return di}},mediaVolumeUnavailable:{get(a){let{media:b}=a;if(!1===F||(null==b?void 0:b.volume)==void 0)return di},stateOwnersUpdateHandlers:[a=>{null==F&&eR.then(b=>a(b?void 0:di))}]},mediaCastUnavailable:{get(a,{availability:b="not-available"}={}){var c;let{media:d}=a;return eK&&(null==(c=null==d?void 0:d.remote)?void 0:c.state)?null!=b&&"available"!==b?dh:void 0:di},stateOwnersUpdateHandlers:[(a,b)=>{var c;let{media:d}=b;if(d)return d.disableRemotePlayback||d.hasAttribute("disableremoteplayback")||null==(c=null==d?void 0:d.remote)||c.watchAvailability(b=>{a({availability:b?"available":"not-available"})}).catch(b=>{"NotSupportedError"===b.name?a({availability:null}):a({availability:"not-available"})}),()=>{var a;null==(a=null==d?void 0:d.remote)||a.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get:(a,b)=>eJ?(null==b?void 0:b.availability)==="not-available"?dh:void 0:di,mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(a,b)=>{var c;let{media:d}=b;if(d)return d.disableRemotePlayback||d.hasAttribute("disableremoteplayback")||null==(c=null==d?void 0:d.remote)||c.watchAvailability(b=>{a({availability:b?"available":"not-available"})}).catch(b=>{"NotSupportedError"===b.name?a({availability:null}):a({availability:"not-available"})}),()=>{var a;null==(a=null==d?void 0:d.remote)||a.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(a){var b;let{media:c}=a;return(null==c?void 0:c.videoRenditions)?(null==(b=c.videoRenditions)?void 0:b.length)?void 0:dh:di},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(a){var b,c;let{media:d}=a;return(null==d?void 0:d.audioTracks)?(null!=(c=null==(b=d.audioTracks)?void 0:b.length)?c:0)<=1?dh:void 0:di},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]}},eU={[c6.MEDIA_PREVIEW_REQUEST](a,b,{detail:c}){var d,e,f;let g,h,{media:i}=b,j=null!=c?c:void 0;if(i&&null!=j){let[a]=ey(i,{kind:"metadata",label:"thumbnails"}),b=Array.prototype.find.call(null!=(d=null==a?void 0:a.cues)?d:[],(a,b,c)=>0===b?a.endTime>j:b===c.length-1?a.startTime<=j:a.startTime<=j&&a.endTime>j);if(b){let a=/'^(?:[a-z]+:)?\/\//i.test(b.text)||null==(e=null==i?void 0:i.querySelector('track[label="thumbnails"]'))?void 0:e.src,c=new URL(b.text,a);h=new URLSearchParams(c.hash).get("#xywh").split(",").map(a=>+a),g=c.href}}let k=a.mediaDuration.get(b),l=null==(f=a.mediaChaptersCues.get(b).find((a,b,c)=>b===c.length-1&&k===a.endTime?a.startTime<=j&&a.endTime>=j:a.startTime<=j&&a.endTime>j))?void 0:f.text;return null!=c&&null==l&&(l=""),{mediaPreviewTime:j,mediaPreviewImage:g,mediaPreviewCoords:h,mediaPreviewChapter:l}},[c6.MEDIA_PAUSE_REQUEST](a,b){a.mediaPaused.set(!0,b)},[c6.MEDIA_PLAY_REQUEST](a,b){var c,d,e,f;let g=a.mediaStreamType.get(b)===dj.LIVE,h=!(null==(c=b.options)?void 0:c.noAutoSeekToLive),i=a.mediaTargetLiveWindow.get(b)>0;if(g&&h&&!i){let c=null==(d=a.mediaSeekable.get(b))?void 0:d[1];if(c){let d=null!=(f=null==(e=b.options)?void 0:e.seekToLiveOffset)?f:0;a.mediaCurrentTime.set(c-d,b)}}a.mediaPaused.set(!1,b)},[c6.MEDIA_PLAYBACK_RATE_REQUEST](a,b,{detail:c}){a.mediaPlaybackRate.set(c,b)},[c6.MEDIA_MUTE_REQUEST](a,b){a.mediaMuted.set(!0,b)},[c6.MEDIA_UNMUTE_REQUEST](a,b){a.mediaVolume.get(b)||a.mediaVolume.set(.25,b),a.mediaMuted.set(!1,b)},[c6.MEDIA_VOLUME_REQUEST](a,b,{detail:c}){c&&a.mediaMuted.get(b)&&a.mediaMuted.set(!1,b),a.mediaVolume.set(c,b)},[c6.MEDIA_SEEK_REQUEST](a,b,{detail:c}){a.mediaCurrentTime.set(c,b)},[c6.MEDIA_SEEK_TO_LIVE_REQUEST](a,b){var c,d,e;let f=null==(c=a.mediaSeekable.get(b))?void 0:c[1];if(Number.isNaN(Number(f)))return;let g=null!=(e=null==(d=b.options)?void 0:d.seekToLiveOffset)?e:0;a.mediaCurrentTime.set(f-g,b)},[c6.MEDIA_SHOW_SUBTITLES_REQUEST](a,b,{detail:c}){var d;let{options:e}=b,f=eL(b),g=et(c),h=null==(d=g[0])?void 0:d.language;h&&!e.noSubtitlesLangPref&&dF.localStorage.setItem("media-chrome-pref-subtitles-lang",h),ex(dg,f,g)},[c6.MEDIA_DISABLE_SUBTITLES_REQUEST](a,b,{detail:c}){ex(df,eL(b),null!=c?c:[])},[c6.MEDIA_TOGGLE_SUBTITLES_REQUEST](a,b,{detail:c}){eN(b,c)},[c6.MEDIA_RENDITION_REQUEST](a,b,{detail:c}){a.mediaRenditionSelected.set(c,b)},[c6.MEDIA_AUDIO_TRACK_REQUEST](a,b,{detail:c}){a.mediaAudioTrackEnabled.set(c,b)},[c6.MEDIA_ENTER_PIP_REQUEST](a,b){a.mediaIsFullscreen.get(b)&&a.mediaIsFullscreen.set(!1,b),a.mediaIsPip.set(!0,b)},[c6.MEDIA_EXIT_PIP_REQUEST](a,b){a.mediaIsPip.set(!1,b)},[c6.MEDIA_ENTER_FULLSCREEN_REQUEST](a,b){a.mediaIsPip.get(b)&&a.mediaIsPip.set(!1,b),a.mediaIsFullscreen.set(!0,b)},[c6.MEDIA_EXIT_FULLSCREEN_REQUEST](a,b){a.mediaIsFullscreen.set(!1,b)},[c6.MEDIA_ENTER_CAST_REQUEST](a,b){a.mediaIsFullscreen.get(b)&&a.mediaIsFullscreen.set(!1,b),a.mediaIsCasting.set(!0,b)},[c6.MEDIA_EXIT_CAST_REQUEST](a,b){a.mediaIsCasting.set(!1,b)},[c6.MEDIA_AIRPLAY_REQUEST](a,b){a.mediaIsAirplaying.set(!0,b)}},eV=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},eW=(a,b,c)=>(eV(a,b,"read from private field"),c?c.call(a):b.get(a)),eX=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},eY=(a,b,c,d)=>(eV(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),eZ=(a,b,c)=>(eV(a,b,"access private method"),c),e$=["ArrowLeft","ArrowRight","Enter"," ","f","m","k","c"],e_="defaultsubtitles",e0="defaultstreamtype",e1="defaultduration",e2="fullscreenelement",e3="hotkeys",e4="keysused",e5="liveedgeoffset",e6="seektoliveoffset",e7="noautoseektolive",e8="nohotkeys",e9="novolumepref",fa="nosubtitleslangpref",fb="nodefaultstore",fc="keyboardforwardseekoffset",fd="keyboardbackwardseekoffset",fe="lang",ff=class extends el{constructor(){super(),eX(this,M),eX(this,O),eX(this,Q),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,eX(this,G,new eq(this,e3)),eX(this,H,void 0),eX(this,I,void 0),eX(this,J,void 0),eX(this,K,void 0),eX(this,L,a=>{var b;null==(b=eW(this,I))||b.dispatch(a)}),this.associateElement(this);let a={};eY(this,J,b=>{Object.entries(b).forEach(([b,c])=>{if(b in a&&a[b]===c)return;this.propagateMediaState(b,c);let d=b.toLowerCase(),e=new dF.CustomEvent(dc[d],{composed:!0,detail:c});this.dispatchEvent(e)}),a=b}),this.enableHotkeys()}static get observedAttributes(){return super.observedAttributes.concat(e8,e3,e0,e_,e1,fe)}get mediaStore(){return eW(this,I)}set mediaStore(a){var b,c;(eW(this,I)&&(null==(b=eW(this,K))||b.call(this),eY(this,K,void 0)),eY(this,I,a),eW(this,I)||this.hasAttribute(fb))?eY(this,K,null==(c=eW(this,I))?void 0:c.subscribe(eW(this,J))):eZ(this,M,N).call(this)}get fullscreenElement(){var a;return null!=(a=eW(this,H))?a:this}set fullscreenElement(a){var b;this.hasAttribute(e2)&&this.removeAttribute(e2),eY(this,H,a),null==(b=eW(this,I))||b.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return d$(this,e_)}set defaultSubtitles(a){d_(this,e_,a)}get defaultStreamType(){return d0(this,e0)}set defaultStreamType(a){d1(this,e0,a)}get defaultDuration(){return dY(this,e1)}set defaultDuration(a){dZ(this,e1,a)}get noHotkeys(){return d$(this,e8)}set noHotkeys(a){d_(this,e8,a)}get keysUsed(){return d0(this,e4)}set keysUsed(a){d1(this,e4,a)}get liveEdgeOffset(){return dY(this,e5)}set liveEdgeOffset(a){dZ(this,e5,a)}get noAutoSeekToLive(){return d$(this,e7)}set noAutoSeekToLive(a){d_(this,e7,a)}get noVolumePref(){return d$(this,e9)}set noVolumePref(a){d_(this,e9,a)}get noSubtitlesLangPref(){return d$(this,fa)}set noSubtitlesLangPref(a){d_(this,fa,a)}get noDefaultStore(){return d$(this,fb)}set noDefaultStore(a){d_(this,fb,a)}attributeChangedCallback(a,b,c){var d,e,f,g,h,i,j,k;if(super.attributeChangedCallback(a,b,c),a===e8)c!==b&&""===c?(this.hasAttribute(e3)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):c!==b&&null===c&&this.enableHotkeys();else if(a===e3)eW(this,G).value=c;else if(a===e_&&c!==b)null==(d=eW(this,I))||d.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(e_)}});else if(a===e0)null==(f=eW(this,I))||f.dispatch({type:"optionschangerequest",detail:{defaultStreamType:null!=(e=this.getAttribute(e0))?e:void 0}});else if(a===e5)null==(g=eW(this,I))||g.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(e5)?+this.getAttribute(e5):void 0,seekToLiveOffset:this.hasAttribute(e6)?void 0:+this.getAttribute(e5)}});else if(a===e6)null==(h=eW(this,I))||h.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(e6)?+this.getAttribute(e6):void 0}});else if(a===e7)null==(i=eW(this,I))||i.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(e7)}});else if(a===e2){let a=c?null==(j=this.getRootNode())?void 0:j.getElementById(c):void 0;eY(this,H,a),null==(k=eW(this,I))||k.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else a===fe&&c!==b&&(dw=c)}connectedCallback(){var a,b;eW(this,I)||this.hasAttribute(fb)||eZ(this,M,N).call(this),null==(a=eW(this,I))||a.dispatch({type:"documentelementchangerequest",detail:dG}),super.connectedCallback(),eW(this,I)&&!eW(this,K)&&eY(this,K,null==(b=eW(this,I))?void 0:b.subscribe(eW(this,J))),this.enableHotkeys()}disconnectedCallback(){var a,b,c,d;null==(a=super.disconnectedCallback)||a.call(this),eW(this,I)&&(null==(b=eW(this,I))||b.dispatch({type:"documentelementchangerequest",detail:void 0}),null==(c=eW(this,I))||c.dispatch({type:c6.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})),eW(this,K)&&(null==(d=eW(this,K))||d.call(this),eY(this,K,void 0))}mediaSetCallback(a){var b;super.mediaSetCallback(a),null==(b=eW(this,I))||b.dispatch({type:"mediaelementchangerequest",detail:a}),a.hasAttribute("tabindex")||(a.tabIndex=-1)}mediaUnsetCallback(a){var b;super.mediaUnsetCallback(a),null==(b=eW(this,I))||b.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(a,b){fn(this.mediaStateReceivers,a,b)}associateElement(a){if(!a)return;let{associatedElementSubscriptions:b}=this;if(b.has(a))return;let c=fo(a,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(c6).forEach(b=>{a.addEventListener(b,eW(this,L))}),b.set(a,c)}unassociateElement(a){if(!a)return;let{associatedElementSubscriptions:b}=this;b.has(a)&&(b.get(a)(),b.delete(a),Object.values(c6).forEach(b=>{a.removeEventListener(b,eW(this,L))}))}registerMediaStateReceiver(a){if(!a)return;let b=this.mediaStateReceivers;!(b.indexOf(a)>-1)&&(b.push(a),eW(this,I)&&Object.entries(eW(this,I).getState()).forEach(([b,c])=>{fn([a],b,c)}))}unregisterMediaStateReceiver(a){let b=this.mediaStateReceivers,c=b.indexOf(a);c<0||b.splice(c,1)}enableHotkeys(){this.addEventListener("keydown",eZ(this,Q,R))}disableHotkeys(){this.removeEventListener("keydown",eZ(this,Q,R)),this.removeEventListener("keyup",eZ(this,O,P))}get hotkeys(){return d0(this,e3)}set hotkeys(a){d1(this,e3,a)}keyboardShortcutHandler(a){var b,c,d,e,f;let g,h,i,j=a.target;if(!((null!=(d=null!=(c=null==(b=j.getAttribute(e4))?void 0:b.split(" "))?c:null==j?void 0:j.keysUsed)?d:[]).map(a=>"Space"===a?" ":a).filter(Boolean).includes(a.key)||eW(this,G).contains(`no${a.key.toLowerCase()}`))&&!(" "===a.key&&eW(this,G).contains("nospace")))switch(a.key){case" ":case"k":g=eW(this,I).getState().mediaPaused?c6.MEDIA_PLAY_REQUEST:c6.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new dF.CustomEvent(g,{composed:!0,bubbles:!0}));break;case"m":g="off"===this.mediaStore.getState().mediaVolumeLevel?c6.MEDIA_UNMUTE_REQUEST:c6.MEDIA_MUTE_REQUEST,this.dispatchEvent(new dF.CustomEvent(g,{composed:!0,bubbles:!0}));break;case"f":g=this.mediaStore.getState().mediaIsFullscreen?c6.MEDIA_EXIT_FULLSCREEN_REQUEST:c6.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new dF.CustomEvent(g,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new dF.CustomEvent(c6.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":{let a=this.hasAttribute(fd)?+this.getAttribute(fd):10;h=Math.max((null!=(e=this.mediaStore.getState().mediaCurrentTime)?e:0)-a,0),i=new dF.CustomEvent(c6.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(i);break}case"ArrowRight":{let a=this.hasAttribute(fc)?+this.getAttribute(fc):10;h=Math.max((null!=(f=this.mediaStore.getState().mediaCurrentTime)?f:0)+a,0),i=new dF.CustomEvent(c6.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(i)}}}};G=new WeakMap,H=new WeakMap,I=new WeakMap,J=new WeakMap,K=new WeakMap,L=new WeakMap,M=new WeakSet,N=function(){var a;this.mediaStore=(({media:a,fullscreenElement:b,documentElement:c,stateMediator:d=eT,requestMap:e=eU,options:f={},monitorStateOwnersOnlyWithSubscriptions:g=!0})=>{let h,i=[],j={options:{...f}},k=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),l=a=>{void 0==a||eO(a,k)||(k=Object.freeze({...k,...a}),i.forEach(a=>a(k)))},m=()=>{l(Object.entries(d).reduce((a,[b,{get:c}])=>(a[b]=c(j),a),{}))},n={},o=async(a,b)=>{var c,e,f,k,o,p,q,r,s,t,u,v,w,x,y,z;let A=!!h;if(h={...j,...null!=h?h:{},...a},A)return;await (async(...a)=>{await Promise.all(a.filter(a=>a).map(async a=>{if(!("localName"in a&&a instanceof dF.HTMLElement))return;let b=a.localName;if(!b.includes("-"))return;let c=dF.customElements.get(b);c&&a instanceof c||(await dF.customElements.whenDefined(b),dF.customElements.upgrade(a))}))})(...Object.values(a));let B=i.length>0&&0===b&&g,C=j.media!==h.media,D=(null==(c=j.media)?void 0:c.textTracks)!==(null==(e=h.media)?void 0:e.textTracks),E=(null==(f=j.media)?void 0:f.videoRenditions)!==(null==(k=h.media)?void 0:k.videoRenditions),F=(null==(o=j.media)?void 0:o.audioTracks)!==(null==(p=h.media)?void 0:p.audioTracks),G=(null==(q=j.media)?void 0:q.remote)!==(null==(r=h.media)?void 0:r.remote),H=j.documentElement!==h.documentElement,I=!!j.media&&(C||B),J=!!(null==(s=j.media)?void 0:s.textTracks)&&(D||B),K=!!(null==(t=j.media)?void 0:t.videoRenditions)&&(E||B),L=!!(null==(u=j.media)?void 0:u.audioTracks)&&(F||B),M=!!(null==(v=j.media)?void 0:v.remote)&&(G||B),N=!!j.documentElement&&(H||B),O=I||J||K||L||M||N,P=0===i.length&&1===b&&g,Q=!!h.media&&(C||P),R=!!(null==(w=h.media)?void 0:w.textTracks)&&(D||P),S=!!(null==(x=h.media)?void 0:x.videoRenditions)&&(E||P),T=!!(null==(y=h.media)?void 0:y.audioTracks)&&(F||P),U=!!(null==(z=h.media)?void 0:z.remote)&&(G||P),V=!!h.documentElement&&(H||P),W=Q||R||S||T||U||V;if(!(O||W)){Object.entries(h).forEach(([a,b])=>{j[a]=b}),m(),h=void 0;return}Object.entries(d).forEach(([a,{get:b,mediaEvents:c=[],textTracksEvents:d=[],videoRenditionsEvents:e=[],audioTracksEvents:f=[],remoteEvents:g=[],rootEvents:i=[],stateOwnersUpdateHandlers:k=[]}])=>{let m;n[a]||(n[a]={});let o=c=>{l({[a]:b(j,c)})};m=n[a].mediaEvents,c.forEach(b=>{m&&I&&(j.media.removeEventListener(b,m),n[a].mediaEvents=void 0),Q&&(h.media.addEventListener(b,o),n[a].mediaEvents=o)}),m=n[a].textTracksEvents,d.forEach(b=>{var c,d;m&&J&&(null==(c=j.media.textTracks)||c.removeEventListener(b,m),n[a].textTracksEvents=void 0),R&&(null==(d=h.media.textTracks)||d.addEventListener(b,o),n[a].textTracksEvents=o)}),m=n[a].videoRenditionsEvents,e.forEach(b=>{var c,d;m&&K&&(null==(c=j.media.videoRenditions)||c.removeEventListener(b,m),n[a].videoRenditionsEvents=void 0),S&&(null==(d=h.media.videoRenditions)||d.addEventListener(b,o),n[a].videoRenditionsEvents=o)}),m=n[a].audioTracksEvents,f.forEach(b=>{var c,d;m&&L&&(null==(c=j.media.audioTracks)||c.removeEventListener(b,m),n[a].audioTracksEvents=void 0),T&&(null==(d=h.media.audioTracks)||d.addEventListener(b,o),n[a].audioTracksEvents=o)}),m=n[a].remoteEvents,g.forEach(b=>{var c,d;m&&M&&(null==(c=j.media.remote)||c.removeEventListener(b,m),n[a].remoteEvents=void 0),U&&(null==(d=h.media.remote)||d.addEventListener(b,o),n[a].remoteEvents=o)}),m=n[a].rootEvents,i.forEach(b=>{m&&N&&(j.documentElement.removeEventListener(b,m),n[a].rootEvents=void 0),V&&(h.documentElement.addEventListener(b,o),n[a].rootEvents=o)});let p=n[a].stateOwnersUpdateHandlers;k.forEach(b=>{p&&O&&p(),W&&(n[a].stateOwnersUpdateHandlers=b(o,h))})}),Object.entries(h).forEach(([a,b])=>{j[a]=b}),m(),h=void 0};return o({media:a,fullscreenElement:b,documentElement:c,options:f}),{dispatch(a){let{type:b,detail:c}=a;e[b]&&null==k.mediaErrorCode?l(e[b](d,j,a)):"mediaelementchangerequest"===b?o({media:c}):"fullscreenelementchangerequest"===b?o({fullscreenElement:c}):"documentelementchangerequest"===b?o({documentElement:c}):"optionschangerequest"===b&&Object.entries(null!=c?c:{}).forEach(([a,b])=>{j.options[a]=b})},getState:()=>k,subscribe:a=>(o({},i.length+1),i.push(a),a(k),()=>{let b=i.indexOf(a);b>=0&&(o({},i.length-1),i.splice(b,1))})}})({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(e_),defaultDuration:this.hasAttribute(e1)?+this.getAttribute(e1):void 0,defaultStreamType:null!=(a=this.getAttribute(e0))?a:void 0,liveEdgeOffset:this.hasAttribute(e5)?+this.getAttribute(e5):void 0,seekToLiveOffset:this.hasAttribute(e6)?+this.getAttribute(e6):this.hasAttribute(e5)?+this.getAttribute(e5):void 0,noAutoSeekToLive:this.hasAttribute(e7),noVolumePref:this.hasAttribute(e9),noSubtitlesLangPref:this.hasAttribute(fa)}})},O=new WeakSet,P=function(a){let{key:b}=a;e$.includes(b)?this.keyboardShortcutHandler(a):this.removeEventListener("keyup",eZ(this,O,P))},Q=new WeakSet,R=function(a){let{metaKey:b,altKey:c,key:d}=a;b||c||!e$.includes(d)?this.removeEventListener("keyup",eZ(this,O,P)):([" ","ArrowLeft","ArrowRight"].includes(d)&&!(eW(this,G).contains(`no${d.toLowerCase()}`)||" "===d&&eW(this,G).contains("nospace"))&&a.preventDefault(),this.addEventListener("keyup",eZ(this,O,P),{once:!0}))};var fg=Object.values(da),fh=Object.values(c8),fi=a=>{var b,c,d,e;let{observedAttributes:f}=a.constructor;!f&&(null==(b=a.nodeName)?void 0:b.includes("-"))&&(dF.customElements.upgrade(a),{observedAttributes:f}=a.constructor);let g=null==(e=null==(d=null==(c=null==a?void 0:a.getAttribute)?void 0:c.call(a,c7.MEDIA_CHROME_ATTRIBUTES))?void 0:d.split)?void 0:e.call(d,/\s+/);return Array.isArray(f||g)?(f||g).filter(a=>fg.includes(a)):[]},fj=a=>{var b,c;return(null==(b=a.nodeName)?void 0:b.includes("-"))&&dF.customElements.get(null==(c=a.nodeName)?void 0:c.toLowerCase())&&!(a instanceof dF.customElements.get(a.nodeName.toLowerCase()))&&dF.customElements.upgrade(a),fh.some(b=>b in a)||!!fi(a).length},fk=a=>{var b;return null==(b=null==a?void 0:a.join)?void 0:b.call(a,":")},fl={[da.MEDIA_SUBTITLES_LIST]:ev,[da.MEDIA_SUBTITLES_SHOWING]:ev,[da.MEDIA_SEEKABLE]:fk,[da.MEDIA_BUFFERED]:a=>null==a?void 0:a.map(fk).join(" "),[da.MEDIA_PREVIEW_COORDS]:a=>null==a?void 0:a.join(" "),[da.MEDIA_RENDITION_LIST]:function(a){return null==a?void 0:a.map(dk).join(" ")},[da.MEDIA_AUDIO_TRACK_LIST]:function(a){return null==a?void 0:a.map(dm).join(" ")}},fm=(a,b)=>{var c;if(null==(c=a.closest)?void 0:c.call(a,'*[slot="media"]'))return;let d=(a,b)=>{var c,d;fj(a)&&b(a);let{children:e=[]}=null!=a?a:{},f=null!=(d=null==(c=null==a?void 0:a.shadowRoot)?void 0:c.children)?d:[];[...e,...f].forEach(a=>fm(a,b))},e=null==a?void 0:a.nodeName.toLowerCase();e.includes("-")&&!fj(a)?dF.customElements.whenDefined(e).then(()=>{d(a,b)}):d(a,b)},fn=(a,b,c)=>{a.forEach(a=>{if(b in a){a[b]=c;return}let d=fi(a),e=b.toLowerCase();d.includes(e)&&(async(a,b,c)=>{var d,e;if(a.isConnected||await dr(0),"boolean"==typeof c||null==c)return d_(a,b,c);if("number"==typeof c)return dZ(a,b,c);if("string"==typeof c)return d1(a,b,c);if(Array.isArray(c)&&!c.length)return a.removeAttribute(b);let f=null!=(e=null==(d=fl[b])?void 0:d.call(fl,c))?e:c;return a.setAttribute(b,f)})(a,e,c)})},fo=(a,b,c)=>{fm(a,b);let d=a=>{var c;b(null!=(c=null==a?void 0:a.composedPath()[0])?c:a.target)},e=a=>{var b;c(null!=(b=null==a?void 0:a.composedPath()[0])?b:a.target)};a.addEventListener(c6.REGISTER_MEDIA_STATE_RECEIVER,d),a.addEventListener(c6.UNREGISTER_MEDIA_STATE_RECEIVER,e);let f=[],g=a=>{let d=a.target;"media"!==d.name&&(f.forEach(a=>fm(a,c)),(f=[...d.assignedElements({flatten:!0})]).forEach(a=>fm(a,b)))};a.addEventListener("slotchange",g);let h=new MutationObserver(a=>{a.forEach(a=>{let{addedNodes:d=[],removedNodes:e=[],type:f,target:g,attributeName:h}=a;"childList"===f?(Array.prototype.forEach.call(d,a=>fm(a,b)),Array.prototype.forEach.call(e,a=>fm(a,c))):"attributes"===f&&h===c7.MEDIA_CHROME_ATTRIBUTES&&(fj(g)?b(g):c(g))})});return h.observe(a,{childList:!0,attributes:!0,subtree:!0}),()=>{fm(a,c),a.removeEventListener("slotchange",g),h.disconnect(),a.removeEventListener(c6.REGISTER_MEDIA_STATE_RECEIVER,d),a.removeEventListener(c6.UNREGISTER_MEDIA_STATE_RECEIVER,e)}};dF.customElements.get("media-controller")||dF.customElements.define("media-controller",ff);var fp="placement",fq="bounds",fr=class extends dF.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var a;if(!dV(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let b=this.placement;if("left"===b||"right"===b)return void this.style.removeProperty("--media-tooltip-offset-x");let c=getComputedStyle(this),d=null!=(a=dS(this,"#"+this.bounds))?a:dN(this);if(!d)return;let{x:e,width:f}=d.getBoundingClientRect(),{x:g,width:h}=this.getBoundingClientRect(),i=c.getPropertyValue("--media-tooltip-offset-x"),j=i?parseFloat(i.replace("px","")):0,k=c.getPropertyValue("--media-tooltip-container-margin"),l=k?parseFloat(k.replace("px","")):0,m=g-e+j-l,n=g+h-(e+f)+j+l;m<0?this.style.setProperty("--media-tooltip-offset-x",`${m}px`):n>0?this.style.setProperty("--media-tooltip-offset-x",`${n}px`):this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let a=this.placement;delete this.placement,this.placement=a}}static get observedAttributes(){return[fp,fq]}get placement(){return d0(this,fp)}set placement(a){d1(this,fp,a)}get bounds(){return d0(this,fq)}set bounds(a){d1(this,fq,a)}};fr.shadowRootOptions={mode:"open"},fr.getTemplateHTML=function(a){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},dF.customElements.get("media-tooltip")||dF.customElements.define("media-tooltip",fr);var fs=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},ft=(a,b,c)=>(fs(a,b,"read from private field"),c?c.call(a):b.get(a)),fu=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},fv=(a,b,c,d)=>(fs(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),fw="tooltipplacement",fx="disabled",fy="notooltip",fz=class extends dF.HTMLElement{constructor(){if(super(),fu(this,X),fu(this,S,void 0),this.preventClick=!1,this.tooltipEl=null,fu(this,T,a=>{this.preventClick||this.handleClick(a),setTimeout(ft(this,U),0)}),fu(this,U,()=>{var a,b;null==(b=null==(a=this.tooltipEl)?void 0:a.updateXOffset)||b.call(a)}),fu(this,V,a=>{let{key:b}=a;this.keysUsed.includes(b)?this.preventClick||this.handleClick(a):this.removeEventListener("keyup",ft(this,V))}),fu(this,W,a=>{let{metaKey:b,altKey:c,key:d}=a;b||c||!this.keysUsed.includes(d)?this.removeEventListener("keyup",ft(this,V)):this.addEventListener("keyup",ft(this,V),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes),b=this.constructor.getTemplateHTML(a);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(b):this.shadowRoot.innerHTML=b}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",fw,c7.MEDIA_CONTROLLER]}enable(){this.addEventListener("click",ft(this,T)),this.addEventListener("keydown",ft(this,W)),this.tabIndex=0}disable(){this.removeEventListener("click",ft(this,T)),this.removeEventListener("keydown",ft(this,W)),this.removeEventListener("keyup",ft(this,V)),this.tabIndex=-1}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===c7.MEDIA_CONTROLLER?(b&&(null==(e=null==(d=ft(this,S))?void 0:d.unassociateElement)||e.call(d,this),fv(this,S,null)),c&&this.isConnected&&(fv(this,S,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=ft(this,S))?void 0:g.associateElement)||h.call(g,this))):"disabled"===a&&c!==b?null==c?this.enable():this.disable():a===fw&&this.tooltipEl&&c!==b&&(this.tooltipEl.placement=c),ft(this,U).call(this)}connectedCallback(){var a,b,c;let{style:d}=dW(this.shadowRoot,":host");d.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let e=this.getAttribute(c7.MEDIA_CONTROLLER);e&&(fv(this,S,null==(a=this.getRootNode())?void 0:a.getElementById(e)),null==(c=null==(b=ft(this,S))?void 0:b.associateElement)||c.call(b,this)),dF.customElements.whenDefined("media-tooltip").then(()=>{var a,b;return(a=X,b=Y,fs(this,a,"access private method"),b).call(this)})}disconnectedCallback(){var a,b;this.disable(),null==(b=null==(a=ft(this,S))?void 0:a.unassociateElement)||b.call(a,this),fv(this,S,null),this.removeEventListener("mouseenter",ft(this,U)),this.removeEventListener("focus",ft(this,U)),this.removeEventListener("click",ft(this,T))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return d0(this,fw)}set tooltipPlacement(a){d1(this,fw,a)}get mediaController(){return d0(this,c7.MEDIA_CONTROLLER)}set mediaController(a){d1(this,c7.MEDIA_CONTROLLER,a)}get disabled(){return d$(this,fx)}set disabled(a){d_(this,fx,a)}get noTooltip(){return d$(this,fy)}set noTooltip(a){d_(this,fy,a)}handleClick(a){}};S=new WeakMap,T=new WeakMap,U=new WeakMap,V=new WeakMap,W=new WeakMap,X=new WeakSet,Y=function(){this.addEventListener("mouseenter",ft(this,U)),this.addEventListener("focus",ft(this,U)),this.addEventListener("click",ft(this,T));let a=this.tooltipPlacement;a&&this.tooltipEl&&(this.tooltipEl.placement=a)},fz.shadowRootOptions={mode:"open"},fz.getTemplateHTML=function(a,b={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: inset 0 0 0 2px rgb(27 127 204 / .9);
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(a,b)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${fr.shadowRootOptions.mode}">
          ${fr.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(a)}
        </slot>
      </media-tooltip>
    </slot>
  `},fz.getSlotTemplateHTML=function(a,b){return`
    <slot></slot>
  `},fz.getTooltipContentHTML=function(){return""},dF.customElements.get("media-chrome-button")||dF.customElements.define("media-chrome-button",fz);var fA=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,fB=a=>{let b=a.mediaIsAirplaying?dx("stop airplay"):dx("start airplay");a.setAttribute("aria-label",b)},fC=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_IS_AIRPLAYING,da.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),fB(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_IS_AIRPLAYING&&fB(this)}get mediaIsAirplaying(){return d$(this,da.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(a){d_(this,da.MEDIA_IS_AIRPLAYING,a)}get mediaAirplayUnavailable(){return d0(this,da.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(a){d1(this,da.MEDIA_AIRPLAY_UNAVAILABLE,a)}handleClick(){let a=new dF.CustomEvent(c6.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(a)}};fC.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${da.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${da.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${da.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${da.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${fA}</slot>
      <slot name="exit">${fA}</slot>
    </slot>
  `},fC.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${dx("start airplay")}</slot>
    <slot name="tooltip-exit">${dx("stop airplay")}</slot>
  `},dF.customElements.get("media-airplay-button")||dF.customElements.define("media-airplay-button",fC);var fD=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,fE=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,fF=a=>{a.setAttribute("aria-checked",ez(a).toString())},fG=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_SUBTITLES_LIST,da.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",dx("closed captions")),fF(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_SUBTITLES_SHOWING&&fF(this)}get mediaSubtitlesList(){return fH(this,da.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(a){fI(this,da.MEDIA_SUBTITLES_LIST,a)}get mediaSubtitlesShowing(){return fH(this,da.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(a){fI(this,da.MEDIA_SUBTITLES_SHOWING,a)}handleClick(){this.dispatchEvent(new dF.CustomEvent(c6.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};fG.getSlotTemplateHTML=function(a){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${fD}</slot>
      <slot name="off">${fE}</slot>
    </slot>
  `},fG.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${dx("Enable captions")}</slot>
    <slot name="tooltip-disable">${dx("Disable captions")}</slot>
  `};var fH=(a,b)=>{let c=a.getAttribute(b);return c?es(c):[]},fI=(a,b,c)=>{if(!(null==c?void 0:c.length))return void a.removeAttribute(b);let d=ev(c);a.getAttribute(b)!==d&&a.setAttribute(b,d)};dF.customElements.get("media-captions-button")||dF.customElements.define("media-captions-button",fG);var fJ=a=>{let b=a.mediaIsCasting?dx("stop casting"):dx("start casting");a.setAttribute("aria-label",b)},fK=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_IS_CASTING,da.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),fJ(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_IS_CASTING&&fJ(this)}get mediaIsCasting(){return d$(this,da.MEDIA_IS_CASTING)}set mediaIsCasting(a){d_(this,da.MEDIA_IS_CASTING,a)}get mediaCastUnavailable(){return d0(this,da.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(a){d1(this,da.MEDIA_CAST_UNAVAILABLE,a)}handleClick(){let a=this.mediaIsCasting?c6.MEDIA_EXIT_CAST_REQUEST:c6.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new dF.CustomEvent(a,{composed:!0,bubbles:!0}))}};fK.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${da.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${da.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${da.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${da.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
      <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
    </slot>
  `},fK.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${dx("Start casting")}</slot>
    <slot name="tooltip-exit">${dx("Stop casting")}</slot>
  `},dF.customElements.get("media-cast-button")||dF.customElements.define("media-cast-button",fK);var fL=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},fM=(a,b,c)=>(fL(a,b,"read from private field"),c?c.call(a):b.get(a)),fN=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},fO=(a,b,c,d)=>(fL(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),fP=(a,b,c)=>(fL(a,b,"access private method"),c),fQ="open",fR=class extends dF.HTMLElement{constructor(){super(),fN(this,aa),fN(this,ac),fN(this,ae),fN(this,ag),fN(this,ai),fN(this,ak),fN(this,Z,!1),fN(this,$,null),fN(this,_,null),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}static get observedAttributes(){return[fQ,"anchor"]}get open(){return d$(this,fQ)}set open(a){d_(this,fQ,a)}handleEvent(a){switch(a.type){case"invoke":fP(this,ag,ah).call(this,a);break;case"focusout":fP(this,ai,aj).call(this,a);break;case"keydown":fP(this,ak,al).call(this,a)}}connectedCallback(){fP(this,aa,ab).call(this),this.role||(this.role="dialog")}attributeChangedCallback(a,b,c){fP(this,aa,ab).call(this),a===fQ&&c!==b&&(this.open?fP(this,ac,ad).call(this):fP(this,ae,af).call(this))}focus(){fO(this,$,dT());let a=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),b=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(a||b)return;let c=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==c||c.focus()}get keysUsed(){return["Escape","Tab"]}};Z=new WeakMap,$=new WeakMap,_=new WeakMap,aa=new WeakSet,ab=function(){if(!fM(this,Z)&&(fO(this,Z,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a),queueMicrotask(()=>{let{style:a}=dW(this.shadowRoot,":host");a.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}},ac=new WeakSet,ad=function(){var a;null==(a=fM(this,_))||a.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},ae=new WeakSet,af=function(){var a;null==(a=fM(this,_))||a.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},ag=new WeakSet,ah=function(a){fO(this,_,a.relatedTarget),dR(this,a.relatedTarget)||(this.open=!this.open)},ai=new WeakSet,aj=function(a){var b;!dR(this,a.relatedTarget)&&(null==(b=fM(this,$))||b.focus(),fM(this,_)&&fM(this,_)!==a.relatedTarget&&this.open&&(this.open=!1))},ak=new WeakSet,al=function(a){var b,c,d,e,f;let{key:g,ctrlKey:h,altKey:i,metaKey:j}=a;h||i||j||this.keysUsed.includes(g)&&(a.preventDefault(),a.stopPropagation(),"Tab"===g?(a.shiftKey?null==(c=null==(b=this.previousElementSibling)?void 0:b.focus)||c.call(b):null==(e=null==(d=this.nextElementSibling)?void 0:d.focus)||e.call(d),this.blur()):"Escape"===g&&(null==(f=fM(this,$))||f.focus(),this.open=!1))},fR.shadowRootOptions={mode:"open"},fR.getTemplateHTML=function(a){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(a)}
  `},fR.getSlotTemplateHTML=function(a){return`
    <slot id="content"></slot>
  `},dF.customElements.get("media-chrome-dialog")||dF.customElements.define("media-chrome-dialog",fR);var fS=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},fT=(a,b,c)=>(fS(a,b,"read from private field"),c?c.call(a):b.get(a)),fU=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},fV=(a,b,c,d)=>(fS(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),fW=(a,b,c)=>(fS(a,b,"access private method"),c),fX=class extends dF.HTMLElement{constructor(){if(super(),fU(this,av),fU(this,ax),fU(this,az),fU(this,aB),fU(this,aD),fU(this,aF),fU(this,aH),fU(this,aJ),fU(this,am,void 0),fU(this,an,void 0),fU(this,ao,void 0),fU(this,ap,void 0),fU(this,aq,{}),fU(this,ar,[]),fU(this,as,()=>{if(this.range.matches(":focus-visible")){let{style:a}=dW(this.shadowRoot,":host");a.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),fU(this,at,()=>{let{style:a}=dW(this.shadowRoot,":host");a.removeProperty("--_focus-visible-box-shadow")}),fU(this,au,()=>{let a=this.shadowRoot.querySelector("#segments-clipping");a&&a.parentNode.append(a)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes),b=this.constructor.getTemplateHTML(a);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(b):this.shadowRoot.innerHTML=b}this.container=this.shadowRoot.querySelector("#container"),fV(this,ao,this.shadowRoot.querySelector("#startpoint")),fV(this,ap,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",c7.MEDIA_CONTROLLER]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===c7.MEDIA_CONTROLLER?(b&&(null==(e=null==(d=fT(this,am))?void 0:d.unassociateElement)||e.call(d,this),fV(this,am,null)),c&&this.isConnected&&(fV(this,am,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=fT(this,am))?void 0:g.associateElement)||h.call(g,this))):("disabled"===a||"aria-disabled"===a&&b!==c)&&(null==c?(this.range.removeAttribute(a),fW(this,ax,ay).call(this)):(this.range.setAttribute(a,c),fW(this,az,aA).call(this)))}connectedCallback(){var a,b,c;let{style:d}=dW(this.shadowRoot,":host");d.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),fT(this,aq).pointer=dW(this.shadowRoot,"#pointer"),fT(this,aq).progress=dW(this.shadowRoot,"#progress"),fT(this,aq).thumb=dW(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),fT(this,aq).activeSegment=dW(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let e=this.getAttribute(c7.MEDIA_CONTROLLER);e&&(fV(this,am,null==(a=this.getRootNode())?void 0:a.getElementById(e)),null==(c=null==(b=fT(this,am))?void 0:b.associateElement)||c.call(b,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",fT(this,as)),this.shadowRoot.addEventListener("focusout",fT(this,at)),fW(this,ax,ay).call(this),dK(this.container,fT(this,au))}disconnectedCallback(){var a,b;fW(this,az,aA).call(this),null==(b=null==(a=fT(this,am))?void 0:a.unassociateElement)||b.call(a,this),fV(this,am,null),this.shadowRoot.removeEventListener("focusin",fT(this,as)),this.shadowRoot.removeEventListener("focusout",fT(this,at)),dL(this.container,fT(this,au))}updatePointerBar(a){var b;null==(b=fT(this,aq).pointer)||b.style.setProperty("width",`${100*this.getPointerRatio(a)}%`)}updateBar(){var a,b;let c=100*this.range.valueAsNumber;null==(a=fT(this,aq).progress)||a.style.setProperty("width",`${c}%`),null==(b=fT(this,aq).thumb)||b.style.setProperty("left",`${c}%`)}updateSegments(a){let b=this.shadowRoot.querySelector("#segments-clipping");if(b.textContent="",this.container.classList.toggle("segments",!!(null==a?void 0:a.length)),!(null==a?void 0:a.length))return;let c=[...new Set([+this.range.min,...a.flatMap(a=>[a.start,a.end]),+this.range.max])];fV(this,ar,[...c]);let d=c.pop();for(let[a,e]of c.entries()){let[f,g]=[0===a,a===c.length-1],h=f?"calc(var(--segments-gap) / -1)":`${100*e}%`,i=g?d:c[a+1],j=`calc(${(i-e)*100}%${f||g?"":" - var(--segments-gap)"})`,k=dG.createElementNS("http://www.w3.org/2000/svg","rect"),l=dW(this.shadowRoot,`#segments-clipping rect:nth-child(${a+1})`);l.style.setProperty("x",h),l.style.setProperty("width",j),b.append(k)}}getPointerRatio(a){var b,c,d,e;let f,g,h;return b=a.clientX,c=a.clientY,d=fT(this,ao).getBoundingClientRect(),f=(e=fT(this,ap).getBoundingClientRect()).x-d.x,0==(h=f*f+(g=e.y-d.y)*g)?0:Math.max(0,Math.min(1,((b-d.x)*f+(c-d.y)*g)/h))}get dragging(){return this.hasAttribute("dragging")}handleEvent(a){switch(a.type){case"pointermove":fW(this,aJ,aK).call(this,a);break;case"input":this.updateBar();break;case"pointerenter":fW(this,aD,aE).call(this,a);break;case"pointerdown":fW(this,aB,aC).call(this,a);break;case"pointerup":fW(this,aF,aG).call(this);break;case"pointerleave":fW(this,aH,aI).call(this)}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}};am=new WeakMap,an=new WeakMap,ao=new WeakMap,ap=new WeakMap,aq=new WeakMap,ar=new WeakMap,as=new WeakMap,at=new WeakMap,au=new WeakMap,av=new WeakSet,aw=function(a){let b=fT(this,aq).activeSegment;if(!b)return;let c=this.getPointerRatio(a),d=fT(this,ar).findIndex((a,b,d)=>{let e=d[b+1];return null!=e&&c>=a&&c<=e}),e=`#segments-clipping rect:nth-child(${d+1})`;b.selectorText==e&&b.style.transform||(b.selectorText=e,b.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},ax=new WeakSet,ay=function(){this.hasAttribute("disabled")||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},az=new WeakSet,aA=function(){var a,b;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),null==(a=dF.window)||a.removeEventListener("pointerup",this),null==(b=dF.window)||b.removeEventListener("pointermove",this)},aB=new WeakSet,aC=function(a){var b;fV(this,an,a.composedPath().includes(this.range)),null==(b=dF.window)||b.addEventListener("pointerup",this)},aD=new WeakSet,aE=function(a){var b;"mouse"!==a.pointerType&&fW(this,aB,aC).call(this,a),this.addEventListener("pointerleave",this),null==(b=dF.window)||b.addEventListener("pointermove",this)},aF=new WeakSet,aG=function(){var a;null==(a=dF.window)||a.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},aH=new WeakSet,aI=function(){var a,b;this.removeEventListener("pointerleave",this),null==(a=dF.window)||a.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),null==(b=fT(this,aq).activeSegment)||b.style.removeProperty("transform")},aJ=new WeakSet,aK=function(a){this.toggleAttribute("dragging",1===a.buttons||"mouse"!==a.pointerType),this.updatePointerBar(a),fW(this,av,aw).call(this,a),this.dragging&&("mouse"!==a.pointerType||!fT(this,an))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(a),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))},fX.shadowRootOptions={mode:"open"},fX.getTemplateHTML=function(a){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, -7px);
        height: var(--media-time-range-hover-height, max(100% + 7px, 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, -5px);
          height: var(--media-time-range-hover-height, max(100% + 5px, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
      <input id="range" type="range" min="0" max="1" step="any" value="0">
    </div>
    <div id="rightgap"></div>
  `},dF.customElements.get("media-chrome-range")||dF.customElements.define("media-chrome-range",fX);var fY=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},fZ=(a,b,c)=>(fY(a,b,"read from private field"),c?c.call(a):b.get(a)),f$=(a,b,c,d)=>(fY(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),f_=class extends dF.HTMLElement{constructor(){super();var a=aL;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[c7.MEDIA_CONTROLLER]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===c7.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=fZ(this,aL))?void 0:d.unassociateElement)||e.call(d,this),f$(this,aL,null)),c&&this.isConnected&&(f$(this,aL,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=fZ(this,aL))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c;let d=this.getAttribute(c7.MEDIA_CONTROLLER);d&&(f$(this,aL,null==(a=this.getRootNode())?void 0:a.getElementById(d)),null==(c=null==(b=fZ(this,aL))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=fZ(this,aL))?void 0:a.unassociateElement)||b.call(a,this),f$(this,aL,null)}};aL=new WeakMap,f_.shadowRootOptions={mode:"open"},f_.getTemplateHTML=function(a){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},dF.customElements.get("media-control-bar")||dF.customElements.define("media-control-bar",f_);var f0=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},f1=(a,b,c)=>(f0(a,b,"read from private field"),c?c.call(a):b.get(a)),f2=(a,b,c,d)=>(f0(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),f3=class extends dF.HTMLElement{constructor(){super();var a=aM;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[c7.MEDIA_CONTROLLER]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===c7.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=f1(this,aM))?void 0:d.unassociateElement)||e.call(d,this),f2(this,aM,null)),c&&this.isConnected&&(f2(this,aM,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=f1(this,aM))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c;let{style:d}=dW(this.shadowRoot,":host");d.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let e=this.getAttribute(c7.MEDIA_CONTROLLER);e&&(f2(this,aM,null==(a=this.getRootNode())?void 0:a.getElementById(e)),null==(c=null==(b=f1(this,aM))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=f1(this,aM))?void 0:a.unassociateElement)||b.call(a,this),f2(this,aM,null)}};aM=new WeakMap,f3.shadowRootOptions={mode:"open"},f3.getTemplateHTML=function(a,b={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: inset 0 0 0 2px rgb(27 127 204 / .9);
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(a,b)}
  `},f3.getSlotTemplateHTML=function(a,b){return`
    <slot></slot>
  `},dF.customElements.get("media-text-display")||dF.customElements.define("media-text-display",f3);var f4=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},f5=(a,b,c)=>(f4(a,b,"read from private field"),c?c.call(a):b.get(a)),f6=class extends f3{constructor(){super();var a,b,c,d=aN;if(d.has(this))throw TypeError("Cannot add the same private member more than once");d instanceof WeakSet?d.add(this):d.set(this,void 0),b=aN,c=this.shadowRoot.querySelector("slot"),f4(this,b,"write to private field"),b.set(this,c),f5(this,aN).textContent=du(null!=(a=this.mediaDuration)?a:0)}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_DURATION]}attributeChangedCallback(a,b,c){a===da.MEDIA_DURATION&&(f5(this,aN).textContent=du(+c)),super.attributeChangedCallback(a,b,c)}get mediaDuration(){return dY(this,da.MEDIA_DURATION)}set mediaDuration(a){dZ(this,da.MEDIA_DURATION,a)}};aN=new WeakMap,f6.getSlotTemplateHTML=function(a,b){return`
    <slot>${du(b.mediaDuration)}</slot>
  `},dF.customElements.get("media-duration-display")||dF.customElements.define("media-duration-display",f6);var f7={2:dx("Network Error"),3:dx("Decode Error"),4:dx("Source Not Supported"),5:dx("Encryption Error")},f8={2:dx("A network error caused the media download to fail."),3:dx("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:dx("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:dx("The media is encrypted and there are no keys to decrypt it.")},f9=a=>{var b,c;return 1===a.code?null:{title:null!=(b=f7[a.code])?b:`Error ${a.code}`,message:null!=(c=f8[a.code])?c:a.message}},ga=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)};function gb(a){var b;let{title:c,message:d}=null!=(b=f9(a))?b:{},e="";return c&&(e+=`<slot name="error-${a.code}-title"><h3>${c}</h3></slot>`),d&&(e+=`<slot name="error-${a.code}-message"><p>${d}</p></slot>`),e}var gc=[da.MEDIA_ERROR_CODE,da.MEDIA_ERROR_MESSAGE],gd=class extends fR{constructor(){super(...arguments);var a=aO;if(a.has(this))throw TypeError("Cannot add the same private member more than once");a instanceof WeakSet?a.add(this):a.set(this,null)}static get observedAttributes(){return[...super.observedAttributes,...gc]}formatErrorMessage(a){return this.constructor.formatErrorMessage(a)}attributeChangedCallback(a,b,c){var d;if(super.attributeChangedCallback(a,b,c),!gc.includes(a))return;let e=null!=(d=this.mediaError)?d:{code:this.mediaErrorCode,message:this.mediaErrorMessage};this.open=e.code&&null!==f9(e),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(e))}get mediaError(){var a;return ga(this,a=aO,"read from private field"),a.get(this)}set mediaError(a){var b;ga(this,b=aO,"write to private field"),b.set(this,a)}get mediaErrorCode(){return dY(this,"mediaerrorcode")}set mediaErrorCode(a){dZ(this,"mediaerrorcode",a)}get mediaErrorMessage(){return d0(this,"mediaerrormessage")}set mediaErrorMessage(a){d1(this,"mediaerrormessage",a)}};aO=new WeakMap,gd.getSlotTemplateHTML=function(a){return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${a.mediaerrorcode}" id="content">
      ${gb({code:+a.mediaerrorcode,message:a.mediaerrormessage})}
    </slot>
  `},gd.formatErrorMessage=gb,dF.customElements.get("media-error-dialog")||dF.customElements.define("media-error-dialog",gd);var ge=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,gf=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,gg=a=>{let b=a.mediaIsFullscreen?dx("exit fullscreen mode"):dx("enter fullscreen mode");a.setAttribute("aria-label",b)},gh=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_IS_FULLSCREEN,da.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),gg(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_IS_FULLSCREEN&&gg(this)}get mediaFullscreenUnavailable(){return d0(this,da.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(a){d1(this,da.MEDIA_FULLSCREEN_UNAVAILABLE,a)}get mediaIsFullscreen(){return d$(this,da.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(a){d_(this,da.MEDIA_IS_FULLSCREEN,a)}handleClick(){let a=this.mediaIsFullscreen?c6.MEDIA_EXIT_FULLSCREEN_REQUEST:c6.MEDIA_ENTER_FULLSCREEN_REQUEST;this.dispatchEvent(new dF.CustomEvent(a,{composed:!0,bubbles:!0}))}};gh.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${da.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${da.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${da.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${da.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${ge}</slot>
      <slot name="exit">${gf}</slot>
    </slot>
  `},gh.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${dx("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${dx("Exit fullscreen mode")}</slot>
  `},dF.customElements.get("media-fullscreen-button")||dF.customElements.define("media-fullscreen-button",gh);var{MEDIA_TIME_IS_LIVE:gi,MEDIA_PAUSED:gj}=da,{MEDIA_SEEK_TO_LIVE_REQUEST:gk,MEDIA_PLAY_REQUEST:gl}=c6,gm=a=>{let b=a.mediaPaused||!a.mediaTimeIsLive,c=b?dx("seek to live"):dx("playing live");a.setAttribute("aria-label",c),b?a.removeAttribute("aria-disabled"):a.setAttribute("aria-disabled","true")},gn=class extends fz{static get observedAttributes(){return[...super.observedAttributes,gi,gj]}connectedCallback(){super.connectedCallback(),gm(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),gm(this)}get mediaPaused(){return d$(this,da.MEDIA_PAUSED)}set mediaPaused(a){d_(this,da.MEDIA_PAUSED,a)}get mediaTimeIsLive(){return d$(this,da.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(a){d_(this,da.MEDIA_TIME_IS_LIVE,a)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new dF.CustomEvent(gk,{composed:!0,bubbles:!0})),this.hasAttribute(gj)&&this.dispatchEvent(new dF.CustomEvent(gl,{composed:!0,bubbles:!0})))}};gn.getSlotTemplateHTML=function(a){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${gi}]:not([${gj}])) slot[name=indicator] > *,
      :host([${gi}]:not([${gj}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${gi}]:not([${gj}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator"><svg viewBox="0 0 6 12"><circle cx="3" cy="6" r="2"></circle></svg></slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${dx("live")}</slot>
  `},dF.customElements.get("media-live-button")||dF.customElements.define("media-live-button",gn);var go=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},gp=(a,b,c)=>(go(a,b,"read from private field"),c?c.call(a):b.get(a)),gq=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},gr=(a,b,c,d)=>(go(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),gs="loadingdelay",gt="noautohide",gu=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`,gv=class extends dF.HTMLElement{constructor(){if(super(),gq(this,aP,void 0),gq(this,aQ,500),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[c7.MEDIA_CONTROLLER,da.MEDIA_PAUSED,da.MEDIA_LOADING,gs]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===gs&&b!==c?this.loadingDelay=Number(c):a===c7.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=gp(this,aP))?void 0:d.unassociateElement)||e.call(d,this),gr(this,aP,null)),c&&this.isConnected&&(gr(this,aP,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=gp(this,aP))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c;let d=this.getAttribute(c7.MEDIA_CONTROLLER);d&&(gr(this,aP,null==(a=this.getRootNode())?void 0:a.getElementById(d)),null==(c=null==(b=gp(this,aP))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=gp(this,aP))?void 0:a.unassociateElement)||b.call(a,this),gr(this,aP,null)}get loadingDelay(){return gp(this,aQ)}set loadingDelay(a){gr(this,aQ,a);let{style:b}=dW(this.shadowRoot,":host");b.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${a}ms)`)}get mediaPaused(){return d$(this,da.MEDIA_PAUSED)}set mediaPaused(a){d_(this,da.MEDIA_PAUSED,a)}get mediaLoading(){return d$(this,da.MEDIA_LOADING)}set mediaLoading(a){d_(this,da.MEDIA_LOADING,a)}get mediaController(){return d0(this,c7.MEDIA_CONTROLLER)}set mediaController(a){d1(this,c7.MEDIA_CONTROLLER,a)}get noAutohide(){return d$(this,gt)}set noAutohide(a){d_(this,gt,a)}};aP=new WeakMap,aQ=new WeakMap,gv.shadowRootOptions={mode:"open"},gv.getTemplateHTML=function(a){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, 500ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${da.MEDIA_LOADING}]:not([${da.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${da.MEDIA_LOADING}]:not([${da.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${da.MEDIA_LOADING}]:not([${da.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${gu}</slot>
    <div id="status" role="status" aria-live="polite">${dx("media loading")}</div>
  `},dF.customElements.get("media-loading-indicator")||dF.customElements.define("media-loading-indicator",gv);var gw=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,gx=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,gy=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,gz=a=>{let b="off"===a.mediaVolumeLevel?dx("unmute"):dx("mute");a.setAttribute("aria-label",b)},gA=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),gz(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_VOLUME_LEVEL&&gz(this)}get mediaVolumeLevel(){return d0(this,da.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(a){d1(this,da.MEDIA_VOLUME_LEVEL,a)}handleClick(){let a="off"===this.mediaVolumeLevel?c6.MEDIA_UNMUTE_REQUEST:c6.MEDIA_MUTE_REQUEST;this.dispatchEvent(new dF.CustomEvent(a,{composed:!0,bubbles:!0}))}};gA.getSlotTemplateHTML=function(a){return`
    <style>
      :host(:not([${da.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${da.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${da.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${da.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${da.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${da.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${da.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${gw}</slot>
      <slot name="low">${gx}</slot>
      <slot name="medium">${gx}</slot>
      <slot name="high">${gy}</slot>
    </slot>
  `},gA.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${dx("Mute")}</slot>
    <slot name="tooltip-unmute">${dx("Unmute")}</slot>
  `},dF.customElements.get("media-mute-button")||dF.customElements.define("media-mute-button",gA);var gB=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,gC=a=>{let b=a.mediaIsPip?dx("exit picture in picture mode"):dx("enter picture in picture mode");a.setAttribute("aria-label",b)},gD=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_IS_PIP,da.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),gC(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_IS_PIP&&gC(this)}get mediaPipUnavailable(){return d0(this,da.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(a){d1(this,da.MEDIA_PIP_UNAVAILABLE,a)}get mediaIsPip(){return d$(this,da.MEDIA_IS_PIP)}set mediaIsPip(a){d_(this,da.MEDIA_IS_PIP,a)}handleClick(){let a=this.mediaIsPip?c6.MEDIA_EXIT_PIP_REQUEST:c6.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new dF.CustomEvent(a,{composed:!0,bubbles:!0}))}};gD.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${da.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${da.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${da.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${da.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${gB}</slot>
      <slot name="exit">${gB}</slot>
    </slot>
  `},gD.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${dx("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${dx("Exit picture in picture mode")}</slot>
  `},dF.customElements.get("media-pip-button")||dF.customElements.define("media-pip-button",gD);var gE=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot read from private field");return c?c.call(a):b.get(a)},gF="rates",gG=[1,1.2,1.5,1.7,2],gH=class extends fz{constructor(){super();var a,b=aR,c=new eq(this,gF,{defaultValue:gG});if(b.has(this))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(this):b.set(this,c),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${null!=(a=this.mediaPlaybackRate)?a:1}x`}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PLAYBACK_RATE,gF]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===gF&&(gE(this,aR).value=c),a===da.MEDIA_PLAYBACK_RATE){let a=c?+c:0/0,b=Number.isNaN(a)?1:a;this.container.innerHTML=`${b}x`,this.setAttribute("aria-label",dx("Playback rate {playbackRate}",{playbackRate:b}))}}get rates(){return gE(this,aR)}set rates(a){a?Array.isArray(a)?gE(this,aR).value=a.join(" "):"string"==typeof a&&(gE(this,aR).value=a):gE(this,aR).value=""}get mediaPlaybackRate(){return dY(this,da.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){dZ(this,da.MEDIA_PLAYBACK_RATE,a)}handleClick(){var a,b;let c=Array.from(gE(this,aR).values(),a=>+a).sort((a,b)=>a-b),d=null!=(b=null!=(a=c.find(a=>a>this.mediaPlaybackRate))?a:c[0])?b:1,e=new dF.CustomEvent(c6.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:d});this.dispatchEvent(e)}};aR=new WeakMap,gH.getSlotTemplateHTML=function(a){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${a.mediaplaybackrate||1}x</slot>
  `},gH.getTooltipContentHTML=function(){return dx("Playback rate")},dF.customElements.get("media-playback-rate-button")||dF.customElements.define("media-playback-rate-button",gH);var gI=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,gJ=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,gK=a=>{let b=a.mediaPaused?dx("play"):dx("pause");a.setAttribute("aria-label",b)},gL=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PAUSED,da.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),gK(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_PAUSED&&gK(this)}get mediaPaused(){return d$(this,da.MEDIA_PAUSED)}set mediaPaused(a){d_(this,da.MEDIA_PAUSED,a)}handleClick(){let a=this.mediaPaused?c6.MEDIA_PLAY_REQUEST:c6.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new dF.CustomEvent(a,{composed:!0,bubbles:!0}))}};gL.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${da.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${da.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${da.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${da.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${gI}</slot>
      <slot name="pause">${gJ}</slot>
    </slot>
  `},gL.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${dx("Play")}</slot>
    <slot name="tooltip-pause">${dx("Pause")}</slot>
  `},dF.customElements.get("media-play-button")||dF.customElements.define("media-play-button",gL);var gM="placeholdersrc",gN=class extends dF.HTMLElement{static get observedAttributes(){return[gM,"src"]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(a,b,c){if("src"===a&&(null==c?this.image.removeAttribute("src"):this.image.setAttribute("src",c)),a===gM)if(null==c)this.image.style.removeProperty("background-image");else{var d;d=this.image,d.style["background-image"]=`url('${c}')`}}get placeholderSrc(){return d0(this,gM)}set placeholderSrc(a){d1(this,"src",a)}get src(){return d0(this,"src")}set src(a){d1(this,"src",a)}};gN.shadowRootOptions={mode:"open"},gN.getTemplateHTML=function(a){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `},dF.customElements.get("media-poster-image")||dF.customElements.define("media-poster-image",gN);var gO=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},gP=class extends f3{constructor(){super();var a,b,c=aS;if(c.has(this))throw TypeError("Cannot add the same private member more than once");c instanceof WeakSet?c.add(this):c.set(this,void 0),a=aS,b=this.shadowRoot.querySelector("slot"),gO(this,a,"write to private field"),a.set(this,b)}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PREVIEW_CHAPTER]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===da.MEDIA_PREVIEW_CHAPTER&&c!==b&&null!=c){var d;(gO(this,d=aS,"read from private field"),d.get(this)).textContent=c,""!==c?this.setAttribute("aria-valuetext",`chapter: ${c}`):this.removeAttribute("aria-valuetext")}}get mediaPreviewChapter(){return d0(this,da.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(a){d1(this,da.MEDIA_PREVIEW_CHAPTER,a)}};aS=new WeakMap,dF.customElements.get("media-preview-chapter-display")||dF.customElements.define("media-preview-chapter-display",gP);var gQ=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},gR=(a,b,c)=>(gQ(a,b,"read from private field"),c?c.call(a):b.get(a)),gS=(a,b,c,d)=>(gQ(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),gT=class extends dF.HTMLElement{constructor(){super();var a=aT;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[c7.MEDIA_CONTROLLER,da.MEDIA_PREVIEW_IMAGE,da.MEDIA_PREVIEW_COORDS]}connectedCallback(){var a,b,c;let d=this.getAttribute(c7.MEDIA_CONTROLLER);d&&(gS(this,aT,null==(a=this.getRootNode())?void 0:a.getElementById(d)),null==(c=null==(b=gR(this,aT))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=gR(this,aT))?void 0:a.unassociateElement)||b.call(a,this),gS(this,aT,null)}attributeChangedCallback(a,b,c){var d,e,f,g,h;[da.MEDIA_PREVIEW_IMAGE,da.MEDIA_PREVIEW_COORDS].includes(a)&&this.update(),a===c7.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=gR(this,aT))?void 0:d.unassociateElement)||e.call(d,this),gS(this,aT,null)),c&&this.isConnected&&(gS(this,aT,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=gR(this,aT))?void 0:g.associateElement)||h.call(g,this)))}get mediaPreviewImage(){return d0(this,da.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(a){d1(this,da.MEDIA_PREVIEW_IMAGE,a)}get mediaPreviewCoords(){let a=this.getAttribute(da.MEDIA_PREVIEW_COORDS);if(a)return a.split(/\s+/).map(a=>+a)}set mediaPreviewCoords(a){a?this.setAttribute(da.MEDIA_PREVIEW_COORDS,a.join(" ")):this.removeAttribute(da.MEDIA_PREVIEW_COORDS)}update(){let a=this.mediaPreviewCoords,b=this.mediaPreviewImage;if(!(a&&b))return;let[c,d,e,f]=a,g=b.split("#")[0],{maxWidth:h,maxHeight:i,minWidth:j,minHeight:k}=getComputedStyle(this),l=Math.min(parseInt(h)/e,parseInt(i)/f),m=Math.max(parseInt(j)/e,parseInt(k)/f),n=l<1,o=n?l:m>1?m:1,{style:p}=dW(this.shadowRoot,":host"),q=dW(this.shadowRoot,"img").style,r=this.shadowRoot.querySelector("img"),s=n?"min":"max";p.setProperty(`${s}-width`,"initial","important"),p.setProperty(`${s}-height`,"initial","important"),p.width=`${e*o}px`,p.height=`${f*o}px`;let t=()=>{q.width=`${this.imgWidth*o}px`,q.height=`${this.imgHeight*o}px`,q.display="block"};r.src!==g&&(r.onload=()=>{this.imgWidth=r.naturalWidth,this.imgHeight=r.naturalHeight,t()},r.src=g,t()),t(),q.transform=`translate(-${c*o}px, -${d*o}px)`}};aT=new WeakMap,gT.shadowRootOptions={mode:"open"},gT.getTemplateHTML=function(a){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},dF.customElements.get("media-preview-thumbnail")||dF.customElements.define("media-preview-thumbnail",gT);var gU=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},gV=(a,b,c)=>(gU(a,b,"read from private field"),c?c.call(a):b.get(a)),gW=class extends f3{constructor(){super();var a,b,c=aU;if(c.has(this))throw TypeError("Cannot add the same private member more than once");c instanceof WeakSet?c.add(this):c.set(this,void 0),a=aU,b=this.shadowRoot.querySelector("slot"),gU(this,a,"write to private field"),a.set(this,b),gV(this,aU).textContent=du(0)}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PREVIEW_TIME]}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_PREVIEW_TIME&&null!=c&&(gV(this,aU).textContent=du(parseFloat(c)))}get mediaPreviewTime(){return dY(this,da.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(a){dZ(this,da.MEDIA_PREVIEW_TIME,a)}};aU=new WeakMap,dF.customElements.get("media-preview-time-display")||dF.customElements.define("media-preview-time-display",gW);var gX="seekoffset",gY=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_CURRENT_TIME,gX]}connectedCallback(){super.connectedCallback(),this.seekOffset=dY(this,gX,30)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===gX&&(this.seekOffset=dY(this,gX,30))}get seekOffset(){return dY(this,gX,30)}set seekOffset(a){dZ(this,gX,a),this.setAttribute("aria-label",dx("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),dP(dQ(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return dY(this,da.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(a){dZ(this,da.MEDIA_CURRENT_TIME,a)}handleClick(){let a=Math.max(this.mediaCurrentTime-this.seekOffset,0),b=new dF.CustomEvent(c6.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)}};gY.getSlotTemplateHTML=function(a,b){let c;return`
    <slot name="icon">${c=b.seekOffset,`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${c}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`}</slot>
  `},gY.getTooltipContentHTML=function(){return dx("Seek backward")},dF.customElements.get("media-seek-backward-button")||dF.customElements.define("media-seek-backward-button",gY);var gZ="seekoffset",g$=class extends fz{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_CURRENT_TIME,gZ]}connectedCallback(){super.connectedCallback(),this.seekOffset=dY(this,gZ,30)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===gZ&&(this.seekOffset=dY(this,gZ,30))}get seekOffset(){return dY(this,gZ,30)}set seekOffset(a){dZ(this,gZ,a),this.setAttribute("aria-label",dx("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),dP(dQ(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return dY(this,da.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(a){dZ(this,da.MEDIA_CURRENT_TIME,a)}handleClick(){let a=this.mediaCurrentTime+this.seekOffset,b=new dF.CustomEvent(c6.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)}};g$.getSlotTemplateHTML=function(a,b){let c;return`
    <slot name="icon">${c=b.seekOffset,`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${c}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`}</slot>
  `},g$.getTooltipContentHTML=function(){return dx("Seek forward")},dF.customElements.get("media-seek-forward-button")||dF.customElements.define("media-seek-forward-button",g$);var g_=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},g0=(a,b,c)=>(g_(a,b,"read from private field"),c?c.call(a):b.get(a)),g1={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},g2=[...Object.values(g1),da.MEDIA_CURRENT_TIME,da.MEDIA_DURATION,da.MEDIA_SEEKABLE],g3=["Enter"," "],g4="&nbsp;/&nbsp;",g5=(a,{timesSep:b=g4}={})=>{var c,d;let e=null!=(c=a.mediaCurrentTime)?c:0,[,f]=null!=(d=a.mediaSeekable)?d:[],g=0;Number.isFinite(a.mediaDuration)?g=a.mediaDuration:Number.isFinite(f)&&(g=f);let h=a.remaining?du(0-(g-e)):du(e);return a.showDuration?`${h}${b}${du(g)}`:h},g6=class extends f3{constructor(){super();var a,b,c=aV;if(c.has(this))throw TypeError("Cannot add the same private member more than once");c instanceof WeakSet?c.add(this):c.set(this,void 0),a=aV,b=this.shadowRoot.querySelector("slot"),g_(this,a,"write to private field"),a.set(this,b),g0(this,aV).innerHTML=`${g5(this)}`}static get observedAttributes(){return[...super.observedAttributes,...g2,"disabled"]}connectedCallback(){let{style:a}=dW(this.shadowRoot,":host(:hover:not([notoggle]))");a.setProperty("cursor","var(--media-cursor, pointer)"),a.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.hasAttribute("disabled")||this.enable(),this.setAttribute("role","progressbar"),this.setAttribute("aria-label",dx("playback time"));let b=a=>{let{key:c}=a;g3.includes(c)?this.toggleTimeDisplay():this.removeEventListener("keyup",b)};this.addEventListener("keydown",a=>{let{metaKey:c,altKey:d,key:e}=a;c||d||!g3.includes(e)?this.removeEventListener("keyup",b):this.addEventListener("keyup",b)}),this.addEventListener("click",this.toggleTimeDisplay),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),super.disconnectedCallback()}attributeChangedCallback(a,b,c){g2.includes(a)?this.update():"disabled"===a&&c!==b&&(null==c?this.enable():this.disable()),super.attributeChangedCallback(a,b,c)}enable(){this.tabIndex=0}disable(){this.tabIndex=-1}get remaining(){return d$(this,g1.REMAINING)}set remaining(a){d_(this,g1.REMAINING,a)}get showDuration(){return d$(this,g1.SHOW_DURATION)}set showDuration(a){d_(this,g1.SHOW_DURATION,a)}get noToggle(){return d$(this,g1.NO_TOGGLE)}set noToggle(a){d_(this,g1.NO_TOGGLE,a)}get mediaDuration(){return dY(this,da.MEDIA_DURATION)}set mediaDuration(a){dZ(this,da.MEDIA_DURATION,a)}get mediaCurrentTime(){return dY(this,da.MEDIA_CURRENT_TIME)}set mediaCurrentTime(a){dZ(this,da.MEDIA_CURRENT_TIME,a)}get mediaSeekable(){let a=this.getAttribute(da.MEDIA_SEEKABLE);if(a)return a.split(":").map(a=>+a)}set mediaSeekable(a){null==a?this.removeAttribute(da.MEDIA_SEEKABLE):this.setAttribute(da.MEDIA_SEEKABLE,a.join(":"))}update(){let a=g5(this);(a=>{var b;let c=a.mediaCurrentTime,[,d]=null!=(b=a.mediaSeekable)?b:[],e=null;if(Number.isFinite(a.mediaDuration)?e=a.mediaDuration:Number.isFinite(d)&&(e=d),null==c||null===e)return a.setAttribute("aria-valuetext","video not loaded, unknown time.");let f=a.remaining?dt(0-(e-c)):dt(c);if(!a.showDuration)return a.setAttribute("aria-valuetext",f);let g=dt(e),h=`${f} of ${g}`;a.setAttribute("aria-valuetext",h)})(this),a!==g0(this,aV).innerHTML&&(g0(this,aV).innerHTML=a)}};aV=new WeakMap,g6.getSlotTemplateHTML=function(a,b){return`
    <slot>${g5(b)}</slot>
  `},dF.customElements.get("media-time-display")||dF.customElements.define("media-time-display",g6);var g7=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},g8=(a,b,c)=>(g7(a,b,"read from private field"),c?c.call(a):b.get(a)),g9=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},ha=(a,b,c,d)=>(g7(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),hb=class{constructor(a,b,c){g9(this,aW,void 0),g9(this,aX,void 0),g9(this,aY,void 0),g9(this,aZ,void 0),g9(this,a$,void 0),g9(this,a_,void 0),g9(this,a0,void 0),g9(this,a1,void 0),g9(this,a2,0),g9(this,a3,(a=performance.now())=>{ha(this,a2,requestAnimationFrame(g8(this,a3))),ha(this,aZ,performance.now()-g8(this,aY));let b=1e3/this.fps;if(g8(this,aZ)>b){let c,d;ha(this,aY,a-g8(this,aZ)%b);let e=1e3/((a-g8(this,aX))/++(c=this,d=a$,{set _(a){ha(c,d,a,void 0)},get _(){return g8(c,d,void 0)}})._),f=(a-g8(this,a_))/1e3/this.duration,g=g8(this,a0)+f*this.playbackRate;g-g8(this,aW).valueAsNumber>0?ha(this,a1,this.playbackRate/this.duration/e):(ha(this,a1,.995*g8(this,a1)),g=g8(this,aW).valueAsNumber+g8(this,a1)),this.callback(g)}}),ha(this,aW,a),this.callback=b,this.fps=c}start(){0===g8(this,a2)&&(ha(this,aY,performance.now()),ha(this,aX,g8(this,aY)),ha(this,a$,0),g8(this,a3).call(this))}stop(){0!==g8(this,a2)&&(cancelAnimationFrame(g8(this,a2)),ha(this,a2,0))}update({start:a,duration:b,playbackRate:c}){let d=a-g8(this,aW).valueAsNumber,e=Math.abs(b-this.duration);(d>0||d<-.03||e>=.5)&&this.callback(a),ha(this,a0,a),ha(this,a_,performance.now()),this.duration=b,this.playbackRate=c}};aW=new WeakMap,aX=new WeakMap,aY=new WeakMap,aZ=new WeakMap,a$=new WeakMap,a_=new WeakMap,a0=new WeakMap,a1=new WeakMap,a2=new WeakMap,a3=new WeakMap;var hc=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hd=(a,b,c)=>(hc(a,b,"read from private field"),c?c.call(a):b.get(a)),he=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},hf=(a,b,c,d)=>(hc(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),hg=(a,b,c)=>(hc(a,b,"access private method"),c),hh=(a,b=a.mediaCurrentTime)=>{let c=Number.isFinite(a.mediaSeekableStart)?a.mediaSeekableStart:0,d=Number.isFinite(a.mediaDuration)?a.mediaDuration:a.mediaSeekableEnd;return Number.isNaN(d)?0:Math.max(0,Math.min((b-c)/(d-c),1))},hi=(a,b=a.range.valueAsNumber)=>{let c=Number.isFinite(a.mediaSeekableStart)?a.mediaSeekableStart:0,d=Number.isFinite(a.mediaDuration)?a.mediaDuration:a.mediaSeekableEnd;return Number.isNaN(d)?0:b*(d-c)+c},hj=class extends fX{constructor(){super(),he(this,bd),he(this,bf),he(this,bi),he(this,bk),he(this,bm),he(this,bo),he(this,bq),he(this,bs),he(this,a4,void 0),he(this,a5,void 0),he(this,a6,void 0),he(this,a7,void 0),he(this,a8,void 0),he(this,a9,void 0),he(this,ba,void 0),he(this,bb,void 0),he(this,bc,void 0),he(this,bh,a=>{this.dragging||(dp(a)&&(this.range.valueAsNumber=a),this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),hf(this,a6,this.shadowRoot.querySelectorAll('[part~="box"]')),hf(this,a8,this.shadowRoot.querySelector('[part~="preview-box"]')),hf(this,a9,this.shadowRoot.querySelector('[part~="current-box"]'));let a=getComputedStyle(this);hf(this,ba,parseInt(a.getPropertyValue("--media-box-padding-left"))),hf(this,bb,parseInt(a.getPropertyValue("--media-box-padding-right"))),hf(this,a5,new hb(this.range,hd(this,bh),60))}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PAUSED,da.MEDIA_DURATION,da.MEDIA_SEEKABLE,da.MEDIA_CURRENT_TIME,da.MEDIA_PREVIEW_IMAGE,da.MEDIA_PREVIEW_TIME,da.MEDIA_PREVIEW_CHAPTER,da.MEDIA_BUFFERED,da.MEDIA_PLAYBACK_RATE,da.MEDIA_LOADING,da.MEDIA_ENDED]}connectedCallback(){var a;super.connectedCallback(),this.range.setAttribute("aria-label",dx("seek")),hg(this,bd,be).call(this),hf(this,a4,this.getRootNode()),null==(a=hd(this,a4))||a.addEventListener("transitionstart",this)}disconnectedCallback(){var a;super.disconnectedCallback(),hg(this,bd,be).call(this),null==(a=hd(this,a4))||a.removeEventListener("transitionstart",this),hf(this,a4,null)}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),b!=c){if(a===da.MEDIA_CURRENT_TIME||a===da.MEDIA_PAUSED||a===da.MEDIA_ENDED||a===da.MEDIA_LOADING||a===da.MEDIA_DURATION||a===da.MEDIA_SEEKABLE){let a,b,c,d;hd(this,a5).update({start:hh(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),hg(this,bd,be).call(this),a=this.range,b=dt(+hi(this)),c=dt(+this.mediaSeekableEnd),d=b&&c?`${b} of ${c}`:"video not loaded, unknown time.",a.setAttribute("aria-valuetext",d)}else a===da.MEDIA_BUFFERED&&this.updateBufferedBar();(a===da.MEDIA_DURATION||a===da.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=hd(this,bc),this.updateBar())}}get mediaChaptersCues(){return hd(this,bc)}set mediaChaptersCues(a){var b;hf(this,bc,a),this.updateSegments(null==(b=hd(this,bc))?void 0:b.map(a=>({start:hh(this,a.startTime),end:hh(this,a.endTime)})))}get mediaPaused(){return d$(this,da.MEDIA_PAUSED)}set mediaPaused(a){d_(this,da.MEDIA_PAUSED,a)}get mediaLoading(){return d$(this,da.MEDIA_LOADING)}set mediaLoading(a){d_(this,da.MEDIA_LOADING,a)}get mediaDuration(){return dY(this,da.MEDIA_DURATION)}set mediaDuration(a){dZ(this,da.MEDIA_DURATION,a)}get mediaCurrentTime(){return dY(this,da.MEDIA_CURRENT_TIME)}set mediaCurrentTime(a){dZ(this,da.MEDIA_CURRENT_TIME,a)}get mediaPlaybackRate(){return dY(this,da.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){dZ(this,da.MEDIA_PLAYBACK_RATE,a)}get mediaBuffered(){let a=this.getAttribute(da.MEDIA_BUFFERED);return a?a.split(" ").map(a=>a.split(":").map(a=>+a)):[]}set mediaBuffered(a){if(!a)return void this.removeAttribute(da.MEDIA_BUFFERED);let b=a.map(a=>a.join(":")).join(" ");this.setAttribute(da.MEDIA_BUFFERED,b)}get mediaSeekable(){let a=this.getAttribute(da.MEDIA_SEEKABLE);if(a)return a.split(":").map(a=>+a)}set mediaSeekable(a){null==a?this.removeAttribute(da.MEDIA_SEEKABLE):this.setAttribute(da.MEDIA_SEEKABLE,a.join(":"))}get mediaSeekableEnd(){var a;let[,b=this.mediaDuration]=null!=(a=this.mediaSeekable)?a:[];return b}get mediaSeekableStart(){var a;let[b=0]=null!=(a=this.mediaSeekable)?a:[];return b}get mediaPreviewImage(){return d0(this,da.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(a){d1(this,da.MEDIA_PREVIEW_IMAGE,a)}get mediaPreviewTime(){return dY(this,da.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(a){dZ(this,da.MEDIA_PREVIEW_TIME,a)}get mediaEnded(){return d$(this,da.MEDIA_ENDED)}set mediaEnded(a){d_(this,da.MEDIA_ENDED,a)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var a;let b,c=this.mediaBuffered;if(!c.length)return;if(this.mediaEnded)b=1;else{let d=this.mediaCurrentTime,[,e=this.mediaSeekableStart]=null!=(a=c.find(([a,b])=>a<=d&&d<=b))?a:[];b=hh(this,e)}let{style:d}=dW(this.shadowRoot,"#buffered");d.setProperty("width",`${100*b}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let a=dW(this.shadowRoot,"#current-rail"),b=dW(this.shadowRoot,'[part~="current-box"]'),c=hg(this,bi,bj).call(this,hd(this,a9)),d=hg(this,bk,bl).call(this,c,this.range.valueAsNumber),e=hg(this,bm,bn).call(this,c,this.range.valueAsNumber);a.style.transform=`translateX(${d})`,a.style.setProperty("--_range-width",`${c.range.width}`),b.style.setProperty("--_box-shift",`${e}`),b.style.setProperty("--_box-width",`${c.box.width}px`),b.style.setProperty("visibility","initial")}handleEvent(a){switch(super.handleEvent(a),a.type){case"input":hg(this,bs,bt).call(this);break;case"pointermove":hg(this,bo,bp).call(this,a);break;case"pointerup":case"pointerleave":hg(this,bq,br).call(this,null);break;case"transitionstart":dR(a.target,this)&&setTimeout(()=>hg(this,bd,be).call(this),0)}}};a4=new WeakMap,a5=new WeakMap,a6=new WeakMap,a7=new WeakMap,a8=new WeakMap,a9=new WeakMap,ba=new WeakMap,bb=new WeakMap,bc=new WeakMap,bd=new WeakSet,be=function(){hg(this,bf,bg).call(this)?hd(this,a5).start():hd(this,a5).stop()},bf=new WeakSet,bg=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&dV(this)},bh=new WeakMap,bi=new WeakSet,bj=function(a){var b;let c=(null!=(b=this.getAttribute("bounds")?dS(this,`#${this.getAttribute("bounds")}`):this.parentElement)?b:this).getBoundingClientRect(),d=this.range.getBoundingClientRect(),e=a.offsetWidth,f=-(d.left-c.left-e/2),g=c.right-d.left-e/2;return{box:{width:e,min:f,max:g},bounds:c,range:d}},bk=new WeakSet,bl=function(a,b){let c=`${100*b}%`,{width:d,min:e,max:f}=a.box;if(!d)return c;if(!Number.isNaN(e)){let a=`calc(1 / var(--_range-width) * 100 * ${e}% + var(--media-box-padding-left))`;c=`max(${a}, ${c})`}if(!Number.isNaN(f)){let a=`calc(1 / var(--_range-width) * 100 * ${f}% - var(--media-box-padding-right))`;c=`min(${c}, ${a})`}return c},bm=new WeakSet,bn=function(a,b){let{width:c,min:d,max:e}=a.box,f=b*a.range.width;if(f<d+hd(this,ba)){let b=a.range.left-a.bounds.left-hd(this,ba);return`${f-c/2+b}px`}if(f>e-hd(this,bb)){let b=a.bounds.right-a.range.right-hd(this,bb);return`${f+c/2-b-a.range.width}px`}return 0},bo=new WeakSet,bp=function(a){let b=[...hd(this,a6)].some(b=>a.composedPath().includes(b));if(!this.dragging&&(b||!a.composedPath().includes(this)))return void hg(this,bq,br).call(this,null);let c=this.mediaSeekableEnd;if(!c)return;let d=dW(this.shadowRoot,"#preview-rail"),e=dW(this.shadowRoot,'[part~="preview-box"]'),f=hg(this,bi,bj).call(this,hd(this,a8)),g=(a.clientX-f.range.left)/f.range.width;g=Math.max(0,Math.min(1,g));let h=hg(this,bk,bl).call(this,f,g),i=hg(this,bm,bn).call(this,f,g);d.style.transform=`translateX(${h})`,d.style.setProperty("--_range-width",`${f.range.width}`),e.style.setProperty("--_box-shift",`${i}`),e.style.setProperty("--_box-width",`${f.box.width}px`),1>Math.abs(Math.round(hd(this,a7))-Math.round(g*c))&&g>.01&&g<.99||(hf(this,a7,g*c),hg(this,bq,br).call(this,hd(this,a7)))},bq=new WeakSet,br=function(a){this.dispatchEvent(new dF.CustomEvent(c6.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:a}))},bs=new WeakSet,bt=function(){hd(this,a5).stop();let a=hi(this);this.dispatchEvent(new dF.CustomEvent(c6.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:a}))},hj.shadowRootOptions={mode:"open"},hj.getTemplateHTML=function(a){return`
    ${fX.getTemplateHTML(a)}
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${da.MEDIA_PREVIEW_IMAGE}], [${da.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${da.MEDIA_PREVIEW_IMAGE}], [${da.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${da.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${da.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${da.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${da.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${da.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${da.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${da.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${da.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${da.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${da.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${da.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${da.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${gT.shadowRootOptions.mode}">
            ${gT.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},dF.customElements.get("media-time-range")||dF.customElements.define("media-time-range",hj);var hk=class extends fX{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_VOLUME,da.MEDIA_MUTED,da.MEDIA_VOLUME_UNAVAILABLE]}constructor(){super(),this.range.addEventListener("input",()=>{let a=this.range.value,b=new dF.CustomEvent(c6.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)})}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",dx("volume"))}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===da.MEDIA_VOLUME||a===da.MEDIA_MUTED){let a;this.range.valueAsNumber=this.mediaMuted?0:this.mediaVolume,this.range.setAttribute("aria-valuetext",(a=this.range.valueAsNumber,`${Math.round(100*a)}%`)),this.updateBar()}}get mediaVolume(){return dY(this,da.MEDIA_VOLUME,1)}set mediaVolume(a){dZ(this,da.MEDIA_VOLUME,a)}get mediaMuted(){return d$(this,da.MEDIA_MUTED)}set mediaMuted(a){d_(this,da.MEDIA_MUTED,a)}get mediaVolumeUnavailable(){return d0(this,da.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(a){d1(this,da.MEDIA_VOLUME_UNAVAILABLE,a)}};dF.customElements.get("media-volume-range")||dF.customElements.define("media-volume-range",hk);var hl=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hm=(a,b,c)=>(hl(a,b,"read from private field"),c?c.call(a):b.get(a)),hn=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},ho=(a,b,c,d)=>(hl(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),hp={processCallback(a,b,c){if(c){for(let[a,d]of b)if(a in c){let b=c[a];"boolean"==typeof b&&d instanceof hx&&"boolean"==typeof d.element[d.attributeName]?d.booleanValue=b:"function"==typeof b&&d instanceof hx?d.element[d.attributeName]=b:d.value=b}}}},hq=class extends dF.DocumentFragment{constructor(a,b,c=hp){var d;super(),hn(this,bu,void 0),hn(this,bv,void 0),this.append(a.content.cloneNode(!0)),ho(this,bu,hr(this)),ho(this,bv,c),null==(d=c.createCallback)||d.call(c,this,hm(this,bu),b),c.processCallback(this,hm(this,bu),b)}update(a){hm(this,bv).processCallback(this,hm(this,bu),a)}};bu=new WeakMap,bv=new WeakMap;var hr=(a,b=[])=>{let c,d;for(let e of a.attributes||[])if(e.value.includes("{{")){let f=new hw;for([c,d]of ht(e.value))if(c){let c=new hx(a,e.name,e.namespaceURI);f.append(c),b.push([d,c])}else f.append(d);e.value=f.toString()}for(let e of a.childNodes)if(1!==e.nodeType||e instanceof HTMLTemplateElement){let f=e.data;if(1===e.nodeType||f.includes("{{")){let g=[];if(f)for([c,d]of ht(f))if(c){let c=new hy(a);g.push(c),b.push([d,c])}else g.push(new Text(d));else if(e instanceof HTMLTemplateElement){let c=new hz(a,e);g.push(c),b.push([c.expression,c])}e.replaceWith(...g.flatMap(a=>a.replacementNodes||[a]))}}else hr(e,b);return b},hs={},ht=a=>{let b="",c=0,d=hs[a],e=0,f;if(d)return d;for(d=[];f=a[e];e++)"{"===f&&"{"===a[e+1]&&"\\"!==a[e-1]&&a[e+2]&&1==++c?(b&&d.push([0,b]),b="",e++):"}"!==f||"}"!==a[e+1]||"\\"===a[e-1]||--c?b+=f||"":(d.push([1,b.trim()]),b="",e++);return b&&d.push([0,(c>0?"{{":"")+b]),hs[a]=d},hu=class{get value(){return""}set value(a){}toString(){return this.value}},hv=new WeakMap,hw=class{constructor(){hn(this,bw,[])}[Symbol.iterator](){return hm(this,bw).values()}get length(){return hm(this,bw).length}item(a){return hm(this,bw)[a]}append(...a){for(let b of a)b instanceof hx&&hv.set(b,this),hm(this,bw).push(b)}toString(){return hm(this,bw).join("")}};bw=new WeakMap;var hx=class extends hu{constructor(a,b,c){super(),hn(this,bB),hn(this,bx,""),hn(this,by,void 0),hn(this,bz,void 0),hn(this,bA,void 0),ho(this,by,a),ho(this,bz,b),ho(this,bA,c)}get attributeName(){return hm(this,bz)}get attributeNamespace(){return hm(this,bA)}get element(){return hm(this,by)}get value(){return hm(this,bx)}set value(a){hm(this,bx)!==a&&(ho(this,bx,a),hm(this,bB,bC)&&1!==hm(this,bB,bC).length?hm(this,by).setAttributeNS(hm(this,bA),hm(this,bz),hm(this,bB,bC).toString()):null==a?hm(this,by).removeAttributeNS(hm(this,bA),hm(this,bz)):hm(this,by).setAttributeNS(hm(this,bA),hm(this,bz),a))}get booleanValue(){return hm(this,by).hasAttributeNS(hm(this,bA),hm(this,bz))}set booleanValue(a){if(hm(this,bB,bC)&&1!==hm(this,bB,bC).length)throw new DOMException("Value is not fully templatized");this.value=a?"":null}};bx=new WeakMap,by=new WeakMap,bz=new WeakMap,bA=new WeakMap,bB=new WeakSet,bC=function(){return hv.get(this)};var hy=class extends hu{constructor(a,b){super(),hn(this,bD,void 0),hn(this,bE,void 0),ho(this,bD,a),ho(this,bE,b?[...b]:[new Text])}get replacementNodes(){return hm(this,bE)}get parentNode(){return hm(this,bD)}get nextSibling(){return hm(this,bE)[hm(this,bE).length-1].nextSibling}get previousSibling(){return hm(this,bE)[0].previousSibling}get value(){return hm(this,bE).map(a=>a.textContent).join("")}set value(a){this.replace(a)}replace(...a){let b=a.flat().flatMap(a=>null==a?[new Text]:a.forEach?[...a]:11===a.nodeType?[...a.childNodes]:a.nodeType?[a]:[new Text(a)]);b.length||b.push(new Text),ho(this,bE,function(a,b,c,d=null){let e=0,f,g,h,i=c.length,j=b.length;for(;e<i&&e<j&&b[e]==c[e];)e++;for(;e<i&&e<j&&c[i-1]==b[j-1];)d=c[--j,--i];if(e==j)for(;e<i;)a.insertBefore(c[e++],d);if(e==i)for(;e<j;)a.removeChild(b[e++]);else{for(f=b[e];e<i;)h=c[e++],g=f?f.nextSibling:d,f==h?f=g:e<i&&c[e]==g?(a.replaceChild(h,f),f=g):a.insertBefore(h,f);for(;f!=d;)g=f.nextSibling,a.removeChild(f),f=g}return c}(hm(this,bE)[0].parentNode,hm(this,bE),b,this.nextSibling))}};bD=new WeakMap,bE=new WeakMap;var hz=class extends hy{constructor(a,b){let c=b.getAttribute("directive")||b.getAttribute("type"),d=b.getAttribute("expression")||b.getAttribute(c)||"";d.startsWith("{{")&&(d=d.trim().slice(2,-2).trim()),super(a),this.expression=d,this.template=b,this.directive=c}},hA={string:a=>String(a)},hB=class{constructor(a){this.template=a,this.state=void 0}},hC=new WeakMap,hD=new WeakMap,hE={partial:(a,b)=>{b[a.expression]=new hB(a.template)},if:(a,b)=>{var c;if(hI(a.expression,b))if(hC.get(a)!==a.template){hC.set(a,a.template);let c=new hq(a.template,b,hG);a.replace(c),hD.set(a,c)}else null==(c=hD.get(a))||c.update(b);else a.replace(""),hC.delete(a),hD.delete(a)}},hF=Object.keys(hE),hG={processCallback(a,b,c){var d,e;if(c)for(let[a,f]of b){if(f instanceof hz){if(!f.directive){let a=hF.find(a=>f.template.hasAttribute(a));a&&(f.directive=a,f.expression=f.template.getAttribute(a))}null==(d=hE[f.directive])||d.call(hE,f,c);continue}let b=hI(a,c);if(b instanceof hB){hC.get(f)!==b.template?(hC.set(f,b.template),f.value=b=new hq(b.template,b.state,hG),hD.set(f,b)):null==(e=hD.get(f))||e.update(b.state);continue}b?(f instanceof hx&&f.attributeName.startsWith("aria-")&&(b=String(b)),f instanceof hx?"boolean"==typeof b?f.booleanValue=b:"function"==typeof b?f.element[f.attributeName]=b:f.value=b:(f.value=b,hC.delete(f),hD.delete(f))):f instanceof hx?f.value=void 0:(f.value=void 0,hC.delete(f),hD.delete(f))}}},hH={"!":a=>!a,"!!":a=>!!a,"==":(a,b)=>a==b,"!=":(a,b)=>a!=b,">":(a,b)=>a>b,">=":(a,b)=>a>=b,"<":(a,b)=>a<b,"<=":(a,b)=>a<=b,"??":(a,b)=>null!=a?a:b,"|":(a,b)=>{var c;return null==(c=hA[b])?void 0:c.call(hA,a)}};function hI(a,b={}){var c,d,e,f,g,h,i;let j=(function(a,b){let c,d,e,f=[];for(;a;){for(let f in e=null,c=a.length,b)(d=b[f].exec(a))&&d.index<c&&(e={token:d[0],type:f,matches:d.slice(1)},c=d.index);c&&f.push({token:a.substr(0,c),type:void 0}),e&&f.push(e),a=a.substr(c+(e?e.token.length:0))}return f})(a,{boolean:/true|false/,number:/-?\d+\.?\d*/,string:/(["'])((?:\\.|[^\\])*?)\1/,operator:/[!=><][=!]?|\?\?|\|/,ws:/\s+/,param:/[$a-z_][$\w]*/i}).filter(({type:a})=>"ws"!==a);if(0===j.length||j.some(({type:a})=>!a))return hJ(a);if((null==(c=j[0])?void 0:c.token)===">"){let c=b[null==(d=j[1])?void 0:d.token];if(!c)return hJ(a);let h={...b};c.state=h;let i=j.slice(2);for(let a=0;a<i.length;a+=3){let c=null==(e=i[a])?void 0:e.token,d=null==(f=i[a+1])?void 0:f.token,j=null==(g=i[a+2])?void 0:g.token;c&&"="===d&&(h[c]=hL(j,b))}return c}if(1===j.length)return hK(j[0])?hL(j[0].token,b):hJ(a);if(2===j.length){let c=hH[null==(h=j[0])?void 0:h.token];return c&&hK(j[1])?c(hL(j[1].token,b)):hJ(a)}if(3===j.length){let c=null==(i=j[1])?void 0:i.token,d=hH[c];if(!d||!hK(j[0])||!hK(j[2]))return hJ(a);let e=hL(j[0].token,b);return d(e,"|"===c?j[2].token:hL(j[2].token,b))}}function hJ(a){return console.warn(`Warning: invalid expression \`${a}\``),!1}function hK({type:a}){return["number","boolean","string","param"].includes(a)}function hL(a,b){let c=a[0],d=a.slice(-1);return"true"===a||"false"===a?"true"===a:c===d&&["'",'"'].includes(c)?a.slice(1,-1):dq(a)?parseFloat(a):b[a]}var hM=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hN=(a,b,c)=>(hM(a,b,"read from private field"),c?c.call(a):b.get(a)),hO=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},hP=(a,b,c,d)=>(hM(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),hQ=(a,b,c)=>(hM(a,b,"access private method"),c),hR={mediatargetlivewindow:"targetlivewindow",mediastreamtype:"streamtype"},hS=dG.createElement("template");hS.innerHTML=`
  <style>
    :host {
      display: inline-block;
      line-height: 0;
    }

    media-controller {
      width: 100%;
      height: 100%;
    }

    media-captions-button:not([mediasubtitleslist]),
    media-captions-menu:not([mediasubtitleslist]),
    media-captions-menu-button:not([mediasubtitleslist]),
    media-audio-track-menu[mediaaudiotrackunavailable],
    media-audio-track-menu-button[mediaaudiotrackunavailable],
    media-rendition-menu[mediarenditionunavailable],
    media-rendition-menu-button[mediarenditionunavailable],
    media-volume-range[mediavolumeunavailable],
    media-airplay-button[mediaairplayunavailable],
    media-fullscreen-button[mediafullscreenunavailable],
    media-cast-button[mediacastunavailable],
    media-pip-button[mediapipunavailable] {
      display: none;
    }
  </style>
`;var hT=class extends dF.HTMLElement{constructor(){super(),hO(this,bI),hO(this,bK),hO(this,bF,void 0),hO(this,bG,void 0),hO(this,bH,void 0),this.shadowRoot?this.renderRoot=this.shadowRoot:(this.renderRoot=this.attachShadow({mode:"open"}),this.createRenderer());let a=new MutationObserver(a=>{var b;(!this.mediaController||(null==(b=this.mediaController)?void 0:b.breakpointsComputed))&&a.some(a=>{let b=a.target;return b===this||"media-controller"===b.localName&&!!(hR[a.attributeName]||a.attributeName.startsWith("breakpoint"))})&&this.render()});a.observe(this,{attributes:!0}),a.observe(this.renderRoot,{attributes:!0,subtree:!0}),this.addEventListener(db.BREAKPOINTS_COMPUTED,this.render),hQ(this,bI,bJ).call(this,"template")}get mediaController(){return this.renderRoot.querySelector("media-controller")}get template(){var a;return null!=(a=hN(this,bF))?a:this.constructor.template}set template(a){hP(this,bH,null),hP(this,bF,a),this.createRenderer()}get props(){var a,b,c;let d=[...Array.from(null!=(b=null==(a=this.mediaController)?void 0:a.attributes)?b:[]).filter(({name:a})=>hR[a]||a.startsWith("breakpoint")),...Array.from(this.attributes)],e={};for(let a of d){let b=null!=(c=hR[a.name])?c:a.name.replace(/[-_]([a-z])/g,(a,b)=>b.toUpperCase()),{value:d}=a;null!=d?(dq(d)&&(d=parseFloat(d)),e[b]=""===d||d):e[b]=!1}return e}attributeChangedCallback(a,b,c){"template"===a&&b!=c&&hQ(this,bK,bL).call(this)}connectedCallback(){hQ(this,bK,bL).call(this)}createRenderer(){this.template&&this.template!==hN(this,bG)&&(hP(this,bG,this.template),this.renderer=new hq(this.template,this.props,this.constructor.processor),this.renderRoot.textContent="",this.renderRoot.append(hS.content.cloneNode(!0),this.renderer))}render(){var a;null==(a=this.renderer)||a.update(this.props)}};function hU(a){return a.split("-")[0]}bF=new WeakMap,bG=new WeakMap,bH=new WeakMap,bI=new WeakSet,bJ=function(a){if(Object.prototype.hasOwnProperty.call(this,a)){let b=this[a];delete this[a],this[a]=b}},bK=new WeakSet,bL=function(){var a;let b=this.getAttribute("template");if(!b||b===hN(this,bH))return;let c=this.getRootNode(),d=null==(a=null==c?void 0:c.getElementById)?void 0:a.call(c,b);if(d){hP(this,bH,b),hP(this,bF,d),this.createRenderer();return}(function(a){if(!/^(\/|\.\/|https?:\/\/)/.test(a))return!1;let b=/^https?:\/\//.test(a)?void 0:location.origin;try{new URL(a,b)}catch(a){return!1}return!0})(b)&&(hP(this,bH,b),(async function(a){let b=await fetch(a);if(200!==b.status)throw Error(`Failed to load resource: the server responded with a status of ${b.status}`);return b.text()})(b).then(a=>{let b=dG.createElement("template");b.innerHTML=a,hP(this,bF,b),this.createRenderer()}).catch(console.error))},hT.observedAttributes=["template"],hT.processor=hG,dF.customElements.get("media-theme")||dF.customElements.define("media-theme",hT);var hV=class extends Event{constructor({action:a="auto",relatedTarget:b,...c}){super("invoke",c),this.action=a,this.relatedTarget=b}},hW=class extends Event{constructor({newState:a,oldState:b,...c}){super("toggle",c),this.newState=a,this.oldState=b}},hX=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hY=(a,b,c)=>(hX(a,b,"read from private field"),c?c.call(a):b.get(a)),hZ=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},h$=(a,b,c,d)=>(hX(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),h_=(a,b,c)=>(hX(a,b,"access private method"),c);function h0({type:a,text:b,value:c,checked:d}){let e=dG.createElement("media-chrome-menu-item");e.type=null!=a?a:"",e.part.add("menu-item"),a&&e.part.add(a),e.value=c,e.checked=d;let f=dG.createElement("span");return f.textContent=b,e.append(f),e}function h1(a,b){let c=a.querySelector(`:scope > [slot="${b}"]`);if((null==c?void 0:c.nodeName)=="SLOT"&&(c=c.assignedElements({flatten:!0})[0]),c)return c.cloneNode(!0);let d=a.shadowRoot.querySelector(`[name="${b}"] > svg`);return d?d.cloneNode(!0):""}var h2="style",h3="hidden",h4="disabled",h5=class extends dF.HTMLElement{constructor(){if(super(),hZ(this,bT),hZ(this,bW),hZ(this,bY),hZ(this,b$),hZ(this,b0),hZ(this,b4),hZ(this,b6),hZ(this,b8),hZ(this,ca),hZ(this,cc),hZ(this,ce),hZ(this,cg),hZ(this,ci),hZ(this,ck),hZ(this,cm),hZ(this,co),hZ(this,cq),hZ(this,bM,null),hZ(this,bN,null),hZ(this,bO,null),hZ(this,bP,new Set),hZ(this,bQ,void 0),hZ(this,bR,!1),hZ(this,bS,null),hZ(this,bV,()=>{let a=hY(this,bP),b=new Set(this.items);for(let c of a)b.has(c)||this.dispatchEvent(new CustomEvent("removemenuitem",{detail:c}));for(let c of b)a.has(c)||this.dispatchEvent(new CustomEvent("addmenuitem",{detail:c}));h$(this,bP,b)}),hZ(this,b2,()=>{h_(this,b4,b5).call(this),h_(this,b6,b7).call(this,!1)}),hZ(this,b3,()=>{h_(this,b4,b5).call(this)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}this.container=this.shadowRoot.querySelector("#container"),this.defaultSlot=this.shadowRoot.querySelector("slot:not([name])"),this.shadowRoot.addEventListener("slotchange",this),h$(this,bQ,new MutationObserver(hY(this,bV))),hY(this,bQ).observe(this.defaultSlot,{childList:!0})}static get observedAttributes(){return[h4,h3,h2,"anchor",c7.MEDIA_CONTROLLER]}static formatMenuItemText(a,b){return a}enable(){this.addEventListener("click",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this),this.addEventListener("invoke",this),this.addEventListener("toggle",this)}disable(){this.removeEventListener("click",this),this.removeEventListener("focusout",this),this.removeEventListener("keyup",this),this.removeEventListener("invoke",this),this.removeEventListener("toggle",this)}handleEvent(a){switch(a.type){case"slotchange":h_(this,bT,bU).call(this,a);break;case"invoke":h_(this,bY,bZ).call(this,a);break;case"click":h_(this,b8,b9).call(this,a);break;case"toggle":h_(this,cc,cd).call(this,a);break;case"focusout":h_(this,cg,ch).call(this,a);break;case"keydown":h_(this,ci,cj).call(this,a)}}connectedCallback(){var a,b;h$(this,bS,dX(this.shadowRoot,":host")),h_(this,bW,bX).call(this),this.hasAttribute("disabled")||this.enable(),this.role||(this.role="menu"),h$(this,bM,dO(this)),null==(b=null==(a=hY(this,bM))?void 0:a.associateElement)||b.call(a,this),this.hidden||(dK(h7(this),hY(this,b2)),dK(this,hY(this,b3)))}disconnectedCallback(){var a,b;dL(h7(this),hY(this,b2)),dL(this,hY(this,b3)),this.disable(),null==(b=null==(a=hY(this,bM))?void 0:a.unassociateElement)||b.call(a,this),h$(this,bM,null)}attributeChangedCallback(a,b,c){var d,e,f,g;a===h3&&c!==b?(hY(this,bR)||h$(this,bR,!0),this.hidden?h_(this,b0,b1).call(this):h_(this,b$,b_).call(this),this.dispatchEvent(new hW({oldState:this.hidden?"open":"closed",newState:this.hidden?"closed":"open",bubbles:!0}))):a===c7.MEDIA_CONTROLLER?(b&&(null==(e=null==(d=hY(this,bM))?void 0:d.unassociateElement)||e.call(d,this),h$(this,bM,null)),c&&this.isConnected&&(h$(this,bM,dO(this)),null==(g=null==(f=hY(this,bM))?void 0:f.associateElement)||g.call(f,this))):a===h4&&c!==b?null==c?this.enable():this.disable():a===h2&&c!==b&&h_(this,bW,bX).call(this)}formatMenuItemText(a,b){return this.constructor.formatMenuItemText(a,b)}get anchor(){return this.getAttribute("anchor")}set anchor(a){this.setAttribute("anchor",`${a}`)}get anchorElement(){var a;return this.anchor?null==(a=dU(this))?void 0:a.querySelector(`#${this.anchor}`):null}get items(){return this.defaultSlot.assignedElements({flatten:!0}).filter(h6)}get radioGroupItems(){return this.items.filter(a=>"menuitemradio"===a.role)}get checkedItems(){return this.items.filter(a=>a.checked)}get value(){var a,b;return null!=(b=null==(a=this.checkedItems[0])?void 0:a.value)?b:""}set value(a){let b=this.items.find(b=>b.value===a);b&&h_(this,cq,cr).call(this,b)}focus(){if(h$(this,bN,dT()),this.items.length){h_(this,co,cp).call(this,this.items[0]),this.items[0].focus();return}let a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==a||a.focus()}handleSelect(a){var b;let c=h_(this,ck,cl).call(this,a);c&&(h_(this,cq,cr).call(this,c,"checkbox"===c.type),hY(this,bO)&&!this.hidden&&(null==(b=hY(this,bN))||b.focus(),this.hidden=!0))}get keysUsed(){return["Enter","Escape","Tab"," ","ArrowDown","ArrowUp","Home","End"]}handleMove(a){var b,c;let{key:d}=a,e=this.items,f=null!=(c=null!=(b=h_(this,ck,cl).call(this,a))?b:h_(this,cm,cn).call(this))?c:e[0],g=Math.max(0,e.indexOf(f));"ArrowDown"===d?g++:"ArrowUp"===d?g--:"Home"===a.key?g=0:"End"===a.key&&(g=e.length-1),g<0&&(g=e.length-1),g>e.length-1&&(g=0),h_(this,co,cp).call(this,e[g]),e[g].focus()}};function h6(a){return["menuitem","menuitemradio","menuitemcheckbox"].includes(null==a?void 0:a.role)}function h7(a){var b;return null!=(b=a.getAttribute("bounds")?dS(a,`#${a.getAttribute("bounds")}`):dN(a)||a.parentElement)?b:a}bM=new WeakMap,bN=new WeakMap,bO=new WeakMap,bP=new WeakMap,bQ=new WeakMap,bR=new WeakMap,bS=new WeakMap,bT=new WeakSet,bU=function(a){let b=a.target;for(let a of b.assignedNodes({flatten:!0}))3===a.nodeType&&""===a.textContent.trim()&&a.remove();["header","title"].includes(b.name)&&(this.shadowRoot.querySelector('slot[name="header"]').hidden=0===b.assignedNodes().length),b.name||hY(this,bV).call(this)},bV=new WeakMap,bW=new WeakSet,bX=function(){var a;let b=this.shadowRoot.querySelector("#layout-row"),c=null==(a=getComputedStyle(this).getPropertyValue("--media-menu-layout"))?void 0:a.trim();b.setAttribute("media","row"===c?"":"width:0")},bY=new WeakSet,bZ=function(a){h$(this,bO,a.relatedTarget),dR(this,a.relatedTarget)||(this.hidden=!this.hidden)},b$=new WeakSet,b_=function(){var a;null==(a=hY(this,bO))||a.setAttribute("aria-expanded","true"),this.addEventListener("transitionend",()=>this.focus(),{once:!0}),dK(h7(this),hY(this,b2)),dK(this,hY(this,b3))},b0=new WeakSet,b1=function(){var a;null==(a=hY(this,bO))||a.setAttribute("aria-expanded","false"),dL(h7(this),hY(this,b2)),dL(this,hY(this,b3))},b2=new WeakMap,b3=new WeakMap,b4=new WeakSet,b5=function(a){if(this.hasAttribute("mediacontroller")&&!this.anchor||this.hidden||!this.anchorElement)return;let{x:b,y:c}=function({anchor:a,floating:b,placement:c}){let{x:d,y:e}=function({anchor:a,floating:b},c){let d,e="x"==(["top","bottom"].includes(hU(c))?"y":"x")?"y":"x",f="y"===e?"height":"width",g=hU(c),h=a.x+a.width/2-b.width/2,i=a.y+a.height/2-b.height/2,j=a[f]/2-b[f]/2;switch(g){case"top":d={x:h,y:a.y-b.height};break;case"bottom":d={x:h,y:a.y+a.height};break;case"right":d={x:a.x+a.width,y:i};break;case"left":d={x:a.x-b.width,y:i};break;default:d={x:a.x,y:a.y}}switch(c.split("-")[1]){case"start":d[e]-=j;break;case"end":d[e]+=j}return d}(function({anchor:a,floating:b}){var c,d,e;let f,g;return{anchor:(c=a,d=b.offsetParent,f=c.getBoundingClientRect(),g=null!=(e=null==d?void 0:d.getBoundingClientRect())?e:{x:0,y:0},{x:f.x-g.x,y:f.y-g.y,width:f.width,height:f.height}),floating:{x:0,y:0,width:b.offsetWidth,height:b.offsetHeight}}}({anchor:a,floating:b}),c);return{x:d,y:e}}({anchor:this.anchorElement,floating:this,placement:"top-start"});null!=a||(a=this.offsetWidth);let d=h7(this).getBoundingClientRect(),e=d.width-b-a,f=d.height-c-this.offsetHeight,{style:g}=hY(this,bS);g.setProperty("position","absolute"),g.setProperty("right",`${Math.max(0,e)}px`),g.setProperty("--_menu-bottom",`${f}px`);let h=getComputedStyle(this),i=g.getPropertyValue("--_menu-bottom")===h.bottom?f:parseFloat(h.bottom),j=d.height-i-parseFloat(h.marginBottom);this.style.setProperty("--_menu-max-height",`${j}px`)},b6=new WeakSet,b7=function(a){let b=this.querySelector('[role="menuitem"][aria-haspopup][aria-expanded="true"]'),c=null==b?void 0:b.querySelector('[role="menu"]'),{style:d}=hY(this,bS);if(a||d.setProperty("--media-menu-transition-in","none"),c){let a=c.offsetHeight,d=Math.max(c.offsetWidth,b.offsetWidth);this.style.setProperty("min-width",`${d}px`),this.style.setProperty("min-height",`${a}px`),h_(this,b4,b5).call(this,d)}else this.style.removeProperty("min-width"),this.style.removeProperty("min-height"),h_(this,b4,b5).call(this);d.removeProperty("--media-menu-transition-in")},b8=new WeakSet,b9=function(a){var b;if(a.stopPropagation(),a.composedPath().includes(hY(this,ca,cb))){null==(b=hY(this,bN))||b.focus(),this.hidden=!0;return}let c=h_(this,ck,cl).call(this,a);!c||c.hasAttribute("disabled")||(h_(this,co,cp).call(this,c),this.handleSelect(a))},ca=new WeakSet,cb=function(){var a;return null==(a=this.shadowRoot.querySelector('slot[name="header"]').assignedElements({flatten:!0}))?void 0:a.find(a=>a.matches('button[part~="back"]'))},cc=new WeakSet,cd=function(a){if(a.target===this)return;h_(this,ce,cf).call(this);let b=Array.from(this.querySelectorAll('[role="menuitem"][aria-haspopup]'));for(let c of b)c.invokeTargetElement!=a.target&&("open"!=a.newState||"true"!=c.getAttribute("aria-expanded")||c.invokeTargetElement.hidden||c.invokeTargetElement.dispatchEvent(new hV({relatedTarget:c})));for(let a of b)a.setAttribute("aria-expanded",`${!a.submenuElement.hidden}`);h_(this,b6,b7).call(this,!0)},ce=new WeakSet,cf=function(){let a=this.querySelector('[role="menuitem"] > [role="menu"]:not([hidden])');this.container.classList.toggle("has-expanded",!!a)},cg=new WeakSet,ch=function(a){var b;dR(this,a.relatedTarget)||(hY(this,bR)&&(null==(b=hY(this,bN))||b.focus()),hY(this,bO)&&hY(this,bO)!==a.relatedTarget&&!this.hidden&&(this.hidden=!0))},ci=new WeakSet,cj=function(a){var b,c,d,e,f;let{key:g,ctrlKey:h,altKey:i,metaKey:j}=a;if(!h&&!i&&!j&&this.keysUsed.includes(g))if(a.preventDefault(),a.stopPropagation(),"Tab"===g){if(hY(this,bR)){this.hidden=!0;return}a.shiftKey?null==(c=null==(b=this.previousElementSibling)?void 0:b.focus)||c.call(b):null==(e=null==(d=this.nextElementSibling)?void 0:d.focus)||e.call(d),this.blur()}else"Escape"===g?(null==(f=hY(this,bN))||f.focus(),hY(this,bR)&&(this.hidden=!0)):"Enter"===g||" "===g?this.handleSelect(a):this.handleMove(a)},ck=new WeakSet,cl=function(a){return a.composedPath().find(a=>["menuitemradio","menuitemcheckbox"].includes(a.role))},cm=new WeakSet,cn=function(){return this.items.find(a=>0===a.tabIndex)},co=new WeakSet,cp=function(a){for(let b of this.items)b.tabIndex=b===a?0:-1},cq=new WeakSet,cr=function(a,b){let c=[...this.checkedItems];"radio"===a.type&&this.radioGroupItems.forEach(a=>a.checked=!1),b?a.checked=!a.checked:a.checked=!0,this.checkedItems.some((a,b)=>a!=c[b])&&this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))},h5.shadowRootOptions={mode:"open"},h5.getTemplateHTML=function(a){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-menu-background, var(--media-control-background, var(--media-secondary-color, var(--_menu-bg))));
        border-radius: var(--media-menu-border-radius);
        border: var(--media-menu-border, none);
        display: var(--media-menu-display, inline-flex);
        transition: var(--media-menu-transition-in,
          visibility 0s,
          opacity .2s ease-out,
          transform .15s ease-out,
          left .2s ease-in-out,
          min-width .2s ease-in-out,
          min-height .2s ease-in-out
        ) !important;
        
        visibility: var(--media-menu-visibility, visible);
        opacity: var(--media-menu-opacity, 1);
        max-height: var(--media-menu-max-height, var(--_menu-max-height, 300px));
        transform: var(--media-menu-transform-in, translateY(0) scale(1));
        flex-direction: column;
        
        min-height: 0;
        position: relative;
        bottom: var(--_menu-bottom);
        box-sizing: border-box;
      } 

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([hidden]) {
        transition: var(--media-menu-transition-out,
          visibility .15s ease-in,
          opacity .15s ease-in,
          transform .15s ease-in
        ) !important;
        visibility: var(--media-menu-hidden-visibility, hidden);
        opacity: var(--media-menu-hidden-opacity, 0);
        max-height: var(--media-menu-hidden-max-height,
          var(--media-menu-max-height, var(--_menu-max-height, 300px)));
        transform: var(--media-menu-transform-out, translateY(2px) scale(.99));
        pointer-events: none;
      }

      :host([slot="submenu"]) {
        background: none;
        width: 100%;
        min-height: 100%;
        position: absolute;
        bottom: 0;
        right: -100%;
      }

      #container {
        display: flex;
        flex-direction: column;
        min-height: 0;
        transition: transform .2s ease-out;
        transform: translate(0, 0);
      }

      #container.has-expanded {
        transition: transform .2s ease-in;
        transform: translate(-100%, 0);
      }

      button {
        background: none;
        color: inherit;
        border: none;
        padding: 0;
        font: inherit;
        outline: inherit;
        display: inline-flex;
        align-items: center;
      }

      slot[name="header"][hidden] {
        display: none;
      }

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .7em;
        border-bottom: 1px solid rgb(255 255 255 / .25);
        cursor: var(--media-cursor, default);
      }

      slot[name="header"] > button[part~="back"],
      slot[name="header"]::slotted(button[part~="back"]) {
        cursor: var(--media-cursor, pointer);
      }

      svg[part~="back"] {
        height: var(--media-menu-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
        margin-right: .5ch;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap);
        flex-direction: var(--media-menu-flex-direction, column);
        overflow: var(--media-menu-overflow, hidden auto);
        display: flex;
        min-height: 0;
      }

      :host([role="menu"]) slot:not([name]) {
        padding-block: .4em;
      }

      slot:not([name])::slotted([role="menu"]) {
        background: none;
      }

      media-chrome-menu-item > span {
        margin-right: .5ch;
        max-width: var(--media-menu-item-max-width);
        text-overflow: ellipsis;
        overflow: hidden;
      }
    </style>
    <style id="layout-row" media="width:0">

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .5em;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap, .25em);
        flex-direction: var(--media-menu-flex-direction, row);
        padding-inline: .5em;
      }

      media-chrome-menu-item {
        padding: .3em .5em;
      }

      media-chrome-menu-item[aria-checked="true"] {
        background: var(--media-menu-item-checked-background, rgb(255 255 255 / .2));
      }

      
      media-chrome-menu-item::part(checked-indicator) {
        display: var(--media-menu-item-checked-indicator-display, none);
      }
    </style>
    <div id="container">
      <slot name="header" hidden>
        <button part="back button" aria-label="Back to previous menu">
          <slot name="back-icon">
            <svg aria-hidden="true" viewBox="0 0 20 24" part="back indicator">
              <path d="m11.88 17.585.742-.669-4.2-4.665 4.2-4.666-.743-.669-4.803 5.335 4.803 5.334Z"/>
            </svg>
          </slot>
          <slot name="title"></slot>
        </button>
      </slot>
      <slot></slot>
    </div>
    <slot name="checked-indicator" hidden></slot>
  `},dF.customElements.get("media-chrome-menu")||dF.customElements.define("media-chrome-menu",h5);var h8=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},h9=(a,b,c)=>(h8(a,b,"read from private field"),c?c.call(a):b.get(a)),ia=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},ib=(a,b,c,d)=>(h8(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),ic=(a,b,c)=>(h8(a,b,"access private method"),c),id="type",ie="value",ig="checked",ih="disabled",ii=class extends dF.HTMLElement{constructor(){if(super(),ia(this,cu),ia(this,cw),ia(this,cy),ia(this,cB),ia(this,cD),ia(this,cF),ia(this,cs,!1),ia(this,ct,void 0),ia(this,cA,()=>{var a,b;this.setAttribute("submenusize",`${this.submenuElement.items.length}`);let c=this.shadowRoot.querySelector('slot[name="description"]'),d=null==(a=this.submenuElement.checkedItems)?void 0:a[0],e=null!=(b=null==d?void 0:d.dataset.description)?b:null==d?void 0:d.text,f=dG.createElement("span");f.textContent=null!=e?e:"",c.replaceChildren(f)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=dM(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}this.shadowRoot.addEventListener("slotchange",this)}static get observedAttributes(){return[id,ih,ig,ie]}enable(){this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1"),ij(this)&&!this.hasAttribute("aria-checked")&&this.setAttribute("aria-checked","false"),this.addEventListener("click",this),this.addEventListener("keydown",this)}disable(){this.removeAttribute("tabindex"),this.removeEventListener("click",this),this.removeEventListener("keydown",this),this.removeEventListener("keyup",this)}handleEvent(a){switch(a.type){case"slotchange":ic(this,cu,cv).call(this,a);break;case"click":this.handleClick(a);break;case"keydown":ic(this,cD,cE).call(this,a);break;case"keyup":ic(this,cB,cC).call(this,a)}}attributeChangedCallback(a,b,c){a===ig&&ij(this)&&!h9(this,cs)?this.setAttribute("aria-checked",null!=c?"true":"false"):a===id&&c!==b?this.role="menuitem"+c:a===ih&&c!==b&&(null==c?this.enable():this.disable())}connectedCallback(){this.hasAttribute(ih)||this.enable(),this.role="menuitem"+this.type,ib(this,ct,function a(b,c){if(!b)return null;let{host:d}=b.getRootNode();return!c&&d?a(b,d):(null==c?void 0:c.items)?c:a(c,null==c?void 0:c.parentNode)}(this,this.parentNode)),ic(this,cF,cG).call(this)}disconnectedCallback(){this.disable(),ic(this,cF,cG).call(this),ib(this,ct,null)}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(a){this.setAttribute("invoketarget",`${a}`)}get invokeTargetElement(){var a;return this.invokeTarget?null==(a=dU(this))?void 0:a.querySelector(`#${this.invokeTarget}`):this.submenuElement}get submenuElement(){return this.shadowRoot.querySelector('slot[name="submenu"]').assignedElements({flatten:!0})[0]}get type(){var a;return null!=(a=this.getAttribute(id))?a:""}set type(a){this.setAttribute(id,`${a}`)}get value(){var a;return null!=(a=this.getAttribute(ie))?a:this.text}set value(a){this.setAttribute(ie,a)}get text(){var a;return(null!=(a=this.textContent)?a:"").trim()}get checked(){if(ij(this))return"true"===this.getAttribute("aria-checked")}set checked(a){ij(this)&&(ib(this,cs,!0),this.setAttribute("aria-checked",a?"true":"false"),a?this.part.add("checked"):this.part.remove("checked"))}handleClick(a){!ij(this)&&this.invokeTargetElement&&dR(this,a.target)&&this.invokeTargetElement.dispatchEvent(new hV({relatedTarget:this}))}get keysUsed(){return["Enter"," "]}};function ij(a){return"radio"===a.type||"checkbox"===a.type}cs=new WeakMap,ct=new WeakMap,cu=new WeakSet,cv=function(a){let b=a.target;if(!(null==b?void 0:b.name))for(let a of b.assignedNodes({flatten:!0}))a instanceof Text&&""===a.textContent.trim()&&a.remove();"submenu"===b.name&&(this.submenuElement?ic(this,cw,cx).call(this):ic(this,cy,cz).call(this))},cw=new WeakSet,cx=async function(){this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",`${!this.submenuElement.hidden}`),this.submenuElement.addEventListener("change",h9(this,cA)),this.submenuElement.addEventListener("addmenuitem",h9(this,cA)),this.submenuElement.addEventListener("removemenuitem",h9(this,cA)),h9(this,cA).call(this)},cy=new WeakSet,cz=function(){this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"),this.submenuElement.removeEventListener("change",h9(this,cA)),this.submenuElement.removeEventListener("addmenuitem",h9(this,cA)),this.submenuElement.removeEventListener("removemenuitem",h9(this,cA)),h9(this,cA).call(this)},cA=new WeakMap,cB=new WeakSet,cC=function(a){let{key:b}=a;this.keysUsed.includes(b)?this.handleClick(a):this.removeEventListener("keyup",ic(this,cB,cC))},cD=new WeakSet,cE=function(a){let{metaKey:b,altKey:c,key:d}=a;b||c||!this.keysUsed.includes(d)?this.removeEventListener("keyup",ic(this,cB,cC)):this.addEventListener("keyup",ic(this,cB,cC),{once:!0})},cF=new WeakSet,cG=function(){var a;let b=null==(a=h9(this,ct))?void 0:a.radioGroupItems;if(!b)return;let c=b.filter(a=>"true"===a.getAttribute("aria-checked")).pop();for(let a of(c||(c=b[0]),b))a.setAttribute("aria-checked","false");null==c||c.setAttribute("aria-checked","true")},ii.shadowRootOptions={mode:"open"},ii.getTemplateHTML=function(a){return`
    <style>
      :host {
        transition: var(--media-menu-item-transition,
          background .15s linear,
          opacity .2s ease-in-out
        );
        outline: var(--media-menu-item-outline, 0);
        outline-offset: var(--media-menu-item-outline-offset, -1px);
        cursor: var(--media-cursor, pointer);
        display: flex;
        align-items: center;
        align-self: stretch;
        justify-self: stretch;
        white-space: nowrap;
        white-space-collapse: collapse;
        text-wrap: nowrap;
        padding: .4em .8em .4em 1em;
      }

      :host(:focus-visible) {
        box-shadow: var(--media-menu-item-focus-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: var(--media-menu-item-hover-outline, 0);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host(:hover) {
        cursor: var(--media-cursor, pointer);
        background: var(--media-menu-item-hover-background, rgb(92 92 102 / .5));
        outline: var(--media-menu-item-hover-outline);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host([aria-checked="true"]) {
        background: var(--media-menu-item-checked-background);
      }

      :host([hidden]) {
        display: none;
      }

      :host([disabled]) {
        pointer-events: none;
        color: rgba(255, 255, 255, .3);
      }

      slot:not([name]) {
        width: 100%;
      }

      slot:not([name="submenu"]) {
        display: inline-flex;
        align-items: center;
        transition: inherit;
        opacity: var(--media-menu-item-opacity, 1);
      }

      slot[name="description"] {
        justify-content: end;
      }

      slot[name="description"] > span {
        display: inline-block;
        margin-inline: 1em .2em;
        max-width: var(--media-menu-item-description-max-width, 100px);
        text-overflow: ellipsis;
        overflow: hidden;
        font-size: .8em;
        font-weight: 400;
        text-align: right;
        position: relative;
        top: .04em;
      }

      slot[name="checked-indicator"] {
        display: none;
      }

      :host(:is([role="menuitemradio"],[role="menuitemcheckbox"])) slot[name="checked-indicator"] {
        display: var(--media-menu-item-checked-indicator-display, inline-block);
      }

      
      svg, img, ::slotted(svg), ::slotted(img) {
        height: var(--media-menu-item-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
      }

      
      [part~="indicator"],
      ::slotted([part~="indicator"]) {
        fill: var(--media-menu-item-indicator-fill,
          var(--media-icon-color, var(--media-primary-color, rgb(238 238 238))));
        height: var(--media-menu-item-indicator-height, 1.25em);
        margin-right: .5ch;
      }

      [part~="checked-indicator"] {
        visibility: hidden;
      }

      :host([aria-checked="true"]) [part~="checked-indicator"] {
        visibility: visible;
      }
    </style>
    <slot name="checked-indicator">
      <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
        <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
      </svg>
    </slot>
    <slot name="prefix"></slot>
    <slot></slot>
    <slot name="description"></slot>
    <slot name="suffix">
      ${this.getSuffixSlotInnerHTML(a)}
    </slot>
    <slot name="submenu"></slot>
  `},ii.getSuffixSlotInnerHTML=function(a){return""},dF.customElements.get("media-chrome-menu-item")||dF.customElements.define("media-chrome-menu-item",ii);var ik=class extends h5{get anchorElement(){return"auto"!==this.anchor?super.anchorElement:dN(this).querySelector("media-settings-menu-button")}};ik.getTemplateHTML=function(a){return`
    ${h5.getTemplateHTML(a)}
    <style>
      :host {
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
        min-width: var(--media-settings-menu-min-width, 170px);
        border-radius: 2px 2px 0 0;
        overflow: hidden;
      }

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([role="menu"]) {
        
        justify-content: end;
      }

      slot:not([name]) {
        justify-content: var(--media-settings-menu-justify-content);
        flex-direction: var(--media-settings-menu-flex-direction, column);
        overflow: visible;
      }

      #container.has-expanded {
        --media-settings-menu-item-opacity: 0;
      }
    </style>
  `},dF.customElements.get("media-settings-menu")||dF.customElements.define("media-settings-menu",ik);var il=class extends ii{};il.shadowRootOptions={mode:"open"},il.getTemplateHTML=function(a){return`
    ${ii.getTemplateHTML.call(this,a)}
    <style>
      slot:not([name="submenu"]) {
        opacity: var(--media-settings-menu-item-opacity, var(--media-menu-item-opacity));
      }

      :host([aria-expanded="true"]:hover) {
        background: transparent;
      }
    </style>
  `},il.getSuffixSlotInnerHTML=function(a){return`
    <svg aria-hidden="true" viewBox="0 0 20 24">
      <path d="m8.12 17.585-.742-.669 4.2-4.665-4.2-4.666.743-.669 4.803 5.335-4.803 5.334Z"/>
    </svg>
  `},dF.customElements.get("media-settings-menu-item")||dF.customElements.define("media-settings-menu-item",il);var im=class extends fz{connectedCallback(){super.connectedCallback(),this.invokeTargetElement&&this.setAttribute("aria-haspopup","menu")}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(a){this.setAttribute("invoketarget",`${a}`)}get invokeTargetElement(){var a;return this.invokeTarget?null==(a=dU(this))?void 0:a.querySelector(`#${this.invokeTarget}`):null}handleClick(){var a;null==(a=this.invokeTargetElement)||a.dispatchEvent(new hV({relatedTarget:this}))}};dF.customElements.get("media-chrome-menu-button")||dF.customElements.define("media-chrome-menu-button",im);var io=class extends im{static get observedAttributes(){return[...super.observedAttributes,"target"]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",dx("settings"))}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:dN(this).querySelector("media-settings-menu")}};io.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
      </svg>
    </slot>
  `},io.getTooltipContentHTML=function(){return dx("Settings")},dF.customElements.get("media-settings-menu-button")||dF.customElements.define("media-settings-menu-button",io);var ip=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iq=(a,b,c)=>(ip(a,b,"read from private field"),c?c.call(a):b.get(a)),ir=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},is=(a,b,c,d)=>(ip(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),it=(a,b,c)=>(ip(a,b,"access private method"),c),iu=class extends h5{constructor(){super(...arguments),ir(this,cJ),ir(this,cL),ir(this,cH,[]),ir(this,cI,void 0)}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_AUDIO_TRACK_LIST,da.MEDIA_AUDIO_TRACK_ENABLED,da.MEDIA_AUDIO_TRACK_UNAVAILABLE]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===da.MEDIA_AUDIO_TRACK_ENABLED&&b!==c)this.value=c;else if(a===da.MEDIA_AUDIO_TRACK_LIST&&b!==c){var d;is(this,cH,null==(d=null!=c?c:"")?void 0:d.split(/\s+/).map(dn)),it(this,cJ,cK).call(this)}}connectedCallback(){super.connectedCallback(),this.addEventListener("change",it(this,cL,cM))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",it(this,cL,cM))}get anchorElement(){var a;return"auto"!==this.anchor?super.anchorElement:null==(a=dN(this))?void 0:a.querySelector("media-audio-track-menu-button")}get mediaAudioTrackList(){return iq(this,cH)}set mediaAudioTrackList(a){is(this,cH,a),it(this,cJ,cK).call(this)}get mediaAudioTrackEnabled(){var a;return null!=(a=d0(this,da.MEDIA_AUDIO_TRACK_ENABLED))?a:""}set mediaAudioTrackEnabled(a){d1(this,da.MEDIA_AUDIO_TRACK_ENABLED,a)}};cH=new WeakMap,cI=new WeakMap,cJ=new WeakSet,cK=function(){if(iq(this,cI)===JSON.stringify(this.mediaAudioTrackList))return;is(this,cI,JSON.stringify(this.mediaAudioTrackList));let a=this.mediaAudioTrackList;for(let b of(this.defaultSlot.textContent="",a)){let a=h0({type:"radio",text:this.formatMenuItemText(b.label,b),value:`${b.id}`,checked:b.enabled});a.prepend(h1(this,"checked-indicator")),this.defaultSlot.append(a)}},cL=new WeakSet,cM=function(){if(null==this.value)return;let a=new dF.CustomEvent(c6.MEDIA_AUDIO_TRACK_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},dF.customElements.get("media-audio-track-menu")||dF.customElements.define("media-audio-track-menu",iu);var iv=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M11 17H9.5V7H11v10Zm-3-3H6.5v-4H8v4Zm6-5h-1.5v6H14V9Zm3 7h-1.5V8H17v8Z"/>
  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/>
</svg>`,iw=class extends im{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_AUDIO_TRACK_ENABLED,da.MEDIA_AUDIO_TRACK_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",dx("Audio"))}get invokeTargetElement(){var a;return void 0!=this.invokeTarget?super.invokeTargetElement:null==(a=dN(this))?void 0:a.querySelector("media-audio-track-menu")}get mediaAudioTrackEnabled(){var a;return null!=(a=d0(this,da.MEDIA_AUDIO_TRACK_ENABLED))?a:""}set mediaAudioTrackEnabled(a){d1(this,da.MEDIA_AUDIO_TRACK_ENABLED,a)}};iw.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${iv}</slot>
  `},iw.getTooltipContentHTML=function(){return dx("Audio")},dF.customElements.get("media-audio-track-menu-button")||dF.customElements.define("media-audio-track-menu-button",iw);var ix=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iy=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},iz=(a,b,c)=>(ix(a,b,"access private method"),c),iA=`
  <svg aria-hidden="true" viewBox="0 0 26 24" part="captions-indicator indicator">
    <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
  </svg>`,iB=class extends h5{constructor(){super(...arguments),iy(this,cO),iy(this,cQ),iy(this,cN,void 0)}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_SUBTITLES_LIST,da.MEDIA_SUBTITLES_SHOWING]}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_SUBTITLES_LIST&&b!==c?iz(this,cO,cP).call(this):a===da.MEDIA_SUBTITLES_SHOWING&&b!==c&&(this.value=c)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",iz(this,cQ,cR))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",iz(this,cQ,cR))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:dN(this).querySelector("media-captions-menu-button")}get mediaSubtitlesList(){return iC(this,da.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(a){iD(this,da.MEDIA_SUBTITLES_LIST,a)}get mediaSubtitlesShowing(){return iC(this,da.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(a){iD(this,da.MEDIA_SUBTITLES_SHOWING,a)}};cN=new WeakMap,cO=new WeakSet,cP=function(){var a,b,c,d;if(ix(this,b=cN,"read from private field"),b.get(this)===JSON.stringify(this.mediaSubtitlesList))return;c=cN,d=JSON.stringify(this.mediaSubtitlesList),ix(this,c,"write to private field"),c.set(this,d),this.defaultSlot.textContent="";let e=!this.value,f=h0({type:"radio",text:this.formatMenuItemText(dx("Off")),value:"off",checked:e});for(let b of(f.prepend(h1(this,"checked-indicator")),this.defaultSlot.append(f),this.mediaSubtitlesList)){let c=h0({type:"radio",text:this.formatMenuItemText(b.label,b),value:eu(b),checked:this.value==eu(b)});c.prepend(h1(this,"checked-indicator")),"captions"===(null!=(a=b.kind)?a:"subs")&&c.append(h1(this,"captions-indicator")),this.defaultSlot.append(c)}},cQ=new WeakSet,cR=function(){let a=this.mediaSubtitlesShowing,b=this.getAttribute(da.MEDIA_SUBTITLES_SHOWING),c=this.value!==b;if((null==a?void 0:a.length)&&c&&this.dispatchEvent(new dF.CustomEvent(c6.MEDIA_DISABLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:a})),!this.value||!c)return;let d=new dF.CustomEvent(c6.MEDIA_SHOW_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(d)},iB.getTemplateHTML=function(a){return`
    ${h5.getTemplateHTML(a)}
    <slot name="captions-indicator" hidden>${iA}</slot>
  `};var iC=(a,b)=>{let c=a.getAttribute(b);return c?es(c):[]},iD=(a,b,c)=>{if(!(null==c?void 0:c.length))return void a.removeAttribute(b);let d=ev(c);a.getAttribute(b)!==d&&a.setAttribute(b,d)};dF.customElements.get("media-captions-menu")||dF.customElements.define("media-captions-menu",iB);var iE=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,iF=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,iG=a=>{a.setAttribute("aria-checked",ez(a).toString())},iH=class extends im{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_SUBTITLES_LIST,da.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",dx("closed captions")),iG(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_SUBTITLES_SHOWING&&iG(this)}get invokeTargetElement(){var a;return void 0!=this.invokeTarget?super.invokeTargetElement:null==(a=dN(this))?void 0:a.querySelector("media-captions-menu")}get mediaSubtitlesList(){return iI(this,da.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(a){iJ(this,da.MEDIA_SUBTITLES_LIST,a)}get mediaSubtitlesShowing(){return iI(this,da.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(a){iJ(this,da.MEDIA_SUBTITLES_SHOWING,a)}};iH.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${iE}</slot>
      <slot name="off">${iF}</slot>
    </slot>
  `},iH.getTooltipContentHTML=function(){return dx("Captions")};var iI=(a,b)=>{let c=a.getAttribute(b);return c?es(c):[]},iJ=(a,b,c)=>{if(!(null==c?void 0:c.length))return void a.removeAttribute(b);let d=ev(c);a.getAttribute(b)!==d&&a.setAttribute(b,d)};dF.customElements.get("media-captions-menu-button")||dF.customElements.define("media-captions-menu-button",iH);var iK=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iL=(a,b,c)=>(iK(a,b,"read from private field"),c?c.call(a):b.get(a)),iM=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},iN=(a,b,c)=>(iK(a,b,"access private method"),c),iO="rates",iP=class extends h5{constructor(){super(),iM(this,cT),iM(this,cV),iM(this,cS,new eq(this,iO,{defaultValue:gG})),iN(this,cT,cU).call(this)}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PLAYBACK_RATE,iO]}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===da.MEDIA_PLAYBACK_RATE&&b!=c?this.value=c:a===iO&&b!=c&&(iL(this,cS).value=c,iN(this,cT,cU).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",iN(this,cV,cW))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",iN(this,cV,cW))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:dN(this).querySelector("media-playback-rate-menu-button")}get rates(){return iL(this,cS)}set rates(a){a?Array.isArray(a)?iL(this,cS).value=a.join(" "):"string"==typeof a&&(iL(this,cS).value=a):iL(this,cS).value="",iN(this,cT,cU).call(this)}get mediaPlaybackRate(){return dY(this,da.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){dZ(this,da.MEDIA_PLAYBACK_RATE,a)}};cS=new WeakMap,cT=new WeakSet,cU=function(){for(let a of(this.defaultSlot.textContent="",iL(this,cS))){let b=h0({type:"radio",text:this.formatMenuItemText(`${a}x`,a),value:a,checked:this.mediaPlaybackRate===Number(a)});b.prepend(h1(this,"checked-indicator")),this.defaultSlot.append(b)}},cV=new WeakSet,cW=function(){if(!this.value)return;let a=new dF.CustomEvent(c6.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},dF.customElements.get("media-playback-rate-menu")||dF.customElements.define("media-playback-rate-menu",iP);var iQ=class extends im{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_PLAYBACK_RATE]}constructor(){var a;super(),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${null!=(a=this.mediaPlaybackRate)?a:1}x`}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===da.MEDIA_PLAYBACK_RATE){let a=c?+c:0/0,b=Number.isNaN(a)?1:a;this.container.innerHTML=`${b}x`,this.setAttribute("aria-label",dx("Playback rate {playbackRate}",{playbackRate:b}))}}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:dN(this).querySelector("media-playback-rate-menu")}get mediaPlaybackRate(){return dY(this,da.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){dZ(this,da.MEDIA_PLAYBACK_RATE,a)}};iQ.getSlotTemplateHTML=function(a){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
      
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${a.mediaplaybackrate||1}x</slot>
  `},iQ.getTooltipContentHTML=function(){return dx("Playback rate")},dF.customElements.get("media-playback-rate-menu-button")||dF.customElements.define("media-playback-rate-menu-button",iQ);var iR=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iS=(a,b,c)=>(iR(a,b,"read from private field"),c?c.call(a):b.get(a)),iT=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},iU=(a,b,c,d)=>(iR(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),iV=(a,b,c)=>(iR(a,b,"access private method"),c),iW=class extends h5{constructor(){super(...arguments),iT(this,cZ),iT(this,c_),iT(this,cX,[]),iT(this,cY,{})}static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_RENDITION_LIST,da.MEDIA_RENDITION_SELECTED,da.MEDIA_RENDITION_UNAVAILABLE,da.MEDIA_HEIGHT]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===da.MEDIA_RENDITION_SELECTED&&b!==c)this.value=null!=c?c:"auto",iV(this,cZ,c$).call(this);else if(a===da.MEDIA_RENDITION_LIST&&b!==c)iU(this,cX,null==c?void 0:c.split(/\s+/).map(dl)),iV(this,cZ,c$).call(this);else a===da.MEDIA_HEIGHT&&b!==c&&iV(this,cZ,c$).call(this)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",iV(this,c_,c0))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",iV(this,c_,c0))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:dN(this).querySelector("media-rendition-menu-button")}get mediaRenditionList(){return iS(this,cX)}set mediaRenditionList(a){iU(this,cX,a),iV(this,cZ,c$).call(this)}get mediaRenditionSelected(){return d0(this,da.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(a){d1(this,da.MEDIA_RENDITION_SELECTED,a)}get mediaHeight(){return dY(this,da.MEDIA_HEIGHT)}set mediaHeight(a){dZ(this,da.MEDIA_HEIGHT,a)}};cX=new WeakMap,cY=new WeakMap,cZ=new WeakSet,c$=function(){if(iS(this,cY).mediaRenditionList===JSON.stringify(this.mediaRenditionList)&&iS(this,cY).mediaHeight===this.mediaHeight)return;iS(this,cY).mediaRenditionList=JSON.stringify(this.mediaRenditionList),iS(this,cY).mediaHeight=this.mediaHeight;let a=this.mediaRenditionList.sort((a,b)=>b.height-a.height);for(let b of a)b.selected=b.id===this.mediaRenditionSelected;this.defaultSlot.textContent="";let b=!this.mediaRenditionSelected;for(let c of a){let a=h0({type:"radio",text:this.formatMenuItemText(`${Math.min(c.width,c.height)}p`,c),value:`${c.id}`,checked:c.selected&&!b});a.prepend(h1(this,"checked-indicator")),this.defaultSlot.append(a)}let c=h0({type:"radio",text:b?this.formatMenuItemText(`${dx("Auto")} (${this.mediaHeight}p)`):this.formatMenuItemText(dx("Auto")),value:"auto",checked:b}),d=this.mediaHeight>0?`${dx("Auto")} (${this.mediaHeight}p)`:dx("Auto");c.dataset.description=d,c.prepend(h1(this,"checked-indicator")),this.defaultSlot.append(c)},c_=new WeakSet,c0=function(){if(null==this.value)return;let a=new dF.CustomEvent(c6.MEDIA_RENDITION_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},dF.customElements.get("media-rendition-menu")||dF.customElements.define("media-rendition-menu",iW);var iX=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M13.5 2.5h2v6h-2v-2h-11v-2h11v-2Zm4 2h4v2h-4v-2Zm-12 4h2v6h-2v-2h-3v-2h3v-2Zm4 2h12v2h-12v-2Zm1 4h2v6h-2v-2h-8v-2h8v-2Zm4 2h7v2h-7v-2Z" />
</svg>`,iY=class extends im{static get observedAttributes(){return[...super.observedAttributes,da.MEDIA_RENDITION_SELECTED,da.MEDIA_RENDITION_UNAVAILABLE,da.MEDIA_HEIGHT]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",dx("quality"))}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:dN(this).querySelector("media-rendition-menu")}get mediaRenditionSelected(){return d0(this,da.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(a){d1(this,da.MEDIA_RENDITION_SELECTED,a)}get mediaHeight(){return dY(this,da.MEDIA_HEIGHT)}set mediaHeight(a){dZ(this,da.MEDIA_HEIGHT,a)}};iY.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${iX}</slot>
  `},iY.getTooltipContentHTML=function(){return dx("Quality")},dF.customElements.get("media-rendition-menu-button")||dF.customElements.define("media-rendition-menu-button",iY);var iZ=null==(c2=null==(c1=dF.document)?void 0:c1.createElement)?void 0:c2.call(c1,"template");iZ&&(iZ.innerHTML=`
    <style>
      :host {
        --_primary-color: var(--media-primary-color, #fff);
        --_secondary-color: var(--media-secondary-color, rgb(0 0 0 / .75));

        --media-icon-color: var(--_primary-color);
        --media-range-thumb-background: var(--_primary-color);
        --media-range-bar-color: var(--_primary-color);
        --media-control-background: transparent;
        --media-control-hover-background: transparent;
        --media-range-track-border-radius: 3px;
        --media-time-range-buffered-color: rgba(255, 255, 255, 0.4);
        --media-range-track-background: rgba(255, 255, 255, 0.5);
        --media-range-thumb-opacity: 0;
        --media-preview-thumbnail-border-radius: 2px;
        --media-tooltip-display: none;

        color: var(--_primary-color);
      }

      @supports (color: color-mix(in srgb, red, blue)) {
        :host {
          --_secondary-color: color-mix(in srgb, var(--media-secondary-color, #000) 75%, transparent);
        }
      }

      media-control-bar {
        --media-control-padding: 2px;
        background: var(--_secondary-color);
        align-items: center;
        height: 30px;
        border-radius: 4px;
        margin: 0 5px 5px;
        padding-inline: 2px;
      }

      media-controller[breakpointsm] media-control-bar {
        --media-control-padding: 4px;
        height: 38px;
        border-radius: 8px;
        padding-inline: 5px;
      }

      media-controller[breakpointmd] media-control-bar {
        height: 46px;
        margin: 0 8px 8px;
      }

      media-controller[breakpointlg] media-control-bar,
      media-controller[breakpointxl] media-control-bar {
        padding-inline: 7px;
      }

      .live-controls-left {
        margin-right: auto;
      }

      media-time-range,
      media-live-button,
      media-time-display,
      media-text-display,
      media-playback-rate-button[role='button'] {
        color: inherit;
      }

      [disabled]:not(media-live-button) {
        opacity: 60%;
        cursor: not-allowed;
      }

      
      media-seek-backward-button {
        display: var(--media-control-display, var(--media-seek-backward-button-display, none));
      }

      media-seek-forward-button {
        display: var(--media-control-display, var(--media-seek-forward-button-display, none));
      }

      media-pip-button {
        display: var(--media-control-display, var(--media-pip-button-display, none));
      }
    </style>

    <template partial="PlayButton">
      <media-play-button part="play button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="play">
          <path d="m6.73 20.93 14.05-8.54a.46.46 0 0 0 0-.78L6.73 3.07a.48.48 0 0 0-.73.39v17.07a.48.48 0 0 0 .73.4Z" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="pause">
          <path
            d="M6 19.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v15ZM14.5 4a.5.5 0 0 0-.5.5v15a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5h-3Z"
          />
        </svg>
      </media-play-button>
    </template>

    <template partial="MuteButton">
      <media-mute-button part="mute button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="high">
          <path
            d="m11.14 4.86-4 4a.49.49 0 0 1-.35.14H3.25a.25.25 0 0 0-.25.25v5.5a.25.25 0 0 0 .25.25h3.54a.49.49 0 0 1 .36.15l4 4a.5.5 0 0 0 .85-.36V5.21a.5.5 0 0 0-.86-.35Zm2.74-1.56v1.52A7.52 7.52 0 0 1 19.47 12a7.52 7.52 0 0 1-5.59 7.18v1.52A9 9 0 0 0 21 12a9 9 0 0 0-7.12-8.7Zm3.56 8.7a5.49 5.49 0 0 0-3.56-5.1v1.66a3.93 3.93 0 0 1 0 6.88v1.66a5.49 5.49 0 0 0 3.56-5.1Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="medium">
          <path
            d="m11.14 4.853-4 4a.49.49 0 0 1-.35.14H3.25a.25.25 0 0 0-.25.25v5.5a.25.25 0 0 0 .25.25h3.54a.49.49 0 0 1 .36.15l4 4a.5.5 0 0 0 .85-.36V5.203a.5.5 0 0 0-.86-.35Zm6.3 7.14a5.49 5.49 0 0 0-3.56-5.1v1.66a3.93 3.93 0 0 1 0 6.88v1.66a5.49 5.49 0 0 0 3.56-5.1Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="low">
          <path
            d="m11.14 4.853-4 4a.49.49 0 0 1-.35.14H3.25a.25.25 0 0 0-.25.25v5.5a.25.25 0 0 0 .25.25h3.54a.49.49 0 0 1 .36.15l4 4a.5.5 0 0 0 .85-.36V5.203a.5.5 0 0 0-.86-.35Zm6.3 7.14a5.49 5.49 0 0 0-3.56-5.1v1.66a3.93 3.93 0 0 1 0 6.88v1.66a5.49 5.49 0 0 0 3.56-5.1Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="off">
          <path
            d="m3 4.05 4.48 4.47-.33.33a.49.49 0 0 1-.36.15H3.25a.25.25 0 0 0-.25.25v5.5a.25.25 0 0 0 .25.25h3.54a.49.49 0 0 1 .36.15l4 4a.48.48 0 0 0 .36.15.5.5 0 0 0 .5-.5v-5.75l4.67 4.66a7.71 7.71 0 0 1-2.79 1.47v1.52a9.32 9.32 0 0 0 3.87-1.91L20 21l1-1L4.06 3 3 4.05Zm5.36 5.36 2.39 2.39V17L8 14.26a1.74 1.74 0 0 0-1.24-.51H4.25v-3.5h2.54A1.74 1.74 0 0 0 8 9.74l.36-.33ZM19.47 12a7.19 7.19 0 0 1-.89 3.47l1.11 1.1A8.64 8.64 0 0 0 21 12a9 9 0 0 0-7.12-8.7v1.52A7.52 7.52 0 0 1 19.47 12ZM12 8.88V5.21a.5.5 0 0 0-.5-.5.48.48 0 0 0-.36.15L9.56 6.44 12 8.88ZM15.91 12a4.284 4.284 0 0 1-.07.72l1.22 1.22a5.2 5.2 0 0 0 .38-1.94 5.49 5.49 0 0 0-3.56-5.1v1.66A4 4 0 0 1 15.91 12Z"
          />
        </svg>
      </media-mute-button>
    </template>

    <template partial="CaptionsButton">
      <media-captions-button part="captions button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="on">
          <path
            d="M22.832 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.41 10.1a3.63 3.63 0 0 1-1.51.32 4.76 4.76 0 0 1-1.63-.27 4 4 0 0 1-1.28-.83 3.67 3.67 0 0 1-.84-1.26 4.23 4.23 0 0 1-.3-1.63 4.28 4.28 0 0 1 .3-1.64 3.53 3.53 0 0 1 .84-1.21 3.89 3.89 0 0 1 1.29-.8 4.76 4.76 0 0 1 1.63-.27 4.06 4.06 0 0 1 1.35.24c.225.091.44.205.64.34a2.7 2.7 0 0 1 .55.52l-1.27 1a1.79 1.79 0 0 0-.6-.46 2 2 0 0 0-.83-.16 2 2 0 0 0-1.56.69 2.35 2.35 0 0 0-.46.77 2.78 2.78 0 0 0-.16 1c-.009.34.046.68.16 1 .104.283.26.545.46.77.188.21.415.38.67.5a2 2 0 0 0 .84.18 1.87 1.87 0 0 0 .9-.21 1.78 1.78 0 0 0 .65-.6l1.38 1a2.88 2.88 0 0 1-1.22 1.01Zm7.52 0a3.63 3.63 0 0 1-1.51.32 4.76 4.76 0 0 1-1.63-.27 3.89 3.89 0 0 1-1.28-.83 3.55 3.55 0 0 1-.85-1.26 4.23 4.23 0 0 1-.3-1.63 4.28 4.28 0 0 1 .3-1.64 3.43 3.43 0 0 1 .85-1.25 3.75 3.75 0 0 1 1.28-.8 4.76 4.76 0 0 1 1.63-.27 4 4 0 0 1 1.35.24c.225.091.44.205.64.34.21.144.395.32.55.52l-1.27 1a1.79 1.79 0 0 0-.6-.46 2 2 0 0 0-.83-.16 2 2 0 0 0-1.56.69 2.352 2.352 0 0 0-.46.77 3.01 3.01 0 0 0-.16 1c-.003.34.05.678.16 1 .108.282.263.542.46.77.188.21.416.38.67.5a2 2 0 0 0 .84.18 1.87 1.87 0 0 0 .9-.21 1.78 1.78 0 0 0 .65-.6l1.38 1a2.82 2.82 0 0 1-1.21 1.05Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="off">
          <path
            d="M22.832 5.68a2.58 2.58 0 0 0-2.3-2.5c-1.81-.12-4.67-.18-7.53-.18-2.86 0-5.72.06-7.53.18a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c1.81.12 4.67.18 7.53.18 2.86 0 5.72-.06 7.53-.18a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.137-.21-8.283 0-12.42a1.11 1.11 0 0 1 .91-1.11c1.67-.11 4.43-.18 7.43-.18s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.137.21 8.283 0 12.42ZM10.843 14a1.55 1.55 0 0 1-.76.18 1.57 1.57 0 0 1-.71-.18 1.69 1.69 0 0 1-.57-.42 2.099 2.099 0 0 1-.38-.58 2.47 2.47 0 0 1 0-1.64 2 2 0 0 1 .39-.66 1.73 1.73 0 0 1 .58-.42c.23-.103.479-.158.73-.16.241-.004.48.044.7.14.199.088.373.222.51.39l1.08-.89a2.179 2.179 0 0 0-.47-.44 2.81 2.81 0 0 0-.54-.32 2.91 2.91 0 0 0-.58-.15 2.71 2.71 0 0 0-.56 0 4.08 4.08 0 0 0-1.38.15 3.27 3.27 0 0 0-1.09.67 3.14 3.14 0 0 0-.71 1.06 3.62 3.62 0 0 0-.26 1.39 3.57 3.57 0 0 0 .26 1.38 3 3 0 0 0 .71 1.06c.316.293.687.52 1.09.67.443.16.91.238 1.38.23a3.2 3.2 0 0 0 1.28-.27c.401-.183.747-.47 1-.83l-1.17-.88a1.42 1.42 0 0 1-.53.52Zm6.62 0a1.58 1.58 0 0 1-.76.18 1.54 1.54 0 0 1-.7-.18 1.69 1.69 0 0 1-.57-.42 2.12 2.12 0 0 1-.43-.58 2.29 2.29 0 0 1 .39-2.3 1.84 1.84 0 0 1 1.32-.58c.241-.003.48.045.7.14.199.088.373.222.51.39l1.08-.92a2.43 2.43 0 0 0-.47-.44 3.22 3.22 0 0 0-.53-.29 2.999 2.999 0 0 0-.57-.15 2.87 2.87 0 0 0-.57 0 4.06 4.06 0 0 0-1.36.15 3.17 3.17 0 0 0-1.09.67 3 3 0 0 0-.72 1.06 3.62 3.62 0 0 0-.25 1.39 3.57 3.57 0 0 0 .25 1.38c.16.402.405.764.72 1.06a3.17 3.17 0 0 0 1.09.67c.44.16.904.237 1.37.23.441 0 .877-.092 1.28-.27a2.45 2.45 0 0 0 1-.83l-1.15-.85a1.49 1.49 0 0 1-.54.49Z"
          />
        </svg>
      </media-captions-button>
    </template>

    <template partial="FullscreenButton">
      <media-fullscreen-button part="fullscreen button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="enter">
          <path
            d="M20.25 14.5a.76.76 0 0 0-.75.75v4.25h-4.25a.75.75 0 1 0 0 1.5h5a.76.76 0 0 0 .75-.75v-5a.76.76 0 0 0-.75-.75Zm0-11.5h-5a.76.76 0 0 0-.75.75.76.76 0 0 0 .75.75h4.25v4.25a.75.75 0 1 0 1.5 0v-5a.76.76 0 0 0-.75-.75ZM8.75 19.5H4.5v-4.25a.76.76 0 0 0-.75-.75.76.76 0 0 0-.75.75v5a.76.76 0 0 0 .75.75h5a.75.75 0 1 0 0-1.5Zm0-16.5h-5a.76.76 0 0 0-.75.75v5a.76.76 0 0 0 .75.75.76.76 0 0 0 .75-.75V4.5h4.25a.76.76 0 0 0 .75-.75.76.76 0 0 0-.75-.75Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" slot="exit">
          <path
            d="M20.25 14.5h-5a.76.76 0 0 0-.75.75v5a.75.75 0 1 0 1.5 0V16h4.25a.75.75 0 1 0 0-1.5Zm-5-5h5a.75.75 0 1 0 0-1.5H16V3.75a.75.75 0 1 0-1.5 0v5a.76.76 0 0 0 .75.75Zm-6.5 5h-5a.75.75 0 1 0 0 1.5H8v4.25a.75.75 0 1 0 1.5 0v-5a.76.76 0 0 0-.75-.75Zm0-11.5a.76.76 0 0 0-.75.75V8H3.75a.75.75 0 0 0 0 1.5h5a.76.76 0 0 0 .75-.75v-5A.76.76 0 0 0 8.75 3Z"
          />
        </svg>
      </media-fullscreen-button>
    </template>

    <template partial="LiveButton">
      <media-live-button part="live seek-live button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <span slot="text" style="font-weight: normal">Live</span>
        <svg
          slot="indicator"
          width="8"
          height="8"
          viewBox="0 0 8 8"
          xmlns="http://www.w3.org/2000/svg"
          style="width: 8px; height: 8px; margin-right: 2px"
        >
          <rect width="8" height="8" rx="2" />
        </svg>
      </media-live-button>
    </template>

    <template partial="PipButton">
      <media-pip-button part="pip button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="enter">
          <path
            d="M22 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h6.75v-1.25h-6.5V4.25h17.5v6.5H23V4a1 1 0 0 0-1-1Zm0 10h-8a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1Zm-.5 6.5h-7v-5h7v5Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="exit">
          <path
            d="M22 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h6.75v-1.25h-6.5V4.25h17.5v6.5H23V4a1 1 0 0 0-1-1Zm0 10h-8a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1Zm-.5 6.5h-7v-5h7v5Z"
          />
        </svg>
      </media-pip-button>
    </template>

    <template partial="SeekBackwardButton">
      <media-seek-backward-button
        seekoffset="{{backwardseekoffset ?? 10}}"
        part="seek-backward button"
        disabled="{{disabled}}"
        aria-disabled="{{disabled}}"
      >
        <svg aria-hidden="true" viewBox="0 0 22 24" slot="icon">
          <path d="M11 6V3L5.37 7 11 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 11 6Z" />
          <text class="value" transform="translate(2.5 21)" style="font-size: 8px; font-family: 'ArialMT', 'Arial'">
            {{backwardseekoffset ?? 10}}
          </text>
        </svg>
      </media-seek-backward-button>
    </template>

    <template partial="SeekForwardButton">
      <media-seek-forward-button
        seekoffset="{{forwardseekoffset ?? 10}}"
        part="seek-forward button"
        disabled="{{disabled}}"
        aria-disabled="{{disabled}}"
      >
        <svg aria-hidden="true" viewBox="0 0 22 24" slot="icon">
          <path d="M11 6V3l5.61 4L11 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 11 6Z" />
          <text class="value" transform="translate(10 21)" style="font-size: 8px; font-family: 'ArialMT', 'Arial'">
            {{forwardseekoffset ?? 10}}
          </text>
        </svg>
      </media-seek-forward-button>
    </template>

    <template partial="AirplayButton">
      <media-airplay-button part="airplay button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="icon">
          <path d="M13.19 14.22a.25.25 0 0 0-.38 0l-5.46 6.37a.25.25 0 0 0 .19.41h10.92a.25.25 0 0 0 .19-.41l-5.46-6.37Z" />
          <path
            d="M22 3H4a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h2.94L8 16.75H4.25V4.25h17.5v12.5H18L19.06 18H22a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Z"
          />
        </svg>
      </media-airplay-button>
    </template>

    <template partial="CastButton">
      <media-cast-button part="cast button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="enter">
          <path d="M3 15.5V17c2.206 0 4 1.794 4 4h1.5A5.5 5.5 0 0 0 3 15.5Zm0 3V21h2.5A2.5 2.5 0 0 0 3 18.5Z" />
          <path d="M3 12.5V14c3.86 0 7 3.14 7 7h1.5A8.5 8.5 0 0 0 3 12.5Z" />
          <path
            d="M22 3H4a1 1 0 0 0-1 1v6.984c.424 0 .84.035 1.25.086V4.25h17.5v15.5h-8.82c.051.41.086.826.086 1.25H22a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Z"
          />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 26 24" slot="exit">
          <path d="M3 15.5V17c2.206 0 4 1.794 4 4h1.5A5.5 5.5 0 0 0 3 15.5Zm0 3V21h2.5A2.5 2.5 0 0 0 3 18.5Z" />
          <path d="M3 12.5V14c3.86 0 7 3.14 7 7h1.5A8.5 8.5 0 0 0 3 12.5Z" />
          <path
            d="M22 3H4a1 1 0 0 0-1 1v6.984c.424 0 .84.035 1.25.086V4.25h17.5v15.5h-8.82c.051.41.086.826.086 1.25H22a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Z"
          />
          <path d="M20.5 5.5h-15v5.811c3.52.906 6.283 3.67 7.189 7.19H20.5V5.5Z" />
        </svg>
      </media-cast-button>
    </template>

    <template partial="TimeRange">
      <media-time-range part="time range" disabled="{{disabled}}" aria-disabled="{{disabled}}"></media-time-range>
    </template>

    <template partial="VolumeRange">
      <media-volume-range part="volume range" disabled="{{disabled}}" aria-disabled="{{disabled}}"></media-volume-range>
    </template>

    <media-controller
      defaultsubtitles="{{defaultsubtitles}}"
      defaultduration="{{defaultduration}}"
      gesturesdisabled="{{disabled}}"
      hotkeys="{{hotkeys}}"
      nohotkeys="{{nohotkeys}}"
      defaultstreamtype="on-demand"
    >
      <slot name="media" slot="media"></slot>
      <slot name="poster" slot="poster"></slot>
      <media-loading-indicator slot="centered-chrome" noautohide></media-loading-indicator>
      <media-error-dialog slot="dialog"></media-error-dialog>

      <template if="title">
        <div slot="top-chrome">
          <media-text-display>{{title}}</media-text-display>
        </div>
      </template>

      <template if="streamtype == 'on-demand'">
        <template if="!breakpointsm">
          <media-control-bar>
            {{>PlayButton}} {{>TimeRange}} {{>MuteButton}} {{>CaptionsButton}} {{>FullscreenButton}}
          </media-control-bar>
        </template>

        <template if="breakpointsm">
          <media-control-bar>
            {{>PlayButton}} {{>SeekBackwardButton}} {{>SeekForwardButton}} {{>TimeRange}}
            <template if="breakpointmd">
              <media-time-display></media-time-display>
            </template>
            {{>MuteButton}} {{>VolumeRange}} {{>CaptionsButton}} {{>AirplayButton}} {{>CastButton}} {{>PipButton}}
            {{>FullscreenButton}}
          </media-control-bar>
        </template>
      </template>

      <template if="streamtype == 'live'">
        <media-control-bar>
          <div class="live-controls-left">
            {{>LiveButton}}
            <template if="!targetlivewindow">
              <template if="breakpointsm">
                <media-time-display></media-time-display>
              </template>
            </template>
          </div>
          <template if="targetlivewindow > 0">
            <template if="breakpointsm">{{>TimeRange}}</template>
          </template>
          <div class="live-controls-right">
            <template if="targetlivewindow > 0"> {{>SeekBackwardButton}} {{>SeekForwardButton}} </template>
            {{>MuteButton}} {{>VolumeRange}} {{>CaptionsButton}} {{>AirplayButton}} {{>CastButton}} {{>PipButton}}
            {{>FullscreenButton}}
          </div>
        </media-control-bar>
      </template>

      <slot></slot>
    </media-controller>

  `);var i$=class extends hT{};(b="symbol"!=typeof(c="template")?c+"":c)in i$?c5(i$,b,{enumerable:!0,configurable:!0,writable:!0,value:iZ}):i$[b]=iZ,dF.customElements&&!dF.customElements.get("media-theme-minimal")&&dF.customElements.define("media-theme-minimal",i$);var i_=a.i(4143360),i0=a.i(2329576),i1=a.i(6094565),i2=a.i(513251),i3=a.i(9636899),i4=a.i(3678147),i5=a.i(3940832),i6=a.i(4151585),i7=a.i(9885895),i8=a.i(5975739),i9=a.i(6756191),ja=a.i(8926831),jb=a.i(4395264),jc=a.i(3806089),jd=a.i(7533850),je=a.i(3463022);let jf=[.5,1,1.5,2];function jg(a){let b=a?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");return b instanceof HTMLVideoElement?b:null}function jh(a){return Array.from(jg(a)?.textTracks??[]).filter(a=>"captions"===a.kind||"subtitles"===a.kind)}function ji(a){let b=Math.floor(a/60),c=Math.floor(a%60);return`${b}:${c.toString().padStart(2,"0")}`}a.s(["ThemedMuxVideoPlayer",0,function({autoPlayInView:a=!1,defaultShowCaptions:b=!1,loop:c=!1,muted:d=!1,playbackId:e,poster:f,subtitleTracks:g,thumbnailTime:h,title:i,variant:j="dialog"}){let k="inline"===j,l=(0,je.useRef)(null),m=(0,je.useRef)(null),[n,o]=(0,je.useState)(!1),[p,q]=(0,je.useState)(!1),[r,s]=(0,je.useState)(!1),[t,u]=(0,je.useState)(!1),[v,w]=(0,je.useState)(d),[x,y]=(0,je.useState)(!0),[z,A]=(0,je.useState)(!1),[B,C]=(0,je.useState)(1),[D,E]=(0,je.useState)(0),[F,G]=(0,je.useState)(!1),[H,I]=(0,je.useState)(!0),[J,K]=(0,je.useState)(1),L=()=>m.current?.mediaController?.querySelector("media-control-bar"),M=()=>{x?m.current?.play?.():m.current?.pause?.()};return(0,je.useEffect)(()=>{w(d)},[d]),(0,je.useEffect)(()=>{let b=l.current,c=m.current;if(!a||!b||!c)return;let d=new IntersectionObserver(([a])=>{window.matchMedia("(prefers-reduced-motion: reduce)").matches||(a?.isIntersecting&&a.intersectionRatio>=1?c.play?.():c.pause?.())},{threshold:1});return d.observe(b),()=>d.disconnect()},[a,e]),(0,je.useEffect)(()=>{let a=0,b=null,c=()=>{u(document.fullscreenElement===l.current)},d=()=>u(!0),e=()=>u(!1),f=()=>{if(!(b=jg(m.current))){a=requestAnimationFrame(f);return}o(document.fullscreenEnabled||"function"==typeof b.webkitEnterFullscreen),b.addEventListener("webkitbeginfullscreen",d),b.addEventListener("webkitendfullscreen",e)};return document.addEventListener("fullscreenchange",c),a=requestAnimationFrame(f),()=>{cancelAnimationFrame(a),document.removeEventListener("fullscreenchange",c),b?.removeEventListener("webkitbeginfullscreen",d),b?.removeEventListener("webkitendfullscreen",e)}},[e]),(0,je.useEffect)(()=>{let a=m.current;if(!a)return;let b=()=>{let b=jh(a);q(b.length>0),s(b.some(a=>"showing"===a.mode))};return a.addEventListener("mediatogglesubtitlesrequest",b),()=>{a.removeEventListener("mediatogglesubtitlesrequest",b)}},[e]),(0,je.useEffect)(()=>{let a=0,b=null,c=()=>{let a=jh(m.current).filter(a=>"showing"===a.mode);for(let b of a.slice(1))b.mode="disabled";a.length>0&&(q(!0),s(!0))},d=()=>{let e=jg(m.current);if(!e){a=requestAnimationFrame(d);return}"function"==typeof e.textTracks?.addEventListener&&((b=e.textTracks).addEventListener("addtrack",c),b.addEventListener("change",c),c())};return a=requestAnimationFrame(d),()=>{cancelAnimationFrame(a),b?.removeEventListener("addtrack",c),b?.removeEventListener("change",c)}},[e]),(0,je.useEffect)(()=>{let a,b,c,d=0,e=()=>{let f=m.current,g=f?.shadowRoot?.querySelector("media-theme"),h=g?.shadowRoot,i=f?.shadowRoot?.querySelector("mux-video")?.shadowRoot,j=h?.querySelector("media-time-range")?.shadowRoot,n=l.current,o=f?.mediaController;if(!h||!i||!j||!n||!o){d=requestAnimationFrame(e);return}o.fullscreenElement=n,(b=document.createElement("style")).textContent=`
        media-control-bar {
          background: rgb(0 0 0 / 0.4);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          ${k?"":"border-radius: 9999px !important;"}
        }
      `,h.append(b),(a=document.createElement("style")).textContent=`
        video::cue {
          color: rgb(255 255 255);
          background: rgb(0 0 0 / 0.75);
          font-family: var(--font-geist-sans);
          font-size: 18px;
          font-weight: 450;
          text-shadow: none;
        }
      `,i.append(a),(c=document.createElement("style")).textContent=`
        :host {
          --media-focus-box-shadow: none !important;
          --_focus-box-shadow: none !important;
          box-shadow: none !important;
        }

        #range:focus-visible {
          box-shadow: none !important;
          outline: none !important;
        }

        #container:has(#range:focus-visible) #track {
          box-shadow: 0 0 0 4px var(--ds-blue-600) !important;
          opacity: 1 !important;
          outline: none !important;
        }
      `,j.append(c)};return d=requestAnimationFrame(e),()=>{cancelAnimationFrame(d),a?.remove(),b?.remove(),c?.remove()}},[k]),(0,c3.jsx)("div",{className:(0,jb.f)("size-full",z&&"bg-transparent! ring-2 ring-blue-800 dark:ring-blue-900",k?"rounded-xl":"rounded-[22px] md:rounded-[32px] material-large"),children:(0,c3.jsxs)("div",{ref:l,className:(0,jb.f)("relative size-full overflow-hidden isolate",k?"rounded-xl [clip-path:inset(0_round_0.75rem)]":"rounded-[22px] [clip-path:inset(0_round_22px)] md:rounded-[32px] md:[clip-path:inset(0_round_31px)]"),onBlurCapture:a=>{a.currentTarget.contains(a.relatedTarget)||L()?.removeAttribute("noautohide")},onFocusCapture:a=>{let b=a.nativeEvent.composedPath().some(a=>a instanceof HTMLElement&&"media-time-range"===a.localName);L()?.toggleAttribute("noautohide",!b),b||m.current?.mediaController?.removeAttribute("userinactive")},onPointerLeave:()=>L()?.removeAttribute("noautohide"),onPointerMove:a=>{let b=a.nativeEvent.composedPath().some(a=>a instanceof HTMLElement&&"media-time-range"===a.localName);L()?.toggleAttribute("noautohide",!b),b||m.current?.mediaController?.removeAttribute("userinactive")},children:[(0,c3.jsx)("button",{"aria-label":`${x?"Play":"Pause"} ${i}`,className:"pointer-events-none absolute inset-0 z-3 focus:outline-none",onBlur:()=>A(!1),onClick:M,onFocus:()=>A(!0),type:"button"}),(0,c3.jsx)(c4.f,{ref:m,autoPlay:!k&&!a,className:"size-full [--media-font-family:var(--font-mono)] [--media-secondary-color:transparent] [--media-time-display-display:none] [--media-webkit-text-track-transform:translateY(-48px)] [font-variant-numeric:tabular-nums] [&::part(airplay)]:hidden [&::part(captions)]:hidden [&::part(fullscreen)]:hidden [&::part(mute)]:hidden [&::part(play)]:hidden [&::part(time)]:ml-12 [&::part(time)]:mr-40 [&::part(volume)]:hidden md:[--media-webkit-text-track-transform:translateY(-72px)] md:[&::part(time)]:mr-60",loop:c,muted:d,poster:f,onEnded:()=>y(!0),onPause:()=>y(!0),onPlay:()=>y(!1),onTimeUpdate:()=>{if(!p){let a=jh(m.current);a.length>0&&(q(!0),s(a.some(a=>"showing"===a.mode)))}let a=m.current?.currentTime??0,b=m.current?.duration??0;if(Number.isFinite(b)){let c=Math.max(0,Math.ceil(b-a));E(a=>a===c?a:c)}a>=2.5&&I(!1)},onVolumeChange:()=>{w(m.current?.muted??!1),K(m.current?.volume??1)},playbackId:e,preferPlayback:"mse",thumbnailTime:h,style:{"--media-object-fit":"contain","--media-object-position":"center"},theme:"minimal",children:g?.map((a,c)=>(0,c3.jsx)("track",{default:b&&0===c,kind:"subtitles",label:a.label,src:a.src,srcLang:a.srcLang},`${a.srcLang}-${a.src}`))}),x&&(0,c3.jsx)(i_.Button,{"aria-label":`Play ${i}`,className:"absolute left-1/2 top-1/2 z-2 -translate-x-1/2 -translate-y-1/2 bg-white! text-black! shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95 motion-reduce:transition-none size-18 md:size-22",onClick:()=>void m.current?.play?.(),shape:"circle",size:"large",children:(0,c3.jsx)(i8.f,{className:"ml-0.5 size-6"})}),k?null:(0,c3.jsx)("p",{"aria-hidden":!0,className:(0,jb.f)("pointer-events-none absolute top-3 right-28 left-4 z-2 truncate text-label-13 font-[450] text-white drop-shadow-md transition-opacity duration-200 motion-reduce:transition-none lg:top-5 lg:left-6 lg:text-copy-18",H?"opacity-100":"opacity-0"),children:i}),k?null:(0,c3.jsx)("div",{className:"absolute right-3 top-3 z-2 flex gap-2 md:right-4 md:top-4",children:(0,c3.jsx)(jc.K,{asChild:!0,children:(0,c3.jsx)(i_.Button,{"aria-label":"Close video",className:"bg-black/50 text-white text-shadow-md backdrop-blur-md hover:bg-white hover:text-black duration-0 focus:text-black focus:bg-white",shape:"circle",size:"medium",children:(0,c3.jsx)(i3.f,{className:"size-4"})})})}),(0,c3.jsx)(i_.Button,{"aria-label":x?"Play video":"Pause video",className:"absolute bottom-2 left-2 z-2 size-8 bg-transparent text-white border border-transparent hover:bg-white/25 md:bottom-3.75 md:left-3.75 focus:bg-black/20",onClick:M,shape:"circle",size:"medium",type:"shadow",children:x?(0,c3.jsx)(i8.f,{className:"size-4"}):(0,c3.jsx)(i7.f,{className:"size-4"})}),(0,c3.jsxs)("div",{className:"absolute bottom-2 right-2 z-2 flex gap-0.5 md:gap-2 md:right-3.75 md:bottom-3.75",children:[(0,c3.jsxs)("span",{"aria-label":`${ji(D)} remaining`,className:"self-center text-label-13-mono text-white tabular-nums max-md:mr-1",children:["-",ji(D)]}),(0,c3.jsxs)("div",{className:"group/volume relative",children:[(0,c3.jsx)(i_.Button,{"aria-label":v?"Unmute video":"Mute video",className:"size-8 bg-transparent text-white border border-transparent hover:bg-white/25 focus:bg-black/20",onClick:()=>{m.current&&(m.current.muted=!v,w(!v))},shape:"circle",size:"medium",type:"shadow",children:v||0===J?(0,c3.jsx)(i9.f,{className:"size-4"}):(0,c3.jsx)(ja.f,{className:"size-4"})}),(0,c3.jsx)("div",{className:"pointer-events-none absolute bottom-12 left-1/2 flex -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-2 py-1.25 opacity-0 shadow-lg transition-opacity group-focus-within/volume:pointer-events-auto group-focus-within/volume:opacity-100 group-hover/volume:pointer-events-auto group-hover/volume:opacity-100 motion-reduce:transition-none",children:(0,c3.jsx)("input",{"aria-label":"Volume",className:"h-20 w-1.5 cursor-pointer accent-white focus-visible:outline-none focus-visible:shadow-[var(--ds-focus-ring)] [direction:rtl] [writing-mode:vertical-lr] rounded-full",max:"1",min:"0",onChange:a=>{let b=a.currentTarget.valueAsNumber;m.current&&(m.current.muted=!1,m.current.volume=b,w(!1),K(b))},step:"0.05",type:"range",value:v?0:J})})]}),(0,c3.jsx)(i_.Button,{"aria-label":r?"Turn off captions":"Turn on captions","aria-disabled":!p,"aria-pressed":r,className:"size-8 bg-transparent! text-white! border-transparent! hover:bg-white/25! aria-disabled:bg-transparent! aria-disabled:text-white! aria-disabled:border-transparent! aria-disabled:shadow-none! aria-disabled:opacity-100! focus:bg-black/20",onClick:()=>{let a=jh(m.current);if(0===a.length)return;let b=!a.some(a=>"showing"===a.mode);a.forEach((a,c)=>{a.mode=b&&0===c?"showing":"disabled"}),s(b)},shape:"circle",size:"medium",type:"shadow",children:r?(0,c3.jsx)(i1.f,{className:"size-4"}):(0,c3.jsx)(i2.f,{className:"size-4"})}),(0,c3.jsxs)(jd.F,{open:F,onOpenChange:G,children:[(0,c3.jsx)(jd.d,{asChild:!0,children:(0,c3.jsx)(i_.Button,{"aria-label":"Playback settings",className:"hidden! size-8 bg-transparent text-white border border-transparent hover:bg-white/25 focus:bg-black/20 md:flex!",shape:"circle",size:"medium",type:"shadow",children:(0,c3.jsx)(i6.f,{className:"size-4"})})}),(0,c3.jsxs)(jd.c,{align:"center","aria-label":"Playback speed",className:"z-10 w-36 rounded-lg bg-black/70 p-2 text-white backdrop-blur-lg",side:"top",sideOffset:8,children:[(0,c3.jsx)("p",{className:"px-2 py-1.5 text-label-12 font-medium text-white/75",children:"Playback speed"}),(0,c3.jsx)("div",{"aria-label":"Playback speed",role:"radiogroup",children:jf.map(a=>{let b=B===a;return(0,c3.jsxs)("button",{"aria-checked":b,className:"flex min-h-9 w-full items-center justify-between rounded-md border-0 bg-transparent px-2 text-left text-label-13 text-white hover:bg-white/10 focus-visible:outline-none focus-visible:shadow-[var(--ds-focus-ring)]",onClick:()=>{m.current&&(m.current.playbackRate=a),C(a),G(!1)},role:"radio",type:"button",children:[a,"×",b&&(0,c3.jsx)(i0.f,{className:"size-3.5"})]},a)})}),(0,c3.jsx)(jd.j,{className:"fill-black/70"})]})]}),n&&(0,c3.jsx)(i_.Button,{"aria-label":t?"Exit fullscreen":"Enter fullscreen",className:"size-8 text-white bg-transparent border border-transparent hover:bg-white/25 focus:bg-black/20",onClick:()=>void(async()=>{try{if(document.fullscreenElement===l.current)return void await document.exitFullscreen();if(document.fullscreenEnabled)return void await l.current?.requestFullscreen();let a=jg(m.current);a?.webkitDisplayingFullscreen?a.webkitExitFullscreen?.():a?.webkitEnterFullscreen?.()}catch{}})(),shape:"circle",size:"medium",type:"shadow",children:t?(0,c3.jsx)(i5.f,{className:"size-4"}):(0,c3.jsx)(i4.f,{className:"size-4"})})]})]})})}],8871233)}]);

//# debugId=1fca6810-bcd3-8875-72ff-abd9bea9271a
//# sourceMappingURL=1wn3aw422y8l2.js.map