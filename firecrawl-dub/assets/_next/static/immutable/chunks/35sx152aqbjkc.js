(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,56486,e=>{"use strict";let t,i;var a,n,s,r,o,l,d,h,u,m,c,p,v,b,E,g,f,A,y,w,k,I,_,T,S,M,C,L,x,R,D,N,P,U,O,W,H,B,$,V,G,F,q,K,Q,Z,j,Y,z,X,J,ee,et,ei,ea,en,es,er,eo,el,ed,eh,eu,em,ec,ep,ev,eb,eE,eg,ef,eA,ey,ew,ek,eI,e_,eT,eS,eM,eC,eL,ex,eR,eD,eN,eP,eU,eO,eW,eH,eB,e$,eV,eG,eF,eq,eK,eQ,eZ,ej,eY,ez,eX,eJ,e0,e1,e2,e3,e5,e4,e7,e8,e9,e6,te,tt,ti,ta,tn,ts,tr,to,tl,td,th,tu,tm,tc,tp,tv,tb,tE,tg,tf,tA,ty,tw,tk,tI,t_,tT,tS,tM,tC,tL,tx,tR,tD,tN,tP,tU,tO,tW,tH,tB,t$,tV,tG,tF,tq,tK,tQ,tZ,tj,tY,tz,tX,tJ,t0,t1,t2,t3,t5,t4,t7,t8,t9,t6,ie,it,ii,ia,is,ir,io,il,id,ih,iu,im,ic,ip,iv,ib,iE,ig,iA,iy,iw,ik,iI,i_,iT,iS,iM,iC,iL,ix,iR,iD,iN,iP,iU,iO,iW,iH,iB,i$,iV,iG,iF,iq,iK,iQ,iZ,ij,iY,iz,iX=e.i(688923);let iJ={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},i0={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},i1={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_WIDTH:"mediaWidth"},i2=Object.entries(i1),i3=i2.reduce((e,[t,i])=>(e[t]=i.toLowerCase(),e),{}),i5=i2.reduce((e,[t,i])=>(e[t]=i.toLowerCase(),e),{USER_INACTIVE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"}),i4=Object.entries(i5).reduce((e,[t,i])=>{let a=i3[t];return a&&(e[i]=a),e},{userinactivechange:"userinactive"}),i7=Object.entries(i3).reduce((e,[t,i])=>{let a=i5[t];return a&&(e[i]=a),e},{userinactive:"userinactivechange"}),i8={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},i9={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"},i6={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},ae={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},at={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},ai={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};e.s(["AttributeToStateChangeEventMap",0,i7,"AvailabilityStates",0,ae,"MediaStateChangeEvents",0,i5,"MediaStateReceiverAttributes",0,i0,"MediaUIAttributes",0,i3,"MediaUIEvents",0,iJ,"MediaUIProps",0,i1,"PointerTypes",0,i6,"ReadyStates",0,{HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},"StateChangeEventToAttributeMap",0,i4,"StreamTypes",0,at,"TextTrackKinds",0,i8,"TextTrackModes",0,i9,"VolumeLevels",0,{HIGH:"high",MEDIUM:"medium",LOW:"low",OFF:"off"},"WebkitPresentationModes",0,ai],481231),e.i(481231);let aa={2:"Network Error",3:"Decode Error",4:"Source Not Supported",5:"Encryption Error"},an={2:"A network error caused the media download to fail.",3:"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.",4:"An unsupported error occurred. The server or network failed, or your browser does not support this format.",5:"The media is encrypted and there are no keys to decrypt it."},as=e=>{var t,i;return 1===e.code?null:{title:null!=(t=aa[e.code])?t:`Error ${e.code}`,message:null!=(i=an[e.code])?i:e.message}},ar="Playback rate",ao={AUDIO_PLAYER:()=>"audio player",VIDEO_PLAYER:()=>"video player",VOLUME:()=>"volume",SEEK:()=>"seek",CLOSED_CAPTIONS:()=>"closed captions",PLAYBACK_RATE:({playbackRate:e=1}={})=>`current playback rate ${e}`,PLAYBACK_TIME:()=>"playback time",MEDIA_LOADING:()=>"media loading",SETTINGS:()=>"settings",AUDIO_TRACKS:()=>"audio tracks",QUALITY:()=>"quality"},al={PLAY:()=>"play",PAUSE:()=>"pause",MUTE:()=>"mute",UNMUTE:()=>"unmute",ENTER_AIRPLAY:()=>"start airplay",EXIT_AIRPLAY:()=>"stop airplay",ENTER_CAST:()=>"start casting",EXIT_CAST:()=>"stop casting",ENTER_FULLSCREEN:()=>"enter fullscreen mode",EXIT_FULLSCREEN:()=>"exit fullscreen mode",ENTER_PIP:()=>"enter picture in picture mode",EXIT_PIP:()=>"exit picture in picture mode",SEEK_FORWARD_N_SECS:({seekOffset:e=30}={})=>`seek forward ${e} seconds`,SEEK_BACK_N_SECS:({seekOffset:e=30}={})=>`seek back ${e} seconds`,SEEK_LIVE:()=>"seek to live",PLAYING_LIVE:()=>"playing live"};function ad(e){if(e){let{id:t,width:i,height:a}=e;return[t,i,a].filter(e=>null!=e).join(":")}}function ah(e){if(e){let[t,i,a]=e.split(":");return{id:t,width:+i,height:+a}}}function au(e){if(e){let{id:t,kind:i,language:a,label:n}=e;return[t,i,a,n].filter(e=>null!=e).join(":")}}function am(e){if(e){let[t,i,a,n]=e.split(":");return{id:t,kind:i,language:a,label:n}}}function ac(e){return"number"==typeof e&&!Number.isNaN(e)&&Number.isFinite(e)}function ap(e){return"string"==typeof e&&!isNaN(e)&&!isNaN(parseFloat(e))}({...ao,...al});let av=e=>new Promise(t=>setTimeout(t,e)),ab=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],aE=e=>{if(!ac(e))return"";let t=Math.abs(e),i=t!==e,a=new Date(0,0,0,0,0,t,0),n=[a.getHours(),a.getMinutes(),a.getSeconds()].map((e,t)=>{let i;return e&&(i=1===e?ab[t].singular:ab[t].plural,`${e} ${i}`)}).filter(e=>e).join(", ");return`${n}${i?" remaining":""}`};function ag(e,t){let i=!1;e<0&&(i=!0,e=0-e);let a=Math.floor((e=e<0?0:e)%60),n=Math.floor(e/60%60),s=Math.floor(e/3600),r=Math.floor(t/60%60),o=Math.floor(t/3600);return(isNaN(e)||1/0===e)&&(s=n=a="0"),n=(((s=s>0||o>0?s+":":"")||r>=10)&&n<10?"0"+n:n)+":",(i?"-":"")+s+n+(a=a<10?"0"+a:a)}let af=Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});e.s(["emptyTimeRanges",0,af,"formatAsTimePhrase",0,aE,"formatTime",0,ag,"serializeTimeRanges",0,function(e=af){return Array.from(e).map((t,i)=>[Number(e.start(i).toFixed(3)),Number(e.end(i).toFixed(3))].join(":")).join(" ")}],144069),e.i(144069);class aA{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class ay extends aA{}class aw extends ay{constructor(){super(...arguments),this.role=null}}let ak={createElement:function(){return new aI.HTMLElement},createElementNS:function(){return new aI.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent:e=>!1},aI={ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},document:ak,Node:ay,Element:aw,HTMLElement:class extends aw{constructor(){super(...arguments),this.innerHTML=""}get content(){return new aI.DocumentFragment}},DocumentFragment:class extends aA{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem:e=>null,setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia:e=>({matches:!1,media:e})},a_="u"<typeof window||void 0===window.customElements,aT=Object.keys(aI).every(e=>e in globalThis),aS=a_&&!aT?aI:globalThis,aM=a_&&!aT?ak:globalThis.document,aC=new WeakMap,aL=e=>{let t=aC.get(e);return t||aC.set(e,t=new Set),t},ax=new aS.ResizeObserver(e=>{for(let t of e)for(let e of aL(t.target))e(t)});function aR(e,t){aL(e).add(t),ax.observe(e)}function aD(e,t){let i=aL(e);i.delete(t),i.size||ax.unobserve(e)}function aN(e){var t;return null!=(t=aP(e))?t:aH(e,"media-controller")}function aP(e){var t;let{MEDIA_CONTROLLER:i}=i0,a=e.getAttribute(i);if(a)return null==(t=a$(e))?void 0:t.getElementById(a)}let aU=(e,t,i=".value")=>{let a=e.querySelector(i);a&&(a.textContent=t)},aO=(e,t)=>{let i,a;return(i=`slot[name="${t}"]`,!(a=e.shadowRoot.querySelector(i))?[]:a.children)[0]},aW=(e,t)=>!!e&&!!t&&(null!=e&&!!e.contains(t)||aW(e,t.getRootNode().host)),aH=(e,t)=>{if(!e)return null;let i=e.closest(t);return i||aH(e.getRootNode().host,t)};function aB(e=document){var t;let i=null==e?void 0:e.activeElement;return i?null!=(t=aB(i.shadowRoot))?t:i:null}function a$(e){var t;let i=null==(t=null==e?void 0:e.getRootNode)?void 0:t.call(e);return i instanceof ShadowRoot||i instanceof Document?i:null}function aV(e,{depth:t=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let n=e;for(;n&&t>0;){let e=getComputedStyle(n);if(i&&"0"===e.opacity||a&&"hidden"===e.visibility||"none"===e.display)return!1;n=n.parentElement,t--}return!0}function aG(e,t){return Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2))}function aF(e,t){let i=function(e,t){var i,a;let n;for(n of null!=(i=e.querySelectorAll("style:not([media])"))?i:[]){let e;try{e=null==(a=n.sheet)?void 0:a.cssRules}catch{continue}for(let i of null!=e?e:[])if(t(i.selectorText))return i}}(e,e=>e===t);return i||aq(e,t)}function aq(e,t){var i,a;let n=null!=(i=e.querySelectorAll("style:not([media])"))?i:[],s=null==n?void 0:n[n.length-1];return(null==s?void 0:s.sheet)?(null==s||s.sheet.insertRule(`${t}{}`,s.sheet.cssRules.length),null==(a=s.sheet.cssRules)?void 0:a[s.sheet.cssRules.length-1]):(console.warn("Media Chrome: No style sheet found on style tag of",e),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}})}function aK(e,t,i=0/0){let a=e.getAttribute(t);return null!=a?+a:i}function aQ(e,t,i){let a=+i;if(null==i||Number.isNaN(a)){e.hasAttribute(t)&&e.removeAttribute(t);return}aK(e,t,void 0)!==a&&e.setAttribute(t,`${a}`)}function aZ(e,t){return e.hasAttribute(t)}function aj(e,t,i){if(null==i){e.hasAttribute(t)&&e.removeAttribute(t);return}aZ(e,t)!=i&&e.toggleAttribute(t,i)}function aY(e,t,i=null){var a;return null!=(a=e.getAttribute(t))?a:i}function az(e,t,i){if(null==i){e.hasAttribute(t)&&e.removeAttribute(t);return}let a=`${i}`;aY(e,t,void 0)!==a&&e.setAttribute(t,a)}var aX=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},aJ=(e,t,i)=>(aX(e,t,"read from private field"),i?i.call(e):t.get(e)),a0=(e,t,i,a)=>(aX(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let a1=aM.createElement("template");a1.innerHTML=`
<style>
  :host {
    display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
    box-sizing: border-box;
  }
</style>
`;class a2 extends aS.HTMLElement{constructor(e={}){super();var t=a;if(t.has(this))throw TypeError("Cannot add the same private member more than once");if(t instanceof WeakSet?t.add(this):t.set(this,void 0),!this.shadowRoot){let t=this.attachShadow({mode:"open"}),i=a1.content.cloneNode(!0);this.nativeEl=i;let a=e.slotTemplate;a||((a=aM.createElement("template")).innerHTML=`<slot>${e.defaultContent||""}</slot>`),this.nativeEl.appendChild(a.content.cloneNode(!0)),t.appendChild(i)}}static get observedAttributes(){return[i0.MEDIA_CONTROLLER,i3.MEDIA_PAUSED]}attributeChangedCallback(e,t,i){var n,s,r,o,l;e===i0.MEDIA_CONTROLLER&&(t&&(null==(s=null==(n=aJ(this,a))?void 0:n.unassociateElement)||s.call(n,this),a0(this,a,null)),i&&this.isConnected&&(a0(this,a,null==(r=this.getRootNode())?void 0:r.getElementById(i)),null==(l=null==(o=aJ(this,a))?void 0:o.associateElement)||l.call(o,this)))}connectedCallback(){var e,t,i,n,s,r;let o;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),a0(this,a,(s=this,(o=s.getAttribute(i0.MEDIA_CONTROLLER))?null==(r=s.getRootNode())?void 0:r.getElementById(o):aH(s,"media-controller"))),this.getAttribute(i0.MEDIA_CONTROLLER)&&(null==(t=null==(e=aJ(this,a))?void 0:e.associateElement)||t.call(e,this)),null==(i=aJ(this,a))||i.addEventListener("pointerdown",this),null==(n=aJ(this,a))||n.addEventListener("click",this)}disconnectedCallback(){var e,t,i,n;this.getAttribute(i0.MEDIA_CONTROLLER)&&(null==(t=null==(e=aJ(this,a))?void 0:e.unassociateElement)||t.call(e,this)),null==(i=aJ(this,a))||i.removeEventListener("pointerdown",this),null==(n=aJ(this,a))||n.removeEventListener("click",this),a0(this,a,null)}handleEvent(e){var t;let i=null==(t=e.composedPath())?void 0:t[0];if(["video","media-controller"].includes(null==i?void 0:i.localName)){if("pointerdown"===e.type)this._pointerType=e.pointerType;else if("click"===e.type){let{clientX:t,clientY:i}=e,{left:a,top:n,width:s,height:r}=this.getBoundingClientRect(),o=t-a,l=i-n;if(o<0||l<0||o>s||l>r||0===s&&0===r)return;let{pointerType:d=this._pointerType}=e;if(this._pointerType=void 0,d===i6.TOUCH)return void this.handleTap(e);if(d===i6.MOUSE)return void this.handleMouseClick(e)}}}get mediaPaused(){return aZ(this,i3.MEDIA_PAUSED)}set mediaPaused(e){aj(this,i3.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let t=this.mediaPaused?iJ.MEDIA_PLAY_REQUEST:iJ.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new aS.CustomEvent(t,{composed:!0,bubbles:!0}))}}a=new WeakMap,aS.customElements.get("media-gesture-receiver")||aS.customElements.define("media-gesture-receiver",a2);var a3=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},a5=(e,t,i)=>(a3(e,t,"read from private field"),i?i.call(e):t.get(e)),a4=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},a7=(e,t,i,a)=>(a3(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),a8=(e,t,i)=>(a3(e,t,"access private method"),i);let a9="audio",a6="autohide",ne="gesturesdisabled",nt="keyboardcontrol",ni="noautohide",na="userinactive",nn=aM.createElement("template");nn.innerHTML=`
  <style>
    
    :host([${i3.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
      outline: none;
    }

    :host {
      box-sizing: border-box;
      position: relative;
      display: inline-block;
      line-height: 0;
      background-color: var(--media-background-color, #000);
    }

    :host(:not([${a9}])) [part~=layer]:not([part~=media-layer]) {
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

    
    :host([${a9}]) slot[name=media] {
      display: var(--media-slot-display, none);
    }

    
    :host([${a9}]) [part~=layer][part~=gesture-layer] {
      height: 0;
      display: block;
    }

    
    :host(:not([${a9}])[${ne}]) ::slotted([slot=gestures-chrome]),
    :host(:not([${a9}])[${ne}]) media-gesture-receiver[slot=gestures-chrome] {
      display: none;
    }

    
    ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
      pointer-events: auto;
    }

    :host(:not([${a9}])) *[part~=layer][part~=centered-layer] {
      align-items: center;
      justify-content: center;
    }

    :host(:not([${a9}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
    :host(:not([${a9}])) media-gesture-receiver[slot=gestures-chrome] {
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

    
    :host(:not([${a9}])) .spacer {
      flex-grow: 1;
    }

    
    :host(:-webkit-full-screen) {
      
      width: 100% !important;
      height: 100% !important;
    }

    
    ::slotted(:not([slot=media]):not([slot=poster]):not([${ni}]):not([hidden]):not([role=dialog])) {
      opacity: 1;
      transition: opacity 0.25s;
    }

    
    :host([${na}]:not([${i3.MEDIA_PAUSED}]):not([${i3.MEDIA_IS_AIRPLAYING}]):not([${i3.MEDIA_IS_CASTING}]):not([${a9}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${ni}]):not([role=dialog])) {
      opacity: 0;
      transition: opacity 1s;
    }

    :host([${na}]:not([${i3.MEDIA_PAUSED}]):not([${i3.MEDIA_IS_CASTING}]):not([${a9}])) ::slotted([slot=media]) {
      cursor: none;
    }

    ::slotted(media-control-bar)  {
      align-self: stretch;
    }

    
    :host(:not([${a9}])[${i3.MEDIA_HAS_PLAYED}]) slot[name=poster] {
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
    <media-gesture-receiver slot="gestures-chrome"></media-gesture-receiver>
  </slot>
  <span part="layer vertical-layer">
    <slot name="top-chrome" part="top chrome"></slot>
    <slot name="middle-chrome" part="middle chrome"></slot>
    <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
    
    <slot part="bottom chrome"></slot>
  </span>
  <slot name="dialog" part="layer dialog-layer"></slot>
`;let ns=Object.values(i3);class nr extends aS.HTMLElement{constructor(){super(),a4(this,l),a4(this,h),a4(this,m),a4(this,p),a4(this,b),a4(this,n,0),a4(this,s,null),a4(this,r,null),a4(this,o,void 0),this.breakpointsComputed=!1,this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(nn.content.cloneNode(!0))),new MutationObserver(e=>{let t=this.media;for(let i of e)"childList"===i.type&&(i.removedNodes.forEach(e=>{if("media"==e.slot&&i.target==this){let a=i.previousSibling&&i.previousSibling.previousElementSibling;if(a&&t){let t="media"!==a.slot;for(;null!==(a=a.previousSibling);)"media"==a.slot&&(t=!1);t&&this.mediaUnsetCallback(e)}else this.mediaUnsetCallback(e)}}),t&&i.addedNodes.forEach(e=>{e===t&&this.handleMediaUpdated(t)}))}).observe(this,{childList:!0,subtree:!0});let e=!1;aR(this,t=>{e||(setTimeout(()=>{(function(e,t){var i,a,n;if(!e.isConnected)return;let s=Object.fromEntries((null!=(i=e.getAttribute("breakpoints"))?i:"sm:384 md:576 lg:768 xl:960").split(/\s+/).map(e=>e.split(":"))),r=(a=s,n=t,Object.keys(a).filter(e=>n>=parseInt(a[e]))),o=!1;if(Object.keys(s).forEach(t=>{if(r.includes(t)){e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,""),o=!0);return}e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),o=!0)}),o){let t=new CustomEvent(i5.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}})(t.target,t.contentRect.width),e=!1,this.breakpointsComputed||(this.breakpointsComputed=!0,this.dispatchEvent(new CustomEvent(i5.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))},0),e=!0)});let t=this.querySelector(":scope > slot[slot=media]");t&&t.addEventListener("slotchange",()=>{if(!t.assignedElements({flatten:!0}).length){a5(this,s)&&this.mediaUnsetCallback(a5(this,s));return}this.handleMediaUpdated(this.media)})}static get observedAttributes(){return[a6,ne].concat(ns).filter(e=>![i3.MEDIA_RENDITION_LIST,i3.MEDIA_AUDIO_TRACK_LIST,i3.MEDIA_CHAPTERS_CUES,i3.MEDIA_WIDTH,i3.MEDIA_HEIGHT,i3.MEDIA_ERROR,i3.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,i){e.toLowerCase()==a6&&(this.autohide=i)}get media(){let e=this.querySelector(":scope > [slot=media]");return(null==e?void 0:e.nodeName)=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(a7(this,s,e),e.localName.includes("-")&&await aS.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;let t=null!=this.getAttribute(a9)?ao.AUDIO_PLAYER():ao.VIDEO_PLAYER();this.setAttribute("role","region"),this.setAttribute("aria-label",t),this.handleMediaUpdated(this.media),this.setAttribute(na,""),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),null==(e=aS.window)||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;this.media&&this.mediaUnsetCallback(this.media),null==(e=aS.window)||e.removeEventListener("mouseup",this)}mediaSetCallback(e){}mediaUnsetCallback(e){a7(this,s,null)}handleEvent(e){switch(e.type){case"pointerdown":a7(this,n,e.timeStamp);break;case"pointermove":a8(this,l,d).call(this,e);break;case"pointerup":a8(this,h,u).call(this,e);break;case"mouseleave":a8(this,m,c).call(this);break;case"mouseup":this.removeAttribute(nt);break;case"keyup":a8(this,b,E).call(this),this.setAttribute(nt,"")}}set autohide(e){let t=Number(e);a7(this,o,isNaN(t)?0:t)}get autohide(){return(void 0===a5(this,o)?2:a5(this,o)).toString()}}n=new WeakMap,s=new WeakMap,r=new WeakMap,o=new WeakMap,l=new WeakSet,d=function(e){!("mouse"!==e.pointerType&&e.timeStamp-a5(this,n)<250)&&(a8(this,p,v).call(this),clearTimeout(a5(this,r)),[this,this.media].includes(e.target)&&a8(this,b,E).call(this))},h=new WeakSet,u=function(e){if("touch"===e.pointerType){let t=!this.hasAttribute(na);[this,this.media].includes(e.target)&&t?a8(this,m,c).call(this):a8(this,b,E).call(this)}else e.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(null==e?void 0:e.localName))&&a8(this,b,E).call(this)},m=new WeakSet,c=function(){if(0>a5(this,o)||this.hasAttribute(na))return;this.setAttribute(na,"");let e=new aS.CustomEvent(i5.USER_INACTIVE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},p=new WeakSet,v=function(){if(!this.hasAttribute(na))return;this.removeAttribute(na);let e=new aS.CustomEvent(i5.USER_INACTIVE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},b=new WeakSet,E=function(){a8(this,p,v).call(this),clearTimeout(a5(this,r));let e=parseInt(this.autohide);e<0||a7(this,r,setTimeout(()=>{a8(this,m,c).call(this)},1e3*e))},aS.customElements.get("media-container")||aS.customElements.define("media-container",nr);var no=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},nl=(e,t,i)=>(no(e,t,"read from private field"),i?i.call(e):t.get(e)),nd=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},nh=(e,t,i,a)=>(no(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class nu{constructor(e,t,{defaultValue:i}={defaultValue:void 0}){nd(this,w),nd(this,g,void 0),nd(this,f,void 0),nd(this,A,void 0),nd(this,y,new Set),nh(this,g,e),nh(this,f,t),nh(this,A,new Set(i))}[Symbol.iterator](){return nl(this,w,k).values()}get length(){return nl(this,w,k).size}get value(){var e;return null!=(e=[...nl(this,w,k)].join(" "))?e:""}set value(e){var t;e!==this.value&&(nh(this,y,new Set),this.add(...null!=(t=null==e?void 0:e.split(" "))?t:[]))}toString(){return this.value}item(e){return[...nl(this,w,k)][e]}values(){return nl(this,w,k).values()}forEach(e,t){nl(this,w,k).forEach(e,t)}add(...e){var t,i;e.forEach(e=>nl(this,y).add(e)),(""!==this.value||(null==(t=nl(this,g))?void 0:t.hasAttribute(`${nl(this,f)}`)))&&(null==(i=nl(this,g))||i.setAttribute(`${nl(this,f)}`,`${this.value}`))}remove(...e){var t;e.forEach(e=>nl(this,y).delete(e)),null==(t=nl(this,g))||t.setAttribute(`${nl(this,f)}`,`${this.value}`)}contains(e){return nl(this,w,k).has(e)}toggle(e,t){if(void 0!==t)if(t)return this.add(e),!0;else return this.remove(e),!1;return this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,t){return this.remove(e),this.add(t),e===t}}g=new WeakMap,f=new WeakMap,A=new WeakMap,y=new WeakMap,w=new WeakSet,k=function(){return nl(this,y).size?nl(this,y):nl(this,A)};let nm=(e="")=>{let[t,i,a]=e.split(":"),n=a?decodeURIComponent(a):void 0;return{kind:"cc"===t?i8.CAPTIONS:i8.SUBTITLES,language:i,label:n}},nc=(e="",t={})=>((e="")=>e.split(/\s+/))(e).map(e=>{let i=nm(e);return{...t,...i}}),np=e=>e?Array.isArray(e)?e.map(e=>"string"==typeof e?nm(e):e):"string"==typeof e?nc(e):[e]:[],nv=({kind:e,label:t,language:i}={kind:"subtitles"})=>t?`${"captions"===e?"cc":"sb"}:${i}:${encodeURIComponent(t)}`:i,nb=(e=[])=>Array.prototype.map.call(e,nv).join(" "),nE=e=>{let t=Object.entries(e).map(([e,t])=>i=>i[e]===t);return e=>t.every(t=>t(e))},ng=(e,t=[],i=[])=>{let a=np(i).map(nE);Array.from(t).filter(e=>a.some(t=>t(e))).forEach(t=>{t.mode=e})},nf=(e,t=()=>!0)=>{if(!(null==e?void 0:e.textTracks))return[];let i="function"==typeof t?t:nE(t);return Array.from(e.textTracks).filter(i)},nA=e=>{var t;return!!(null==(t=e.mediaSubtitlesShowing)?void 0:t.length)||e.hasAttribute(i3.MEDIA_SUBTITLES_SHOWING)},ny="exitFullscreen"in aM?"exitFullscreen":"webkitExitFullscreen"in aM?"webkitExitFullscreen":"webkitCancelFullScreen"in aM?"webkitCancelFullScreen":void 0,nw="fullscreenElement"in aM?"fullscreenElement":"webkitFullscreenElement"in aM?"webkitFullscreenElement":void 0,nk="fullscreenEnabled"in aM?"fullscreenEnabled":"webkitFullscreenEnabled"in aM?"webkitFullscreenEnabled":void 0,nI=()=>{var e;return t||(t=null==(e=null==aM?void 0:aM.createElement)?void 0:e.call(aM,"video"))},n_=async(e=nI())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let i=new AbortController,a=await Promise.race([nT(e,i.signal),nS(e,t)]);return i.abort(),a},nT=(e,t)=>new Promise(i=>{e.addEventListener("volumechange",()=>i(!0),{signal:t})}),nS=async(e,t)=>{for(let i=0;i<10;i++){if(e.volume===t)return!1;await av(10)}return e.volume!==t},nM=/.*Version\/.*Safari\/.*/.test(aS.navigator.userAgent),nC=(e=nI())=>(!aS.matchMedia("(display-mode: standalone)").matches||!nM)&&"function"==typeof(null==e?void 0:e.requestPictureInPicture),nL=(e=nI())=>(e=>{let{documentElement:t,media:i}=e;return!!(null==t?void 0:t[nk])||i&&"webkitSupportsFullscreen"in i})({documentElement:aM,media:e}),nx=nL(),nR=nC(),nD=!!aS.WebKitPlaybackTargetAvailabilityEvent,nN=!!aS.chrome,nP=e=>nf(e.media,e=>[i8.SUBTITLES,i8.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),nU=e=>nf(e.media,e=>e.mode===i9.SHOWING&&[i8.SUBTITLES,i8.CAPTIONS].includes(e.kind)),nO=(e,t)=>{let i=nP(e),a=nU(e),n=!!a.length;if(i.length){if(!1===t||n&&!0!==t)ng(i9.DISABLED,i,a);else if(!0===t||!n&&!1!==t){let t=i[0],{options:n}=e;if(!(null==n?void 0:n.noSubtitlesLangPref)){let e=globalThis.localStorage.getItem("media-chrome-pref-subtitles-lang"),a=e?[e,...globalThis.navigator.languages]:globalThis.navigator.languages,n=i.filter(e=>a.some(t=>e.language.toLowerCase().startsWith(t.split("-")[0]))).sort((e,t)=>a.findIndex(t=>e.language.toLowerCase().startsWith(t.split("-")[0]))-a.findIndex(e=>t.language.toLowerCase().startsWith(e.split("-")[0])));n[0]&&(t=n[0])}let{language:s,label:r,kind:o}=t;ng(i9.DISABLED,i,a),ng(i9.SHOWING,i,[{language:s,label:r,kind:o}])}}},nW=(e,t)=>e===t||null!=e&&null!=t&&typeof e==typeof t&&(!!("number"==typeof e&&Number.isNaN(e)&&Number.isNaN(t))||"object"==typeof e&&(Array.isArray(e)?nH(e,t):Object.entries(e).every(([e,i])=>e in t&&nW(i,t[e])))),nH=(e,t)=>{let i=Array.isArray(e),a=Array.isArray(t);return i===a&&(!i&&!a||e.length===t.length&&e.every((e,i)=>nW(e,t[i])))},nB=Object.values(at),n$=n_().then(e=>i=e),nV=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof aS.HTMLElement))return;let t=e.localName;if(!t.includes("-"))return;let i=aS.customElements.get(t);i&&e instanceof i||(await aS.customElements.whenDefined(t),aS.customElements.upgrade(e))}))},nG={mediaError:{get(e){let{media:t}=e;return null==t?void 0:t.error},mediaEvents:["emptied","error"]},mediaErrorCode:{get(e){var t;let{media:i}=e;return null==(t=null==i?void 0:i.error)?void 0:t.code},mediaEvents:["emptied","error"]},mediaErrorMessage:{get(e){var t,i;let{media:a}=e;return null!=(i=null==(t=null==a?void 0:a.error)?void 0:t.message)?i:""},mediaEvents:["emptied","error"]},mediaWidth:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.videoWidth)?t:0},mediaEvents:["resize"]},mediaHeight:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.videoHeight)?t:0},mediaEvents:["resize"]},mediaPaused:{get(e){var t;let{media:i}=e;return null==(t=null==i?void 0:i.paused)||t},set(e,t){var i;let{media:a}=t;a&&(e?a.pause():null==(i=a.play())||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(e,t){let{media:i}=e;return!!i&&(t?"playing"===t.type:!i.paused)},mediaEvents:["playing","emptied"]},mediaEnded:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.ended)&&t},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.playbackRate)?t:1},set(e,t){let{media:i}=t;!i||Number.isFinite(+e)&&(i.playbackRate=+e)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.muted)&&t},set(e,t){let{media:i}=t;i&&(i.muted=e)},mediaEvents:["volumechange"]},mediaVolume:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.volume)?t:1},set(e,t){let{media:i}=t;if(i){try{null==e?aS.localStorage.removeItem("media-chrome-pref-volume"):aS.localStorage.setItem("media-chrome-pref-volume",e.toString())}catch(e){}Number.isFinite(+e)&&(i.volume=+e)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:i}}=t;if(!i)try{let i=aS.localStorage.getItem("media-chrome-pref-volume");if(null==i)return;nG.mediaVolume.set(+i,t),e(+i)}catch(e){console.debug("Error getting volume pref",e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return void 0===(null==t?void 0:t.volume)?"high":t.muted||0===t.volume?"off":t.volume<.5?"low":t.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(e){var t;let{media:i}=e;return null!=(t=null==i?void 0:i.currentTime)?t:0},set(e,t){let{media:i}=t;i&&ac(e)&&(i.currentTime=e)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:i}={}}=e;return i&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?i:Number.isFinite(null==t?void 0:t.duration)?t.duration:0/0},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(e){let{media:t}=e;return(null==t?void 0:t.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(e){var t;let{media:i}=e;if(!(null==(t=null==i?void 0:i.seekable)?void 0:t.length))return;let a=i.seekable.start(0),n=i.seekable.end(i.seekable.length-1);if(a||n)return[Number(a.toFixed(3)),Number(n.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(e){var t;let{media:i}=e,a=null!=(t=null==i?void 0:i.buffered)?t:[];return Array.from(a).map((e,t)=>[Number(a.start(t).toFixed(3)),Number(a.end(t).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:i}={}}=e,a=[at.LIVE,at.ON_DEMAND].includes(i)?i:void 0;if(!t)return a;let{streamType:n}=t;if(nB.includes(n))return n===at.UNKNOWN?a:n;let s=t.duration;return 1/0===s?at.LIVE:Number.isFinite(s)?at.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return 0/0;let{targetLiveWindow:i}=t,a=nG.mediaStreamType.get(e);return(null==i||Number.isNaN(i))&&a===at.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:i=10}={}}=e;if(!t)return!1;if("number"==typeof t.liveEdgeStart)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(nG.mediaStreamType.get(e)!==at.LIVE)return!1;let a=t.seekable;if(!a)return!0;if(!a.length)return!1;let n=a.end(a.length-1)-i;return t.currentTime>=n},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get:e=>nP(e).map(({kind:e,label:t,language:i})=>({kind:e,label:t,language:i})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get:e=>nU(e).map(({kind:e,label:t,language:i})=>({kind:e,label:t,language:i})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var i,a;let{media:n,options:s}=t;if(!n)return;let r=e=>{var i;s.defaultSubtitles&&(e&&![i8.CAPTIONS,i8.SUBTITLES].includes(null==(i=null==e?void 0:e.track)?void 0:i.kind)||nO(t,!0))};return null==(i=n.textTracks)||i.addEventListener("addtrack",r),null==(a=n.textTracks)||a.addEventListener("removetrack",r),r(),()=>{var e,t;null==(e=n.textTracks)||e.removeEventListener("addtrack",r),null==(t=n.textTracks)||t.removeEventListener("removetrack",r)}}]},mediaChaptersCues:{get(e){var t;let{media:i}=e;if(!i)return[];let[a]=nf(i,{kind:i8.CHAPTERS});return Array.from(null!=(t=null==a?void 0:a.cues)?t:[]).map(({text:e,startTime:t,endTime:i})=>({text:e,startTime:t,endTime:i}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(!a)return;let n=a.querySelector('track[kind="chapters"][default][src]'),s=null==(i=a.shadowRoot)?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return null==n||n.addEventListener("load",e),null==s||s.addEventListener("load",e),()=>{null==n||n.removeEventListener("load",e),null==s||s.removeEventListener("load",e)}}]},mediaIsPip:{get(e){var t,i;let{media:a,documentElement:n}=e;if(!a||!n||!n.pictureInPictureElement)return!1;if(n.pictureInPictureElement===a)return!0;if(n.pictureInPictureElement instanceof HTMLMediaElement)return!!(null==(t=a.localName)?void 0:t.includes("-"))&&aW(a,n.pictureInPictureElement);if(n.pictureInPictureElement.localName.includes("-")){let e=n.pictureInPictureElement.shadowRoot;for(;null==e?void 0:e.pictureInPictureElement;){if(e.pictureInPictureElement===a)return!0;e=null==(i=e.pictureInPictureElement)?void 0:i.shadowRoot}}return!1},set(e,t){let{media:i}=t;if(i)if(e){if(!aM.pictureInPictureEnabled)return void console.warn("MediaChrome: Picture-in-picture is not enabled");if(!i.requestPictureInPicture)return void console.warn("MediaChrome: The current media does not support picture-in-picture");let e=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(t=>{if(11===t.code){if(!i.src)return void console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");if(0===i.readyState&&"none"===i.preload){let t=()=>{i.removeEventListener("loadedmetadata",a),i.preload="none"},a=()=>{i.requestPictureInPicture().catch(e),t()};i.addEventListener("loadedmetadata",a),i.preload="metadata",setTimeout(()=>{0===i.readyState&&e(),t()},1e3)}else throw t}else throw t})}else aM.pictureInPictureElement&&aM.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(e){var t;let{media:i}=e;return[...null!=(t=null==i?void 0:i.videoRenditions)?t:[]].map(e=>({...e}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(e){var t,i,a;let{media:n}=e;return null==(a=null==(i=null==n?void 0:n.videoRenditions)?void 0:i[null==(t=n.videoRenditions)?void 0:t.selectedIndex])?void 0:a.id},set(e,t){let{media:i}=t;if(!(null==i?void 0:i.videoRenditions))return void console.warn("MediaController: Rendition selection not supported by this media.");let a=Array.prototype.findIndex.call(i.videoRenditions,t=>t.id==e);i.videoRenditions.selectedIndex!=a&&(i.videoRenditions.selectedIndex=a)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(e){var t;let{media:i}=e;return[...null!=(t=null==i?void 0:i.audioTracks)?t:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(e){var t,i;let{media:a}=e;return null==(i=[...null!=(t=null==a?void 0:a.audioTracks)?t:[]].find(e=>e.enabled))?void 0:i.id},set(e,t){let{media:i}=t;if(!(null==i?void 0:i.audioTracks))return void console.warn("MediaChrome: Audio track selection not supported by this media.");for(let t of i.audioTracks)t.enabled=e==t.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get:e=>(e=>{var t;let{media:i,documentElement:a,fullscreenElement:n=i}=e;if(!i||!a)return!1;let s=(e=>{let{documentElement:t,media:i}=e,a=null==t?void 0:t[nw];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===ai.FULLSCREEN?i:a})(e);if(!s)return!1;if(s===n||s===i)return!0;if(s.localName.includes("-")){let e=s.shadowRoot;if(!(nw in e))return aW(s,n);for(;null==e?void 0:e[nw];){if(e[nw]===n)return!0;e=null==(t=e[nw])?void 0:t.shadowRoot}}return!1})(e),set(e,t){e?(e=>{var t;let{media:i,fullscreenElement:a}=e,n=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(n){let e=null==(t=a[n])?void 0:t.call(a);if(e instanceof Promise)return e.catch(()=>{})}else(null==i?void 0:i.webkitEnterFullscreen)?i.webkitEnterFullscreen():(null==i?void 0:i.requestFullscreen)&&i.requestFullscreen()})(t):(e=>{var t;let{documentElement:i}=e;if(ny){let e=null==(t=null==i?void 0:i[ny])?void 0:t.call(i);if(e instanceof Promise)return e.catch(()=>{})}})(t)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(e){var t;let{media:i}=e;return!!(null==i?void 0:i.remote)&&(null==(t=i.remote)?void 0:t.state)!=="disconnected"&&!!i.remote.state},set(e,t){var i,a;let{media:n}=t;if(n&&(!e||(null==(i=n.remote)?void 0:i.state)==="disconnected")&&(e||(null==(a=n.remote)?void 0:a.state)==="connected")){if("function"!=typeof n.remote.prompt)return void console.warn("MediaChrome: Casting is not supported in this environment");n.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get:()=>!1,set(e,t){let{media:i}=t;if(i){if(!(i.webkitShowPlaybackTargetPicker&&aS.WebKitPlaybackTargetAvailabilityEvent))return void console.warn("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!nx||!nL(t))return ae.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!nR||!nC(t))return ae.UNSUPPORTED}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(!1===i||(null==t?void 0:t.volume)==void 0)return ae.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{null==i&&n$.then(t=>e(t?void 0:ae.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t="not-available"}={}){var i;let{media:a}=e;return nN&&(null==(i=null==a?void 0:a.remote)?void 0:i.state)?null!=t&&"available"!==t?ae.UNAVAILABLE:void 0:ae.UNSUPPORTED},stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(a)return a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||null==(i=null==a?void 0:a.remote)||i.watchAvailability(t=>{e({availability:t?"available":"not-available"})}).catch(t=>{"NotSupportedError"===t.name?e({availability:null}):e({availability:"not-available"})}),()=>{var e;null==(e=null==a?void 0:a.remote)||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get:(e,t)=>nD?(null==t?void 0:t.availability)==="not-available"?ae.UNAVAILABLE:void 0:ae.UNSUPPORTED,mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(a)return a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||null==(i=null==a?void 0:a.remote)||i.watchAvailability(t=>{e({availability:t?"available":"not-available"})}).catch(t=>{"NotSupportedError"===t.name?e({availability:null}):e({availability:"not-available"})}),()=>{var e;null==(e=null==a?void 0:a.remote)||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){var t;let{media:i}=e;return(null==i?void 0:i.videoRenditions)?(null==(t=i.videoRenditions)?void 0:t.length)?void 0:ae.UNAVAILABLE:ae.UNSUPPORTED},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(e){var t,i;let{media:a}=e;return(null==a?void 0:a.audioTracks)?(null!=(i=null==(t=a.audioTracks)?void 0:t.length)?i:0)<=1?ae.UNAVAILABLE:void 0:ae.UNSUPPORTED},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]}},nF={[iJ.MEDIA_PREVIEW_REQUEST](e,t,{detail:i}){var a,n,s;let r,o,{media:l}=t,d=null!=i?i:void 0;if(l&&null!=d){let[e]=nf(l,{kind:i8.METADATA,label:"thumbnails"}),t=Array.prototype.find.call(null!=(a=null==e?void 0:e.cues)?a:[],(e,t,i)=>0===t?e.endTime>d:t===i.length-1?e.startTime<=d:e.startTime<=d&&e.endTime>d);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)||null==(n=null==l?void 0:l.querySelector('track[label="thumbnails"]'))?void 0:n.src,i=new URL(t.text,e);o=new URLSearchParams(i.hash).get("#xywh").split(",").map(e=>+e),r=i.href}}let h=e.mediaDuration.get(t),u=null==(s=e.mediaChaptersCues.get(t).find((e,t,i)=>t===i.length-1&&h===e.endTime?e.startTime<=d&&e.endTime>=d:e.startTime<=d&&e.endTime>d))?void 0:s.text;return null!=i&&null==u&&(u=""),{mediaPreviewTime:d,mediaPreviewImage:r,mediaPreviewCoords:o,mediaPreviewChapter:u}},[iJ.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[iJ.MEDIA_PLAY_REQUEST](e,t){var i;if(e.mediaStreamType.get(t)===at.LIVE){let a=!(e.mediaTargetLiveWindow.get(t)>0),n=null==(i=e.mediaSeekable.get(t))?void 0:i[1];a&&n&&e.mediaCurrentTime.set(n,t)}e.mediaPaused.set(!1,t)},[iJ.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:i}){e.mediaPlaybackRate.set(i,t)},[iJ.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[iJ.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[iJ.MEDIA_VOLUME_REQUEST](e,t,{detail:i}){i&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(i,t)},[iJ.MEDIA_SEEK_REQUEST](e,t,{detail:i}){e.mediaCurrentTime.set(i,t)},[iJ.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){var i;let a=null==(i=e.mediaSeekable.get(t))?void 0:i[1];Number.isNaN(Number(a))||e.mediaCurrentTime.set(a,t)},[iJ.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:i}){var a;let{options:n}=t,s=nP(t),r=np(i),o=null==(a=r[0])?void 0:a.language;o&&!n.noSubtitlesLangPref&&aS.localStorage.setItem("media-chrome-pref-subtitles-lang",o),ng(i9.SHOWING,s,r)},[iJ.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:i}){let a=nP(t);ng(i9.DISABLED,a,null!=i?i:[])},[iJ.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:i}){nO(t,i)},[iJ.MEDIA_RENDITION_REQUEST](e,t,{detail:i}){e.mediaRenditionSelected.set(i,t)},[iJ.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:i}){e.mediaAudioTrackEnabled.set(i,t)},[iJ.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[iJ.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[iJ.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t)},[iJ.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[iJ.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[iJ.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[iJ.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}};var nq=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},nK=(e,t,i)=>(nq(e,t,"read from private field"),i?i.call(e):t.get(e)),nQ=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},nZ=(e,t,i,a)=>(nq(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),nj=(e,t,i)=>(nq(e,t,"access private method"),i);let nY=["ArrowLeft","ArrowRight","Enter"," ","f","m","k","c"],nz="defaultsubtitles",nX="defaultstreamtype",nJ="defaultduration",n0="fullscreenelement",n1="hotkeys",n2="liveedgeoffset",n3="nohotkeys",n5="nodefaultstore",n4="keyboardforwardseekoffset",n7="keyboardbackwardseekoffset";I=new WeakMap,_=new WeakMap,T=new WeakMap,S=new WeakMap,M=new WeakMap,C=new WeakMap,L=new WeakSet,x=function(){var e;this.mediaStore=(({media:e,fullscreenElement:t,documentElement:i,stateMediator:a=nG,requestMap:n=nF,options:s={},monitorStateOwnersOnlyWithSubscriptions:r=!0})=>{let o,l=[],d={options:{...s}},h=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),u=e=>{void 0==e||nW(e,h)||(h=Object.freeze({...h,...e}),l.forEach(e=>e(h)))},m=()=>{u(Object.entries(a).reduce((e,[t,{get:i}])=>(e[t]=i(d),e),{}))},c={},p=async(e,t)=>{var i,n,s,h,p,v,b,E,g,f,A,y,w,k,I,_;let T=!!o;if(o={...d,...null!=o?o:{},...e},T)return;await nV(...Object.values(e));let S=l.length>0&&0===t&&r,M=d.media!==o.media,C=(null==(i=d.media)?void 0:i.textTracks)!==(null==(n=o.media)?void 0:n.textTracks),L=(null==(s=d.media)?void 0:s.videoRenditions)!==(null==(h=o.media)?void 0:h.videoRenditions),x=(null==(p=d.media)?void 0:p.audioTracks)!==(null==(v=o.media)?void 0:v.audioTracks),R=(null==(b=d.media)?void 0:b.remote)!==(null==(E=o.media)?void 0:E.remote),D=d.documentElement!==o.documentElement,N=!!d.media&&(M||S),P=!!(null==(g=d.media)?void 0:g.textTracks)&&(C||S),U=!!(null==(f=d.media)?void 0:f.videoRenditions)&&(L||S),O=!!(null==(A=d.media)?void 0:A.audioTracks)&&(x||S),W=!!(null==(y=d.media)?void 0:y.remote)&&(R||S),H=!!d.documentElement&&(D||S),B=N||P||U||O||W||H,$=0===l.length&&1===t&&r,V=!!o.media&&(M||$),G=!!(null==(w=o.media)?void 0:w.textTracks)&&(C||$),F=!!(null==(k=o.media)?void 0:k.videoRenditions)&&(L||$),q=!!(null==(I=o.media)?void 0:I.audioTracks)&&(x||$),K=!!(null==(_=o.media)?void 0:_.remote)&&(R||$),Q=!!o.documentElement&&(D||$),Z=V||G||F||q||K||Q;if(!(B||Z)){Object.entries(o).forEach(([e,t])=>{d[e]=t}),m(),o=void 0;return}Object.entries(a).forEach(([e,{get:t,mediaEvents:i=[],textTracksEvents:a=[],videoRenditionsEvents:n=[],audioTracksEvents:s=[],remoteEvents:r=[],rootEvents:l=[],stateOwnersUpdateHandlers:h=[]}])=>{let m;c[e]||(c[e]={});let p=i=>{u({[e]:t(d,i)})};m=c[e].mediaEvents,i.forEach(t=>{m&&N&&(d.media.removeEventListener(t,m),c[e].mediaEvents=void 0),V&&(o.media.addEventListener(t,p),c[e].mediaEvents=p)}),m=c[e].textTracksEvents,a.forEach(t=>{var i,a;m&&P&&(null==(i=d.media.textTracks)||i.removeEventListener(t,m),c[e].textTracksEvents=void 0),G&&(null==(a=o.media.textTracks)||a.addEventListener(t,p),c[e].textTracksEvents=p)}),m=c[e].videoRenditionsEvents,n.forEach(t=>{var i,a;m&&U&&(null==(i=d.media.videoRenditions)||i.removeEventListener(t,m),c[e].videoRenditionsEvents=void 0),F&&(null==(a=o.media.videoRenditions)||a.addEventListener(t,p),c[e].videoRenditionsEvents=p)}),m=c[e].audioTracksEvents,s.forEach(t=>{var i,a;m&&O&&(null==(i=d.media.audioTracks)||i.removeEventListener(t,m),c[e].audioTracksEvents=void 0),q&&(null==(a=o.media.audioTracks)||a.addEventListener(t,p),c[e].audioTracksEvents=p)}),m=c[e].remoteEvents,r.forEach(t=>{var i,a;m&&W&&(null==(i=d.media.remote)||i.removeEventListener(t,m),c[e].remoteEvents=void 0),K&&(null==(a=o.media.remote)||a.addEventListener(t,p),c[e].remoteEvents=p)}),m=c[e].rootEvents,l.forEach(t=>{m&&H&&(d.documentElement.removeEventListener(t,m),c[e].rootEvents=void 0),Q&&(o.documentElement.addEventListener(t,p),c[e].rootEvents=p)});let v=c[e].stateOwnersUpdateHandlers;h.forEach(t=>{v&&B&&v(),Z&&(c[e].stateOwnersUpdateHandlers=t(p,o))})}),Object.entries(o).forEach(([e,t])=>{d[e]=t}),m(),o=void 0};return p({media:e,fullscreenElement:t,documentElement:i,options:s}),{dispatch(e){let{type:t,detail:i}=e;n[t]&&null==h.mediaErrorCode?u(n[t](a,d,e)):"mediaelementchangerequest"===t?p({media:i}):"fullscreenelementchangerequest"===t?p({fullscreenElement:i}):"documentelementchangerequest"===t?p({documentElement:i}):"optionschangerequest"===t&&Object.entries(null!=i?i:{}).forEach(([e,t])=>{d.options[e]=t})},getState:()=>h,subscribe:e=>(p({},l.length+1),l.push(e),e(h),()=>{let t=l.indexOf(e);t>=0&&(p({},l.length-1),l.splice(t,1))})}})({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(nz),defaultDuration:this.hasAttribute(nJ)?+this.getAttribute(nJ):void 0,defaultStreamType:null!=(e=this.getAttribute(nX))?e:void 0,liveEdgeOffset:this.hasAttribute(n2)?+this.getAttribute(n2):void 0,noVolumePref:this.hasAttribute("novolumepref"),noSubtitlesLangPref:this.hasAttribute("nosubtitleslangpref")}})},R=new WeakSet,D=function(e){let{key:t}=e;nY.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener("keyup",nj(this,R,D))},N=new WeakSet,P=function(e){let{metaKey:t,altKey:i,key:a}=e;t||i||!nY.includes(a)?this.removeEventListener("keyup",nj(this,R,D)):([" ","ArrowLeft","ArrowRight"].includes(a)&&!(nK(this,I).contains(`no${a.toLowerCase()}`)||" "===a&&nK(this,I).contains("nospace"))&&e.preventDefault(),this.addEventListener("keyup",nj(this,R,D),{once:!0}))};let n8=Object.values(i3),n9=Object.values(i1),n6=e=>{var t,i,a,n;let{observedAttributes:s}=e.constructor;!s&&(null==(t=e.nodeName)?void 0:t.includes("-"))&&(aS.customElements.upgrade(e),{observedAttributes:s}=e.constructor);let r=null==(n=null==(a=null==(i=null==e?void 0:e.getAttribute)?void 0:i.call(e,i0.MEDIA_CHROME_ATTRIBUTES))?void 0:a.split)?void 0:n.call(a,/\s+/);return Array.isArray(s||r)?(s||r).filter(e=>n8.includes(e)):[]},se=e=>{var t,i;return(null==(t=e.nodeName)?void 0:t.includes("-"))&&aS.customElements.get(null==(i=e.nodeName)?void 0:i.toLowerCase())&&!(e instanceof aS.customElements.get(e.nodeName.toLowerCase()))&&aS.customElements.upgrade(e),n9.some(t=>t in e)||!!n6(e).length},st=e=>{var t;return null==(t=null==e?void 0:e.join)?void 0:t.call(e,":")},si={[i3.MEDIA_SUBTITLES_LIST]:nb,[i3.MEDIA_SUBTITLES_SHOWING]:nb,[i3.MEDIA_SEEKABLE]:st,[i3.MEDIA_BUFFERED]:e=>null==e?void 0:e.map(st).join(" "),[i3.MEDIA_PREVIEW_COORDS]:e=>null==e?void 0:e.join(" "),[i3.MEDIA_RENDITION_LIST]:function(e){return null==e?void 0:e.map(ad).join(" ")},[i3.MEDIA_AUDIO_TRACK_LIST]:function(e){return null==e?void 0:e.map(au).join(" ")}},sa=async(e,t,i)=>{var a,n;if(e.isConnected||await av(0),"boolean"==typeof i||null==i)return aj(e,t,i);if("number"==typeof i)return aQ(e,t,i);if("string"==typeof i)return az(e,t,i);if(Array.isArray(i)&&!i.length)return e.removeAttribute(t);let s=null!=(n=null==(a=si[t])?void 0:a.call(si,i))?n:i;return e.setAttribute(t,s)},sn=(e,t)=>{var i;if(null==(i=e.closest)?void 0:i.call(e,'*[slot="media"]'))return;let a=(e,t)=>{var i,a;se(e)&&t(e);let{children:n=[]}=null!=e?e:{};[...n,...null!=(a=null==(i=null==e?void 0:e.shadowRoot)?void 0:i.children)?a:[]].forEach(e=>sn(e,t))},n=null==e?void 0:e.nodeName.toLowerCase();n.includes("-")&&!se(e)?aS.customElements.whenDefined(n).then(()=>{a(e,t)}):a(e,t)},ss=(e,t,i)=>{e.forEach(e=>{if(t in e){e[t]=i;return}let a=n6(e),n=t.toLowerCase();a.includes(n)&&sa(e,n,i)})};aS.customElements.get("media-controller")||aS.customElements.define("media-controller",class extends nr{constructor(){super(),nQ(this,L),nQ(this,R),nQ(this,N),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,nQ(this,I,new nu(this,n1)),nQ(this,_,void 0),nQ(this,T,void 0),nQ(this,S,void 0),nQ(this,M,void 0),nQ(this,C,e=>{var t;null==(t=nK(this,T))||t.dispatch(e)}),this.associateElement(this);let e={};nZ(this,S,t=>{Object.entries(t).forEach(([t,i])=>{if(t in e&&e[t]===i)return;this.propagateMediaState(t,i);let a=t.toLowerCase(),n=new aS.CustomEvent(i7[a],{composed:!0,detail:i});this.dispatchEvent(n)}),e=t}),this.enableHotkeys()}static get observedAttributes(){return super.observedAttributes.concat(n3,n1,nX,nz,nJ)}get mediaStore(){return nK(this,T)}set mediaStore(e){var t,i;(nK(this,T)&&(null==(t=nK(this,M))||t.call(this),nZ(this,M,void 0)),nZ(this,T,e),nK(this,T)||this.hasAttribute(n5))?nZ(this,M,null==(i=nK(this,T))?void 0:i.subscribe(nK(this,S))):nj(this,L,x).call(this)}get fullscreenElement(){var e;return null!=(e=nK(this,_))?e:this}set fullscreenElement(e){var t;this.hasAttribute(n0)&&this.removeAttribute(n0),nZ(this,_,e),null==(t=nK(this,T))||t.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}attributeChangedCallback(e,t,i){var a,n,s,r,o,l;(super.attributeChangedCallback(e,t,i),e===n3)?i!==t&&""===i?(this.hasAttribute(n1)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):i!==t&&null===i&&this.enableHotkeys():e===n1?nK(this,I).value=i:e===nz&&i!==t?null==(a=nK(this,T))||a.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(nz)}}):e===nX?null==(s=nK(this,T))||s.dispatch({type:"optionschangerequest",detail:{defaultStreamType:null!=(n=this.getAttribute(nX))?n:void 0}}):e===n2?null==(r=nK(this,T))||r.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(n2)?+this.getAttribute(n2):void 0}}):e===n0&&(nZ(this,_,i?null==(o=this.getRootNode())?void 0:o.getElementById(i):void 0),null==(l=nK(this,T))||l.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}))}connectedCallback(){var e,t;nK(this,T)||this.hasAttribute(n5)||nj(this,L,x).call(this),null==(e=nK(this,T))||e.dispatch({type:"documentelementchangerequest",detail:aM}),super.connectedCallback(),nK(this,T)&&!nK(this,M)&&nZ(this,M,null==(t=nK(this,T))?void 0:t.subscribe(nK(this,S))),this.enableHotkeys()}disconnectedCallback(){var e,t,i,a;null==(e=super.disconnectedCallback)||e.call(this),nK(this,T)&&(null==(t=nK(this,T))||t.dispatch({type:"documentelementchangerequest",detail:void 0}),null==(i=nK(this,T))||i.dispatch({type:iJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})),nK(this,M)&&(null==(a=nK(this,M))||a.call(this),nZ(this,M,void 0))}mediaSetCallback(e){var t;super.mediaSetCallback(e),null==(t=nK(this,T))||t.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),null==(t=nK(this,T))||t.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,t){ss(this.mediaStateReceivers,e,t)}associateElement(e){var t,i,a;let n,s,r,o,l;if(!e)return;let{associatedElementSubscriptions:d}=this;if(d.has(e))return;let h=this.registerMediaStateReceiver.bind(this),u=(t=e,i=h,a=this.unregisterMediaStateReceiver.bind(this),sn(t,i),n=e=>{var t;i(null!=(t=null==e?void 0:e.composedPath()[0])?t:e.target)},s=e=>{var t;a(null!=(t=null==e?void 0:e.composedPath()[0])?t:e.target)},t.addEventListener(iJ.REGISTER_MEDIA_STATE_RECEIVER,n),t.addEventListener(iJ.UNREGISTER_MEDIA_STATE_RECEIVER,s),r=[],o=e=>{let t=e.target;"media"!==t.name&&(r.forEach(e=>sn(e,a)),(r=[...t.assignedElements({flatten:!0})]).forEach(e=>sn(e,i)))},t.addEventListener("slotchange",o),(l=new MutationObserver(e=>{e.forEach(e=>{let{addedNodes:t=[],removedNodes:n=[],type:s,target:r,attributeName:o}=e;"childList"===s?(Array.prototype.forEach.call(t,e=>sn(e,i)),Array.prototype.forEach.call(n,e=>sn(e,a))):"attributes"===s&&o===i0.MEDIA_CHROME_ATTRIBUTES&&(se(r)?i(r):a(r))})})).observe(t,{childList:!0,attributes:!0,subtree:!0}),()=>{sn(t,a),t.removeEventListener("slotchange",o),l.disconnect(),t.removeEventListener(iJ.REGISTER_MEDIA_STATE_RECEIVER,n),t.removeEventListener(iJ.UNREGISTER_MEDIA_STATE_RECEIVER,s)});Object.values(iJ).forEach(t=>{e.addEventListener(t,nK(this,C))}),d.set(e,u)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;t.has(e)&&(t.get(e)(),t.delete(e),Object.values(iJ).forEach(t=>{e.removeEventListener(t,nK(this,C))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;!(t.indexOf(e)>-1)&&(t.push(e),nK(this,T)&&Object.entries(nK(this,T).getState()).forEach(([t,i])=>{ss([e],t,i)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,i=t.indexOf(e);i<0||t.splice(i,1)}enableHotkeys(){this.addEventListener("keydown",nj(this,N,P))}disableHotkeys(){this.removeEventListener("keydown",nj(this,N,P)),this.removeEventListener("keyup",nj(this,R,D))}get hotkeys(){return nK(this,I)}keyboardShortcutHandler(e){var t,i,a,n,s;let r,o,l,d=e.target;if(!((null!=(a=null!=(i=null==(t=d.getAttribute("keysused"))?void 0:t.split(" "))?i:null==d?void 0:d.keysUsed)?a:[]).map(e=>"Space"===e?" ":e).filter(Boolean).includes(e.key)||nK(this,I).contains(`no${e.key.toLowerCase()}`))&&!(" "===e.key&&nK(this,I).contains("nospace")))switch(e.key){case" ":case"k":r=nK(this,T).getState().mediaPaused?iJ.MEDIA_PLAY_REQUEST:iJ.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new aS.CustomEvent(r,{composed:!0,bubbles:!0}));break;case"m":r="off"===this.mediaStore.getState().mediaVolumeLevel?iJ.MEDIA_UNMUTE_REQUEST:iJ.MEDIA_MUTE_REQUEST,this.dispatchEvent(new aS.CustomEvent(r,{composed:!0,bubbles:!0}));break;case"f":r=this.mediaStore.getState().mediaIsFullscreen?iJ.MEDIA_EXIT_FULLSCREEN_REQUEST:iJ.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new aS.CustomEvent(r,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new aS.CustomEvent(iJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":{let e=this.hasAttribute(n7)?+this.getAttribute(n7):10;o=Math.max((null!=(n=this.mediaStore.getState().mediaCurrentTime)?n:0)-e,0),l=new aS.CustomEvent(iJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:o}),this.dispatchEvent(l);break}case"ArrowRight":{let e=this.hasAttribute(n4)?+this.getAttribute(n4):10;o=Math.max((null!=(s=this.mediaStore.getState().mediaCurrentTime)?s:0)+e,0),l=new aS.CustomEvent(iJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:o}),this.dispatchEvent(l)}}}});var sr=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},so=(e,t,i)=>(sr(e,t,"read from private field"),i?i.call(e):t.get(e)),sl=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sd=(e,t,i,a)=>(sr(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let sh="tooltipplacement",su=aM.createElement("template");su.innerHTML=`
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
    cursor: pointer;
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

<slot name="tooltip">
  <media-tooltip part="tooltip" aria-hidden="true">
    <slot name="tooltip-content"></slot>
  </media-tooltip>
</slot>
`;class sm extends aS.HTMLElement{constructor(e={}){var t;if(super(),sl(this,$),sl(this,U,void 0),this.preventClick=!1,this.tooltipEl=null,this.tooltipContent="",sl(this,O,e=>{this.preventClick||this.handleClick(e),setTimeout(so(this,W),0)}),sl(this,W,()=>{var e,t;null==(t=null==(e=this.tooltipEl)?void 0:e.updateXOffset)||t.call(e)}),sl(this,H,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener("keyup",so(this,H))}),sl(this,B,e=>{let{metaKey:t,altKey:i,key:a}=e;t||i||!this.keysUsed.includes(a)?this.removeEventListener("keyup",so(this,H)):this.addEventListener("keyup",so(this,H),{once:!0})}),!this.shadowRoot){this.attachShadow({mode:"open"});let i=su.content.cloneNode(!0);this.nativeEl=i;let a=e.slotTemplate;a||((a=aM.createElement("template")).innerHTML=`<slot>${e.defaultContent||""}</slot>`),e.tooltipContent&&(i.querySelector('slot[name="tooltip-content"]').innerHTML=null!=(t=e.tooltipContent)?t:"",this.tooltipContent=e.tooltipContent),this.nativeEl.appendChild(a.content.cloneNode(!0)),this.shadowRoot.appendChild(i)}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",sh,i0.MEDIA_CONTROLLER]}enable(){this.addEventListener("click",so(this,O)),this.addEventListener("keydown",so(this,B)),this.tabIndex=0}disable(){this.removeEventListener("click",so(this,O)),this.removeEventListener("keydown",so(this,B)),this.removeEventListener("keyup",so(this,H)),this.tabIndex=-1}attributeChangedCallback(e,t,i){var a,n,s,r,o;e===i0.MEDIA_CONTROLLER?(t&&(null==(n=null==(a=so(this,U))?void 0:a.unassociateElement)||n.call(a,this),sd(this,U,null)),i&&this.isConnected&&(sd(this,U,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(r=so(this,U))?void 0:r.associateElement)||o.call(r,this))):"disabled"===e&&i!==t?null==i?this.enable():this.disable():e===sh&&this.tooltipEl&&i!==t&&(this.tooltipEl.placement=i),so(this,W).call(this)}connectedCallback(){var e,t,i;let{style:a}=aF(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")||this.enable(),this.setAttribute("role","button");let n=this.getAttribute(i0.MEDIA_CONTROLLER);n&&(sd(this,U,null==(e=this.getRootNode())?void 0:e.getElementById(n)),null==(i=null==(t=so(this,U))?void 0:t.associateElement)||i.call(t,this)),aS.customElements.whenDefined("media-tooltip").then(()=>{var e,t;return(e=$,t=V,sr(this,e,"access private method"),t).call(this)})}disconnectedCallback(){var e,t;this.disable(),null==(t=null==(e=so(this,U))?void 0:e.unassociateElement)||t.call(e,this),sd(this,U,null),this.removeEventListener("mouseenter",so(this,W)),this.removeEventListener("focus",so(this,W)),this.removeEventListener("click",so(this,O))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return aY(this,sh)}set tooltipPlacement(e){az(this,sh,e)}handleClick(e){}}U=new WeakMap,O=new WeakMap,W=new WeakMap,H=new WeakMap,B=new WeakMap,$=new WeakSet,V=function(){this.addEventListener("mouseenter",so(this,W)),this.addEventListener("focus",so(this,W)),this.addEventListener("click",so(this,O));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},aS.customElements.get("media-chrome-button")||aS.customElements.define("media-chrome-button",sm);let sc=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,sp=aM.createElement("template");sp.innerHTML=`
  <style>
    :host([${i3.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
      display: none !important;
    }

    
    :host(:not([${i3.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
      display: none !important;
    }

    :host([${i3.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
    :host(:not([${i3.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="enter">${sc}</slot>
    <slot name="exit">${sc}</slot>
  </slot>
`;let sv=`
  <slot name="tooltip-enter">Start airplay</slot>
  <slot name="tooltip-exit">Stop airplay</slot>
`,sb=e=>{let t=e.mediaIsAirplaying?al.EXIT_AIRPLAY():al.ENTER_AIRPLAY();e.setAttribute("aria-label",t)};aS.customElements.get("media-airplay-button")||aS.customElements.define("media-airplay-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_IS_AIRPLAYING,i3.MEDIA_AIRPLAY_UNAVAILABLE]}constructor(e={}){super({slotTemplate:sp,tooltipContent:sv,...e})}connectedCallback(){super.connectedCallback(),sb(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_IS_AIRPLAYING&&sb(this)}get mediaIsAirplaying(){return aZ(this,i3.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){aj(this,i3.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return aY(this,i3.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){az(this,i3.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new aS.CustomEvent(iJ.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}});let sE=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,sg=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,sf=aM.createElement("template");sf.innerHTML=`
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
    <slot name="on">${sE}</slot>
    <slot name="off">${sg}</slot>
  </slot>
`;let sA=`
  <slot name="tooltip-enable">Enable captions</slot>
  <slot name="tooltip-disable">Disable captions</slot>
`,sy=e=>{e.setAttribute("aria-checked",nA(e).toString())},sw=(e,t)=>{let i=e.getAttribute(t);return i?nc(i):[]},sk=(e,t,i)=>{if(!(null==i?void 0:i.length))return void e.removeAttribute(t);let a=nb(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};aS.customElements.get("media-captions-button")||aS.customElements.define("media-captions-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_SUBTITLES_LIST,i3.MEDIA_SUBTITLES_SHOWING]}constructor(e={}){super({slotTemplate:sf,tooltipContent:sA,...e}),this._captionsReady=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",ao.CLOSED_CAPTIONS()),sy(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_SUBTITLES_SHOWING&&sy(this)}get mediaSubtitlesList(){return sw(this,i3.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){sk(this,i3.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return sw(this,i3.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){sk(this,i3.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new aS.CustomEvent(iJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}});let sI=aM.createElement("template");sI.innerHTML=`
  <style>
  :host([${i3.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
    display: none !important;
  }

  
  :host(:not([${i3.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
    display: none !important;
  }

  :host([${i3.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
    :host(:not([${i3.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
    <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
  </slot>
`;let s_=`
  <slot name="tooltip-enter">Start casting</slot>
  <slot name="tooltip-exit">Stop casting</slot>
`,sT=e=>{let t=e.mediaIsCasting?al.EXIT_CAST():al.ENTER_CAST();e.setAttribute("aria-label",t)};aS.customElements.get("media-cast-button")||aS.customElements.define("media-cast-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_IS_CASTING,i3.MEDIA_CAST_UNAVAILABLE]}constructor(e={}){super({slotTemplate:sI,tooltipContent:s_,...e})}connectedCallback(){super.connectedCallback(),sT(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_IS_CASTING&&sT(this)}get mediaIsCasting(){return aZ(this,i3.MEDIA_IS_CASTING)}set mediaIsCasting(e){aj(this,i3.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return aY(this,i3.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){az(this,i3.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?iJ.MEDIA_EXIT_CAST_REQUEST:iJ.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new aS.CustomEvent(e,{composed:!0,bubbles:!0}))}});var sS=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sM=(e,t,i)=>(sS(e,t,"read from private field"),i?i.call(e):t.get(e)),sC=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sL=(e,t,i,a)=>(sS(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),sx=(e,t,i)=>(sS(e,t,"access private method"),i);let sR="open";class sD extends aS.HTMLElement{constructor(){super(),sC(this,K),sC(this,Z),sC(this,Y),sC(this,X),sC(this,ee),sC(this,ei),sC(this,G,!1),sC(this,F,null),sC(this,q,null),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}static get observedAttributes(){return[sR,"anchor"]}get open(){return aZ(this,sR)}set open(e){aj(this,sR,e)}handleEvent(e){switch(e.type){case"invoke":sx(this,X,J).call(this,e);break;case"focusout":sx(this,ee,et).call(this,e);break;case"keydown":sx(this,ei,ea).call(this,e)}}connectedCallback(){sx(this,K,Q).call(this),this.role||(this.role="dialog")}attributeChangedCallback(e,t,i){sx(this,K,Q).call(this),e===sR&&i!==t&&(this.open?sx(this,Z,j).call(this):sx(this,Y,z).call(this))}focus(){sL(this,F,aB());let e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||t)return;let i=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==i||i.focus()}get keysUsed(){return["Escape","Tab"]}}G=new WeakMap,F=new WeakMap,q=new WeakMap,K=new WeakSet,Q=function(){if(!sM(this,G)&&(sL(this,G,!0),!this.shadowRoot)){this.attachShadow({mode:"open"});let e=function(e){let t={};for(let i of e)t[i.name]=i.value;return t}(this.attributes);this.shadowRoot.innerHTML=`
        ${this.constructor.getTemplateHTML(e)}
      `}},Z=new WeakSet,j=function(){var e;null==(e=sM(this,q))||e.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},Y=new WeakSet,z=function(){var e;null==(e=sM(this,q))||e.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},X=new WeakSet,J=function(e){sL(this,q,e.relatedTarget),aW(this,e.relatedTarget)||(this.open=!this.open)},ee=new WeakSet,et=function(e){var t;!aW(this,e.relatedTarget)&&(null==(t=sM(this,F))||t.focus(),sM(this,q)&&sM(this,q)!==e.relatedTarget&&this.open&&(this.open=!1))},ei=new WeakSet,ea=function(e){var t,i,a,n,s;let{key:r,ctrlKey:o,altKey:l,metaKey:d}=e;o||l||d||this.keysUsed.includes(r)&&(e.preventDefault(),e.stopPropagation(),"Tab"===r?(e.shiftKey?null==(i=null==(t=this.previousElementSibling)?void 0:t.focus)||i.call(t):null==(n=null==(a=this.nextElementSibling)?void 0:a.focus)||n.call(a),this.blur()):"Escape"===r&&(null==(s=sM(this,F))||s.focus(),this.open=!1))},sD.getTemplateHTML=function(e){return`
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
        transition: display .15s, opacity .15s ease-in, transform .15s ease-in;
        transition-behavior: allow-discrete;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, opacity .2s ease-out, transform .15s ease-out;
        transition-behavior: allow-discrete;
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
    ${this.getSlotTemplateHTML(e)}
  `},sD.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},aS.customElements.get("media-chrome-dialog")||aS.customElements.define("media-chrome-dialog",sD);var sN=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sP=(e,t,i)=>(sN(e,t,"read from private field"),i?i.call(e):t.get(e)),sU=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sO=(e,t,i,a)=>(sN(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),sW=(e,t,i)=>(sN(e,t,"access private method"),i);let sH=aM.createElement("template");sH.innerHTML=`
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
      cursor: pointer;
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
      cursor: pointer;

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

    #thumb {
      width: var(--media-range-thumb-width, 10px);
      height: var(--media-range-thumb-height, 10px);
      margin-left: calc(var(--media-range-thumb-width, 10px) / -2);
      border: var(--media-range-thumb-border, none);
      border-radius: var(--media-range-thumb-border-radius, 10px);
      background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
      box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
      transition: var(--media-range-thumb-transition);
      transform: var(--media-range-thumb-transform, none);
      opacity: var(--media-range-thumb-opacity, 1);
      position: absolute;
      left: 0;
      cursor: pointer;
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
      <div id="thumb" part="thumb"></div>
      <svg id="segments"><clipPath id="segments-clipping"></clipPath></svg>
    </div>
    <input id="range" type="range" min="0" max="1" step="any" value="0">
  </div>
  <div id="rightgap"></div>
`;class sB extends aS.HTMLElement{constructor(){super(),sU(this,ec),sU(this,ev),sU(this,eE),sU(this,ef),sU(this,ey),sU(this,ek),sU(this,e_),sU(this,eS),sU(this,en,void 0),sU(this,es,void 0),sU(this,er,void 0),sU(this,eo,void 0),sU(this,el,{}),sU(this,ed,[]),sU(this,eh,()=>{if(this.range.matches(":focus-visible")){let{style:e}=aF(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),sU(this,eu,()=>{let{style:e}=aF(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),sU(this,em,()=>{let e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(sH.content.cloneNode(!0))),this.container=this.shadowRoot.querySelector("#container"),sO(this,er,this.shadowRoot.querySelector("#startpoint")),sO(this,eo,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",i0.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,i){var a,n,s,r,o;e===i0.MEDIA_CONTROLLER?(t&&(null==(n=null==(a=sP(this,en))?void 0:a.unassociateElement)||n.call(a,this),sO(this,en,null)),i&&this.isConnected&&(sO(this,en,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(r=sP(this,en))?void 0:r.associateElement)||o.call(r,this))):("disabled"===e||"aria-disabled"===e&&t!==i)&&(null==i?(this.range.removeAttribute(e),sW(this,ev,eb).call(this)):(this.range.setAttribute(e,i),sW(this,eE,eg).call(this)))}connectedCallback(){var e,t,i;let{style:a}=aF(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),sP(this,el).pointer=aF(this.shadowRoot,"#pointer"),sP(this,el).progress=aF(this.shadowRoot,"#progress"),sP(this,el).thumb=aF(this.shadowRoot,"#thumb"),sP(this,el).activeSegment=aF(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let n=this.getAttribute(i0.MEDIA_CONTROLLER);n&&(sO(this,en,null==(e=this.getRootNode())?void 0:e.getElementById(n)),null==(i=null==(t=sP(this,en))?void 0:t.associateElement)||i.call(t,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",sP(this,eh)),this.shadowRoot.addEventListener("focusout",sP(this,eu)),sW(this,ev,eb).call(this),aR(this.container,sP(this,em))}disconnectedCallback(){var e,t;sW(this,eE,eg).call(this),null==(t=null==(e=sP(this,en))?void 0:e.unassociateElement)||t.call(e,this),sO(this,en,null),this.shadowRoot.removeEventListener("focusin",sP(this,eh)),this.shadowRoot.removeEventListener("focusout",sP(this,eu)),aD(this.container,sP(this,em))}updatePointerBar(e){var t;null==(t=sP(this,el).pointer)||t.style.setProperty("width",`${100*this.getPointerRatio(e)}%`)}updateBar(){var e,t;let i=100*this.range.valueAsNumber;null==(e=sP(this,el).progress)||e.style.setProperty("width",`${i}%`),null==(t=sP(this,el).thumb)||t.style.setProperty("left",`${i}%`)}updateSegments(e){let t=this.shadowRoot.querySelector("#segments-clipping");if(t.textContent="",this.container.classList.toggle("segments",!!(null==e?void 0:e.length)),!(null==e?void 0:e.length))return;let i=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];sO(this,ed,[...i]);let a=i.pop();for(let[e,n]of i.entries()){let[s,r]=[0===e,e===i.length-1],o=s?"calc(var(--segments-gap) / -1)":`${100*n}%`,l=r?a:i[e+1],d=`calc(${(l-n)*100}%${s||r?"":" - var(--segments-gap)"})`,h=aM.createElementNS("http://www.w3.org/2000/svg","rect"),u=aF(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);u.style.setProperty("x",o),u.style.setProperty("width",d),t.append(h)}}getPointerRatio(e){var t,i,a,n;let s,r,o;return Math.max(0,Math.min(1,(t=e.clientX,i=e.clientY,s=aG(a=sP(this,er).getBoundingClientRect(),n=sP(this,eo).getBoundingClientRect()),r=aG(a,{x:t,y:i}),o=aG(n,{x:t,y:i}),r>s||o>s?+(r>o):r/s)))}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":sW(this,eS,eM).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":sW(this,ey,ew).call(this,e);break;case"pointerdown":sW(this,ef,eA).call(this,e);break;case"pointerup":sW(this,ek,eI).call(this);break;case"pointerleave":sW(this,e_,eT).call(this)}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}en=new WeakMap,es=new WeakMap,er=new WeakMap,eo=new WeakMap,el=new WeakMap,ed=new WeakMap,eh=new WeakMap,eu=new WeakMap,em=new WeakMap,ec=new WeakSet,ep=function(e){let t=sP(this,el).activeSegment;if(!t)return;let i=this.getPointerRatio(e),a=sP(this,ed).findIndex((e,t,a)=>{let n=a[t+1];return null!=n&&i>=e&&i<=n}),n=`#segments-clipping rect:nth-child(${a+1})`;t.selectorText==n&&t.style.transform||(t.selectorText=n,t.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},ev=new WeakSet,eb=function(){this.hasAttribute("disabled")||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},eE=new WeakSet,eg=function(){var e,t;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),null==(e=aS.window)||e.removeEventListener("pointerup",this),null==(t=aS.window)||t.removeEventListener("pointermove",this)},ef=new WeakSet,eA=function(e){var t;sO(this,es,e.composedPath().includes(this.range)),null==(t=aS.window)||t.addEventListener("pointerup",this)},ey=new WeakSet,ew=function(e){var t;"mouse"!==e.pointerType&&sW(this,ef,eA).call(this,e),this.addEventListener("pointerleave",this),null==(t=aS.window)||t.addEventListener("pointermove",this)},ek=new WeakSet,eI=function(){var e;null==(e=aS.window)||e.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},e_=new WeakSet,eT=function(){var e,t;this.removeEventListener("pointerleave",this),null==(e=aS.window)||e.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),null==(t=sP(this,el).activeSegment)||t.style.removeProperty("transform")},eS=new WeakSet,eM=function(e){this.toggleAttribute("dragging",1===e.buttons||"mouse"!==e.pointerType),this.updatePointerBar(e),sW(this,ec,ep).call(this,e),this.dragging&&("mouse"!==e.pointerType||!sP(this,es))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))},aS.customElements.get("media-chrome-range")||aS.customElements.define("media-chrome-range",sB);var s$=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sV=(e,t,i)=>(s$(e,t,"read from private field"),i?i.call(e):t.get(e)),sG=(e,t,i,a)=>(s$(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let sF=aM.createElement("template");sF.innerHTML=`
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
`;class sq extends aS.HTMLElement{constructor(){super();var e=eC;if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,void 0),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(sF.content.cloneNode(!0)))}static get observedAttributes(){return[i0.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,i){var a,n,s,r,o;e===i0.MEDIA_CONTROLLER&&(t&&(null==(n=null==(a=sV(this,eC))?void 0:a.unassociateElement)||n.call(a,this),sG(this,eC,null)),i&&this.isConnected&&(sG(this,eC,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(r=sV(this,eC))?void 0:r.associateElement)||o.call(r,this)))}connectedCallback(){var e,t,i;let a=this.getAttribute(i0.MEDIA_CONTROLLER);a&&(sG(this,eC,null==(e=this.getRootNode())?void 0:e.getElementById(a)),null==(i=null==(t=sV(this,eC))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=sV(this,eC))?void 0:e.unassociateElement)||t.call(e,this),sG(this,eC,null)}}eC=new WeakMap,aS.customElements.get("media-control-bar")||aS.customElements.define("media-control-bar",sq);var sK=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sQ=(e,t,i)=>(sK(e,t,"read from private field"),i?i.call(e):t.get(e)),sZ=(e,t,i,a)=>(sK(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let sj=aM.createElement("template");sj.innerHTML=`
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
  <slot></slot>
`;class sY extends aS.HTMLElement{constructor(){super();var e=eL;if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,void 0),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(sj.content.cloneNode(!0)))}static get observedAttributes(){return[i0.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,i){var a,n,s,r,o;e===i0.MEDIA_CONTROLLER&&(t&&(null==(n=null==(a=sQ(this,eL))?void 0:a.unassociateElement)||n.call(a,this),sZ(this,eL,null)),i&&this.isConnected&&(sZ(this,eL,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(r=sQ(this,eL))?void 0:r.associateElement)||o.call(r,this)))}connectedCallback(){var e,t,i;let{style:a}=aF(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let n=this.getAttribute(i0.MEDIA_CONTROLLER);n&&(sZ(this,eL,null==(e=this.getRootNode())?void 0:e.getElementById(n)),null==(i=null==(t=sQ(this,eL))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=sQ(this,eL))?void 0:e.unassociateElement)||t.call(e,this),sZ(this,eL,null)}}eL=new WeakMap,aS.customElements.get("media-text-display")||aS.customElements.define("media-text-display",sY);var sz=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},sX=(e,t,i)=>(sz(e,t,"read from private field"),i?i.call(e):t.get(e));ex=new WeakMap,aS.customElements.get("media-duration-display")||aS.customElements.define("media-duration-display",class extends sY{constructor(){var e;if(super(),ex.has(this))throw TypeError("Cannot add the same private member more than once");ex instanceof WeakSet?ex.add(this):ex.set(this,void 0),e=this.shadowRoot.querySelector("slot"),sz(this,ex,"write to private field"),ex.set(this,e),sX(this,ex).textContent=ag(0)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_DURATION]}attributeChangedCallback(e,t,i){e===i3.MEDIA_DURATION&&(sX(this,ex).textContent=ag(+i)),super.attributeChangedCallback(e,t,i)}get mediaDuration(){return aK(this,i3.MEDIA_DURATION)}set mediaDuration(e){aQ(this,i3.MEDIA_DURATION,e)}});var sJ=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)};function s0(e){var t;let{title:i,message:a}=null!=(t=as(e))?t:{},n="";return i&&(n+=`<slot name="error-${e.code}-title"><h3>${i}</h3></slot>`),a&&(n+=`<slot name="error-${e.code}-message"><p>${a}</p></slot>`),n}let s1=[i3.MEDIA_ERROR_CODE,i3.MEDIA_ERROR_MESSAGE];class s2 extends sD{constructor(){super(...arguments);var e=eR;if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,null)}static get observedAttributes(){return[...super.observedAttributes,...s1]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,t,i){var a;if(super.attributeChangedCallback(e,t,i),!s1.includes(e))return;let n=null!=(a=this.mediaError)?a:{code:this.mediaErrorCode,message:this.mediaErrorMessage};this.open=n.code&&null!==as(n),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(n))}get mediaError(){var e;return sJ(this,e=eR,"read from private field"),e.get(this)}set mediaError(e){var t;sJ(this,t=eR,"write to private field"),t.set(this,e)}get mediaErrorCode(){return aK(this,"mediaerrorcode")}set mediaErrorCode(e){aQ(this,"mediaerrorcode",e)}get mediaErrorMessage(){return aY(this,"mediaerrormessage")}set mediaErrorMessage(e){az(this,"mediaerrormessage",e)}}eR=new WeakMap,s2.getSlotTemplateHTML=function(e){return`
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
    <slot name="error-${e.mediaerrorcode}" id="content">
      ${s0({code:+e.mediaerrorcode,message:e.mediaerrormessage})}
    </slot>
  `},s2.formatErrorMessage=s0,aS.customElements.get("media-error-dialog")||aS.customElements.define("media-error-dialog",s2);let s3=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,s5=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,s4=aM.createElement("template");s4.innerHTML=`
  <style>
    :host([${i3.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
      display: none !important;
    }

    
    :host(:not([${i3.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
      display: none !important;
    }

    :host([${i3.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
    :host(:not([${i3.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="enter">${s3}</slot>
    <slot name="exit">${s5}</slot>
  </slot>
`;let s7=`
  <slot name="tooltip-enter">Enter fullscreen mode</slot>
  <slot name="tooltip-exit">Exit fullscreen mode</slot>
`,s8=e=>{let t=e.mediaIsFullscreen?al.EXIT_FULLSCREEN():al.ENTER_FULLSCREEN();e.setAttribute("aria-label",t)};aS.customElements.get("media-fullscreen-button")||aS.customElements.define("media-fullscreen-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_IS_FULLSCREEN,i3.MEDIA_FULLSCREEN_UNAVAILABLE]}constructor(e={}){super({slotTemplate:s4,tooltipContent:s7,...e})}connectedCallback(){super.connectedCallback(),s8(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_IS_FULLSCREEN&&s8(this)}get mediaFullscreenUnavailable(){return aY(this,i3.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){az(this,i3.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return aZ(this,i3.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){aj(this,i3.MEDIA_IS_FULLSCREEN,e)}handleClick(){let e=this.mediaIsFullscreen?iJ.MEDIA_EXIT_FULLSCREEN_REQUEST:iJ.MEDIA_ENTER_FULLSCREEN_REQUEST;this.dispatchEvent(new aS.CustomEvent(e,{composed:!0,bubbles:!0}))}});let{MEDIA_TIME_IS_LIVE:s9,MEDIA_PAUSED:s6}=i3,{MEDIA_SEEK_TO_LIVE_REQUEST:re,MEDIA_PLAY_REQUEST:rt}=iJ,ri=aM.createElement("template");ri.innerHTML=`
  <style>
  :host { --media-tooltip-display: none; }
  
  slot[name=indicator] > *,
  :host ::slotted([slot=indicator]) {
    
    min-width: auto;
    fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
    color: var(--media-live-button-icon-color, rgb(140, 140, 140));
  }

  :host([${s9}]:not([${s6}])) slot[name=indicator] > *,
  :host([${s9}]:not([${s6}])) ::slotted([slot=indicator]) {
    fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
    color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
  }

  :host([${s9}]:not([${s6}])) {
    cursor: not-allowed;
  }

  </style>

  <slot name="indicator"><svg viewBox="0 0 6 12"><circle cx="3" cy="6" r="2"></circle></svg></slot>
  
  <slot name="spacer">&nbsp;</slot><slot name="text">LIVE</slot>
`;let ra=e=>{let t=e.mediaPaused||!e.mediaTimeIsLive,i=t?al.SEEK_LIVE():al.PLAYING_LIVE();e.setAttribute("aria-label",i),t?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled","true")};aS.customElements.get("media-live-button")||aS.customElements.define("media-live-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,s6,s9]}constructor(e={}){super({slotTemplate:ri,...e})}connectedCallback(){ra(this),super.connectedCallback()}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),ra(this)}get mediaPaused(){return aZ(this,i3.MEDIA_PAUSED)}set mediaPaused(e){aj(this,i3.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return aZ(this,i3.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){aj(this,i3.MEDIA_TIME_IS_LIVE,e)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new aS.CustomEvent(re,{composed:!0,bubbles:!0})),this.hasAttribute(s6)&&this.dispatchEvent(new aS.CustomEvent(rt,{composed:!0,bubbles:!0})))}});var rn=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rs=(e,t,i)=>(rn(e,t,"read from private field"),i?i.call(e):t.get(e)),rr=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ro=(e,t,i,a)=>(rn(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let rl="loadingdelay",rd=aM.createElement("template"),rh=`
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
`;rd.innerHTML=`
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

:host([${i3.MEDIA_LOADING}]:not([${i3.MEDIA_PAUSED}])) slot[name=icon] > *,
:host([${i3.MEDIA_LOADING}]:not([${i3.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
  opacity: var(--media-loading-indicator-opacity, 1);
  transition: opacity 0.15s var(--_loading-indicator-delay);
}

:host #status {
  visibility: var(--media-loading-indicator-opacity, hidden);
  transition: visibility 0.15s;
}

:host([${i3.MEDIA_LOADING}]:not([${i3.MEDIA_PAUSED}])) #status {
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

<slot name="icon">${rh}</slot>
<div id="status" role="status" aria-live="polite">${ao.MEDIA_LOADING()}</div>
`;class ru extends aS.HTMLElement{constructor(){if(super(),rr(this,eD,void 0),rr(this,eN,500),!this.shadowRoot){let e=this.attachShadow({mode:"open"}),t=rd.content.cloneNode(!0);e.appendChild(t)}}static get observedAttributes(){return[i0.MEDIA_CONTROLLER,i3.MEDIA_PAUSED,i3.MEDIA_LOADING,rl]}attributeChangedCallback(e,t,i){var a,n,s,r,o;e===rl&&t!==i?this.loadingDelay=Number(i):e===i0.MEDIA_CONTROLLER&&(t&&(null==(n=null==(a=rs(this,eD))?void 0:a.unassociateElement)||n.call(a,this),ro(this,eD,null)),i&&this.isConnected&&(ro(this,eD,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(r=rs(this,eD))?void 0:r.associateElement)||o.call(r,this)))}connectedCallback(){var e,t,i;let a=this.getAttribute(i0.MEDIA_CONTROLLER);a&&(ro(this,eD,null==(e=this.getRootNode())?void 0:e.getElementById(a)),null==(i=null==(t=rs(this,eD))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=rs(this,eD))?void 0:e.unassociateElement)||t.call(e,this),ro(this,eD,null)}get loadingDelay(){return rs(this,eN)}set loadingDelay(e){ro(this,eN,e);let{style:t}=aF(this.shadowRoot,":host");t.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return aZ(this,i3.MEDIA_PAUSED)}set mediaPaused(e){aj(this,i3.MEDIA_PAUSED,e)}get mediaLoading(){return aZ(this,i3.MEDIA_LOADING)}set mediaLoading(e){aj(this,i3.MEDIA_LOADING,e)}}eD=new WeakMap,eN=new WeakMap,aS.customElements.get("media-loading-indicator")||aS.customElements.define("media-loading-indicator",ru);let{MEDIA_VOLUME_LEVEL:rm}=i3,rc=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,rp=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,rv=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,rb=aM.createElement("template");rb.innerHTML=`
  <style>
  
  :host(:not([${rm}])) slot[name=icon] slot:not([name=high]), 
  :host([${rm}=high]) slot[name=icon] slot:not([name=high]) {
    display: none !important;
  }

  :host([${rm}=off]) slot[name=icon] slot:not([name=off]) {
    display: none !important;
  }

  :host([${rm}=low]) slot[name=icon] slot:not([name=low]) {
    display: none !important;
  }

  :host([${rm}=medium]) slot[name=icon] slot:not([name=medium]) {
    display: none !important;
  }

  :host(:not([${rm}=off])) slot[name=tooltip-unmute],
  :host([${rm}=off]) slot[name=tooltip-mute] {
    display: none;
  }
  </style>

  <slot name="icon">
    <slot name="off">${rc}</slot>
    <slot name="low">${rp}</slot>
    <slot name="medium">${rp}</slot>
    <slot name="high">${rv}</slot>
  </slot>
`;let rE=`
  <slot name="tooltip-mute">Mute</slot>
  <slot name="tooltip-unmute">Unmute</slot>
`,rg=e=>{let t="off"===e.mediaVolumeLevel?al.UNMUTE():al.MUTE();e.setAttribute("aria-label",t)};aS.customElements.get("media-mute-button")||aS.customElements.define("media-mute-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_VOLUME_LEVEL]}constructor(e={}){super({slotTemplate:rb,tooltipContent:rE,...e})}connectedCallback(){rg(this),super.connectedCallback()}attributeChangedCallback(e,t,i){e===i3.MEDIA_VOLUME_LEVEL&&rg(this),super.attributeChangedCallback(e,t,i)}get mediaVolumeLevel(){return aY(this,i3.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){az(this,i3.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e="off"===this.mediaVolumeLevel?iJ.MEDIA_UNMUTE_REQUEST:iJ.MEDIA_MUTE_REQUEST;this.dispatchEvent(new aS.CustomEvent(e,{composed:!0,bubbles:!0}))}});let rf=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,rA=aM.createElement("template");rA.innerHTML=`
  <style>
  :host([${i3.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
    display: none !important;
  }

  
  :host(:not([${i3.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
    display: none !important;
  }

  :host([${i3.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
  :host(:not([${i3.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
    display: none;
  }
  </style>

  <slot name="icon">
    <slot name="enter">${rf}</slot>
    <slot name="exit">${rf}</slot>
  </slot>
`;let ry=`
  <slot name="tooltip-enter">Enter picture in picture mode</slot>
  <slot name="tooltip-exit">Enter picture in picture mode</slot>
`,rw=e=>{let t=e.mediaIsPip?al.EXIT_PIP():al.ENTER_PIP();e.setAttribute("aria-label",t)};aS.customElements.get("media-pip-button")||aS.customElements.define("media-pip-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_IS_PIP,i3.MEDIA_PIP_UNAVAILABLE]}constructor(e={}){super({slotTemplate:rA,tooltipContent:ry,...e})}connectedCallback(){rw(this),super.connectedCallback()}attributeChangedCallback(e,t,i){e===i3.MEDIA_IS_PIP&&rw(this),super.attributeChangedCallback(e,t,i)}get mediaPipUnavailable(){return aY(this,i3.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){az(this,i3.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return aZ(this,i3.MEDIA_IS_PIP)}set mediaIsPip(e){aj(this,i3.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?iJ.MEDIA_EXIT_PIP_REQUEST:iJ.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new aS.CustomEvent(e,{composed:!0,bubbles:!0}))}});var rk=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot read from private field");return i?i.call(e):t.get(e)};let rI="rates",r_=[1,1.2,1.5,1.7,2],rT=aM.createElement("template");rT.innerHTML=`
  <style>
    :host {
      min-width: 5ch;
      padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
    }
  </style>
  <slot name="icon"></slot>
`,eP=new WeakMap,aS.customElements.get("media-playback-rate-button")||aS.customElements.define("media-playback-rate-button",class extends sm{constructor(e={}){super({slotTemplate:rT,tooltipContent:ar,...e});var t=new nu(this,rI,{defaultValue:r_});if(eP.has(this))throw TypeError("Cannot add the same private member more than once");eP instanceof WeakSet?eP.add(this):eP.set(this,t),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML="1x"}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PLAYBACK_RATE,rI]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),e===rI&&(rk(this,eP).value=i),e===i3.MEDIA_PLAYBACK_RATE){let e=i?+i:0/0,t=Number.isNaN(e)?1:e;this.container.innerHTML=`${t}x`,this.setAttribute("aria-label",ao.PLAYBACK_RATE({playbackRate:t}))}}get rates(){return rk(this,eP)}set rates(e){e?Array.isArray(e)&&(rk(this,eP).value=e.join(" ")):rk(this,eP).value=""}get mediaPlaybackRate(){return aK(this,i3.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){aQ(this,i3.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,t;let i=Array.from(this.rates.values(),e=>+e).sort((e,t)=>e-t),a=null!=(t=null!=(e=i.find(e=>e>this.mediaPlaybackRate))?e:i[0])?t:1,n=new aS.CustomEvent(iJ.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(n)}});let rS=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,rM=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,rC=aM.createElement("template");rC.innerHTML=`
  <style>
    :host([${i3.MEDIA_PAUSED}]) slot[name=pause],
    :host(:not([${i3.MEDIA_PAUSED}])) slot[name=play] {
      display: none !important;
    }

    :host([${i3.MEDIA_PAUSED}]) slot[name=tooltip-pause],
    :host(:not([${i3.MEDIA_PAUSED}])) slot[name=tooltip-play] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="play">${rS}</slot>
    <slot name="pause">${rM}</slot>
  </slot>
`;let rL=`
  <slot name="tooltip-play">Play</slot>
  <slot name="tooltip-pause">Pause</slot>
`,rx=e=>{let t=e.mediaPaused?al.PLAY():al.PAUSE();e.setAttribute("aria-label",t)};aS.customElements.get("media-play-button")||aS.customElements.define("media-play-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PAUSED,i3.MEDIA_ENDED]}constructor(e={}){super({slotTemplate:rC,tooltipContent:rL,...e})}connectedCallback(){rx(this),super.connectedCallback()}attributeChangedCallback(e,t,i){e===i3.MEDIA_PAUSED&&rx(this),super.attributeChangedCallback(e,t,i)}get mediaPaused(){return aZ(this,i3.MEDIA_PAUSED)}set mediaPaused(e){aj(this,i3.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?iJ.MEDIA_PLAY_REQUEST:iJ.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new aS.CustomEvent(e,{composed:!0,bubbles:!0}))}});let rR="placeholdersrc",rD=aM.createElement("template");rD.innerHTML=`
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
`;class rN extends aS.HTMLElement{static get observedAttributes(){return[rR,"src"]}constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(rD.content.cloneNode(!0))),this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,t,i){if("src"===e&&(null==i?this.image.removeAttribute("src"):this.image.setAttribute("src",i)),e===rR)if(null==i)this.image.style.removeProperty("background-image");else{var a;a=this.image,a.style["background-image"]=`url('${i}')`}}get placeholderSrc(){return aY(this,rR)}set placeholderSrc(e){az(this,"src",e)}get src(){return aY(this,"src")}set src(e){az(this,"src",e)}}aS.customElements.get("media-poster-image")||aS.customElements.define("media-poster-image",rN);var rP=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)};eU=new WeakMap,aS.customElements.get("media-preview-chapter-display")||aS.customElements.define("media-preview-chapter-display",class extends sY{constructor(){var e;if(super(),eU.has(this))throw TypeError("Cannot add the same private member more than once");eU instanceof WeakSet?eU.add(this):eU.set(this,void 0),e=this.shadowRoot.querySelector("slot"),rP(this,eU,"write to private field"),eU.set(this,e)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PREVIEW_CHAPTER]}attributeChangedCallback(e,t,i){(super.attributeChangedCallback(e,t,i),e===i3.MEDIA_PREVIEW_CHAPTER&&i!==t&&null!=i)&&((rP(this,eU,"read from private field"),eU.get(this)).textContent=i,""!==i?this.setAttribute("aria-valuetext",`chapter: ${i}`):this.removeAttribute("aria-valuetext"))}get mediaPreviewChapter(){return aY(this,i3.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){az(this,i3.MEDIA_PREVIEW_CHAPTER,e)}});var rU=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rO=(e,t,i)=>(rU(e,t,"read from private field"),i?i.call(e):t.get(e)),rW=(e,t,i,a)=>(rU(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let rH=aM.createElement("template");rH.innerHTML=`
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
`;class rB extends aS.HTMLElement{constructor(){super();var e=eO;if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,void 0),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(rH.content.cloneNode(!0)))}static get observedAttributes(){return[i0.MEDIA_CONTROLLER,i3.MEDIA_PREVIEW_IMAGE,i3.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,t,i;let a=this.getAttribute(i0.MEDIA_CONTROLLER);a&&(rW(this,eO,null==(e=this.getRootNode())?void 0:e.getElementById(a)),null==(i=null==(t=rO(this,eO))?void 0:t.associateElement)||i.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=rO(this,eO))?void 0:e.unassociateElement)||t.call(e,this),rW(this,eO,null)}attributeChangedCallback(e,t,i){var a,n,s,r,o;[i3.MEDIA_PREVIEW_IMAGE,i3.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===i0.MEDIA_CONTROLLER&&(t&&(null==(n=null==(a=rO(this,eO))?void 0:a.unassociateElement)||n.call(a,this),rW(this,eO,null)),i&&this.isConnected&&(rW(this,eO,null==(s=this.getRootNode())?void 0:s.getElementById(i)),null==(o=null==(r=rO(this,eO))?void 0:r.associateElement)||o.call(r,this)))}get mediaPreviewImage(){return aY(this,i3.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){az(this,i3.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(i3.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(i3.MEDIA_PREVIEW_COORDS,e.join(" ")):this.removeAttribute(i3.MEDIA_PREVIEW_COORDS)}update(){let e=this.mediaPreviewCoords,t=this.mediaPreviewImage;if(!(e&&t))return;let[i,a,n,s]=e,r=t.split("#")[0],{maxWidth:o,maxHeight:l,minWidth:d,minHeight:h}=getComputedStyle(this),u=Math.min(parseInt(o)/n,parseInt(l)/s),m=Math.max(parseInt(d)/n,parseInt(h)/s),c=u<1,p=c?u:m>1?m:1,{style:v}=aF(this.shadowRoot,":host"),b=aF(this.shadowRoot,"img").style,E=this.shadowRoot.querySelector("img"),g=c?"min":"max";v.setProperty(`${g}-width`,"initial","important"),v.setProperty(`${g}-height`,"initial","important"),v.width=`${n*p}px`,v.height=`${s*p}px`;let f=()=>{b.width=`${this.imgWidth*p}px`,b.height=`${this.imgHeight*p}px`,b.display="block"};E.src!==r&&(E.onload=()=>{this.imgWidth=E.naturalWidth,this.imgHeight=E.naturalHeight,f()},E.src=r,f()),f(),b.transform=`translate(-${i*p}px, -${a*p}px)`}}eO=new WeakMap,aS.customElements.get("media-preview-thumbnail")||aS.customElements.define("media-preview-thumbnail",rB);var r$=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rV=(e,t,i)=>(r$(e,t,"read from private field"),i?i.call(e):t.get(e));eW=new WeakMap,aS.customElements.get("media-preview-time-display")||aS.customElements.define("media-preview-time-display",class extends sY{constructor(){var e;if(super(),eW.has(this))throw TypeError("Cannot add the same private member more than once");eW instanceof WeakSet?eW.add(this):eW.set(this,void 0),e=this.shadowRoot.querySelector("slot"),r$(this,eW,"write to private field"),eW.set(this,e),rV(this,eW).textContent=ag(0)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_PREVIEW_TIME&&null!=i&&(rV(this,eW).textContent=ag(parseFloat(i)))}get mediaPreviewTime(){return aK(this,i3.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){aQ(this,i3.MEDIA_PREVIEW_TIME,e)}});let rG="seekoffset",rF=aM.createElement("template");rF.innerHTML=`
  <slot name="icon"><svg aria-hidden="true" viewBox="0 0 20 24"><defs><style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style></defs><text class="text value" transform="translate(2.18 19.87)">30</text><path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/></svg></slot>
`,aS.customElements.get("media-seek-backward-button")||aS.customElements.define("media-seek-backward-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_CURRENT_TIME,rG]}constructor(e={}){super({slotTemplate:rF,tooltipContent:"Seek backward",...e})}connectedCallback(){this.seekOffset=aK(this,rG,30),super.connectedCallback()}attributeChangedCallback(e,t,i){e===rG&&(this.seekOffset=aK(this,rG,30)),super.attributeChangedCallback(e,t,i)}get seekOffset(){return aK(this,rG,30)}set seekOffset(e){aQ(this,rG,e),this.setAttribute("aria-label",al.SEEK_BACK_N_SECS({seekOffset:this.seekOffset})),aU(aO(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return aK(this,i3.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(e){aQ(this,i3.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),t=new aS.CustomEvent(iJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}});let rq="seekoffset",rK=aM.createElement("template");rK.innerHTML=`
  <slot name="icon"><svg aria-hidden="true" viewBox="0 0 20 24"><defs><style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style></defs><text class="text value" transform="translate(8.9 19.87)">30</text><path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/></svg></slot>
`,aS.customElements.get("media-seek-forward-button")||aS.customElements.define("media-seek-forward-button",class extends sm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_CURRENT_TIME,rq]}constructor(e={}){super({slotTemplate:rK,tooltipContent:"Seek forward",...e})}connectedCallback(){this.seekOffset=aK(this,rq,30),super.connectedCallback()}attributeChangedCallback(e,t,i){e===rq&&(this.seekOffset=aK(this,rq,30)),super.attributeChangedCallback(e,t,i)}get seekOffset(){return aK(this,rq,30)}set seekOffset(e){aQ(this,rq,e),this.setAttribute("aria-label",al.SEEK_FORWARD_N_SECS({seekOffset:this.seekOffset})),aU(aO(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return aK(this,i3.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(e){aQ(this,i3.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,t=new aS.CustomEvent(iJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}});var rQ=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},rZ=(e,t,i)=>(rQ(e,t,"read from private field"),i?i.call(e):t.get(e));let rj={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},rY=[...Object.values(rj),i3.MEDIA_CURRENT_TIME,i3.MEDIA_DURATION,i3.MEDIA_SEEKABLE],rz=["Enter"," "],rX="&nbsp;/&nbsp;",rJ=(e,{timesSep:t=rX}={})=>{var i,a;let n=e.hasAttribute(rj.REMAINING),s=e.hasAttribute(rj.SHOW_DURATION),r=null!=(i=e.mediaCurrentTime)?i:0,[,o]=null!=(a=e.mediaSeekable)?a:[],l=0;Number.isFinite(e.mediaDuration)?l=e.mediaDuration:Number.isFinite(o)&&(l=o);let d=n?ag(0-(l-r)):ag(r);return s?`${d}${t}${ag(l)}`:d};eH=new WeakMap,aS.customElements.get("media-time-display")||aS.customElements.define("media-time-display",class extends sY{constructor(){var e;if(super(),eH.has(this))throw TypeError("Cannot add the same private member more than once");eH instanceof WeakSet?eH.add(this):eH.set(this,void 0),e=this.shadowRoot.querySelector("slot"),rQ(this,eH,"write to private field"),eH.set(this,e),rZ(this,eH).innerHTML=`${rJ(this)}`}static get observedAttributes(){return[...super.observedAttributes,...rY,"disabled"]}connectedCallback(){let{style:e}=aF(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","pointer"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.hasAttribute("disabled")||this.enable(),this.setAttribute("role","progressbar"),this.setAttribute("aria-label",ao.PLAYBACK_TIME());let t=e=>{let{key:i}=e;rz.includes(i)?this.toggleTimeDisplay():this.removeEventListener("keyup",t)};this.addEventListener("keydown",e=>{let{metaKey:i,altKey:a,key:n}=e;i||a||!rz.includes(n)?this.removeEventListener("keyup",t):this.addEventListener("keyup",t)}),this.addEventListener("click",this.toggleTimeDisplay),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),super.disconnectedCallback()}attributeChangedCallback(e,t,i){rY.includes(e)?this.update():"disabled"===e&&i!==t&&(null==i?this.enable():this.disable()),super.attributeChangedCallback(e,t,i)}enable(){this.tabIndex=0}disable(){this.tabIndex=-1}get remaining(){return aZ(this,rj.REMAINING)}set remaining(e){aj(this,rj.REMAINING,e)}get showDuration(){return aZ(this,rj.SHOW_DURATION)}set showDuration(e){aj(this,rj.SHOW_DURATION,e)}get noToggle(){return aZ(this,rj.NO_TOGGLE)}set noToggle(e){aj(this,rj.NO_TOGGLE,e)}get mediaDuration(){return aK(this,i3.MEDIA_DURATION)}set mediaDuration(e){aQ(this,i3.MEDIA_DURATION,e)}get mediaCurrentTime(){return aK(this,i3.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){aQ(this,i3.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(i3.MEDIA_SEEKABLE);if(e)return e.split(":").map(e=>+e)}set mediaSeekable(e){null==e?this.removeAttribute(i3.MEDIA_SEEKABLE):this.setAttribute(i3.MEDIA_SEEKABLE,e.join(":"))}update(){let e=rJ(this);(e=>{var t;let i=e.mediaCurrentTime,[,a]=null!=(t=e.mediaSeekable)?t:[],n=null;if(Number.isFinite(e.mediaDuration)?n=e.mediaDuration:Number.isFinite(a)&&(n=a),null==i||null===n)return e.setAttribute("aria-valuetext","video not loaded, unknown time.");let s=e.hasAttribute(rj.REMAINING),r=e.hasAttribute(rj.SHOW_DURATION),o=s?aE(0-(n-i)):aE(i);if(!r)return e.setAttribute("aria-valuetext",o);let l=aE(n),d=`${o} of ${l}`;e.setAttribute("aria-valuetext",d)})(this),e!==rZ(this,eH).innerHTML&&(rZ(this,eH).innerHTML=e)}});var r0=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},r1=(e,t,i)=>(r0(e,t,"read from private field"),i?i.call(e):t.get(e)),r2=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},r3=(e,t,i,a)=>(r0(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class r5{constructor(e,t,i){r2(this,eB,void 0),r2(this,e$,void 0),r2(this,eV,void 0),r2(this,eG,void 0),r2(this,eF,void 0),r2(this,eq,void 0),r2(this,eK,void 0),r2(this,eQ,void 0),r2(this,eZ,0),r2(this,ej,(e=performance.now())=>{r3(this,eZ,requestAnimationFrame(r1(this,ej))),r3(this,eG,performance.now()-r1(this,eV));let t=1e3/this.fps;if(r1(this,eG)>t){let i,a;r3(this,eV,e-r1(this,eG)%t);let n=1e3/((e-r1(this,e$))/++(i=this,a=eF,{set _(e){r3(i,a,e,void 0)},get _(){return r1(i,a,void 0)}})._),s=(e-r1(this,eq))/1e3/this.duration,r=r1(this,eK)+s*this.playbackRate;r-r1(this,eB).valueAsNumber>0?r3(this,eQ,this.playbackRate/this.duration/n):(r3(this,eQ,.995*r1(this,eQ)),r=r1(this,eB).valueAsNumber+r1(this,eQ)),this.callback(r)}}),r3(this,eB,e),this.callback=t,this.fps=i}start(){0===r1(this,eZ)&&(r3(this,eV,performance.now()),r3(this,e$,r1(this,eV)),r3(this,eF,0),r1(this,ej).call(this))}stop(){0!==r1(this,eZ)&&(cancelAnimationFrame(r1(this,eZ)),r3(this,eZ,0))}update({start:e,duration:t,playbackRate:i}){let a=e-r1(this,eB).valueAsNumber,n=Math.abs(t-this.duration);(a>0||a<-.03||n>=.5)&&this.callback(e),r3(this,eK,e),r3(this,eq,performance.now()),this.duration=t,this.playbackRate=i}}eB=new WeakMap,e$=new WeakMap,eV=new WeakMap,eG=new WeakMap,eF=new WeakMap,eq=new WeakMap,eK=new WeakMap,eQ=new WeakMap,eZ=new WeakMap,ej=new WeakMap;var r4=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},r7=(e,t,i)=>(r4(e,t,"read from private field"),i?i.call(e):t.get(e)),r8=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},r9=(e,t,i,a)=>(r4(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),r6=(e,t,i)=>(r4(e,t,"access private method"),i);let oe=aM.createElement("template");oe.innerHTML=`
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

    :host(:is([${i3.MEDIA_PREVIEW_IMAGE}], [${i3.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
      transition-duration: var(--media-preview-transition-duration-in, .5s);
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      visibility: visible;
      opacity: 1;
    }

    @media (hover: hover) {
      :host(:is([${i3.MEDIA_PREVIEW_IMAGE}], [${i3.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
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

    :host([${i3.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
    :host([${i3.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      visibility: visible;
    }

    @media (hover: hover) {
      :host([${i3.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
      :host([${i3.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      :host([${i3.MEDIA_PREVIEW_TIME}]:hover) {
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

    :host([${i3.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
    :host([${i3.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      border-radius: var(--media-preview-chapter-border-radius, 0);
      padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
      margin: var(--media-preview-chapter-margin, 0);
      min-width: 100%;
    }

    media-preview-chapter-display[${i3.MEDIA_PREVIEW_CHAPTER}],
    ::slotted(media-preview-chapter-display[${i3.MEDIA_PREVIEW_CHAPTER}]) {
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

    :host([${i3.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
    :host([${i3.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      border-radius: var(--media-preview-time-border-radius,
        0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
      min-width: 100%;
    }

    :host([${i3.MEDIA_PREVIEW_TIME}]:hover) {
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
      <media-preview-thumbnail></media-preview-thumbnail>
      <media-preview-chapter-display></media-preview-chapter-display>
      <media-preview-time-display></media-preview-time-display>
      <slot name="preview-arrow"><div part="arrow"></div></slot>
    </slot>
  </div>
  <div id="current-rail">
    <slot name="current" part="box current-box">
      
    </slot>
  </div>
`;let ot=(e,t=e.mediaCurrentTime)=>{let i=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,a=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(a)?0:Math.max(0,Math.min((t-i)/(a-i),1))},oi=(e,t=e.range.valueAsNumber)=>{let i=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,a=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(a)?0:t*(a-i)+i};eY=new WeakMap,ez=new WeakMap,eX=new WeakMap,eJ=new WeakMap,e0=new WeakMap,e1=new WeakMap,e2=new WeakMap,e3=new WeakMap,e5=new WeakMap,e4=new WeakSet,e7=function(){r6(this,e8,e9).call(this)?r7(this,ez).start():r7(this,ez).stop()},e8=new WeakSet,e9=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&aV(this)},e6=new WeakMap,te=new WeakSet,tt=function(e){var t;let i=(null!=(t=this.getAttribute("bounds")?aH(this,`#${this.getAttribute("bounds")}`):this.parentElement)?t:this).getBoundingClientRect(),a=this.range.getBoundingClientRect(),n=e.offsetWidth,s=-(a.left-i.left-n/2),r=i.right-a.left-n/2;return{box:{width:n,min:s,max:r},bounds:i,range:a}},ti=new WeakSet,ta=function(e,t){let i=`${100*t}%`,{width:a,min:n,max:s}=e.box;if(!a)return i;if(!Number.isNaN(n)){let e=`calc(1 / var(--_range-width) * 100 * ${n}% + var(--media-box-padding-left))`;i=`max(${e}, ${i})`}if(!Number.isNaN(s)){let e=`calc(1 / var(--_range-width) * 100 * ${s}% - var(--media-box-padding-right))`;i=`min(${i}, ${e})`}return i},tn=new WeakSet,ts=function(e,t){let{width:i,min:a,max:n}=e.box,s=t*e.range.width;if(s<a+r7(this,e2)){let t=e.range.left-e.bounds.left-r7(this,e2);return`${s-i/2+t}px`}if(s>n-r7(this,e3)){let t=e.bounds.right-e.range.right-r7(this,e3);return`${s+i/2-t-e.range.width}px`}return 0},tr=new WeakSet,to=function(e){let t=[...r7(this,eX)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this)))return void r6(this,tl,td).call(this,null);let i=this.mediaSeekableEnd;if(!i)return;let a=aF(this.shadowRoot,"#preview-rail"),n=aF(this.shadowRoot,'[part~="preview-box"]'),s=r6(this,te,tt).call(this,r7(this,e0)),r=(e.clientX-s.range.left)/s.range.width;r=Math.max(0,Math.min(1,r));let o=r6(this,ti,ta).call(this,s,r),l=r6(this,tn,ts).call(this,s,r);a.style.transform=`translateX(${o})`,a.style.setProperty("--_range-width",`${s.range.width}`),n.style.setProperty("--_box-shift",`${l}`),n.style.setProperty("--_box-width",`${s.box.width}px`),1>Math.abs(Math.round(r7(this,eJ))-Math.round(r*i))&&r>.01&&r<.99||(r9(this,eJ,r*i),r6(this,tl,td).call(this,r7(this,eJ)))},tl=new WeakSet,td=function(e){this.dispatchEvent(new aS.CustomEvent(iJ.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},th=new WeakSet,tu=function(){r7(this,ez).stop();let e=oi(this);this.dispatchEvent(new aS.CustomEvent(iJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},aS.customElements.get("media-time-range")||aS.customElements.define("media-time-range",class extends sB{constructor(){super(),r8(this,e4),r8(this,e8),r8(this,te),r8(this,ti),r8(this,tn),r8(this,tr),r8(this,tl),r8(this,th),r8(this,eY,void 0),r8(this,ez,void 0),r8(this,eX,void 0),r8(this,eJ,void 0),r8(this,e0,void 0),r8(this,e1,void 0),r8(this,e2,void 0),r8(this,e3,void 0),r8(this,e5,void 0),r8(this,e6,e=>{this.dragging||(ac(e)&&(this.range.valueAsNumber=e),this.updateBar())}),this.container.appendChild(oe.content.cloneNode(!0)),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),r9(this,eX,this.shadowRoot.querySelectorAll('[part~="box"]')),r9(this,e0,this.shadowRoot.querySelector('[part~="preview-box"]')),r9(this,e1,this.shadowRoot.querySelector('[part~="current-box"]'));let e=getComputedStyle(this);r9(this,e2,parseInt(e.getPropertyValue("--media-box-padding-left"))),r9(this,e3,parseInt(e.getPropertyValue("--media-box-padding-right"))),r9(this,ez,new r5(this.range,r7(this,e6),60))}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PAUSED,i3.MEDIA_DURATION,i3.MEDIA_SEEKABLE,i3.MEDIA_CURRENT_TIME,i3.MEDIA_PREVIEW_IMAGE,i3.MEDIA_PREVIEW_TIME,i3.MEDIA_PREVIEW_CHAPTER,i3.MEDIA_BUFFERED,i3.MEDIA_PLAYBACK_RATE,i3.MEDIA_LOADING,i3.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",ao.SEEK()),r6(this,e4,e7).call(this),r9(this,eY,this.getRootNode()),null==(e=r7(this,eY))||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),r6(this,e4,e7).call(this),null==(e=r7(this,eY))||e.removeEventListener("transitionstart",this),r9(this,eY,null)}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),t!=i){if(e===i3.MEDIA_CURRENT_TIME||e===i3.MEDIA_PAUSED||e===i3.MEDIA_ENDED||e===i3.MEDIA_LOADING||e===i3.MEDIA_DURATION||e===i3.MEDIA_SEEKABLE){let e,t,i,a;r7(this,ez).update({start:ot(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),r6(this,e4,e7).call(this),e=this.range,t=aE(+oi(this)),i=aE(+this.mediaSeekableEnd),a=t&&i?`${t} of ${i}`:"video not loaded, unknown time.",e.setAttribute("aria-valuetext",a)}else e===i3.MEDIA_BUFFERED&&this.updateBufferedBar();(e===i3.MEDIA_DURATION||e===i3.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=r7(this,e5),this.updateBar())}}get mediaChaptersCues(){return r7(this,e5)}set mediaChaptersCues(e){var t;r9(this,e5,e),this.updateSegments(null==(t=r7(this,e5))?void 0:t.map(e=>({start:ot(this,e.startTime),end:ot(this,e.endTime)})))}get mediaPaused(){return aZ(this,i3.MEDIA_PAUSED)}set mediaPaused(e){aj(this,i3.MEDIA_PAUSED,e)}get mediaLoading(){return aZ(this,i3.MEDIA_LOADING)}set mediaLoading(e){aj(this,i3.MEDIA_LOADING,e)}get mediaDuration(){return aK(this,i3.MEDIA_DURATION)}set mediaDuration(e){aQ(this,i3.MEDIA_DURATION,e)}get mediaCurrentTime(){return aK(this,i3.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){aQ(this,i3.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return aK(this,i3.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){aQ(this,i3.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(i3.MEDIA_BUFFERED);return e?e.split(" ").map(e=>e.split(":").map(e=>+e)):[]}set mediaBuffered(e){if(!e)return void this.removeAttribute(i3.MEDIA_BUFFERED);let t=e.map(e=>e.join(":")).join(" ");this.setAttribute(i3.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(i3.MEDIA_SEEKABLE);if(e)return e.split(":").map(e=>+e)}set mediaSeekable(e){null==e?this.removeAttribute(i3.MEDIA_SEEKABLE):this.setAttribute(i3.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;let[,t=this.mediaDuration]=null!=(e=this.mediaSeekable)?e:[];return t}get mediaSeekableStart(){var e;let[t=0]=null!=(e=this.mediaSeekable)?e:[];return t}get mediaPreviewImage(){return aY(this,i3.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){az(this,i3.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return aK(this,i3.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){aQ(this,i3.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return aZ(this,i3.MEDIA_ENDED)}set mediaEnded(e){aj(this,i3.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;let t,i=this.mediaBuffered;if(!i.length)return;if(this.mediaEnded)t=1;else{let a=this.mediaCurrentTime,[,n=this.mediaSeekableStart]=null!=(e=i.find(([e,t])=>e<=a&&a<=t))?e:[];t=ot(this,n)}let{style:a}=aF(this.shadowRoot,"#buffered");a.setProperty("width",`${100*t}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let e=aF(this.shadowRoot,"#current-rail"),t=aF(this.shadowRoot,'[part~="current-box"]'),i=r6(this,te,tt).call(this,r7(this,e1)),a=r6(this,ti,ta).call(this,i,this.range.valueAsNumber),n=r6(this,tn,ts).call(this,i,this.range.valueAsNumber);e.style.transform=`translateX(${a})`,e.style.setProperty("--_range-width",`${i.range.width}`),t.style.setProperty("--_box-shift",`${n}`),t.style.setProperty("--_box-width",`${i.box.width}px`),t.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":r6(this,th,tu).call(this);break;case"pointermove":r6(this,tr,to).call(this,e);break;case"pointerup":case"pointerleave":r6(this,tl,td).call(this,null);break;case"transitionstart":aW(e.target,this)&&setTimeout(()=>r6(this,e4,e7).call(this),0)}}});let oa="placement",on="bounds",os=aM.createElement("template");os.innerHTML=`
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
`;class or extends aS.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e;if(!aV(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let t=this.placement;if("left"===t||"right"===t)return void this.style.removeProperty("--media-tooltip-offset-x");let i=getComputedStyle(this),a=null!=(e=aH(this,"#"+this.bounds))?e:aN(this);if(!a)return;let{x:n,width:s}=a.getBoundingClientRect(),{x:r,width:o}=this.getBoundingClientRect(),l=i.getPropertyValue("--media-tooltip-offset-x"),d=l?parseFloat(l.replace("px","")):0,h=i.getPropertyValue("--media-tooltip-container-margin"),u=h?parseFloat(h.replace("px","")):0,m=r-n+d-u,c=r+o-(n+s)+d+u;m<0?this.style.setProperty("--media-tooltip-offset-x",`${m}px`):c>0?this.style.setProperty("--media-tooltip-offset-x",`${c}px`):this.style.removeProperty("--media-tooltip-offset-x")},this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(os.content.cloneNode(!0))),this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[oa,on]}get placement(){return aY(this,oa)}set placement(e){az(this,oa,e)}get bounds(){return aY(this,on)}set bounds(e){az(this,on,e)}}aS.customElements.get("media-tooltip")||aS.customElements.define("media-tooltip",or),aS.customElements.get("media-volume-range")||aS.customElements.define("media-volume-range",class extends sB{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_VOLUME,i3.MEDIA_MUTED,i3.MEDIA_VOLUME_UNAVAILABLE]}constructor(){super(),this.range.addEventListener("input",()=>{let e=this.range.value,t=new aS.CustomEvent(iJ.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)})}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",ao.VOLUME())}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),e===i3.MEDIA_VOLUME||e===i3.MEDIA_MUTED){let e;this.range.valueAsNumber=this.mediaMuted?0:this.mediaVolume,this.range.setAttribute("aria-valuetext",(e=this.range.valueAsNumber,`${Math.round(100*e)}%`)),this.updateBar()}}get mediaVolume(){return aK(this,i3.MEDIA_VOLUME,1)}set mediaVolume(e){aQ(this,i3.MEDIA_VOLUME,e)}get mediaMuted(){return aZ(this,i3.MEDIA_MUTED)}set mediaMuted(e){aj(this,i3.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return aY(this,i3.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){az(this,i3.MEDIA_VOLUME_UNAVAILABLE,e)}});var oo=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ol=(e,t,i)=>(oo(e,t,"read from private field"),i?i.call(e):t.get(e)),od=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},oh=(e,t,i,a)=>(oo(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let ou={processCallback(e,t,i){if(i){for(let[e,a]of t)if(e in i){let t=i[e];"boolean"==typeof t&&a instanceof of&&"boolean"==typeof a.element[a.attributeName]?a.booleanValue=t:"function"==typeof t&&a instanceof of?a.element[a.attributeName]=t:a.value=t}}}};class om extends aS.DocumentFragment{constructor(e,t,i=ou){var a;super(),od(this,tm,void 0),od(this,tc,void 0),this.append(e.content.cloneNode(!0)),oh(this,tm,oc(this)),oh(this,tc,i),null==(a=i.createCallback)||a.call(i,this,ol(this,tm),t),i.processCallback(this,ol(this,tm),t)}update(e){ol(this,tc).processCallback(this,ol(this,tm),e)}}tm=new WeakMap,tc=new WeakMap;let oc=(e,t=[])=>{let i,a;for(let n of e.attributes||[])if(n.value.includes("{{")){let s=new og;for([i,a]of ov(n.value))if(i){let i=new of(e,n.name,n.namespaceURI);s.append(i),t.push([a,i])}else s.append(a);n.value=s.toString()}for(let n of e.childNodes)if(1!==n.nodeType||n instanceof HTMLTemplateElement){let s=n.data;if(1===n.nodeType||s.includes("{{")){let r=[];if(s)for([i,a]of ov(s))if(i){let i=new oA(e);r.push(i),t.push([a,i])}else r.push(new Text(a));else if(n instanceof HTMLTemplateElement){let i=new oy(e,n);r.push(i),t.push([i.expression,i])}n.replaceWith(...r.flatMap(e=>e.replacementNodes||[e]))}}else oc(n,t);return t},op={},ov=e=>{let t="",i=0,a=op[e],n=0,s;if(a)return a;for(a=[];s=e[n];n++)"{"===s&&"{"===e[n+1]&&"\\"!==e[n-1]&&e[n+2]&&1==++i?(t&&a.push([0,t]),t="",n++):"}"!==s||"}"!==e[n+1]||"\\"===e[n-1]||--i?t+=s||"":(a.push([1,t.trim()]),t="",n++);return t&&a.push([0,(i>0?"{{":"")+t]),op[e]=a};class ob{get value(){return""}set value(e){}toString(){return this.value}}let oE=new WeakMap;class og{constructor(){od(this,tp,[])}[Symbol.iterator](){return ol(this,tp).values()}get length(){return ol(this,tp).length}item(e){return ol(this,tp)[e]}append(...e){for(let t of e)t instanceof of&&oE.set(t,this),ol(this,tp).push(t)}toString(){return ol(this,tp).join("")}}tp=new WeakMap;class of extends ob{constructor(e,t,i){super(),od(this,tf),od(this,tv,""),od(this,tb,void 0),od(this,tE,void 0),od(this,tg,void 0),oh(this,tb,e),oh(this,tE,t),oh(this,tg,i)}get attributeName(){return ol(this,tE)}get attributeNamespace(){return ol(this,tg)}get element(){return ol(this,tb)}get value(){return ol(this,tv)}set value(e){ol(this,tv)!==e&&(oh(this,tv,e),ol(this,tf,tA)&&1!==ol(this,tf,tA).length?ol(this,tb).setAttributeNS(ol(this,tg),ol(this,tE),ol(this,tf,tA).toString()):null==e?ol(this,tb).removeAttributeNS(ol(this,tg),ol(this,tE)):ol(this,tb).setAttributeNS(ol(this,tg),ol(this,tE),e))}get booleanValue(){return ol(this,tb).hasAttributeNS(ol(this,tg),ol(this,tE))}set booleanValue(e){if(ol(this,tf,tA)&&1!==ol(this,tf,tA).length)throw new DOMException("Value is not fully templatized");this.value=e?"":null}}tv=new WeakMap,tb=new WeakMap,tE=new WeakMap,tg=new WeakMap,tf=new WeakSet,tA=function(){return oE.get(this)};class oA extends ob{constructor(e,t){super(),od(this,ty,void 0),od(this,tw,void 0),oh(this,ty,e),oh(this,tw,t?[...t]:[new Text])}get replacementNodes(){return ol(this,tw)}get parentNode(){return ol(this,ty)}get nextSibling(){return ol(this,tw)[ol(this,tw).length-1].nextSibling}get previousSibling(){return ol(this,tw)[0].previousSibling}get value(){return ol(this,tw).map(e=>e.textContent).join("")}set value(e){this.replace(e)}replace(...e){let t=e.flat().flatMap(e=>null==e?[new Text]:e.forEach?[...e]:11===e.nodeType?[...e.childNodes]:e.nodeType?[e]:[new Text(e)]);t.length||t.push(new Text),oh(this,tw,function(e,t,i,a=null){let n=0,s,r,o,l=i.length,d=t.length;for(;n<l&&n<d&&t[n]==i[n];)n++;for(;n<l&&n<d&&i[l-1]==t[d-1];)a=i[--d,--l];if(n==d)for(;n<l;)e.insertBefore(i[n++],a);if(n==l)for(;n<d;)e.removeChild(t[n++]);else{for(s=t[n];n<l;)o=i[n++],r=s?s.nextSibling:a,s==o?s=r:n<l&&i[n]==r?(e.replaceChild(o,s),s=r):e.insertBefore(o,s);for(;s!=a;)r=s.nextSibling,e.removeChild(s),s=r}return i}(ol(this,tw)[0].parentNode,ol(this,tw),t,this.nextSibling))}}ty=new WeakMap,tw=new WeakMap;class oy extends oA{constructor(e,t){let i=t.getAttribute("directive")||t.getAttribute("type"),a=t.getAttribute("expression")||t.getAttribute(i)||"";a.startsWith("{{")&&(a=a.trim().slice(2,-2).trim()),super(e),this.expression=a,this.template=t,this.directive=i}}let ow={string:e=>String(e)};class ok{constructor(e){this.template=e,this.state=void 0}}let oI=new WeakMap,o_=new WeakMap,oT={partial:(e,t)=>{t[e.expression]=new ok(e.template)},if:(e,t)=>{var i;if(oL(e.expression,t))if(oI.get(e)!==e.template){oI.set(e,e.template);let i=new om(e.template,t,oM);e.replace(i),o_.set(e,i)}else null==(i=o_.get(e))||i.update(t);else e.replace(""),oI.delete(e),o_.delete(e)}},oS=Object.keys(oT),oM={processCallback(e,t,i){var a,n;if(i)for(let[e,s]of t){if(s instanceof oy){if(!s.directive){let e=oS.find(e=>s.template.hasAttribute(e));e&&(s.directive=e,s.expression=s.template.getAttribute(e))}null==(a=oT[s.directive])||a.call(oT,s,i);continue}let t=oL(e,i);if(t instanceof ok){oI.get(s)!==t.template?(oI.set(s,t.template),s.value=t=new om(t.template,t.state,oM),o_.set(s,t)):null==(n=o_.get(s))||n.update(t.state);continue}t?(s instanceof of&&s.attributeName.startsWith("aria-")&&(t=String(t)),s instanceof of?"boolean"==typeof t?s.booleanValue=t:"function"==typeof t?s.element[s.attributeName]=t:s.value=t:(s.value=t,oI.delete(s),o_.delete(s))):s instanceof of?s.value=void 0:(s.value=void 0,oI.delete(s),o_.delete(s))}}},oC={"!":e=>!e,"!!":e=>!!e,"==":(e,t)=>e==t,"!=":(e,t)=>e!=t,">":(e,t)=>e>t,">=":(e,t)=>e>=t,"<":(e,t)=>e<t,"<=":(e,t)=>e<=t,"??":(e,t)=>null!=e?e:t,"|":(e,t)=>{var i;return null==(i=ow[t])?void 0:i.call(ow,e)}};function oL(e,t={}){var i,a,n,s,r,o,l;let d=(function(e,t){let i,a,n,s=[];for(;e;){for(let s in n=null,i=e.length,t)(a=t[s].exec(e))&&a.index<i&&(n={token:a[0],type:s,matches:a.slice(1)},i=a.index);i&&s.push({token:e.substr(0,i),type:void 0}),n&&s.push(n),e=e.substr(i+(n?n.token.length:0))}return s})(e,{boolean:/true|false/,number:/-?\d+\.?\d*/,string:/(["'])((?:\\.|[^\\])*?)\1/,operator:/[!=><][=!]?|\?\?|\|/,ws:/\s+/,param:/[$a-z_][$\w]*/i}).filter(({type:e})=>"ws"!==e);if(0===d.length||d.some(({type:e})=>!e))return ox(e);if((null==(i=d[0])?void 0:i.token)===">"){let i=t[null==(a=d[1])?void 0:a.token];if(!i)return ox(e);let o={...t};i.state=o;let l=d.slice(2);for(let e=0;e<l.length;e+=3){let i=null==(n=l[e])?void 0:n.token,a=null==(s=l[e+1])?void 0:s.token,d=null==(r=l[e+2])?void 0:r.token;i&&"="===a&&(o[i]=oD(d,t))}return i}if(1===d.length)return oR(d[0])?oD(d[0].token,t):ox(e);if(2===d.length){let i=oC[null==(o=d[0])?void 0:o.token];return i&&oR(d[1])?i(oD(d[1].token,t)):ox(e)}if(3===d.length){let i=null==(l=d[1])?void 0:l.token,a=oC[i];if(!a||!oR(d[0])||!oR(d[2]))return ox(e);let n=oD(d[0].token,t);return a(n,"|"===i?d[2].token:oD(d[2].token,t))}}function ox(e){return console.warn(`Warning: invalid expression \`${e}\``),!1}function oR({type:e}){return["number","boolean","string","param"].includes(e)}function oD(e,t){let i=e[0],a=e.slice(-1);return"true"===e||"false"===e?"true"===e:i===a&&["'",'"'].includes(i)?e.slice(1,-1):ap(e)?parseFloat(e):t[e]}var oN=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},oP=(e,t,i)=>(oN(e,t,"read from private field"),i?i.call(e):t.get(e)),oU=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},oO=(e,t,i,a)=>(oN(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),oW=(e,t,i)=>(oN(e,t,"access private method"),i);let oH={mediatargetlivewindow:"targetlivewindow",mediastreamtype:"streamtype"},oB=aM.createElement("template");oB.innerHTML=`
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
`;class o$ extends aS.HTMLElement{constructor(){super(),oU(this,tT),oU(this,tM),oU(this,tk,void 0),oU(this,tI,void 0),oU(this,t_,void 0),this.shadowRoot?this.renderRoot=this.shadowRoot:(this.renderRoot=this.attachShadow({mode:"open"}),this.createRenderer());let e=new MutationObserver(e=>{var t;(!this.mediaController||(null==(t=this.mediaController)?void 0:t.breakpointsComputed))&&e.some(e=>{let t=e.target;return t===this||"media-controller"===t.localName&&!!(oH[e.attributeName]||e.attributeName.startsWith("breakpoint"))})&&this.render()});e.observe(this,{attributes:!0}),e.observe(this.renderRoot,{attributes:!0,subtree:!0}),this.addEventListener(i5.BREAKPOINTS_COMPUTED,this.render),oW(this,tT,tS).call(this,"template")}get mediaController(){return this.renderRoot.querySelector("media-controller")}get template(){var e;return null!=(e=oP(this,tk))?e:this.constructor.template}set template(e){oO(this,t_,null),oO(this,tk,e),this.createRenderer()}get props(){var e,t,i;let a=[...Array.from(null!=(t=null==(e=this.mediaController)?void 0:e.attributes)?t:[]).filter(({name:e})=>oH[e]||e.startsWith("breakpoint")),...Array.from(this.attributes)],n={};for(let e of a){let t=null!=(i=oH[e.name])?i:e.name.replace(/[-_]([a-z])/g,(e,t)=>t.toUpperCase()),{value:a}=e;null!=a?(ap(a)&&(a=parseFloat(a)),n[t]=""===a||a):n[t]=!1}return n}attributeChangedCallback(e,t,i){"template"===e&&t!=i&&oW(this,tM,tC).call(this)}connectedCallback(){oW(this,tM,tC).call(this)}createRenderer(){this.template&&this.template!==oP(this,tI)&&(oO(this,tI,this.template),this.renderer=new om(this.template,this.props,this.constructor.processor),this.renderRoot.textContent="",this.renderRoot.append(oB.content.cloneNode(!0),this.renderer))}render(){var e;null==(e=this.renderer)||e.update(this.props)}}async function oV(e){let t=await fetch(e);if(200!==t.status)throw Error(`Failed to load resource: the server responded with a status of ${t.status}`);return t.text()}function oG(e){return e.split("-")[0]}tk=new WeakMap,tI=new WeakMap,t_=new WeakMap,tT=new WeakSet,tS=function(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}},tM=new WeakSet,tC=function(){var e;let t=this.getAttribute("template");if(!t||t===oP(this,t_))return;let i=this.getRootNode(),a=null==(e=null==i?void 0:i.getElementById)?void 0:e.call(i,t);if(a){oO(this,t_,t),oO(this,tk,a),this.createRenderer();return}(function(e){if(!/^(\/|\.\/|https?:\/\/)/.test(e))return!1;let t=/^https?:\/\//.test(e)?void 0:location.origin;try{new URL(e,t)}catch(e){return!1}return!0})(t)&&(oO(this,t_,t),oV(t).then(e=>{let t=aM.createElement("template");t.innerHTML=e,oO(this,tk,t),this.createRenderer()}).catch(console.error))},o$.observedAttributes=["template"],o$.processor=oM,aS.customElements.get("media-theme")||aS.customElements.define("media-theme",o$);class oF extends Event{constructor({action:e="auto",relatedTarget:t,...i}){super("invoke",i),this.action=e,this.relatedTarget=t}}class oq extends Event{constructor({newState:e,oldState:t,...i}){super("toggle",i),this.newState=e,this.oldState=t}}var oK=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},oQ=(e,t,i)=>(oK(e,t,"read from private field"),i?i.call(e):t.get(e)),oZ=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},oj=(e,t,i,a)=>(oK(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),oY=(e,t,i)=>(oK(e,t,"access private method"),i);function oz({type:e,text:t,value:i,checked:a}){let n=aM.createElement("media-chrome-menu-item");n.type=null!=e?e:"",n.part.add("menu-item"),e&&n.part.add(e),n.value=i,n.checked=a;let s=aM.createElement("span");return s.textContent=t,n.append(s),n}function oX(e,t){let i=e.querySelector(`:scope > [slot="${t}"]`);if((null==i?void 0:i.nodeName)=="SLOT"&&(i=i.assignedElements({flatten:!0})[0]),i)return i.cloneNode(!0);let a=e.shadowRoot.querySelector(`[name="${t}"] > svg`);return a?a.cloneNode(!0):""}let oJ=aM.createElement("template");oJ.innerHTML=`
  <style>
    :host {
      font: var(--media-font,
        var(--media-font-weight, normal)
        var(--media-font-size, 14px) /
        var(--media-text-content-height, var(--media-control-height, 24px))
        var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
      color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
      background: var(--media-menu-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .8))));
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
      cursor: default;
    }

    slot[name="header"] > button[part~="back"],
    slot[name="header"]::slotted(button[part~="back"]) {
      cursor: pointer;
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
`;let o0="style",o1="hidden",o2="disabled";class o3 extends aS.HTMLElement{constructor(){super(),oZ(this,tO),oZ(this,tB),oZ(this,tV),oZ(this,tF),oZ(this,tK),oZ(this,tY),oZ(this,tX),oZ(this,t0),oZ(this,t2),oZ(this,t5),oZ(this,t7),oZ(this,t9),oZ(this,ie),oZ(this,ii),oZ(this,is),oZ(this,io),oZ(this,id),oZ(this,tL,null),oZ(this,tx,null),oZ(this,tR,null),oZ(this,tD,new Set),oZ(this,tN,void 0),oZ(this,tP,!1),oZ(this,tU,null),oZ(this,tH,()=>{let e=oQ(this,tD),t=new Set(this.items);for(let i of e)t.has(i)||this.dispatchEvent(new CustomEvent("removemenuitem",{detail:i}));for(let i of t)e.has(i)||this.dispatchEvent(new CustomEvent("addmenuitem",{detail:i}));oj(this,tD,t)}),oZ(this,tZ,()=>{oY(this,tY,tz).call(this),oY(this,tX,tJ).call(this,!1)}),oZ(this,tj,()=>{oY(this,tY,tz).call(this)}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.nativeEl=this.constructor.template.content.cloneNode(!0),this.shadowRoot.append(this.nativeEl)),this.container=this.shadowRoot.querySelector("#container"),this.defaultSlot=this.shadowRoot.querySelector("slot:not([name])"),this.shadowRoot.addEventListener("slotchange",this),oj(this,tN,new MutationObserver(oQ(this,tH))),oQ(this,tN).observe(this.defaultSlot,{childList:!0})}static get observedAttributes(){return[o2,o1,o0,"anchor",i0.MEDIA_CONTROLLER]}static formatMenuItemText(e,t){return e}enable(){this.addEventListener("click",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this),this.addEventListener("invoke",this),this.addEventListener("toggle",this)}disable(){this.removeEventListener("click",this),this.removeEventListener("focusout",this),this.removeEventListener("keyup",this),this.removeEventListener("invoke",this),this.removeEventListener("toggle",this)}handleEvent(e){switch(e.type){case"slotchange":oY(this,tO,tW).call(this,e);break;case"invoke":oY(this,tV,tG).call(this,e);break;case"click":oY(this,t0,t1).call(this,e);break;case"toggle":oY(this,t5,t4).call(this,e);break;case"focusout":oY(this,t9,t6).call(this,e);break;case"keydown":oY(this,ie,it).call(this,e)}}connectedCallback(){var e,t;oj(this,tU,aq(this.shadowRoot,":host")),oY(this,tB,t$).call(this),this.hasAttribute("disabled")||this.enable(),this.role||(this.role="menu"),oj(this,tL,aP(this)),null==(t=null==(e=oQ(this,tL))?void 0:e.associateElement)||t.call(e,this),this.hidden||(aR(o4(this),oQ(this,tZ)),aR(this,oQ(this,tj)))}disconnectedCallback(){var e,t;aD(o4(this),oQ(this,tZ)),aD(this,oQ(this,tj)),this.disable(),null==(t=null==(e=oQ(this,tL))?void 0:e.unassociateElement)||t.call(e,this),oj(this,tL,null)}attributeChangedCallback(e,t,i){var a,n,s,r;e===o1&&i!==t?(oQ(this,tP)||oj(this,tP,!0),this.hidden?oY(this,tK,tQ).call(this):oY(this,tF,tq).call(this),this.dispatchEvent(new oq({oldState:this.hidden?"open":"closed",newState:this.hidden?"closed":"open",bubbles:!0}))):e===i0.MEDIA_CONTROLLER?(t&&(null==(n=null==(a=oQ(this,tL))?void 0:a.unassociateElement)||n.call(a,this),oj(this,tL,null)),i&&this.isConnected&&(oj(this,tL,aP(this)),null==(r=null==(s=oQ(this,tL))?void 0:s.associateElement)||r.call(s,this))):e===o2&&i!==t?null==i?this.enable():this.disable():e===o0&&i!==t&&oY(this,tB,t$).call(this)}formatMenuItemText(e,t){return this.constructor.formatMenuItemText(e,t)}get anchor(){return this.getAttribute("anchor")}set anchor(e){this.setAttribute("anchor",`${e}`)}get anchorElement(){var e;return this.anchor?null==(e=a$(this))?void 0:e.querySelector(`#${this.anchor}`):null}get items(){return this.defaultSlot.assignedElements({flatten:!0}).filter(o5)}get radioGroupItems(){return this.items.filter(e=>"menuitemradio"===e.role)}get checkedItems(){return this.items.filter(e=>e.checked)}get value(){var e,t;return null!=(t=null==(e=this.checkedItems[0])?void 0:e.value)?t:""}set value(e){let t=this.items.find(t=>t.value===e);t&&oY(this,id,ih).call(this,t)}focus(){if(oj(this,tx,aB()),this.items.length){oY(this,io,il).call(this,this.items[0]),this.items[0].focus();return}let e=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==e||e.focus()}handleSelect(e){var t;let i=oY(this,ii,ia).call(this,e);i&&(oY(this,id,ih).call(this,i,"checkbox"===i.type),oQ(this,tR)&&!this.hidden&&(null==(t=oQ(this,tx))||t.focus(),this.hidden=!0))}get keysUsed(){return["Enter","Escape","Tab"," ","ArrowDown","ArrowUp","Home","End"]}handleMove(e){var t,i;let{key:a}=e,n=this.items,s=null!=(i=null!=(t=oY(this,ii,ia).call(this,e))?t:oY(this,is,ir).call(this))?i:n[0],r=Math.max(0,n.indexOf(s));"ArrowDown"===a?r++:"ArrowUp"===a?r--:"Home"===e.key?r=0:"End"===e.key&&(r=n.length-1),r<0&&(r=n.length-1),r>n.length-1&&(r=0),oY(this,io,il).call(this,n[r]),n[r].focus()}}function o5(e){return["menuitem","menuitemradio","menuitemcheckbox"].includes(null==e?void 0:e.role)}function o4(e){var t;return null!=(t=e.getAttribute("bounds")?aH(e,`#${e.getAttribute("bounds")}`):aN(e)||e.parentElement)?t:e}tL=new WeakMap,tx=new WeakMap,tR=new WeakMap,tD=new WeakMap,tN=new WeakMap,tP=new WeakMap,tU=new WeakMap,tO=new WeakSet,tW=function(e){let t=e.target;for(let e of t.assignedNodes({flatten:!0}))3===e.nodeType&&""===e.textContent.trim()&&e.remove();["header","title"].includes(t.name)&&(this.shadowRoot.querySelector('slot[name="header"]').hidden=0===t.assignedNodes().length),t.name||oQ(this,tH).call(this)},tH=new WeakMap,tB=new WeakSet,t$=function(){var e;let t=this.shadowRoot.querySelector("#layout-row"),i=null==(e=getComputedStyle(this).getPropertyValue("--media-menu-layout"))?void 0:e.trim();t.setAttribute("media","row"===i?"":"width:0")},tV=new WeakSet,tG=function(e){oj(this,tR,e.relatedTarget),aW(this,e.relatedTarget)||(this.hidden=!this.hidden)},tF=new WeakSet,tq=function(){var e;null==(e=oQ(this,tR))||e.setAttribute("aria-expanded","true"),this.addEventListener("transitionend",()=>this.focus(),{once:!0}),aR(o4(this),oQ(this,tZ)),aR(this,oQ(this,tj))},tK=new WeakSet,tQ=function(){var e;null==(e=oQ(this,tR))||e.setAttribute("aria-expanded","false"),aD(o4(this),oQ(this,tZ)),aD(this,oQ(this,tj))},tZ=new WeakMap,tj=new WeakMap,tY=new WeakSet,tz=function(e){if(this.hasAttribute("mediacontroller")&&!this.anchor||this.hidden||!this.anchorElement)return;let{x:t,y:i}=function({anchor:e,floating:t,placement:i}){let{x:a,y:n}=function({anchor:e,floating:t},i){let a,n="x"==(["top","bottom"].includes(oG(i))?"y":"x")?"y":"x",s="y"===n?"height":"width",r=oG(i),o=e.x+e.width/2-t.width/2,l=e.y+e.height/2-t.height/2,d=e[s]/2-t[s]/2;switch(r){case"top":a={x:o,y:e.y-t.height};break;case"bottom":a={x:o,y:e.y+e.height};break;case"right":a={x:e.x+e.width,y:l};break;case"left":a={x:e.x-t.width,y:l};break;default:a={x:e.x,y:e.y}}switch(i.split("-")[1]){case"start":a[n]-=d;break;case"end":a[n]+=d}return a}(function({anchor:e,floating:t}){var i,a,n;let s,r;return{anchor:(i=e,a=t.offsetParent,s=i.getBoundingClientRect(),r=null!=(n=null==a?void 0:a.getBoundingClientRect())?n:{x:0,y:0},{x:s.x-r.x,y:s.y-r.y,width:s.width,height:s.height}),floating:{x:0,y:0,width:t.offsetWidth,height:t.offsetHeight}}}({anchor:e,floating:t}),i);return{x:a,y:n}}({anchor:this.anchorElement,floating:this,placement:"top-start"});null!=e||(e=this.offsetWidth);let a=o4(this).getBoundingClientRect(),n=a.width-t-e,s=a.height-i-this.offsetHeight,{style:r}=oQ(this,tU);r.setProperty("position","absolute"),r.setProperty("right",`${Math.max(0,n)}px`),r.setProperty("--_menu-bottom",`${s}px`);let o=getComputedStyle(this),l=r.getPropertyValue("--_menu-bottom")===o.bottom?s:parseFloat(o.bottom),d=a.height-l-parseFloat(o.marginBottom);this.style.setProperty("--_menu-max-height",`${d}px`)},tX=new WeakSet,tJ=function(e){let t=this.querySelector('[role="menuitem"][aria-haspopup][aria-expanded="true"]'),i=null==t?void 0:t.querySelector('[role="menu"]'),{style:a}=oQ(this,tU);if(e||a.setProperty("--media-menu-transition-in","none"),i){let e=i.offsetHeight,a=Math.max(i.offsetWidth,t.offsetWidth);this.style.setProperty("min-width",`${a}px`),this.style.setProperty("min-height",`${e}px`),oY(this,tY,tz).call(this,a)}else this.style.removeProperty("min-width"),this.style.removeProperty("min-height"),oY(this,tY,tz).call(this);a.removeProperty("--media-menu-transition-in")},t0=new WeakSet,t1=function(e){var t;if(e.stopPropagation(),e.composedPath().includes(oQ(this,t2,t3))){null==(t=oQ(this,tx))||t.focus(),this.hidden=!0;return}let i=oY(this,ii,ia).call(this,e);!i||i.hasAttribute("disabled")||(oY(this,io,il).call(this,i),this.handleSelect(e))},t2=new WeakSet,t3=function(){var e;return null==(e=this.shadowRoot.querySelector('slot[name="header"]').assignedElements({flatten:!0}))?void 0:e.find(e=>e.matches('button[part~="back"]'))},t5=new WeakSet,t4=function(e){if(e.target===this)return;oY(this,t7,t8).call(this);let t=Array.from(this.querySelectorAll('[role="menuitem"][aria-haspopup]'));for(let i of t)i.invokeTargetElement!=e.target&&("open"!=e.newState||"true"!=i.getAttribute("aria-expanded")||i.invokeTargetElement.hidden||i.invokeTargetElement.dispatchEvent(new oF({relatedTarget:i})));for(let e of t)e.setAttribute("aria-expanded",`${!e.submenuElement.hidden}`);oY(this,tX,tJ).call(this,!0)},t7=new WeakSet,t8=function(){let e=this.querySelector('[role="menuitem"] > [role="menu"]:not([hidden])');this.container.classList.toggle("has-expanded",!!e)},t9=new WeakSet,t6=function(e){var t;aW(this,e.relatedTarget)||(oQ(this,tP)&&(null==(t=oQ(this,tx))||t.focus()),oQ(this,tR)&&oQ(this,tR)!==e.relatedTarget&&!this.hidden&&(this.hidden=!0))},ie=new WeakSet,it=function(e){var t,i,a,n,s;let{key:r,ctrlKey:o,altKey:l,metaKey:d}=e;if(!o&&!l&&!d&&this.keysUsed.includes(r))if(e.preventDefault(),e.stopPropagation(),"Tab"===r){if(oQ(this,tP)){this.hidden=!0;return}e.shiftKey?null==(i=null==(t=this.previousElementSibling)?void 0:t.focus)||i.call(t):null==(n=null==(a=this.nextElementSibling)?void 0:a.focus)||n.call(a),this.blur()}else"Escape"===r?(null==(s=oQ(this,tx))||s.focus(),oQ(this,tP)&&(this.hidden=!0)):"Enter"===r||" "===r?this.handleSelect(e):this.handleMove(e)},ii=new WeakSet,ia=function(e){return e.composedPath().find(e=>["menuitemradio","menuitemcheckbox"].includes(e.role))},is=new WeakSet,ir=function(){return this.items.find(e=>0===e.tabIndex)},io=new WeakSet,il=function(e){for(let t of this.items)t.tabIndex=t===e?0:-1},id=new WeakSet,ih=function(e,t){let i=[...this.checkedItems];"radio"===e.type&&this.radioGroupItems.forEach(e=>e.checked=!1),t?e.checked=!e.checked:e.checked=!0,this.checkedItems.some((e,t)=>e!=i[t])&&this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))},o3.template=oJ,aS.customElements.get("media-chrome-menu")||aS.customElements.define("media-chrome-menu",o3);var o7=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},o8=(e,t,i)=>(o7(e,t,"read from private field"),i?i.call(e):t.get(e)),o9=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},o6=(e,t,i,a)=>(o7(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),le=(e,t,i)=>(o7(e,t,"access private method"),i);let lt=aM.createElement("template");lt.innerHTML=`
  <style>
    :host {
      transition: var(--media-menu-item-transition,
        background .15s linear,
        opacity .2s ease-in-out
      );
      outline: var(--media-menu-item-outline, 0);
      outline-offset: var(--media-menu-item-outline-offset, -1px);
      cursor: pointer;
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
      cursor: pointer;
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
  <slot name="suffix"></slot>
  <slot name="submenu"></slot>
`;let li="type",la="value",ln="checked",ls="disabled";class lr extends aS.HTMLElement{constructor(){super(),o9(this,ic),o9(this,iv),o9(this,iE),o9(this,iy),o9(this,ik),o9(this,i_),o9(this,iu,!1),o9(this,im,void 0),o9(this,iA,()=>{var e,t;this.setAttribute("submenusize",`${this.submenuElement.items.length}`);let i=this.shadowRoot.querySelector('slot[name="description"]'),a=null==(e=this.submenuElement.checkedItems)?void 0:e[0],n=null!=(t=null==a?void 0:a.dataset.description)?t:null==a?void 0:a.text,s=aM.createElement("span");s.textContent=null!=n?n:"",i.replaceChildren(s)}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.append(this.constructor.template.content.cloneNode(!0))),this.shadowRoot.addEventListener("slotchange",this)}static get observedAttributes(){return[li,ls,ln,la]}enable(){this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1"),lo(this)&&!this.hasAttribute("aria-checked")&&this.setAttribute("aria-checked","false"),this.addEventListener("click",this),this.addEventListener("keydown",this)}disable(){this.removeAttribute("tabindex"),this.removeEventListener("click",this),this.removeEventListener("keydown",this),this.removeEventListener("keyup",this)}handleEvent(e){switch(e.type){case"slotchange":le(this,ic,ip).call(this,e);break;case"click":this.handleClick(e);break;case"keydown":le(this,ik,iI).call(this,e);break;case"keyup":le(this,iy,iw).call(this,e)}}attributeChangedCallback(e,t,i){e===ln&&lo(this)&&!o8(this,iu)?this.setAttribute("aria-checked",null!=i?"true":"false"):e===li&&i!==t?this.role="menuitem"+i:e===ls&&i!==t&&(null==i?this.enable():this.disable())}connectedCallback(){this.hasAttribute(ls)||this.enable(),this.role="menuitem"+this.type,o6(this,im,function e(t,i){if(!t)return null;let{host:a}=t.getRootNode();return!i&&a?e(t,a):(null==i?void 0:i.items)?i:e(i,null==i?void 0:i.parentNode)}(this,this.parentNode)),le(this,i_,iT).call(this)}disconnectedCallback(){this.disable(),le(this,i_,iT).call(this),o6(this,im,null)}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(e){this.setAttribute("invoketarget",`${e}`)}get invokeTargetElement(){var e;return this.invokeTarget?null==(e=a$(this))?void 0:e.querySelector(`#${this.invokeTarget}`):this.submenuElement}get submenuElement(){return this.shadowRoot.querySelector('slot[name="submenu"]').assignedElements({flatten:!0})[0]}get type(){var e;return null!=(e=this.getAttribute(li))?e:""}set type(e){this.setAttribute(li,`${e}`)}get value(){var e;return null!=(e=this.getAttribute(la))?e:this.text}set value(e){this.setAttribute(la,e)}get text(){var e;return(null!=(e=this.textContent)?e:"").trim()}get checked(){if(lo(this))return"true"===this.getAttribute("aria-checked")}set checked(e){lo(this)&&(o6(this,iu,!0),this.setAttribute("aria-checked",e?"true":"false"),e?this.part.add("checked"):this.part.remove("checked"))}handleClick(e){!lo(this)&&this.invokeTargetElement&&aW(this,e.target)&&this.invokeTargetElement.dispatchEvent(new oF({relatedTarget:this}))}get keysUsed(){return["Enter"," "]}}function lo(e){return"radio"===e.type||"checkbox"===e.type}iu=new WeakMap,im=new WeakMap,ic=new WeakSet,ip=function(e){let t=e.target;if(!(null==t?void 0:t.name))for(let e of t.assignedNodes({flatten:!0}))e instanceof Text&&""===e.textContent.trim()&&e.remove();"submenu"===t.name&&(this.submenuElement?le(this,iv,ib).call(this):le(this,iE,ig).call(this))},iv=new WeakSet,ib=async function(){this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",`${!this.submenuElement.hidden}`),this.submenuElement.addEventListener("change",o8(this,iA)),this.submenuElement.addEventListener("addmenuitem",o8(this,iA)),this.submenuElement.addEventListener("removemenuitem",o8(this,iA)),o8(this,iA).call(this)},iE=new WeakSet,ig=function(){this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"),this.submenuElement.removeEventListener("change",o8(this,iA)),this.submenuElement.removeEventListener("addmenuitem",o8(this,iA)),this.submenuElement.removeEventListener("removemenuitem",o8(this,iA)),o8(this,iA).call(this)},iA=new WeakMap,iy=new WeakSet,iw=function(e){let{key:t}=e;this.keysUsed.includes(t)?this.handleClick(e):this.removeEventListener("keyup",le(this,iy,iw))},ik=new WeakSet,iI=function(e){let{metaKey:t,altKey:i,key:a}=e;t||i||!this.keysUsed.includes(a)?this.removeEventListener("keyup",le(this,iy,iw)):this.addEventListener("keyup",le(this,iy,iw),{once:!0})},i_=new WeakSet,iT=function(){var e;let t=null==(e=o8(this,im))?void 0:e.radioGroupItems;if(!t)return;let i=t.filter(e=>"true"===e.getAttribute("aria-checked")).pop();for(let e of(i||(i=t[0]),t))e.setAttribute("aria-checked","false");null==i||i.setAttribute("aria-checked","true")},lr.template=lt,aS.customElements.get("media-chrome-menu-item")||aS.customElements.define("media-chrome-menu-item",lr);let ll=aM.createElement("template");ll.innerHTML=o3.template.innerHTML+`
  <style>
    :host {
      background: var(--media-settings-menu-background,
        var(--media-menu-background,
        var(--media-control-background,
        var(--media-secondary-color, rgb(20 20 30 / .8)))));
      min-width: var(--media-settings-menu-min-width, 170px);
      border-radius: 2px 2px 0 0;
      overflow: hidden;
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
`;class ld extends o3{get anchorElement(){return"auto"!==this.anchor?super.anchorElement:aN(this).querySelector("media-settings-menu-button")}}ld.template=ll,aS.customElements.get("media-settings-menu")||aS.customElements.define("media-settings-menu",ld);let lh=aM.createElement("template");lh.innerHTML=lr.template.innerHTML+`
  <style>
    slot:not([name="submenu"]) {
      opacity: var(--media-settings-menu-item-opacity, var(--media-menu-item-opacity));
    }

    :host([aria-expanded="true"]:hover) {
      background: transparent;
    }
  </style>
`,(null==(iS=lh.content)?void 0:iS.querySelector)&&(lh.content.querySelector('slot[name="suffix"]').innerHTML=`
    <svg aria-hidden="true" viewBox="0 0 20 24">
      <path d="m8.12 17.585-.742-.669 4.2-4.665-4.2-4.666.743-.669 4.803 5.335-4.803 5.334Z"/>
    </svg>
  `);class lu extends lr{}lu.template=lh,aS.customElements.get("media-settings-menu-item")||aS.customElements.define("media-settings-menu-item",lu);class lm extends sm{connectedCallback(){super.connectedCallback(),this.invokeTargetElement&&this.setAttribute("aria-haspopup","menu")}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(e){this.setAttribute("invoketarget",`${e}`)}get invokeTargetElement(){var e;return this.invokeTarget?null==(e=a$(this))?void 0:e.querySelector(`#${this.invokeTarget}`):null}handleClick(){var e;null==(e=this.invokeTargetElement)||e.dispatchEvent(new oF({relatedTarget:this}))}}aS.customElements.get("media-chrome-menu-button")||aS.customElements.define("media-chrome-menu-button",lm);let lc=aM.createElement("template");lc.innerHTML=`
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
`,aS.customElements.get("media-settings-menu-button")||aS.customElements.define("media-settings-menu-button",class extends lm{static get observedAttributes(){return[...super.observedAttributes,"target"]}constructor(){super({slotTemplate:lc,tooltipContent:"Settings"})}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",ao.SETTINGS())}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:aN(this).querySelector("media-settings-menu")}});var lp=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},lv=(e,t,i)=>(lp(e,t,"read from private field"),i?i.call(e):t.get(e)),lb=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},lE=(e,t,i,a)=>(lp(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),lg=(e,t,i)=>(lp(e,t,"access private method"),i);iM=new WeakMap,iC=new WeakMap,iL=new WeakSet,ix=function(){if(lv(this,iC)===JSON.stringify(this.mediaAudioTrackList))return;lE(this,iC,JSON.stringify(this.mediaAudioTrackList));let e=this.mediaAudioTrackList;for(let t of(this.defaultSlot.textContent="",e)){let e=oz({type:"radio",text:this.formatMenuItemText(t.label,t),value:`${t.id}`,checked:t.enabled});e.prepend(oX(this,"checked-indicator")),this.defaultSlot.append(e)}},iR=new WeakSet,iD=function(){if(null==this.value)return;let e=new aS.CustomEvent(iJ.MEDIA_AUDIO_TRACK_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},aS.customElements.get("media-audio-track-menu")||aS.customElements.define("media-audio-track-menu",class extends o3{constructor(){super(...arguments),lb(this,iL),lb(this,iR),lb(this,iM,[]),lb(this,iC,void 0)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_AUDIO_TRACK_LIST,i3.MEDIA_AUDIO_TRACK_ENABLED,i3.MEDIA_AUDIO_TRACK_UNAVAILABLE]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),e===i3.MEDIA_AUDIO_TRACK_ENABLED&&t!==i)this.value=i;else if(e===i3.MEDIA_AUDIO_TRACK_LIST&&t!==i){var a;lE(this,iM,null==(a=null!=i?i:"")?void 0:a.split(/\s+/).map(am)),lg(this,iL,ix).call(this)}}connectedCallback(){super.connectedCallback(),this.addEventListener("change",lg(this,iR,iD))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",lg(this,iR,iD))}get anchorElement(){var e;return"auto"!==this.anchor?super.anchorElement:null==(e=aN(this))?void 0:e.querySelector("media-audio-track-menu-button")}get mediaAudioTrackList(){return lv(this,iM)}set mediaAudioTrackList(e){lE(this,iM,e),lg(this,iL,ix).call(this)}get mediaAudioTrackEnabled(){var e;return null!=(e=aY(this,i3.MEDIA_AUDIO_TRACK_ENABLED))?e:""}set mediaAudioTrackEnabled(e){az(this,i3.MEDIA_AUDIO_TRACK_ENABLED,e)}});let lf=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M11 17H9.5V7H11v10Zm-3-3H6.5v-4H8v4Zm6-5h-1.5v6H14V9Zm3 7h-1.5V8H17v8Z"/>
  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/>
</svg>`,lA=aM.createElement("template");lA.innerHTML=`
  <style>
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon">${lf}</slot>
`,aS.customElements.get("media-audio-track-menu-button")||aS.customElements.define("media-audio-track-menu-button",class extends lm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_AUDIO_TRACK_ENABLED,i3.MEDIA_AUDIO_TRACK_UNAVAILABLE]}constructor(){super({slotTemplate:lA,tooltipContent:"Audio"})}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",ao.AUDIO_TRACKS())}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i)}get invokeTargetElement(){var e;return void 0!=this.invokeTarget?super.invokeTargetElement:null==(e=aN(this))?void 0:e.querySelector("media-audio-track-menu")}get mediaAudioTrackEnabled(){var e;return null!=(e=aY(this,i3.MEDIA_AUDIO_TRACK_ENABLED))?e:""}set mediaAudioTrackEnabled(e){az(this,i3.MEDIA_AUDIO_TRACK_ENABLED,e)}});var ly=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},lw=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},lk=(e,t,i)=>(ly(e,t,"access private method"),i);let lI=`
  <svg aria-hidden="true" viewBox="0 0 26 24" part="captions-indicator indicator">
    <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
  </svg>`,l_=aM.createElement("template");l_.innerHTML=o3.template.innerHTML+`
  <slot name="captions-indicator" hidden>${lI}</slot>`;class lT extends o3{constructor(){super(...arguments),lw(this,iP),lw(this,iO),lw(this,iN,void 0)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_SUBTITLES_LIST,i3.MEDIA_SUBTITLES_SHOWING]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_SUBTITLES_LIST&&t!==i?lk(this,iP,iU).call(this):e===i3.MEDIA_SUBTITLES_SHOWING&&t!==i&&(this.value=i)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",lk(this,iO,iW))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",lk(this,iO,iW))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:aN(this).querySelector("media-captions-menu-button")}get mediaSubtitlesList(){return lS(this,i3.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){lM(this,i3.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return lS(this,i3.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){lM(this,i3.MEDIA_SUBTITLES_SHOWING,e)}}iN=new WeakMap,iP=new WeakSet,iU=function(){var e,t,i,a;if(ly(this,t=iN,"read from private field"),t.get(this)===JSON.stringify(this.mediaSubtitlesList))return;i=iN,a=JSON.stringify(this.mediaSubtitlesList),ly(this,i,"write to private field"),i.set(this,a),this.defaultSlot.textContent="";let n=!this.value,s=oz({type:"radio",text:this.formatMenuItemText("Off"),value:"off",checked:n});for(let t of(s.prepend(oX(this,"checked-indicator")),this.defaultSlot.append(s),this.mediaSubtitlesList)){let i=oz({type:"radio",text:this.formatMenuItemText(t.label,t),value:nv(t),checked:this.value==nv(t)});i.prepend(oX(this,"checked-indicator")),"captions"===(null!=(e=t.kind)?e:"subs")&&i.append(oX(this,"captions-indicator")),this.defaultSlot.append(i)}},iO=new WeakSet,iW=function(){let e=this.mediaSubtitlesShowing,t=this.getAttribute(i3.MEDIA_SUBTITLES_SHOWING),i=this.value!==t;if((null==e?void 0:e.length)&&i&&this.dispatchEvent(new aS.CustomEvent(iJ.MEDIA_DISABLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:e})),!this.value||!i)return;let a=new aS.CustomEvent(iJ.MEDIA_SHOW_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},lT.template=l_;let lS=(e,t)=>{let i=e.getAttribute(t);return i?nc(i):[]},lM=(e,t,i)=>{if(!(null==i?void 0:i.length))return void e.removeAttribute(t);let a=nb(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};aS.customElements.get("media-captions-menu")||aS.customElements.define("media-captions-menu",lT);let lC=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,lL=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,lx=aM.createElement("template");lx.innerHTML=`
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
    <slot name="on">${lC}</slot>
    <slot name="off">${lL}</slot>
  </slot>
`;let lR=e=>{e.setAttribute("aria-checked",nA(e).toString())};iH=new WeakMap;let lD=(e,t)=>{let i=e.getAttribute(t);return i?nc(i):[]},lN=(e,t,i)=>{if(!(null==i?void 0:i.length))return void e.removeAttribute(t);let a=nb(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};aS.customElements.get("media-captions-menu-button")||aS.customElements.define("media-captions-menu-button",class extends lm{constructor(e={}){super({slotTemplate:lx,tooltipContent:"Captions",...e});if(iH.has(this))throw TypeError("Cannot add the same private member more than once");iH instanceof WeakSet?iH.add(this):iH.set(this,void 0),((e,t,i)=>{if(!t.has(e))throw TypeError("Cannot write to private field");return t.set(e,i)})(this,iH,!1)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_SUBTITLES_LIST,i3.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",ao.CLOSED_CAPTIONS()),lR(this)}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_SUBTITLES_SHOWING&&lR(this)}get invokeTargetElement(){var e;return void 0!=this.invokeTarget?super.invokeTargetElement:null==(e=aN(this))?void 0:e.querySelector("media-captions-menu")}get mediaSubtitlesList(){return lD(this,i3.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){lN(this,i3.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return lD(this,i3.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){lN(this,i3.MEDIA_SUBTITLES_SHOWING,e)}});var lP=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},lU=(e,t,i)=>(lP(e,t,"read from private field"),i?i.call(e):t.get(e)),lO=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},lW=(e,t,i)=>(lP(e,t,"access private method"),i);let lH="rates";iB=new WeakMap,i$=new WeakSet,iV=function(){for(let e of(this.defaultSlot.textContent="",this.rates)){let t=oz({type:"radio",text:this.formatMenuItemText(`${e}x`,e),value:e,checked:this.mediaPlaybackRate==e});t.prepend(oX(this,"checked-indicator")),this.defaultSlot.append(t)}},iG=new WeakSet,iF=function(){if(!this.value)return;let e=new aS.CustomEvent(iJ.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},aS.customElements.get("media-playback-rate-menu")||aS.customElements.define("media-playback-rate-menu",class extends o3{constructor(){super(),lO(this,i$),lO(this,iG),lO(this,iB,new nu(this,lH,{defaultValue:r_})),lW(this,i$,iV).call(this)}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PLAYBACK_RATE,lH]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),e===i3.MEDIA_PLAYBACK_RATE&&t!=i?this.value=i:e===lH&&t!=i&&(lU(this,iB).value=i,lW(this,i$,iV).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",lW(this,iG,iF))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",lW(this,iG,iF))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:aN(this).querySelector("media-playback-rate-menu-button")}get rates(){return lU(this,iB)}set rates(e){e?Array.isArray(e)&&(lU(this,iB).value=e.join(" ")):lU(this,iB).value="",lW(this,i$,iV).call(this)}get mediaPlaybackRate(){return aK(this,i3.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){aQ(this,i3.MEDIA_PLAYBACK_RATE,e)}});var lB=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot read from private field");return i?i.call(e):t.get(e)};let l$="rates",lV=[1,1.2,1.5,1.7,2],lG=aM.createElement("template");lG.innerHTML=`
  <style>
    :host {
      min-width: 5ch;
      padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
    }
    
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon"></slot>
`,iq=new WeakMap,aS.customElements.get("media-playback-rate-menu-button")||aS.customElements.define("media-playback-rate-menu-button",class extends lm{constructor(e={}){super({slotTemplate:lG,tooltipContent:ar,...e});var t=new nu(this,l$,{defaultValue:lV});if(iq.has(this))throw TypeError("Cannot add the same private member more than once");iq instanceof WeakSet?iq.add(this):iq.set(this,t),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML="1x"}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_PLAYBACK_RATE,l$]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),e===l$&&(lB(this,iq).value=i),e===i3.MEDIA_PLAYBACK_RATE){let e=i?+i:0/0,t=Number.isNaN(e)?1:e;this.container.innerHTML=`${t}x`,this.setAttribute("aria-label",ao.PLAYBACK_RATE({playbackRate:t}))}}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:aN(this).querySelector("media-playback-rate-menu")}get rates(){return lB(this,iq)}set rates(e){e?Array.isArray(e)&&(lB(this,iq).value=e.join(" ")):lB(this,iq).value=""}get mediaPlaybackRate(){return aK(this,i3.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){aQ(this,i3.MEDIA_PLAYBACK_RATE,e)}});var lF=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},lq=(e,t,i)=>(lF(e,t,"read from private field"),i?i.call(e):t.get(e)),lK=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},lQ=(e,t,i,a)=>(lF(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),lZ=(e,t,i)=>(lF(e,t,"access private method"),i);iK=new WeakMap,iQ=new WeakMap,iZ=new WeakSet,ij=function(){if(lq(this,iQ).mediaRenditionList===JSON.stringify(this.mediaRenditionList)&&lq(this,iQ).mediaHeight===this.mediaHeight)return;lq(this,iQ).mediaRenditionList=JSON.stringify(this.mediaRenditionList),lq(this,iQ).mediaHeight=this.mediaHeight;let e=this.mediaRenditionList.sort((e,t)=>t.height-e.height);for(let t of e)t.selected=t.id===this.mediaRenditionSelected;this.defaultSlot.textContent="";let t=!this.mediaRenditionSelected;for(let i of e){let e=oz({type:"radio",text:this.formatMenuItemText(`${Math.min(i.width,i.height)}p`,i),value:`${i.id}`,checked:i.selected&&!t});e.prepend(oX(this,"checked-indicator")),this.defaultSlot.append(e)}let i=oz({type:"radio",text:this.formatMenuItemText("Auto"),value:"auto",checked:t}),a=this.mediaHeight>0?`Auto (${this.mediaHeight}p)`:"Auto";i.dataset.description=a,i.prepend(oX(this,"checked-indicator")),this.defaultSlot.append(i)},iY=new WeakSet,iz=function(){if(null==this.value)return;let e=new aS.CustomEvent(iJ.MEDIA_RENDITION_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},aS.customElements.get("media-rendition-menu")||aS.customElements.define("media-rendition-menu",class extends o3{constructor(){super(...arguments),lK(this,iZ),lK(this,iY),lK(this,iK,[]),lK(this,iQ,{})}static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_RENDITION_LIST,i3.MEDIA_RENDITION_SELECTED,i3.MEDIA_RENDITION_UNAVAILABLE,i3.MEDIA_HEIGHT]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),e===i3.MEDIA_RENDITION_SELECTED&&t!==i)this.value=null!=i?i:"auto";else if(e===i3.MEDIA_RENDITION_LIST&&t!==i)lQ(this,iK,null==i?void 0:i.split(/\s+/).map(ah)),lZ(this,iZ,ij).call(this);else e===i3.MEDIA_HEIGHT&&t!==i&&lZ(this,iZ,ij).call(this)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",lZ(this,iY,iz))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",lZ(this,iY,iz))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:aN(this).querySelector("media-rendition-menu-button")}get mediaRenditionList(){return lq(this,iK)}set mediaRenditionList(e){lQ(this,iK,e),lZ(this,iZ,ij).call(this)}get mediaRenditionSelected(){return aY(this,i3.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(e){az(this,i3.MEDIA_RENDITION_SELECTED,e)}get mediaHeight(){return aK(this,i3.MEDIA_HEIGHT)}set mediaHeight(e){aQ(this,i3.MEDIA_HEIGHT,e)}});let lj=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M13.5 2.5h2v6h-2v-2h-11v-2h11v-2Zm4 2h4v2h-4v-2Zm-12 4h2v6h-2v-2h-3v-2h3v-2Zm4 2h12v2h-12v-2Zm1 4h2v6h-2v-2h-8v-2h8v-2Zm4 2h7v2h-7v-2Z" />
</svg>`,lY=aM.createElement("template");lY.innerHTML=`
  <style>
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon">${lj}</slot>
`,aS.customElements.get("media-rendition-menu-button")||aS.customElements.define("media-rendition-menu-button",class extends lm{static get observedAttributes(){return[...super.observedAttributes,i3.MEDIA_RENDITION_SELECTED,i3.MEDIA_RENDITION_UNAVAILABLE,i3.MEDIA_HEIGHT]}constructor(){super({slotTemplate:lY,tooltipContent:"Quality"})}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",ao.QUALITY())}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:aN(this).querySelector("media-rendition-menu")}get mediaRenditionSelected(){return aY(this,i3.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(e){az(this,i3.MEDIA_RENDITION_SELECTED,e)}get mediaHeight(){return aK(this,i3.MEDIA_HEIGHT)}set mediaHeight(e){aQ(this,i3.MEDIA_HEIGHT,e)}});let lz=aS.document?.createElement?.("template");lz&&(lz.innerHTML=`
    <!-- Sutro -->
    <style>
      :host {
        --_primary-color: var(--media-primary-color, #fff);
        --_secondary-color: var(--media-secondary-color, transparent);
        --_accent-color: var(--media-accent-color, #fff);
      }

      media-controller {
        --base: 18px;

        font-size: calc(0.75 * var(--base));
        font-family: Roboto, Arial, sans-serif;
        --media-font-family: Roboto, helvetica neue, segoe ui, arial, sans-serif;
        -webkit-font-smoothing: antialiased;

        --media-primary-color: #fff;
        --media-secondary-color: transparent;
        --media-menu-background: rgba(28, 28, 28, 0.6);
        --media-text-color: var(--_primary-color);
        --media-control-hover-background: var(--media-secondary-color);

        --media-range-track-height: calc(0.125 * var(--base));
        --media-range-thumb-height: var(--base);
        --media-range-thumb-width: var(--base);
        --media-range-thumb-border-radius: var(--base);

        --media-control-height: calc(2 * var(--base));
      }

      media-controller[breakpointmd] {
        --base: 20px;
      }

      /* The biggest size controller is tied to going fullscreen
          instead of a player width */
      media-controller[mediaisfullscreen] {
        --base: 24px;
      }

      .media-button {
        --media-control-hover-background: var(--_secondary-color);
        --media-tooltip-background: rgb(28 28 28 / .24);
        --media-text-content-height: 1.2;
        --media-tooltip-padding: .7em 1em;
        --media-tooltip-distance: 8px;
        --media-tooltip-container-margin: 18px;
        position: relative;
        padding: 0;
        opacity: 0.9;
        transition: opacity 0.1s cubic-bezier(0.4, 0, 1, 1);
      }

      .media-button svg {
        fill: none;
        stroke: var(--_primary-color);
        stroke-width: 1;
        stroke-linecap: 'round';
        stroke-linejoin: 'round';
      }

      svg .svg-shadow {
        stroke: #000;
        stroke-opacity: 0.15;
        stroke-width: 2px;
        fill: none;
      }
    </style>

    <media-controller
      breakpoints="md:480"
      defaultsubtitles="{{defaultsubtitles}}"
      defaultduration="{{defaultduration}}"
      gesturesdisabled="{{disabled}}"
      hotkeys="{{hotkeys}}"
      nohotkeys="{{nohotkeys}}"
      defaultstreamtype="on-demand"
    >
      <slot name="media" slot="media"></slot>
      <slot name="poster" slot="poster"></slot>
      <media-error-dialog slot="dialog"></media-error-dialog>

      <!-- Controls Gradient -->
      <style>
        .media-gradient-bottom {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: calc(8 * var(--base));
          pointer-events: none;
        }

        .media-gradient-bottom::before {
          content: '';
          --gradient-steps: hsl(0 0% 0% / 0) 0%, hsl(0 0% 0% / 0.013) 8.1%, hsl(0 0% 0% / 0.049) 15.5%,
            hsl(0 0% 0% / 0.104) 22.5%, hsl(0 0% 0% / 0.175) 29%, hsl(0 0% 0% / 0.259) 35.3%, hsl(0 0% 0% / 0.352) 41.2%,
            hsl(0 0% 0% / 0.45) 47.1%, hsl(0 0% 0% / 0.55) 52.9%, hsl(0 0% 0% / 0.648) 58.8%, hsl(0 0% 0% / 0.741) 64.7%,
            hsl(0 0% 0% / 0.825) 71%, hsl(0 0% 0% / 0.896) 77.5%, hsl(0 0% 0% / 0.951) 84.5%, hsl(0 0% 0% / 0.987) 91.9%,
            hsl(0 0% 0%) 100%;

          position: absolute;
          inset: 0;
          opacity: 0.7;
          background: linear-gradient(to bottom, var(--gradient-steps));
        }
      </style>
      <div class="media-gradient-bottom"></div>

      <!-- Settings Menu -->
      <style>
        media-settings-menu {
          --media-menu-icon-height: 20px;
          --media-menu-item-icon-height: 20px;
          --media-settings-menu-min-width: calc(10 * var(--base));
          --media-menu-transform-in: translateY(0) scale(1);
          --media-menu-transform-out: translateY(20px) rotate(3deg) scale(1);
          padding-block: calc(0.15 * var(--base));
          margin-right: 10px;
          margin-bottom: 17px;
          border-radius: 8px;
          z-index: 2;
          user-select: none;
        }

        media-settings-menu-item,
        [role='menu']::part(menu-item) {
          --media-icon-color: var(--_primary-color);
          margin-inline: calc(0.45 * var(--base));
          height: calc(1.6 * var(--base));
          font-size: calc(0.7 * var(--base));
          font-weight: 400;
          padding: 0;
          padding-left: calc(0.4 * var(--base));
          padding-right: calc(0.1 * var(--base));
          border-radius: 6px;
          text-shadow: none;
        }

        [slot='submenu']::part(back button) {
          font-size: calc(0.7 * var(--base));
        }

        media-settings-menu-item:hover {
          --media-icon-color: #000;
          color: #000;
          background-color: #fff;
        }

        media-settings-menu-item:hover [slot='submenu']::part(menu-item),
        [slot='submenu']::part(back indicator) {
          --media-icon-color: var(--_primary-color);
        }

        media-settings-menu-item:hover [slot='submenu']::part(menu-item):hover {
          --media-icon-color: #000;
          color: #000;
          background-color: #fff;
        }

        media-settings-menu-item[submenusize='0'] {
          display: none;
        }

        /* Also hide if only \`Auto\` is added. */
        .quality-settings[submenusize='1'] {
          display: none;
        }
      </style>
      <media-settings-menu hidden anchor="auto">
        <media-settings-menu-item>
          Playback Speed
          <media-playback-rate-menu slot="submenu" hidden>
            <div slot="title">Playback Speed</div>
          </media-playback-rate-menu>
        </media-settings-menu-item>
        <media-settings-menu-item class="quality-settings">
          Quality
          <media-rendition-menu slot="submenu" hidden>
            <div slot="title">Quality</div>
          </media-rendition-menu>
        </media-settings-menu-item>
        <media-settings-menu-item>
          Subtitles/CC
          <media-captions-menu slot="submenu" hidden>
            <div slot="title">Subtitles/CC</div>
          </media-captions-menu>
        </media-settings-menu-item>
      </media-settings-menu>

      <!-- Control Bar -->
      <style>
        media-control-bar {
          position: absolute;
          height: calc(2 * var(--base));
          line-height: calc(2 * var(--base));
          bottom: var(--base);
          left: var(--base);
          right: var(--base);
        }
      </style>
      <media-control-bar>
        <!-- Play/Pause -->
        <style>
          @keyframes bounce-scale-play {
            0% {
              transform: scale(0.75, 0.75);
            }
            50% {
              transform: scale(115%, 115%);
            }
            100% {
              transform: scale(1, 1);
            }
          }

          .media-button {
            border-radius: 25%;
            backdrop-filter: blur(10px) invert(15%) brightness(80%) opacity(0);
            -webkit-backdrop-filter: blur(10px) invert(15%) brightness(80%) opacity(0);
            transition: backdrop-filter 0.3s, -webkit-backdrop-filter 0.3s, box-shadow 0.3s;
          }

          .media-button:hover {
            /* background-color: rgba(0, 0, 0, 0.05); */
            box-shadow: rgba(0, 0, 0, 0.3) 0px 0px 5px;
            /* hue-rotate(120deg) */
            backdrop-filter: blur(10px) invert(15%) brightness(80%) opacity(1);
            -webkit-backdrop-filter: blur(10px) invert(15%) brightness(80%) opacity(1);
            transition: backdrop-filter 0.3s, -webkit-backdrop-filter 0.3s;
          }

          media-play-button #icon-play {
            opacity: 0;
            transform-box: view-box;
            transform-origin: center center;
            transform: scale(0.5, 0.5);
            transition: all 0.5s;
          }

          media-play-button[mediapaused] #icon-play {
            opacity: 1;
            transform: scale(1, 1);
            animation: 0.35s bounce-scale-play ease-in-out;
          }

          @keyframes bounce-pause-left {
            0% {
              font-size: 10px;
            }
            50% {
              font-size: 3px;
            }
            100% {
              font-size: 4px;
            }
          }

          @keyframes bounce-pause-right {
            0% {
              font-size: 10px;
              transform: translateX(-8px);
            }
            50% {
              font-size: 3px;
              transform: translateX(1px);
            }
            100% {
              font-size: 4px;
              transform: translateX(0);
            }
          }

          media-play-button #pause-left,
          media-play-button #pause-right {
            /* Using font-size to animate height because using scale was resulting in unexpected positioning */
            font-size: 4px;
            opacity: 1;
            transform: translateX(0);
            transform-box: view-box;
          }

          media-play-button:not([mediapaused]) #pause-left {
            animation: 0.3s bounce-pause-left ease-out;
          }

          media-play-button:not([mediapaused]) #pause-right {
            animation: 0.3s bounce-pause-right ease-out;
          }

          media-play-button[mediapaused] #pause-left,
          media-play-button[mediapaused] #pause-right {
            opacity: 0;
            font-size: 10px;
          }

          media-play-button[mediapaused] #pause-right {
            transform-origin: right center;
            transform: translateX(-8px);
          }
        </style>
        <media-play-button mediapaused class="media-button">
          <svg slot="icon" viewBox="0 0 32 32">
            <!-- <use class="svg-shadow" xlink:href="#icon-play"></use> -->
            <g>
              <path
                id="icon-play"
                d="M20.7131 14.6976C21.7208 15.2735 21.7208 16.7265 20.7131 17.3024L12.7442 21.856C11.7442 22.4274 10.5 21.7054 10.5 20.5536L10.5 11.4464C10.5 10.2946 11.7442 9.57257 12.7442 10.144L20.7131 14.6976Z"
              />
            </g>
            <!-- <use class="svg-shadow" xlink:href="#icon-pause"></use> -->
            <g id="icon-pause">
              <rect id="pause-left" x="10.5" width="1em" y="10.5" height="11" rx="0.5" />
              <rect id="pause-right" x="17.5" width="1em" y="10.5" height="11" rx="0.5" />
            </g>
          </svg>
        </media-play-button>

        <!-- Volume/Mute -->
        <style>
          media-mute-button {
            position: relative;
          }

          media-mute-button .muted-path {
            transition: clip-path 0.2s ease-out;
          }

          media-mute-button #muted-path-2 {
            transition-delay: 0.2s;
          }

          media-mute-button .muted-path {
            clip-path: inset(0);
          }

          media-mute-button:not([mediavolumelevel='off']) #muted-path-1 {
            clip-path: inset(0 0 100% 0);
          }

          media-mute-button:not([mediavolumelevel='off']) #muted-path-2 {
            clip-path: inset(0 0 100% 0);
          }

          media-mute-button .muted-path {
            opacity: 0;
          }

          media-mute-button[mediavolumelevel='off'] .muted-path {
            opacity: 1;
          }

          media-mute-button .vol-path {
            opacity: 1;
            transition: opacity 0.4s;
          }

          media-mute-button[mediavolumelevel='off'] .vol-path {
            opacity: 0;
          }

          media-mute-button[mediavolumelevel='low'] #vol-high-path,
          media-mute-button[mediavolumelevel='medium'] #vol-high-path {
            opacity: 0;
          }

          media-volume-range {
            --media-range-track-background: rgba(255, 255, 255, 0.2);
            --media-range-thumb-opacity: 0;
          }

          @keyframes volume-in {
            0% {
              visibility: hidden;
              opacity: 0;
              transform: translateY(50%) rotate(1deg);
            }
            50% {
              visibility: visible;
              opacity: 1;
              transform: rotate(-2deg);
            }
            100% {
              visibility: visible;
              opacity: 1;
              transform: translateY(0) rotate(0deg);
            }
          }

          @keyframes volume-out {
            0% {
              visibility: visible;
              opacity: 1;
              transform: translateY(0) rotate(0deg);
            }
            50% {
              opacity: 1;
              transform: rotate(0deg);
            }
            100% {
              visibility: hidden;
              opacity: 0;
              transform: translateY(50%) rotate(1deg);
            }
          }

          .media-volume-range-wrapper {
            opacity: 0;
            visibility: hidden;

            position: absolute;
            top: -100%;
            left: calc(2 * var(--base));

            width: calc(10 * var(--base));
            height: calc(2.5 * var(--base));
            transform-origin: center left;
          }

          media-volume-range {
            /*
              Hide range and animation until mediavolume attribute is set.
              \`visibility\` didn't work, hovering over media-volume-range-wrapper
              caused it to show. Should require mute-button:hover.
            */
            opacity: 0;
            transition: opacity 0s 1s;

            width: calc(10 * var(--base));
            height: var(--base);
            padding: 0;
            border-radius: calc(0.25 * var(--base));
            overflow: hidden;
            background: rgba(0, 0, 0, 0.2);

            --media-range-bar-color: var(--media-accent-color);

            --media-range-padding-left: 0;
            --media-range-padding-right: 0;

            --media-range-track-width: calc(10 * var(--base));
            --media-range-track-height: var(--base);
            --media-range-track-border-radius: calc(0.25 * var(--base));
            --media-range-track-backdrop-filter: blur(10px) brightness(80%);

            /* This makes zero volume still show some of the bar.
               I can't make the bar have curved corners otherwise though. */
            --media-range-thumb-width: var(--base);
            --media-range-thumb-border-radius: calc(0.25 * var(--base));

            /* The Sutro design has a gradient like this, but not sure I like it */
            /* --media-range-thumb-box-shadow: 10px 0px 20px rgba(255, 255, 255, 0.5); */
          }

          media-volume-range[mediavolume] {
            opacity: 1;
          }

          [keyboardcontrol] media-volume-range:focus {
            /* TODO: This appears to be creating a think outline */
            outline: 1px solid rgba(27, 127, 204, 0.9);
          }

          media-mute-button:hover + .media-volume-range-wrapper,
          media-mute-button:focus + .media-volume-range-wrapper,
          media-mute-button:focus-within + .media-volume-range-wrapper,
          .media-volume-range-wrapper:hover,
          .media-volume-range-wrapper:focus,
          .media-volume-range-wrapper:focus-within {
            animation: 0.3s volume-in forwards ease-out;
          }

          .media-volume-range-wrapper:not(:hover, :focus-within) {
            animation: 0.3s volume-out ease-out;
          }

          /* When keyboard navigating the volume range and wrapper need to always be visible
            otherwise focus state can't land on it. This is ok when keyboard navigating because
            the hovering issues aren't a concern, unless you happen to be keyboard AND mouse navigating.
          */
          [keyboardcontrol] .media-volume-range-wrapper,
          [keyboardcontrol] .media-volume-range-wrapper:focus-within,
          [keyboardcontrol] .media-volume-range-wrapper:focus-within media-volume-range {
            visibility: visible;
          }
        </style>
        <media-mute-button class="media-button" notooltip>
          <use class="svg-shadow" xlink:href="#vol-paths"></use>
          <svg slot="icon" viewBox="0 0 32 32">
            <g id="vol-paths">
              <path
                id="speaker-path"
                d="M16.5 20.486v-8.972c0-1.537-2.037-2.08-2.802-.745l-1.026 1.79a2.5 2.5 0 0 1-.8.85l-1.194.78A1.5 1.5 0 0 0 10 15.446v1.11c0 .506.255.978.678 1.255l1.194.782a2.5 2.5 0 0 1 .8.849l1.026 1.79c.765 1.334 2.802.792 2.802-.745Z"
              />
              <path
                id="vol-low-path"
                class="vol-path"
                d="M18.5 18C19.6046 18 20.5 17.1046 20.5 16C20.5 14.8954 19.6046 14 18.5 14"
              />
              <path
                id="vol-high-path"
                class="vol-path"
                d="M18 21C20.7614 21 23 18.7614 23 16C23 13.2386 20.7614 11 18 11"
              />
              <path id="muted-path-1" class="muted-path" d="M23 18L19 14" />
              <path id="muted-path-2" class="muted-path" d="M23 14L19 18" />
            </g>
          </svg>
        </media-mute-button>
        <div class="media-volume-range-wrapper">
          <media-volume-range></media-volume-range>
        </div>

        <!-- Time Display -->
        <style>
          media-time-display {
            position: relative;
            padding: calc(0.5 * var(--base));
            font-size: calc(0.7 * var(--base));
            border-radius: calc(0.5 * var(--base));
          }

          media-controller[breakpointmd] media-time-display:not([showduration]) {
            display: none;
          }

          media-controller:not([breakpointmd]) media-time-display[showduration] {
            display: none;
          }
        </style>
        <media-time-display></media-time-display>
        <media-time-display showduration></media-time-display>

        <!-- Time Range / Progress Bar -->
        <style>
          media-time-range {
            height: calc(2 * var(--base));
            border-radius: calc(0.25 * var(--base));

            --media-range-track-backdrop-filter: invert(10%) blur(5px) brightness(110%);
            --media-range-track-background: rgba(255, 255, 255, 0.2);
            --media-range-track-pointer-background: rgba(255, 255, 255, 0.5);
            --media-range-track-border-radius: calc(0.25 * var(--base));

            --media-time-range-buffered-color: rgba(255, 255, 255, 0.4);
            --media-range-bar-color: var(--media-accent-color);

            --media-range-thumb-background: var(--media-accent-color);
            --media-range-thumb-transition: opacity 0.1s linear;
            --media-range-thumb-opacity: 0;

            --media-preview-thumbnail-border: calc(0.125 * var(--base)) solid #fff;
            --media-preview-thumbnail-border-radius: calc(0.5 * var(--base));
            --media-preview-thumbnail-min-width: calc(8 * var(--base));
            --media-preview-thumbnail-max-width: calc(10 * var(--base));
            --media-preview-thumbnail-min-height: calc(5 * var(--base));
            --media-preview-thumbnail-max-height: calc(7 * var(--base));
            --media-preview-box-margin: 0 0 -10px;
          }
          media-time-range:hover {
            --media-range-thumb-opacity: 1;
            --media-range-track-height: calc(0.25 * var(--base));
          }

          media-preview-thumbnail {
            margin-bottom: 5px;
          }

          media-preview-chapter-display {
            font-size: calc(0.6 * var(--base));
            padding-block: 0;
          }

          media-preview-time-display {
            font-size: calc(0.65 * var(--base));
            padding-top: 0;
          }
        </style>
        <media-time-range>
          <media-preview-thumbnail slot="preview"></media-preview-thumbnail>
          <media-preview-chapter-display slot="preview"></media-preview-chapter-display>
          <media-preview-time-display slot="preview"></media-preview-time-display>
        </media-time-range>

        <!-- Subtitles/CC Button -->
        <style>
          media-captions-button {
            position: relative;
          }

          media-controller:not([breakpointmd]) media-captions-button {
            display: none;
          }

          media-captions-button svg :is(path, rect) {
            stroke: none;
            fill: var(--_primary-color);
          }

          /* Disble the captions button when no subtitles are available */
          media-captions-button:not([mediasubtitleslist]) svg {
            opacity: 0.3;
          }

          media-captions-button #cc-underline {
            opacity: 1;
          }

          media-captions-button[mediasubtitleslist][aria-checked='true'] #cc-underline {
            opacity: 1;
          }

          media-captions-button #cc-underline {
            transition: clip-path 0.15s ease-out;
          }

          media-captions-button #cc-underline {
            clip-path: inset(0 100% 0 0);
          }

          media-captions-button[aria-checked='true'] #cc-underline {
            clip-path: inset(0 0 0 0);
          }
        </style>
        <media-captions-button class="media-button">
          <svg slot="icon" viewBox="0 0 32 32">
            <use class="svg-shadow" xlink:href="#cc-icon"></use>
            <g id="cc-icon">
              <path
                class="cc-c"
                d="M15.6634 14.3574H14.5636C14.4985 14.0523 14.3847 13.7842 14.2221 13.5532C14.0624 13.3222 13.8673 13.1283 13.6367 12.9715C13.409 12.8118 13.1562 12.692 12.8783 12.6122C12.6004 12.5323 12.3107 12.4924 12.0091 12.4924C11.4592 12.4924 10.961 12.6264 10.5146 12.8945C10.0711 13.1625 9.71776 13.5575 9.45463 14.0794C9.19445 14.6012 9.06436 15.2414 9.06436 16C9.06436 16.7586 9.19445 17.3988 9.45463 17.9206C9.71776 18.4425 10.0711 18.8375 10.5146 19.1055C10.961 19.3736 11.4592 19.5076 12.0091 19.5076C12.3107 19.5076 12.6004 19.4677 12.8783 19.3878C13.1562 19.308 13.409 19.1896 13.6367 19.0328C13.8673 18.8731 14.0624 18.6778 14.2221 18.4468C14.3847 18.2129 14.4985 17.9449 14.5636 17.6426H15.6634C15.5806 18.0903 15.4298 18.491 15.2111 18.8446C14.9923 19.1982 14.7203 19.499 14.3951 19.7471C14.0698 19.9924 13.7047 20.1792 13.2996 20.3075C12.8976 20.4358 12.4674 20.5 12.0091 20.5C11.2345 20.5 10.5456 20.3175 9.94246 19.9525C9.33932 19.5875 8.8648 19.0684 8.51888 18.3954C8.17296 17.7224 8 16.924 8 16C8 15.076 8.17296 14.2776 8.51888 13.6046C8.8648 12.9316 9.33932 12.4125 9.94246 12.0475C10.5456 11.6825 11.2345 11.5 12.0091 11.5C12.4674 11.5 12.8976 11.5642 13.2996 11.6925C13.7047 11.8208 14.0698 12.009 14.3951 12.2571C14.7203 12.5024 14.9923 12.8018 15.2111 13.1554C15.4298 13.5062 15.5806 13.9068 15.6634 14.3574Z"
              />
              <path
                class="cc-c"
                d="M24 14.3574H22.9002C22.8351 14.0523 22.7213 13.7842 22.5587 13.5532C22.399 13.3222 22.2039 13.1283 21.9733 12.9715C21.7456 12.8118 21.4928 12.692 21.2149 12.6122C20.937 12.5323 20.6473 12.4924 20.3457 12.4924C19.7958 12.4924 19.2976 12.6264 18.8511 12.8945C18.4077 13.1625 18.0543 13.5575 17.7912 14.0794C17.531 14.6012 17.4009 15.2414 17.4009 16C17.4009 16.7586 17.531 17.3988 17.7912 17.9206C18.0543 18.4425 18.4077 18.8375 18.8511 19.1055C19.2976 19.3736 19.7958 19.5076 20.3457 19.5076C20.6473 19.5076 20.937 19.4677 21.2149 19.3878C21.4928 19.308 21.7456 19.1896 21.9733 19.0328C22.2039 18.8731 22.399 18.6778 22.5587 18.4468C22.7213 18.2129 22.8351 17.9449 22.9002 17.6426H24C23.9172 18.0903 23.7664 18.491 23.5476 18.8446C23.3289 19.1982 23.0569 19.499 22.7316 19.7471C22.4064 19.9924 22.0413 20.1792 21.6362 20.3075C21.2341 20.4358 20.804 20.5 20.3457 20.5C19.5711 20.5 18.8822 20.3175 18.279 19.9525C17.6759 19.5875 17.2014 19.0684 16.8555 18.3954C16.5095 17.7224 16.3366 16.924 16.3366 16C16.3366 15.076 16.5095 14.2776 16.8555 13.6046C17.2014 12.9316 17.6759 12.4125 18.279 12.0475C18.8822 11.6825 19.5711 11.5 20.3457 11.5C20.804 11.5 21.2341 11.5642 21.6362 11.6925C22.0413 11.8208 22.4064 12.009 22.7316 12.2571C23.0569 12.5024 23.3289 12.8018 23.5476 13.1554C23.7664 13.5062 23.9172 13.9068 24 14.3574Z"
              />
              <rect id="cc-underline" x="8" y="23" width="16" height="1" rx="0.5" />
            </g>
          </svg>
        </media-captions-button>

        <!-- Settings Menu Button -->
        <style>
          media-settings-menu-button svg {
            transition: transform 0.1s cubic-bezier(0.4, 0, 1, 1);
            transform: rotateZ(0deg);
          }
          media-settings-menu-button[aria-expanded='true'] svg {
            transform: rotateZ(30deg);
          }
        </style>
        <media-settings-menu-button class="media-button">
          <svg slot="icon" viewBox="0 0 32 32">
            <use class="svg-shadow" xlink:href="#settings-icon"></use>
            <g id="settings-icon">
              <path
                d="M16 18C17.1046 18 18 17.1046 18 16C18 14.8954 17.1046 14 16 14C14.8954 14 14 14.8954 14 16C14 17.1046 14.8954 18 16 18Z"
              />
              <path
                d="M21.0176 13.0362L20.9715 12.9531C20.8445 12.7239 20.7797 12.4629 20.784 12.1982L20.8049 10.8997C20.8092 10.6343 20.675 10.3874 20.4545 10.2549L18.5385 9.10362C18.3186 8.97143 18.0472 8.9738 17.8293 9.10981L16.7658 9.77382C16.5485 9.90953 16.2999 9.98121 16.0465 9.98121H15.9543C15.7004 9.98121 15.4513 9.90922 15.2336 9.77295L14.1652 9.10413C13.9467 8.96728 13.674 8.96518 13.4535 9.09864L11.5436 10.2545C11.3242 10.3873 11.1908 10.6336 11.1951 10.8981L11.216 12.1982C11.2203 12.4629 11.1555 12.7239 11.0285 12.9531L10.9831 13.0351C10.856 13.2645 10.6715 13.4535 10.4493 13.5819L9.36075 14.2109C9.13763 14.3398 8.99942 14.5851 9 14.8511L9.00501 17.152C9.00559 17.4163 9.1432 17.6597 9.36476 17.7883L10.4481 18.4167C10.671 18.546 10.8559 18.7364 10.9826 18.9673L11.0313 19.0559C11.1565 19.284 11.2203 19.5431 11.2161 19.8059L11.1951 21.1003C11.1908 21.3657 11.325 21.6126 11.5456 21.7452L13.4615 22.8964C13.6814 23.0286 13.9528 23.0262 14.1707 22.8902L15.2342 22.2262C15.4515 22.0905 15.7001 22.0188 15.9535 22.0188H16.0457C16.2996 22.0188 16.5487 22.0908 16.7664 22.227L17.8348 22.8959C18.0534 23.0327 18.326 23.0348 18.5465 22.9014L20.4564 21.7455C20.6758 21.6127 20.8092 21.3664 20.8049 21.1019L20.784 19.8018C20.7797 19.5371 20.8445 19.2761 20.9715 19.0469L21.0169 18.9649C21.144 18.7355 21.3285 18.5465 21.5507 18.4181L22.6393 17.7891C22.8624 17.6602 23.0006 17.4149 23 17.1489L22.995 14.848C22.9944 14.5837 22.8568 14.3403 22.6352 14.2117L21.5493 13.5818C21.328 13.4534 21.1442 13.2649 21.0176 13.0362Z"
              />
            </g>
          </svg>
        </media-settings-menu-button>

        <!-- PIP/Mini Player Button -->
        <style>
          media-controller:not([breakpointmd]) media-pip-button {
            display: none;
          }
        </style>
        <media-pip-button class="media-button">
          <svg slot="icon" viewBox="0 0 32 32">
            <use class="svg-shadow" xlink:href="#pip-icon"></use>
            <g id="pip-icon">
              <path
                d="M12 22H9.77778C9.34822 22 9 21.6162 9 21.1429V10.8571C9 10.3838 9.34822 10 9.77778 10L22.2222 10C22.6518 10 23 10.3838 23 10.8571V12.5714"
              />
              <path
                d="M15 21.5714V16.4286C15 16.1919 15.199 16 15.4444 16H22.5556C22.801 16 23 16.1919 23 16.4286V17V21.5714C23 21.8081 22.801 22 22.5556 22H20.3333H17.6667H15.4444C15.199 22 15 21.8081 15 21.5714Z"
              />
            </g>
          </svg>
        </media-pip-button>

        <!-- Airplay Button -->
        <media-airplay-button class="media-button">
          <svg viewBox="0 0 32 32" aria-hidden="true" slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.5 20h1.722c.43 0 .778-.32.778-.714v-8.572c0-.394-.348-.714-.778-.714H9.778c-.43 0-.778.32-.778.714v1.429"/>
            <path stroke-linecap="round" stroke-linejoin="round" d="M11.5 20H9.778c-.43 0-.778-.32-.778-.714v-8.572c0-.394.348-.714.778-.714h12.444c.43 0 .778.32.778.714v1.429"/>
            <path stroke-linejoin="round" d="m16 19 3.464 3.75h-6.928L16 19Z"/>
          </svg>
        </media-airplay-button>

        <!-- Cast Button -->
        <media-cast-button class="media-button">
          <svg slot="icon" viewBox="0 0 32 32">
            <use class="svg-shadow" xlink:href="#cast-icon"></use>
            <g id="cast-icon">
              <path
                d="M18.5 21.833h4.167c.46 0 .833-.373.833-.833V11a.833.833 0 0 0-.833-.833H9.333A.833.833 0 0 0 8.5 11v1.111m0 8.056c.92 0 1.667.746 1.667 1.666M8.5 17.667a4.167 4.167 0 0 1 4.167 4.166"
              />
              <path d="M8.5 15.167a6.667 6.667 0 0 1 6.667 6.666" />
            </g>
          </svg>
        </media-cast-button>

        <!-- Fullscreen Button -->
        <style>
          /* Having trouble getting @property to work in the shadow dom
             to clean this up. Like https://codepen.io/luwes/pen/oNRyZyx */

          media-fullscreen-button .fs-arrow {
            translate: 0% 0%;
          }
          media-fullscreen-button:hover .fs-arrow {
            animation: 0.35s up-left-bounce cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          media-fullscreen-button:hover #fs-enter-top,
          media-fullscreen-button:hover #fs-exit-bottom {
            animation-name: up-right-bounce;
          }

          media-fullscreen-button:hover #fs-enter-bottom,
          media-fullscreen-button:hover #fs-exit-top {
            animation-name: down-left-bounce;
          }

          @keyframes up-left-bounce {
            0% {
              translate: 0 0;
            }
            50% {
              translate: -4% -4%;
            }
          }
          @keyframes up-right-bounce {
            0% {
              translate: 0 0;
            }
            50% {
              translate: 4% -4%;
            }
          }
          @keyframes down-left-bounce {
            0% {
              translate: 0 0;
            }
            50% {
              translate: -4% 4%;
            }
          }
          @keyframes down-right-bounce {
            0% {
              translate: 0 0;
            }
            50% {
              translate: 4% 4%;
            }
          }
        </style>
        <media-fullscreen-button class="media-button">
          <svg slot="enter" viewBox="0 0 32 32">
            <use class="svg-shadow" xlink:href="#fs-enter-paths"></use>
            <g id="fs-enter-paths">
              <g id="fs-enter-top" class="fs-arrow">
                <path d="M18 10H22V14" />
                <path d="M22 10L18 14" />
              </g>
              <g id="fs-enter-bottom" class="fs-arrow">
                <path d="M14 22L10 22V18" />
                <path d="M10 22L14 18" />
              </g>
            </g>
          </svg>
          <svg slot="exit" viewBox="0 0 32 32">
            <use class="svg-shadow" xlink:href="#fs-exit-paths"></use>
            <g id="fs-exit-paths">
              <g id="fs-exit-top" class="fs-arrow">
                <path d="M22 14H18V10" />
                <path d="M22 10L18 14" />
              </g>
              <g id="fs-exit-bottom" class="fs-arrow">
                <path d="M10 18L14 18V22" />
                <path d="M14 18L10 22" />
              </g>
            </g>
          </svg>
        </media-fullscreen-button>
      </media-control-bar>
    </media-controller>

  `);class lX extends o${static template=lz}aS.customElements&&!aS.customElements.get("media-theme-sutro")&&aS.customElements.define("media-theme-sutro",lX);var lJ=new Set(["style","children","ref","key","suppressContentEditableWarning","suppressHydrationWarning","dangerouslySetInnerHTML"]),l0={className:"class",htmlFor:"for"};function l1(e,t,i){e[t]=i,null==i&&t in(globalThis.HTMLElement?.prototype??{})&&e.removeAttribute(t)}var l2=function({react:e,tagName:t,elementClass:i,events:a,displayName:n,toAttributeName:s=function(e){return e.toLowerCase()},toAttributeValue:r=function(e){return"boolean"==typeof e?e?"":void 0:"function"==typeof e?void 0:"object"!=typeof e||null===e?e:void 0}}){let o=Number.parseInt(e.version)>=19,l=e.forwardRef((n,l)=>{let d=e.useRef(null),h=e.useRef(new Map),u={},m={},c={},p={};for(let[e,t]of Object.entries(n)){if(lJ.has(e)){c[e]=t;continue}let a=s(l0[e]??e);if(e in i.prototype&&!(e in(globalThis.HTMLElement?.prototype??{}))&&!i.observedAttributes?.some(e=>e===a)){p[e]=t;continue}if(e.startsWith("on")){u[e]=t;continue}let n=r(t);a&&null!=n&&(m[a]=String(n),o||(c[a]=n)),a&&o&&(c[a]=t)}if("u">typeof window){for(let t in u){let i=u[t],n=t.endsWith("Capture"),s=(a?.[t]??t.slice(2).toLowerCase()).slice(0,n?-7:void 0);e.useLayoutEffect(()=>{let e=d?.current;if(e&&"function"==typeof i)return e.addEventListener(s,i,n),()=>{e.removeEventListener(s,i,n)}},[d?.current,i])}e.useLayoutEffect(()=>{if(null===d.current)return;let e=new Map;for(let t in p)l1(d.current,t,p[t]),h.current.delete(t),e.set(t,p[t]);for(let[e,t]of h.current)l1(d.current,e,void 0);h.current=e})}if("u"<typeof window&&i?.getTemplateHTML&&i?.shadowRootOptions){let{mode:t,delegatesFocus:a}=i.shadowRootOptions;c.children=[e.createElement("template",{shadowrootmode:t,shadowrootdelegatesfocus:a,dangerouslySetInnerHTML:{__html:i.getTemplateHTML(m)}}),c.children]}return e.createElement(t,{...c,ref:e.useCallback(e=>{d.current=e,"function"==typeof l?l(e):null!==l&&(l.current=e)},[l])})});return l.displayName=n??i.name,l}({react:iX.default,tagName:"media-theme-sutro",elementClass:lX});e.s(["f",0,l2],56486)}]);