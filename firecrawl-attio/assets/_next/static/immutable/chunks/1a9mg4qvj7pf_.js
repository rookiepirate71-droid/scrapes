;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="4c947eeb-c11d-d055-ed04-4bb49e6b432d")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,637142,e=>{"use strict";let t,a;var i,r,s,n,o,l,d,u,h,c,m,p,v,E,g,b,y,f,w,M,A,_,k,I,T,C,L,S,R,D,x,P,N,O,U,H,V,W,B,$,j,K,F,G,q,Q,Z,z,Y,X,J,ee,et,ea,ei,er,es,en,eo,el,ed,eu,eh,ec,em,ep,ev,eE,eg,eb,ey,ef,ew,eM,eA,e_,ek,eI,eT,eC,eL,eS,eR,eD,ex,eP,eN,eO,eU,eH,eV,eW,eB,e$,ej,eK,eF,eG,eq,eQ,eZ,ez,eY,eX,eJ,e1,e0,e2,e3,e7,e4,e5,e6,e8,e9,te,tt,ta,ti,tr,ts,tn,to,tl,td,tu,th,tc,tm,tp,tv,tE,tg,tb,ty,tf,tw,tM,tA,t_,tk,tI,tT,tC,tL,tS,tR,tD,tx,tP,tN,tO=e.i(944775),tU=e.i(435609);try{var tH="u">typeof window?window:e.g;tH._sentryModuleMetadata=tH._sentryModuleMetadata||{},tH._sentryModuleMetadata[(new tH.Error).stack]=Object.assign({},tH._sentryModuleMetadata[(new tH.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let tV=new Set(["style","children","ref","key","suppressContentEditableWarning","suppressHydrationWarning","dangerouslySetInnerHTML"]),tW={className:"class",htmlFor:"for"};function tB(e){return e.toLowerCase()}function t$(e){return"boolean"==typeof e?e?"":void 0:"function"==typeof e?void 0:"object"!=typeof e||null===e?e:void 0}function tj({react:e,tagName:t,elementClass:a,events:i,displayName:r,defaultProps:s,toAttributeName:n=tB,toAttributeValue:o=t$}){let l=Number.parseInt(e.version)>=19,d=e.forwardRef((r,d)=>{let u=e.useRef(null),h=e.useRef(new Map),c={},m={},p={},v={};for(let[e,t]of Object.entries(r)){if(tV.has(e)){p[e]=t;continue}let i=n(tW[e]??e);if(a.prototype&&e in a.prototype&&!(e in(globalThis.HTMLElement?.prototype??{}))&&!a.observedAttributes?.some(e=>e===i)){v[e]=t;continue}if(e.startsWith("on")){c[e]=t;continue}let r=o(t);i&&null!=r&&(m[i]=String(r),l||(p[i]=r)),i&&l&&(r!==t$(t)?p[i]=r:p[i]=t)}if("u">typeof window){for(let t in c){let a=c[t],r=t.endsWith("Capture"),s=(i?.[t]??t.slice(2).toLowerCase()).slice(0,r?-7:void 0);e.useLayoutEffect(()=>{let e=u?.current;if(e&&"function"==typeof a)return e.addEventListener(s,a,r),()=>{e.removeEventListener(s,a,r)}},[u?.current,a])}e.useLayoutEffect(()=>{if(null===u.current)return;let e=new Map;for(let t in v)tK(u.current,t,v[t]),h.current.delete(t),e.set(t,v[t]);for(let[e,t]of h.current)tK(u.current,e,void 0);h.current=e})}if("u"<typeof window&&a?.getTemplateHTML&&a?.shadowRootOptions){let{mode:t,delegatesFocus:i}=a.shadowRootOptions;p.children=[e.createElement("template",{shadowrootmode:t,shadowrootdelegatesfocus:i,dangerouslySetInnerHTML:{__html:a.getTemplateHTML(m,r)},key:"ce-la-react-ssr-template-shadow-root"}),p.children]}return e.createElement(t,{...s,...p,ref:e.useCallback(e=>{u.current=e,"function"==typeof d?d(e):null!==d&&(d.current=e)},[d])},p.children)});return d.displayName=r??a.name,d}function tK(e,t,a){e[t]=a,null==a&&t in(globalThis.HTMLElement?.prototype??{})&&e.removeAttribute(t)}try{var tF="u">typeof window?window:e.g;tF._sentryModuleMetadata=tF._sentryModuleMetadata||{},tF._sentryModuleMetadata[(new tF.Error).stack]=Object.assign({},tF._sentryModuleMetadata[(new tF.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let tG={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},tq={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},tQ={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},tZ=Object.entries(tQ),tz=tZ.reduce((e,[t,a])=>(e[t]=a.toLowerCase(),e),{}),tY=tZ.reduce((e,[t,a])=>(e[t]=a.toLowerCase(),e),{USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"}),tX=Object.entries(tY).reduce((e,[t,a])=>{let i=tz[t];return i&&(e[a]=i),e},{userinactivechange:"userinactive"}),tJ=Object.entries(tz).reduce((e,[t,a])=>{let i=tY[t];return i&&(e[a]=i),e},{userinactive:"userinactivechange"}),t1={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},t0={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"},t2={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},t3={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},t7={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},t4={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};e.s(["AttributeToStateChangeEventMap",0,tJ,"AvailabilityStates",0,t3,"MediaStateChangeEvents",0,tY,"MediaStateReceiverAttributes",0,tq,"MediaUIAttributes",0,tz,"MediaUIEvents",0,tG,"MediaUIProps",0,tQ,"PointerTypes",0,t2,"ReadyStates",0,{HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},"StateChangeEventToAttributeMap",0,tX,"StreamTypes",0,t7,"TextTrackKinds",0,t1,"TextTrackModes",0,t0,"VolumeLevels",0,{HIGH:"high",MEDIUM:"medium",LOW:"low",OFF:"off"},"WebkitPresentationModes",0,t4],270573),e.i(270573);try{var t5="u">typeof window?window:e.g;t5._sentryModuleMetadata=t5._sentryModuleMetadata||{},t5._sentryModuleMetadata[(new t5.Error).stack]=Object.assign({},t5._sentryModuleMetadata[(new t5.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}function t6(e){if(e){let{id:t,width:a,height:i}=e;return[t,a,i].filter(e=>null!=e).join(":")}}function t8(e){if(e){let{id:t,kind:a,language:i,label:r}=e;return[t,a,i,r].filter(e=>null!=e).join(":")}}function t9(e){return"number"==typeof e&&!Number.isNaN(e)&&Number.isFinite(e)}let ae=e=>new Promise(t=>setTimeout(t,e));try{var at="u">typeof window?window:e.g;at._sentryModuleMetadata=at._sentryModuleMetadata||{},at._sentryModuleMetadata[(new at.Error).stack]=Object.assign({},at._sentryModuleMetadata[(new at.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}try{var aa="u">typeof window?window:e.g;aa._sentryModuleMetadata=aa._sentryModuleMetadata||{},aa._sentryModuleMetadata[(new aa.Error).stack]=Object.assign({},aa._sentryModuleMetadata[(new aa.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let ai={en:{"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."}},ar=(null==(i=globalThis.navigator)?void 0:i.language)||"en",as=(e,t={})=>(e=>{var t,a,i;let[r]=ar.split("-");return(null==(t=ai[ar])?void 0:t[e])||(null==(a=ai[r])?void 0:a[e])||(null==(i=ai.en)?void 0:i[e])||e})(e).replace(/\{(\w+)\}/g,(e,a)=>a in t?String(t[a]):`{${a}}`);try{var an="u">typeof window?window:e.g;an._sentryModuleMetadata=an._sentryModuleMetadata||{},an._sentryModuleMetadata[(new an.Error).stack]=Object.assign({},an._sentryModuleMetadata[(new an.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let ao=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],al=e=>{if(!t9(e))return"";let t=Math.abs(e),a=t!==e,i=new Date(0,0,0,0,0,t,0),r=[i.getHours(),i.getMinutes(),i.getSeconds()].map((e,t)=>{let a;return e&&(a=1===e?as(ao[t].singular):as(ao[t].plural),`${e} ${a}`)}).filter(e=>e).join(", ");return a?as("{time} remaining",{time:r}):r};function ad(e,t){let a=!1;e<0&&(a=!0,e=0-e);let i=Math.floor((e=e<0?0:e)%60),r=Math.floor(e/60%60),s=Math.floor(e/3600),n=Math.floor(t/60%60),o=Math.floor(t/3600);return(isNaN(e)||1/0===e)&&(s=r=i="0"),r=(((s=s>0||o>0?s+":":"")||n>=10)&&r<10?"0"+r:r)+":",(a?"-":"")+s+r+(i=i<10?"0"+i:i)}let au=Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});e.s(["emptyTimeRanges",0,au,"formatAsTimePhrase",0,al,"formatTime",0,ad,"serializeTimeRanges",0,function(e=au){return Array.from(e).map((t,a)=>[Number(e.start(a).toFixed(3)),Number(e.end(a).toFixed(3))].join(":")).join(" ")}],550760),e.i(550760);try{var ah="u">typeof window?window:e.g;ah._sentryModuleMetadata=ah._sentryModuleMetadata||{},ah._sentryModuleMetadata[(new ah.Error).stack]=Object.assign({},ah._sentryModuleMetadata[(new ah.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}class ac{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class am extends ac{}class ap extends am{constructor(){super(...arguments),this.role=null}}let av={createElement:function(){return new aE.HTMLElement},createElementNS:function(){return new aE.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent:e=>!1},aE={ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},document:av,Node:am,Element:ap,HTMLElement:class extends ap{constructor(){super(...arguments),this.innerHTML=""}get content(){return new aE.DocumentFragment}},DocumentFragment:class extends ac{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem:e=>null,setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia:e=>({matches:!1,media:e}),DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},ag="global"in globalThis&&(null==globalThis?void 0:globalThis.global)===globalThis||"u"<typeof window||void 0===window.customElements,ab=Object.keys(aE).every(e=>e in globalThis),ay=ag&&!ab?aE:globalThis,af=ag&&!ab?av:globalThis.document;try{var aw="u">typeof window?window:e.g;aw._sentryModuleMetadata=aw._sentryModuleMetadata||{},aw._sentryModuleMetadata[(new aw.Error).stack]=Object.assign({},aw._sentryModuleMetadata[(new aw.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let aM=new WeakMap,aA=e=>{let t=aM.get(e);return t||aM.set(e,t=new Set),t},a_=new ay.ResizeObserver(e=>{for(let t of e)for(let e of aA(t.target))e(t)});function ak(e,t){aA(e).add(t),a_.observe(e)}function aI(e,t){let a=aA(e);a.delete(t),a.size||a_.unobserve(e)}try{var aT="u">typeof window?window:e.g;aT._sentryModuleMetadata=aT._sentryModuleMetadata||{},aT._sentryModuleMetadata[(new aT.Error).stack]=Object.assign({},aT._sentryModuleMetadata[(new aT.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}function aC(e){let t={};for(let a of e)t[a.name]=a.value;return t}let aL=(e,t,a=".value")=>{let i=e.querySelector(a);i&&(i.textContent=t)},aS=(e,t)=>{let a,i;return(a=`slot[name="${t}"]`,!(i=e.shadowRoot.querySelector(a))?[]:i.children)[0]},aR=(e,t)=>!!e&&!!t&&(null!=e&&!!e.contains(t)||aR(e,t.getRootNode().host)),aD=(e,t)=>{if(!e)return null;let a=e.closest(t);return a||aD(e.getRootNode().host,t)};function ax(e,{depth:t=3,checkOpacity:a=!0,checkVisibilityCSS:i=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:a,checkVisibilityCSS:i});let r=e;for(;r&&t>0;){let e=getComputedStyle(r);if(a&&"0"===e.opacity||i&&"hidden"===e.visibility||"none"===e.display)return!1;r=r.parentElement,t--}return!0}function aP(e,t){let a=function(e,t){var a,i;let r;for(r of null!=(a=e.querySelectorAll("style:not([media])"))?a:[]){let e;try{e=null==(i=r.sheet)?void 0:i.cssRules}catch{continue}for(let a of null!=e?e:[])if(t(a.selectorText))return a}}(e,e=>e===t);return a||aN(e,t)}function aN(e,t){var a,i;let r=null!=(a=e.querySelectorAll("style:not([media])"))?a:[],s=null==r?void 0:r[r.length-1];if(!(null==s?void 0:s.sheet))return console.warn("Media Chrome: No style sheet found on style tag of",e),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let n=null==s?void 0:s.sheet.insertRule(`${t}{}`,s.sheet.cssRules.length);return null==(i=s.sheet.cssRules)?void 0:i[n]}function aO(e,t,a=0/0){let i=e.getAttribute(t);return null!=i?+i:a}function aU(e,t,a){let i=+a;if(null==a||Number.isNaN(i)){e.hasAttribute(t)&&e.removeAttribute(t);return}aO(e,t,void 0)!==i&&e.setAttribute(t,`${i}`)}function aH(e,t){return e.hasAttribute(t)}function aV(e,t,a){if(null==a){e.hasAttribute(t)&&e.removeAttribute(t);return}aH(e,t)!=a&&e.toggleAttribute(t,a)}function aW(e,t,a=null){var i;return null!=(i=e.getAttribute(t))?i:a}function aB(e,t,a){if(null==a){e.hasAttribute(t)&&e.removeAttribute(t);return}let i=`${a}`;aW(e,t,void 0)!==i&&e.setAttribute(t,i)}try{var a$="u">typeof window?window:e.g;a$._sentryModuleMetadata=a$._sentryModuleMetadata||{},a$._sentryModuleMetadata[(new a$.Error).stack]=Object.assign({},a$._sentryModuleMetadata[(new a$.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var aj=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},aK=(e,t,a)=>(aj(e,t,"read from private field"),a?a.call(e):t.get(e)),aF=(e,t,a,i)=>(aj(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);class aG extends ay.HTMLElement{constructor(){super();var e=r;if(e.has(this))throw TypeError("Cannot add the same private member more than once");if(e instanceof WeakSet?e.add(this):e.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tq.MEDIA_CONTROLLER,tz.MEDIA_PAUSED]}attributeChangedCallback(e,t,a){var i,s,n,o,l;e===tq.MEDIA_CONTROLLER&&(t&&(null==(s=null==(i=aK(this,r))?void 0:i.unassociateElement)||s.call(i,this),aF(this,r,null)),a&&this.isConnected&&(aF(this,r,null==(n=this.getRootNode())?void 0:n.getElementById(a)),null==(l=null==(o=aK(this,r))?void 0:o.associateElement)||l.call(o,this)))}connectedCallback(){var e,t,a,i;let s;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),aF(this,r,(a=this,(s=a.getAttribute(tq.MEDIA_CONTROLLER))?null==(i=a.getRootNode())?void 0:i.getElementById(s):aD(a,"media-controller"))),this.getAttribute(tq.MEDIA_CONTROLLER)&&(null==(t=null==(e=aK(this,r))?void 0:e.associateElement)||t.call(e,this)),aK(this,r)&&(aK(this,r).addEventListener("pointerdown",this),aK(this,r).addEventListener("click",this),aK(this,r).hasAttribute("tabindex")||(aK(this,r).tabIndex=0))}disconnectedCallback(){var e,t,a,i;this.getAttribute(tq.MEDIA_CONTROLLER)&&(null==(t=null==(e=aK(this,r))?void 0:e.unassociateElement)||t.call(e,this)),null==(a=aK(this,r))||a.removeEventListener("pointerdown",this),null==(i=aK(this,r))||i.removeEventListener("click",this),aF(this,r,null)}handleEvent(e){var t;let a=null==(t=e.composedPath())?void 0:t[0];if(["video","media-controller"].includes(null==a?void 0:a.localName)){if("pointerdown"===e.type)this._pointerType=e.pointerType;else if("click"===e.type){let{clientX:t,clientY:a}=e,{left:i,top:r,width:s,height:n}=this.getBoundingClientRect(),o=t-i,l=a-r;if(o<0||l<0||o>s||l>n||0===s&&0===n)return;let d=this._pointerType||"mouse";if(this._pointerType=void 0,d===t2.TOUCH)return void this.handleTap(e);if(d===t2.MOUSE||d===t2.PEN)return void this.handleMouseClick(e)}}}get mediaPaused(){return aH(this,tz.MEDIA_PAUSED)}set mediaPaused(e){aV(this,tz.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let t=this.mediaPaused?tG.MEDIA_PLAY_REQUEST:tG.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new ay.CustomEvent(t,{composed:!0,bubbles:!0}))}}r=new WeakMap,aG.shadowRootOptions={mode:"open"},aG.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `},ay.customElements.get("media-gesture-receiver")||ay.customElements.define("media-gesture-receiver",aG);try{var aq="u">typeof window?window:e.g;aq._sentryModuleMetadata=aq._sentryModuleMetadata||{},aq._sentryModuleMetadata[(new aq.Error).stack]=Object.assign({},aq._sentryModuleMetadata[(new aq.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var aQ=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},aZ=(e,t,a)=>(aQ(e,t,"read from private field"),a?a.call(e):t.get(e)),az=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},aY=(e,t,a,i)=>(aQ(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a),aX=(e,t,a)=>(aQ(e,t,"access private method"),a);let aJ="audio",a1="autohide",a0="breakpoints",a2="gesturesdisabled",a3="keyboardcontrol",a7="noautohide",a4="userinactive",a5="autohideovercontrols",a6=Object.values(tz);function a8(e,t){var a,i,r;if(!e.isConnected)return;let s=Object.fromEntries((null!=(a=e.getAttribute(a0))?a:"sm:384 md:576 lg:768 xl:960").split(/\s+/).map(e=>e.split(":"))),n=(i=s,r=t,Object.keys(i).filter(e=>r>=parseInt(i[e]))),o=!1;if(Object.keys(s).forEach(t=>{if(n.includes(t)){e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,""),o=!0);return}e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),o=!0)}),o){let t=new CustomEvent(tY.BREAKPOINTS_CHANGE,{detail:n});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(tY.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}class a9 extends ay.HTMLElement{constructor(){if(super(),az(this,m),az(this,v),az(this,g),az(this,y),az(this,w),az(this,s,void 0),az(this,n,0),az(this,o,null),az(this,l,null),az(this,d,void 0),this.breakpointsComputed=!1,az(this,u,e=>{let t=this.media;for(let a of e)if("childList"===a.type){for(let e of a.removedNodes){if("media"!=e.slot||a.target!=this)continue;let i=a.previousSibling&&a.previousSibling.previousElementSibling;if(i&&t){let t="media"!==i.slot;for(;null!==(i=i.previousSibling);)"media"==i.slot&&(t=!1);t&&this.mediaUnsetCallback(e)}else this.mediaUnsetCallback(e)}if(t)for(let e of a.addedNodes)e===t&&this.handleMediaUpdated(t)}}),az(this,h,!1),az(this,c,e=>{aZ(this,h)||(setTimeout(()=>{a8(e.target,e.contentRect.width),aY(this,h,!1)},0),aY(this,h,!0))}),az(this,A,void 0),az(this,_,()=>{if(!aZ(this,A).assignedElements({flatten:!0}).length){aZ(this,o)&&this.mediaUnsetCallback(aZ(this,o));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}aY(this,s,new MutationObserver(aZ(this,u)))}static get observedAttributes(){return[a1,a2].concat(a6).filter(e=>![tz.MEDIA_RENDITION_LIST,tz.MEDIA_AUDIO_TRACK_LIST,tz.MEDIA_CHAPTERS_CUES,tz.MEDIA_WIDTH,tz.MEDIA_HEIGHT,tz.MEDIA_ERROR,tz.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,a){e.toLowerCase()==a1&&(this.autohide=a)}get media(){let e=this.querySelector(":scope > [slot=media]");return(null==e?void 0:e.nodeName)=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(aY(this,o,e),e.localName.includes("-")&&await ay.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;aZ(this,s).observe(this,{childList:!0,subtree:!0}),ak(this,aZ(this,c));let t=null!=this.getAttribute(aJ)?as("audio player"):as("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",t),this.handleMediaUpdated(this.media),this.setAttribute(a4,""),a8(this,this.getBoundingClientRect().width);let a=this.querySelector(":scope > slot[slot=media]");a&&(aY(this,A,a),aZ(this,A).addEventListener("slotchange",aZ(this,_))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),null==(e=ay.window)||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;aI(this,aZ(this,c)),clearTimeout(aZ(this,l)),aZ(this,s).disconnect(),this.media&&this.mediaUnsetCallback(this.media),null==(e=ay.window)||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),aZ(this,A)&&(aZ(this,A).removeEventListener("slotchange",aZ(this,_)),aY(this,A,null)),aY(this,h,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){aY(this,o,null)}handleEvent(e){switch(e.type){case"pointerdown":aY(this,n,e.timeStamp);break;case"pointermove":aX(this,m,p).call(this,e);break;case"pointerup":aX(this,v,E).call(this,e);break;case"mouseleave":aX(this,g,b).call(this);break;case"mouseup":this.removeAttribute(a3);break;case"keyup":aX(this,w,M).call(this),this.setAttribute(a3,"")}}set autohide(e){let t=Number(e);aY(this,d,isNaN(t)?0:t)}get autohide(){return(void 0===aZ(this,d)?2:aZ(this,d)).toString()}get breakpoints(){return aW(this,a0)}set breakpoints(e){aB(this,a0,e)}get audio(){return aH(this,aJ)}set audio(e){aV(this,aJ,e)}get gesturesDisabled(){return aH(this,a2)}set gesturesDisabled(e){aV(this,a2,e)}get keyboardControl(){return aH(this,a3)}set keyboardControl(e){aV(this,a3,e)}get noAutohide(){return aH(this,a7)}set noAutohide(e){aV(this,a7,e)}get autohideOverControls(){return aH(this,a5)}set autohideOverControls(e){aV(this,a5,e)}get userInteractive(){return aH(this,a4)}set userInteractive(e){aV(this,a4,e)}}s=new WeakMap,n=new WeakMap,o=new WeakMap,l=new WeakMap,d=new WeakMap,u=new WeakMap,h=new WeakMap,c=new WeakMap,m=new WeakSet,p=function(e){if("mouse"!==e.pointerType&&e.timeStamp-aZ(this,n)<250)return;aX(this,y,f).call(this),clearTimeout(aZ(this,l));let t=this.hasAttribute(a5);([this,this.media].includes(e.target)||t)&&aX(this,w,M).call(this)},v=new WeakSet,E=function(e){if("touch"===e.pointerType){let t=!this.hasAttribute(a4);[this,this.media].includes(e.target)&&t?aX(this,g,b).call(this):aX(this,w,M).call(this)}else e.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(null==e?void 0:e.localName))&&aX(this,w,M).call(this)},g=new WeakSet,b=function(){if(0>aZ(this,d)||this.hasAttribute(a4))return;this.setAttribute(a4,"");let e=new ay.CustomEvent(tY.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},y=new WeakSet,f=function(){if(!this.hasAttribute(a4))return;this.removeAttribute(a4);let e=new ay.CustomEvent(tY.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},w=new WeakSet,M=function(){aX(this,y,f).call(this),clearTimeout(aZ(this,l));let e=parseInt(this.autohide);e<0||aY(this,l,setTimeout(()=>{aX(this,g,b).call(this)},1e3*e))},A=new WeakMap,_=new WeakMap,a9.shadowRootOptions={mode:"open"},a9.getTemplateHTML=function(e){return`
    <style>
      
      :host([${tz.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${aJ}])) [part~=layer]:not([part~=media-layer]) {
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

      
      :host([${aJ}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${aJ}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${aJ}])[${a2}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${aJ}])[${a2}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${aJ}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${aJ}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${aJ}])) media-gesture-receiver[slot=gestures-chrome] {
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

      
      :host(:not([${aJ}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${a7}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${a4}]:not([${tz.MEDIA_PAUSED}]):not([${tz.MEDIA_IS_AIRPLAYING}]):not([${tz.MEDIA_IS_CASTING}]):not([${aJ}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${a7}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${a4}]:not([${a7}]):not([${tz.MEDIA_PAUSED}]):not([${tz.MEDIA_IS_CASTING}]):not([${aJ}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${a4}][${a5}]:not([${a7}]):not([${tz.MEDIA_PAUSED}]):not([${tz.MEDIA_IS_CASTING}]):not([${aJ}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      :host(:not([${aJ}])[${tz.MEDIA_HAS_PLAYED}]) slot[name=poster] {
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
        <template shadowrootmode="${aG.shadowRootOptions.mode}">
          ${aG.getTemplateHTML({})}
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
  `},ay.customElements.get("media-container")||ay.customElements.define("media-container",a9);try{var ie="u">typeof window?window:e.g;ie._sentryModuleMetadata=ie._sentryModuleMetadata||{},ie._sentryModuleMetadata[(new ie.Error).stack]=Object.assign({},ie._sentryModuleMetadata[(new ie.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var it=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},ia=(e,t,a)=>(it(e,t,"read from private field"),a?a.call(e):t.get(e)),ii=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},ir=(e,t,a,i)=>(it(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);class is{constructor(e,t,{defaultValue:a}={defaultValue:void 0}){ii(this,L),ii(this,k,void 0),ii(this,I,void 0),ii(this,T,void 0),ii(this,C,new Set),ir(this,k,e),ir(this,I,t),ir(this,T,new Set(a))}[Symbol.iterator](){return ia(this,L,S).values()}get length(){return ia(this,L,S).size}get value(){var e;return null!=(e=[...ia(this,L,S)].join(" "))?e:""}set value(e){var t;e!==this.value&&(ir(this,C,new Set),this.add(...null!=(t=null==e?void 0:e.split(" "))?t:[]))}toString(){return this.value}item(e){return[...ia(this,L,S)][e]}values(){return ia(this,L,S).values()}forEach(e,t){ia(this,L,S).forEach(e,t)}add(...e){var t,a;e.forEach(e=>ia(this,C).add(e)),(""!==this.value||(null==(t=ia(this,k))?void 0:t.hasAttribute(`${ia(this,I)}`)))&&(null==(a=ia(this,k))||a.setAttribute(`${ia(this,I)}`,`${this.value}`))}remove(...e){var t;e.forEach(e=>ia(this,C).delete(e)),null==(t=ia(this,k))||t.setAttribute(`${ia(this,I)}`,`${this.value}`)}contains(e){return ia(this,L,S).has(e)}toggle(e,t){if(void 0!==t)if(t)return this.add(e),!0;else return this.remove(e),!1;return this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,t){return this.remove(e),this.add(t),e===t}}k=new WeakMap,I=new WeakMap,T=new WeakMap,C=new WeakMap,L=new WeakSet,S=function(){return ia(this,C).size?ia(this,C):ia(this,T)};try{var io="u">typeof window?window:e.g;io._sentryModuleMetadata=io._sentryModuleMetadata||{},io._sentryModuleMetadata[(new io.Error).stack]=Object.assign({},io._sentryModuleMetadata[(new io.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let il=(e="")=>{let[t,a,i]=e.split(":"),r=i?decodeURIComponent(i):void 0;return{kind:"cc"===t?t1.CAPTIONS:t1.SUBTITLES,language:a,label:r}},id=(e="",t={})=>((e="")=>e.split(/\s+/))(e).map(e=>{let a=il(e);return{...t,...a}}),iu=e=>e?Array.isArray(e)?e.map(e=>"string"==typeof e?il(e):e):"string"==typeof e?id(e):[e]:[],ih=({kind:e,label:t,language:a}={kind:"subtitles"})=>t?`${"captions"===e?"cc":"sb"}:${a}:${encodeURIComponent(t)}`:a,ic=(e=[])=>Array.prototype.map.call(e,ih).join(" "),im=e=>{let t=Object.entries(e).map(([e,t])=>a=>a[e]===t);return e=>t.every(t=>t(e))},ip=(e,t=[],a=[])=>{let i=iu(a).map(im);Array.from(t).filter(e=>i.some(t=>t(e))).forEach(t=>{t.mode=e})},iv=(e,t=()=>!0)=>{if(!(null==e?void 0:e.textTracks))return[];let a="function"==typeof t?t:im(t);return Array.from(e.textTracks).filter(a)};try{var iE="u">typeof window?window:e.g;iE._sentryModuleMetadata=iE._sentryModuleMetadata||{},iE._sentryModuleMetadata[(new iE.Error).stack]=Object.assign({},iE._sentryModuleMetadata[(new iE.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let ig="exitFullscreen"in af?"exitFullscreen":"webkitExitFullscreen"in af?"webkitExitFullscreen":"webkitCancelFullScreen"in af?"webkitCancelFullScreen":void 0,ib="fullscreenElement"in af?"fullscreenElement":"webkitFullscreenElement"in af?"webkitFullscreenElement":void 0,iy="fullscreenEnabled"in af?"fullscreenEnabled":"webkitFullscreenEnabled"in af?"webkitFullscreenEnabled":void 0;try{var iw="u">typeof window?window:e.g;iw._sentryModuleMetadata=iw._sentryModuleMetadata||{},iw._sentryModuleMetadata[(new iw.Error).stack]=Object.assign({},iw._sentryModuleMetadata[(new iw.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let iM=()=>{var e;return t||(t=null==(e=null==af?void 0:af.createElement)?void 0:e.call(af,"video"))},iA=async(e=iM())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let a=new AbortController,i=await Promise.race([i_(e,a.signal),ik(e,t)]);return a.abort(),i},i_=(e,t)=>new Promise(a=>{e.addEventListener("volumechange",()=>a(!0),{signal:t})}),ik=async(e,t)=>{for(let a=0;a<10;a++){if(e.volume===t)return!1;await ae(10)}return e.volume!==t},iI=/.*Version\/.*Safari\/.*/.test(ay.navigator.userAgent),iT=(e=iM())=>(!ay.matchMedia("(display-mode: standalone)").matches||!iI)&&"function"==typeof(null==e?void 0:e.requestPictureInPicture),iC=(e=iM())=>(e=>{let{documentElement:t,media:a}=e;return!!(null==t?void 0:t[iy])||a&&"webkitSupportsFullscreen"in a})({documentElement:af,media:e}),iL=iC(),iS=iT(),iR=!!ay.WebKitPlaybackTargetAvailabilityEvent,iD=!!ay.chrome;try{var ix="u">typeof window?window:e.g;ix._sentryModuleMetadata=ix._sentryModuleMetadata||{},ix._sentryModuleMetadata[(new ix.Error).stack]=Object.assign({},ix._sentryModuleMetadata[(new ix.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let iP=e=>iv(e.media,e=>[t1.SUBTITLES,t1.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),iN=e=>iv(e.media,e=>e.mode===t0.SHOWING&&[t1.SUBTITLES,t1.CAPTIONS].includes(e.kind)),iO=(e,t)=>{let a=iP(e),i=iN(e),r=!!i.length;if(a.length){if(!1===t||r&&!0!==t)ip(t0.DISABLED,a,i);else if(!0===t||!r&&!1!==t){let t=a[0],{options:r}=e;if(!(null==r?void 0:r.noSubtitlesLangPref)){let e=ay.localStorage.getItem("media-chrome-pref-subtitles-lang"),i=e?[e,...ay.navigator.languages]:ay.navigator.languages,r=a.filter(e=>i.some(t=>e.language.toLowerCase().startsWith(t.split("-")[0]))).sort((e,t)=>i.findIndex(t=>e.language.toLowerCase().startsWith(t.split("-")[0]))-i.findIndex(e=>t.language.toLowerCase().startsWith(e.split("-")[0])));r[0]&&(t=r[0])}let{language:s,label:n,kind:o}=t;ip(t0.DISABLED,a,i),ip(t0.SHOWING,a,[{language:s,label:n,kind:o}])}}},iU=(e,t)=>e===t||null!=e&&null!=t&&typeof e==typeof t&&(!!("number"==typeof e&&Number.isNaN(e)&&Number.isNaN(t))||"object"==typeof e&&(Array.isArray(e)?iH(e,t):Object.entries(e).every(([e,a])=>e in t&&iU(a,t[e])))),iH=(e,t)=>{let a=Array.isArray(e),i=Array.isArray(t);return a===i&&(!a&&!i||e.length===t.length&&e.every((e,a)=>iU(e,t[a])))};try{var iV="u">typeof window?window:e.g;iV._sentryModuleMetadata=iV._sentryModuleMetadata||{},iV._sentryModuleMetadata[(new iV.Error).stack]=Object.assign({},iV._sentryModuleMetadata[(new iV.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let iW=Object.values(t7),iB=iA().then(e=>a=e),i$=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof ay.HTMLElement))return;let t=e.localName;if(!t.includes("-"))return;let a=ay.customElements.get(t);a&&e instanceof a||(await ay.customElements.whenDefined(t),ay.customElements.upgrade(e))}))},ij=new ay.DOMParser,iK={mediaError:{get(e,t){let{media:a}=e;if((null==t?void 0:t.type)!=="playing")return null==a?void 0:a.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(e,t){var a;let{media:i}=e;if((null==t?void 0:t.type)!=="playing")return null==(a=null==i?void 0:i.error)?void 0:a.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(e,t){var a,i;let{media:r}=e;if((null==t?void 0:t.type)!=="playing")return null!=(i=null==(a=null==r?void 0:r.error)?void 0:a.message)?i:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.videoWidth)?t:0},mediaEvents:["resize"]},mediaHeight:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.videoHeight)?t:0},mediaEvents:["resize"]},mediaPaused:{get(e){var t;let{media:a}=e;return null==(t=null==a?void 0:a.paused)||t},set(e,t){var a;let{media:i}=t;i&&(e?i.pause():null==(a=i.play())||a.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(e,t){let{media:a}=e;return!!a&&(t?"playing"===t.type:!a.paused)},mediaEvents:["playing","emptied"]},mediaEnded:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.ended)&&t},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.playbackRate)?t:1},set(e,t){let{media:a}=t;!a||Number.isFinite(+e)&&(a.playbackRate=+e)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.muted)&&t},set(e,t){let{media:a,options:{noMutedPref:i}={}}=t;if(a){a.muted=e;try{let t=null!==ay.localStorage.getItem("media-chrome-pref-muted"),r=a.hasAttribute("muted");if(i){t&&ay.localStorage.removeItem("media-chrome-pref-muted");return}if(r&&!t)return;ay.localStorage.setItem("media-chrome-pref-muted",e?"true":"false")}catch(e){console.debug("Error setting muted pref",e)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:a}}=t,{media:i}=t;if(i&&!i.muted&&!a)try{let a="true"===ay.localStorage.getItem("media-chrome-pref-muted");iK.mediaMuted.set(a,t),e(a)}catch(e){console.debug("Error getting muted pref",e)}}]},mediaLoop:{get(e){let{media:t}=e;return null==t?void 0:t.loop},set(e,t){let{media:a}=t;a&&(a.loop=e)},mediaEvents:["medialooprequest"]},mediaVolume:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.volume)?t:1},set(e,t){let{media:a,options:{noVolumePref:i}={}}=t;if(a){try{null==e?ay.localStorage.removeItem("media-chrome-pref-volume"):a.hasAttribute("muted")||i||ay.localStorage.setItem("media-chrome-pref-volume",e.toString())}catch(e){console.debug("Error setting volume pref",e)}Number.isFinite(+e)&&(a.volume=+e)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:a}}=t;if(!a)try{let{media:a}=t;if(!a)return;let i=ay.localStorage.getItem("media-chrome-pref-volume");if(null==i)return;iK.mediaVolume.set(+i,t),e(+i)}catch(e){console.debug("Error getting volume pref",e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return void 0===(null==t?void 0:t.volume)?"high":t.muted||0===t.volume?"off":t.volume<.5?"low":t.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(e){var t;let{media:a}=e;return null!=(t=null==a?void 0:a.currentTime)?t:0},set(e,t){let{media:a}=t;a&&t9(e)&&(a.currentTime=e)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:a}={}}=e;return a&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?a:Number.isFinite(null==t?void 0:t.duration)?t.duration:0/0},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(e){let{media:t}=e;return(null==t?void 0:t.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(e){var t;let{media:a}=e;if(!(null==(t=null==a?void 0:a.seekable)?void 0:t.length))return;let i=a.seekable.start(0),r=a.seekable.end(a.seekable.length-1);if(i||r)return[Number(i.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(e){var t;let{media:a}=e,i=null!=(t=null==a?void 0:a.buffered)?t:[];return Array.from(i).map((e,t)=>[Number(i.start(t).toFixed(3)),Number(i.end(t).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:a}={}}=e,i=[t7.LIVE,t7.ON_DEMAND].includes(a)?a:void 0;if(!t)return i;let{streamType:r}=t;if(iW.includes(r))return r===t7.UNKNOWN?i:r;let s=t.duration;return 1/0===s?t7.LIVE:Number.isFinite(s)?t7.ON_DEMAND:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return 0/0;let{targetLiveWindow:a}=t,i=iK.mediaStreamType.get(e);return(null==a||Number.isNaN(a))&&i===t7.LIVE?0:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:a=10}={}}=e;if(!t)return!1;if("number"==typeof t.liveEdgeStart)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(iK.mediaStreamType.get(e)!==t7.LIVE)return!1;let i=t.seekable;if(!i)return!0;if(!i.length)return!1;let r=i.end(i.length-1)-a;return t.currentTime>=r},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get:e=>iP(e).map(({kind:e,label:t,language:a})=>({kind:e,label:t,language:a})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get:e=>iN(e).map(({kind:e,label:t,language:a})=>({kind:e,label:t,language:a})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var a,i;let{media:r,options:s}=t;if(!r)return;let n=e=>{var a;s.defaultSubtitles&&(e&&![t1.CAPTIONS,t1.SUBTITLES].includes(null==(a=null==e?void 0:e.track)?void 0:a.kind)||iO(t,!0))};return r.addEventListener("loadstart",n),null==(a=r.textTracks)||a.addEventListener("addtrack",n),null==(i=r.textTracks)||i.addEventListener("removetrack",n),()=>{var e,t;r.removeEventListener("loadstart",n),null==(e=r.textTracks)||e.removeEventListener("addtrack",n),null==(t=r.textTracks)||t.removeEventListener("removetrack",n)}}]},mediaChaptersCues:{get(e){var t;let{media:a}=e;if(!a)return[];let[i]=iv(a,{kind:t1.CHAPTERS});return Array.from(null!=(t=null==i?void 0:i.cues)?t:[]).map(({text:e,startTime:t,endTime:a})=>({text:e&&ij.parseFromString(e,"text/html").body.textContent||e,startTime:t,endTime:a}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var a;let{media:i}=t;if(!i)return;let r=i.querySelector('track[kind="chapters"][default][src]'),s=null==(a=i.shadowRoot)?void 0:a.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return null==r||r.addEventListener("load",e),null==s||s.addEventListener("load",e),()=>{null==r||r.removeEventListener("load",e),null==s||s.removeEventListener("load",e)}}]},mediaIsPip:{get(e){var t,a;let{media:i,documentElement:r}=e;if(!i||!r||!r.pictureInPictureElement)return!1;if(r.pictureInPictureElement===i)return!0;if(r.pictureInPictureElement instanceof HTMLMediaElement)return!!(null==(t=i.localName)?void 0:t.includes("-"))&&aR(i,r.pictureInPictureElement);if(r.pictureInPictureElement.localName.includes("-")){let e=r.pictureInPictureElement.shadowRoot;for(;null==e?void 0:e.pictureInPictureElement;){if(e.pictureInPictureElement===i)return!0;e=null==(a=e.pictureInPictureElement)?void 0:a.shadowRoot}}return!1},set(e,t){let{media:a}=t;if(a)if(e){if(!af.pictureInPictureEnabled)return void console.warn("MediaChrome: Picture-in-picture is not enabled");if(!a.requestPictureInPicture)return void console.warn("MediaChrome: The current media does not support picture-in-picture");let e=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};a.requestPictureInPicture().catch(t=>{if(11===t.code){if(!a.src)return void console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");if(0===a.readyState&&"none"===a.preload){let t=()=>{a.removeEventListener("loadedmetadata",i),a.preload="none"},i=()=>{a.requestPictureInPicture().catch(e),t()};a.addEventListener("loadedmetadata",i),a.preload="metadata",setTimeout(()=>{0===a.readyState&&e(),t()},1e3)}else throw t}else throw t})}else af.pictureInPictureElement&&af.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(e){var t;let{media:a}=e;return[...null!=(t=null==a?void 0:a.videoRenditions)?t:[]].map(e=>({...e}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(e){var t,a,i;let{media:r}=e;return null==(i=null==(a=null==r?void 0:r.videoRenditions)?void 0:a[null==(t=r.videoRenditions)?void 0:t.selectedIndex])?void 0:i.id},set(e,t){let{media:a}=t;if(!(null==a?void 0:a.videoRenditions))return void console.warn("MediaController: Rendition selection not supported by this media.");let i=Array.prototype.findIndex.call(a.videoRenditions,t=>t.id==e);a.videoRenditions.selectedIndex!=i&&(a.videoRenditions.selectedIndex=i)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(e){var t;let{media:a}=e;return[...null!=(t=null==a?void 0:a.audioTracks)?t:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(e){var t,a;let{media:i}=e;return null==(a=[...null!=(t=null==i?void 0:i.audioTracks)?t:[]].find(e=>e.enabled))?void 0:a.id},set(e,t){let{media:a}=t;if(!(null==a?void 0:a.audioTracks))return void console.warn("MediaChrome: Audio track selection not supported by this media.");for(let t of a.audioTracks)t.enabled=e==t.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get:e=>(e=>{var t;let{media:a,documentElement:i,fullscreenElement:r=a}=e;if(!a||!i)return!1;let s=(e=>{let{documentElement:t,media:a}=e,i=null==t?void 0:t[ib];return!i&&"webkitDisplayingFullscreen"in a&&"webkitPresentationMode"in a&&a.webkitDisplayingFullscreen&&a.webkitPresentationMode===t4.FULLSCREEN?a:i})(e);if(!s)return!1;if(s===r||s===a)return!0;if(s.localName.includes("-")){let e=s.shadowRoot;if(!(ib in e))return aR(s,r);for(;null==e?void 0:e[ib];){if(e[ib]===r)return!0;e=null==(t=e[ib])?void 0:t.shadowRoot}}return!1})(e),set(e,t,a){var i,r;e?((e=>{var t;let{media:a,fullscreenElement:i}=e;try{let e=i&&"requestFullscreen"in i?"requestFullscreen":i&&"webkitRequestFullScreen"in i?"webkitRequestFullScreen":void 0;if(e){let a=null==(t=i[e])?void 0:t.call(i);if(a instanceof Promise)return a.catch(()=>{})}else(null==a?void 0:a.webkitEnterFullscreen)?a.webkitEnterFullscreen():(null==a?void 0:a.requestFullscreen)&&a.requestFullscreen()}catch(e){console.error(e)}})(t),!a.detail||(null==(i=t.media)?void 0:i.inert)||null==(r=t.media)||r.focus()):(e=>{var t;let{documentElement:a}=e;if(ig){let e=null==(t=null==a?void 0:a[ig])?void 0:t.call(a);if(e instanceof Promise)return e.catch(()=>{})}})(t)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(e){var t;let{media:a}=e;return!!(null==a?void 0:a.remote)&&(null==(t=a.remote)?void 0:t.state)!=="disconnected"&&"connected"===a.remote.state},set(e,t){var a,i;let{media:r}=t;if(r&&(!e||(null==(a=r.remote)?void 0:a.state)==="disconnected")&&(e||(null==(i=r.remote)?void 0:i.state)==="connected")){if("function"!=typeof r.remote.prompt)return void console.warn("MediaChrome: Casting is not supported in this environment");r.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get:()=>!1,set(e,t){let{media:a}=t;if(a){if(!(a.webkitShowPlaybackTargetPicker&&ay.WebKitPlaybackTargetAvailabilityEvent))return void console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");a.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!iL||!iC(t))return t3.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;return iS&&iT(t)?(null==t?void 0:t.disablePictureInPicture)?t3.UNAVAILABLE:void 0:t3.UNSUPPORTED}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(!1===a||(null==t?void 0:t.volume)==void 0)return t3.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{null==a&&iB.then(t=>e(t?void 0:t3.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t="not-available"}={}){var a;let{media:i}=e;return iD&&(null==(a=null==i?void 0:i.remote)?void 0:a.state)?null!=t&&"available"!==t?t3.UNAVAILABLE:void 0:t3.UNSUPPORTED},stateOwnersUpdateHandlers:[(e,t)=>{var a;let{media:i}=t;if(i)return i.disableRemotePlayback||i.hasAttribute("disableremoteplayback")||null==(a=null==i?void 0:i.remote)||a.watchAvailability(t=>{e({availability:t?"available":"not-available"})}).catch(t=>{"NotSupportedError"===t.name?e({availability:null}):e({availability:"not-available"})}),()=>{var e;null==(e=null==i?void 0:i.remote)||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get:(e,t)=>iR?(null==t?void 0:t.availability)==="not-available"?t3.UNAVAILABLE:void 0:t3.UNSUPPORTED,mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(e,t)=>{var a;let{media:i}=t;if(i)return i.disableRemotePlayback||i.hasAttribute("disableremoteplayback")||null==(a=null==i?void 0:i.remote)||a.watchAvailability(t=>{e({availability:t?"available":"not-available"})}).catch(t=>{"NotSupportedError"===t.name?e({availability:null}):e({availability:"not-available"})}),()=>{var e;null==(e=null==i?void 0:i.remote)||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){var t;let{media:a}=e;return(null==a?void 0:a.videoRenditions)?(null==(t=a.videoRenditions)?void 0:t.length)?void 0:t3.UNAVAILABLE:t3.UNSUPPORTED},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(e){var t,a;let{media:i}=e;return(null==i?void 0:i.audioTracks)?(null!=(a=null==(t=i.audioTracks)?void 0:t.length)?a:0)<=1?t3.UNAVAILABLE:void 0:t3.UNSUPPORTED},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return null!=t?t:"en"}}};try{var iF="u">typeof window?window:e.g;iF._sentryModuleMetadata=iF._sentryModuleMetadata||{},iF._sentryModuleMetadata[(new iF.Error).stack]=Object.assign({},iF._sentryModuleMetadata[(new iF.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let iG={[tG.MEDIA_PREVIEW_REQUEST](e,t,{detail:a}){var i,r,s;let n,o,{media:l}=t,d=null!=a?a:void 0;if(l&&null!=d){let[e]=iv(l,{kind:t1.METADATA,label:"thumbnails"}),t=Array.prototype.find.call(null!=(i=null==e?void 0:e.cues)?i:[],(e,t,a)=>0===t?e.endTime>d:t===a.length-1?e.startTime<=d:e.startTime<=d&&e.endTime>d);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)||null==(r=null==l?void 0:l.querySelector('track[label="thumbnails"]'))?void 0:r.src,a=new URL(t.text,e);o=new URLSearchParams(a.hash).get("#xywh").split(",").map(e=>+e),n=a.href}}let u=e.mediaDuration.get(t),h=null==(s=e.mediaChaptersCues.get(t).find((e,t,a)=>t===a.length-1&&u===e.endTime?e.startTime<=d&&e.endTime>=d:e.startTime<=d&&e.endTime>d))?void 0:s.text;return null!=a&&null==h&&(h=""),{mediaPreviewTime:d,mediaPreviewImage:n,mediaPreviewCoords:o,mediaPreviewChapter:h}},[tG.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[tG.MEDIA_PLAY_REQUEST](e,t){var a,i,r,s;let n=e.mediaStreamType.get(t)===t7.LIVE,o=!(null==(a=t.options)?void 0:a.noAutoSeekToLive),l=e.mediaTargetLiveWindow.get(t)>0;if(n&&o&&!l){let a=null==(i=e.mediaSeekable.get(t))?void 0:i[1];if(a){let i=null!=(s=null==(r=t.options)?void 0:r.seekToLiveOffset)?s:0;e.mediaCurrentTime.set(a-i,t)}}e.mediaPaused.set(!1,t)},[tG.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:a}){e.mediaPlaybackRate.set(a,t)},[tG.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[tG.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[tG.MEDIA_LOOP_REQUEST](e,t,{detail:a}){let i=!!a;return e.mediaLoop.set(i,t),{mediaLoop:i}},[tG.MEDIA_VOLUME_REQUEST](e,t,{detail:a}){a&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(a,t)},[tG.MEDIA_SEEK_REQUEST](e,t,{detail:a}){e.mediaCurrentTime.set(a,t)},[tG.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){var a,i,r;let s=null==(a=e.mediaSeekable.get(t))?void 0:a[1];if(Number.isNaN(Number(s)))return;let n=null!=(r=null==(i=t.options)?void 0:i.seekToLiveOffset)?r:0;e.mediaCurrentTime.set(s-n,t)},[tG.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:a}){var i;let{options:r}=t,s=iP(t),n=iu(a),o=null==(i=n[0])?void 0:i.language;o&&!r.noSubtitlesLangPref&&ay.localStorage.setItem("media-chrome-pref-subtitles-lang",o),ip(t0.SHOWING,s,n)},[tG.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:a}){let i=iP(t);ip(t0.DISABLED,i,null!=a?a:[])},[tG.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:a}){iO(t,a)},[tG.MEDIA_RENDITION_REQUEST](e,t,{detail:a}){e.mediaRenditionSelected.set(a,t)},[tG.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:a}){e.mediaAudioTrackEnabled.set(a,t)},[tG.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[tG.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[tG.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,a){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,a)},[tG.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[tG.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[tG.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[tG.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}};try{var iq="u">typeof window?window:e.g;iq._sentryModuleMetadata=iq._sentryModuleMetadata||{},iq._sentryModuleMetadata[(new iq.Error).stack]=Object.assign({},iq._sentryModuleMetadata[(new iq.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}try{var iQ="u">typeof window?window:e.g;iQ._sentryModuleMetadata=iQ._sentryModuleMetadata||{},iQ._sentryModuleMetadata[(new iQ.Error).stack]=Object.assign({},iQ._sentryModuleMetadata[(new iQ.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var iZ=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},iz=(e,t,a)=>(iZ(e,t,"read from private field"),a?a.call(e):t.get(e)),iY=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},iX=(e,t,a,i)=>(iZ(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a),iJ=(e,t,a)=>(iZ(e,t,"access private method"),a);let i1=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],i0="defaultsubtitles",i2="defaultstreamtype",i3="defaultduration",i7="fullscreenelement",i4="hotkeys",i5="keyboardbackwardseekoffset",i6="keyboardforwardseekoffset",i8="keyboarddownvolumestep",i9="keyboardupvolumestep",re="keysused",rt="lang",ra="loop",ri="liveedgeoffset",rr="noautoseektolive",rs="nodefaultstore",rn="nohotkeys",ro="nomutedpref",rl="nosubtitleslangpref",rd="novolumepref",ru="seektoliveoffset";class rh extends a9{constructor(){super(),iY(this,V),iY(this,$),iY(this,K),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,iY(this,R,new is(this,i4)),iY(this,D,void 0),iY(this,x,void 0),iY(this,P,null),iY(this,N,void 0),iY(this,O,void 0),iY(this,U,e=>{var t;null==(t=iz(this,x))||t.dispatch(e)}),iY(this,H,void 0),iY(this,B,e=>{let{key:t,shiftKey:a}=e;a&&("/"===t||"?"===t)||i1.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener("keyup",iz(this,B))}),this.associateElement(this);let e={};iX(this,N,t=>{Object.entries(t).forEach(([t,a])=>{if(t in e&&e[t]===a)return;this.propagateMediaState(t,a);let i=t.toLowerCase(),r=new ay.CustomEvent(tJ[i],{composed:!0,detail:a});this.dispatchEvent(r)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(rn,i4,i2,i0,i3,ro,rd,rt,ra,ri,ru,rr)}get mediaStore(){return iz(this,x)}set mediaStore(e){var t,a;(iz(this,x)&&(null==(t=iz(this,O))||t.call(this),iX(this,O,void 0)),iX(this,x,e),iz(this,x)||this.hasAttribute(rs))?iX(this,O,null==(a=iz(this,x))?void 0:a.subscribe(iz(this,N))):iJ(this,V,W).call(this)}get fullscreenElement(){var e;return null!=(e=iz(this,D))?e:this}set fullscreenElement(e){var t;this.hasAttribute(i7)&&this.removeAttribute(i7),iX(this,D,e),null==(t=iz(this,x))||t.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return aH(this,i0)}set defaultSubtitles(e){aV(this,i0,e)}get defaultStreamType(){return aW(this,i2)}set defaultStreamType(e){aB(this,i2,e)}get defaultDuration(){return aO(this,i3)}set defaultDuration(e){aU(this,i3,e)}get noHotkeys(){return aH(this,rn)}set noHotkeys(e){aV(this,rn,e)}get keysUsed(){return aW(this,re)}set keysUsed(e){aB(this,re,e)}get liveEdgeOffset(){return aO(this,ri)}set liveEdgeOffset(e){aU(this,ri,e)}get noAutoSeekToLive(){return aH(this,rr)}set noAutoSeekToLive(e){aV(this,rr,e)}get noVolumePref(){return aH(this,rd)}set noVolumePref(e){aV(this,rd,e)}get noMutedPref(){return aH(this,ro)}set noMutedPref(e){aV(this,ro,e)}get noSubtitlesLangPref(){return aH(this,rl)}set noSubtitlesLangPref(e){aV(this,rl,e)}get noDefaultStore(){return aH(this,rs)}set noDefaultStore(e){aV(this,rs,e)}get resolvedLang(){return(()=>{let[e]=ar.split("-");return ai[ar]?ar:ai[e]?e:"en"})()}attributeChangedCallback(e,t,a){var i,r,s,n,o,l,d,u,h,c,m,p;if(super.attributeChangedCallback(e,t,a),e===rn)a!==t&&""===a?(this.hasAttribute(i4)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):a!==t&&null===a&&this.enableHotkeys();else if(e===i4)iz(this,R).value=a;else if(e===i0&&a!==t)null==(i=iz(this,x))||i.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(i0)}});else if(e===i2)null==(s=iz(this,x))||s.dispatch({type:"optionschangerequest",detail:{defaultStreamType:null!=(r=this.getAttribute(i2))?r:void 0}});else if(e===ri&&a!==t)null==(n=iz(this,x))||n.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(ri)?+this.getAttribute(ri):void 0,seekToLiveOffset:this.hasAttribute(ru)?+this.getAttribute(ru):this.hasAttribute(ri)?+this.getAttribute(ri):void 0}});else if(e===ru&&a!==t)null==(o=iz(this,x))||o.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(ru)?+this.getAttribute(ru):this.hasAttribute(ri)?+this.getAttribute(ri):void 0}});else if(e===rr)null==(l=iz(this,x))||l.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(rr)}});else if(e===i7){let e=a?null==(d=this.getRootNode())?void 0:d.getElementById(a):void 0;iX(this,D,e),null==(u=iz(this,x))||u.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===rt&&a!==t?(ar=a,null==(h=iz(this,x))||h.dispatch({type:"optionschangerequest",detail:{mediaLang:a}})):e===ra&&a!==t?null==(c=iz(this,x))||c.dispatch({type:tG.MEDIA_LOOP_REQUEST,detail:null!=a}):e===rd&&a!==t?null==(m=iz(this,x))||m.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(rd)}}):e===ro&&a!==t&&(null==(p=iz(this,x))||p.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(ro)}}))}connectedCallback(){var e,t,a;this.associateElement(this),iz(this,x)||this.hasAttribute(rs)||iJ(this,V,W).call(this),null==(e=iz(this,x))||e.dispatch({type:"documentelementchangerequest",detail:af}),null==(t=iz(this,x))||t.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),iz(this,x)&&!iz(this,O)&&iX(this,O,null==(a=iz(this,x))?void 0:a.subscribe(iz(this,N))),void 0!==iz(this,H)&&iz(this,x)&&this.media&&setTimeout(()=>{var e,t,a;(null==(t=null==(e=this.media)?void 0:e.textTracks)?void 0:t.length)&&(null==(a=iz(this,x))||a.dispatch({type:tG.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:iz(this,H)}))},0),this.hasAttribute(rn)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,t,a,i,r,s;if(null==(e=super.disconnectedCallback)||e.call(this),this.disableHotkeys(),iz(this,x)){let e=iz(this,x).getState();iX(this,H,!!(null==(t=e.mediaSubtitlesShowing)?void 0:t.length)),null==(a=iz(this,x))||a.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),null==(i=iz(this,x))||i.dispatch({type:"documentelementchangerequest",detail:void 0}),null==(r=iz(this,x))||r.dispatch({type:tG.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}iz(this,O)&&(null==(s=iz(this,O))||s.call(this),iX(this,O,void 0)),this.unassociateElement(this),iz(this,P)&&(iz(this,P).remove(),iX(this,P,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),null==(t=iz(this,x))||t.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),null==(t=iz(this,x))||t.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,t){rf(this.mediaStateReceivers,e,t)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;if(t.has(e))return;let a=rw(e,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(tG).forEach(t=>{e.addEventListener(t,iz(this,U))}),t.set(e,a)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;t.has(e)&&(t.get(e)(),t.delete(e),Object.values(tG).forEach(t=>{e.removeEventListener(t,iz(this,U))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;!(t.indexOf(e)>-1)&&(t.push(e),iz(this,x)&&Object.entries(iz(this,x).getState()).forEach(([t,a])=>{rf([e],t,a)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,a=t.indexOf(e);a<0||t.splice(a,1)}enableHotkeys(){this.addEventListener("keydown",iJ(this,$,j))}disableHotkeys(){this.removeEventListener("keydown",iJ(this,$,j)),this.removeEventListener("keyup",iz(this,B))}get hotkeys(){return iz(this,R)}set hotkeys(e){aB(this,i4,e)}keyboardShortcutHandler(e){var t,a,i,r,s,n,o,l,d;let u,h,c,m=e.target;if(!((null!=(i=null!=(a=null==(t=m.getAttribute(re))?void 0:t.split(" "))?a:null==m?void 0:m.keysUsed)?i:[]).map(e=>"Space"===e?" ":e).filter(Boolean).includes(e.key)||iz(this,R).contains(`no${e.key.toLowerCase()}`)||" "===e.key&&iz(this,R).contains("nospace"))&&!(e.shiftKey&&("/"===e.key||"?"===e.key)&&iz(this,R).contains("noshift+/")))switch(e.key){case" ":case"k":u=iz(this,x).getState().mediaPaused?tG.MEDIA_PLAY_REQUEST:tG.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new ay.CustomEvent(u,{composed:!0,bubbles:!0}));break;case"m":u="off"===this.mediaStore.getState().mediaVolumeLevel?tG.MEDIA_UNMUTE_REQUEST:tG.MEDIA_MUTE_REQUEST,this.dispatchEvent(new ay.CustomEvent(u,{composed:!0,bubbles:!0}));break;case"f":u=this.mediaStore.getState().mediaIsFullscreen?tG.MEDIA_EXIT_FULLSCREEN_REQUEST:tG.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new ay.CustomEvent(u,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new ay.CustomEvent(tG.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let e=this.hasAttribute(i5)?+this.getAttribute(i5):10;h=Math.max((null!=(r=this.mediaStore.getState().mediaCurrentTime)?r:0)-e,0),c=new ay.CustomEvent(tG.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"ArrowRight":case"l":{let e=this.hasAttribute(i6)?+this.getAttribute(i6):10;h=Math.max((null!=(s=this.mediaStore.getState().mediaCurrentTime)?s:0)+e,0),c=new ay.CustomEvent(tG.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"ArrowUp":{let e=this.hasAttribute(i9)?+this.getAttribute(i9):.025;h=Math.min((null!=(n=this.mediaStore.getState().mediaVolume)?n:1)+e,1),c=new ay.CustomEvent(tG.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"ArrowDown":{let e=this.hasAttribute(i8)?+this.getAttribute(i8):.025;h=Math.max((null!=(o=this.mediaStore.getState().mediaVolume)?o:1)-e,0),c=new ay.CustomEvent(tG.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break}case"<":h=Math.max((null!=(l=this.mediaStore.getState().mediaPlaybackRate)?l:1)-.25,.25).toFixed(2),c=new ay.CustomEvent(tG.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break;case">":h=Math.min((null!=(d=this.mediaStore.getState().mediaPlaybackRate)?d:1)+.25,2).toFixed(2),c=new ay.CustomEvent(tG.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:h}),this.dispatchEvent(c);break;case"/":case"?":e.shiftKey&&iJ(this,K,F).call(this);break;case"p":u=this.mediaStore.getState().mediaIsPip?tG.MEDIA_EXIT_PIP_REQUEST:tG.MEDIA_ENTER_PIP_REQUEST,c=new ay.CustomEvent(u,{composed:!0,bubbles:!0}),this.dispatchEvent(c)}}}R=new WeakMap,D=new WeakMap,x=new WeakMap,P=new WeakMap,N=new WeakMap,O=new WeakMap,U=new WeakMap,H=new WeakMap,V=new WeakSet,W=function(){var e;this.mediaStore=(({media:e,fullscreenElement:t,documentElement:a,stateMediator:i=iK,requestMap:r=iG,options:s={},monitorStateOwnersOnlyWithSubscriptions:n=!0})=>{let o,l=[],d={options:{...s}},u=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),h=e=>{void 0==e||iU(e,u)||(u=Object.freeze({...u,...e}),l.forEach(e=>e(u)))},c=()=>{h(Object.entries(i).reduce((e,[t,{get:a}])=>(e[t]=a(d),e),{}))},m={},p=async(e,t)=>{var a,r,s,u,p,v,E,g,b,y,f,w,M,A,_,k;let I=!!o;if(o={...d,...null!=o?o:{},...e},I)return;await i$(...Object.values(e));let T=l.length>0&&0===t&&n,C=d.media!==o.media,L=(null==(a=d.media)?void 0:a.textTracks)!==(null==(r=o.media)?void 0:r.textTracks),S=(null==(s=d.media)?void 0:s.videoRenditions)!==(null==(u=o.media)?void 0:u.videoRenditions),R=(null==(p=d.media)?void 0:p.audioTracks)!==(null==(v=o.media)?void 0:v.audioTracks),D=(null==(E=d.media)?void 0:E.remote)!==(null==(g=o.media)?void 0:g.remote),x=d.documentElement!==o.documentElement,P=!!d.media&&(C||T),N=!!(null==(b=d.media)?void 0:b.textTracks)&&(L||T),O=!!(null==(y=d.media)?void 0:y.videoRenditions)&&(S||T),U=!!(null==(f=d.media)?void 0:f.audioTracks)&&(R||T),H=!!(null==(w=d.media)?void 0:w.remote)&&(D||T),V=!!d.documentElement&&(x||T),W=P||N||O||U||H||V,B=0===l.length&&1===t&&n,$=!!o.media&&(C||B),j=!!(null==(M=o.media)?void 0:M.textTracks)&&(L||B),K=!!(null==(A=o.media)?void 0:A.videoRenditions)&&(S||B),F=!!(null==(_=o.media)?void 0:_.audioTracks)&&(R||B),G=!!(null==(k=o.media)?void 0:k.remote)&&(D||B),q=!!o.documentElement&&(x||B),Q=$||j||K||F||G||q;if(!(W||Q)){Object.entries(o).forEach(([e,t])=>{d[e]=t}),c(),o=void 0;return}Object.entries(i).forEach(([e,{get:t,mediaEvents:a=[],textTracksEvents:i=[],videoRenditionsEvents:r=[],audioTracksEvents:s=[],remoteEvents:n=[],rootEvents:l=[],stateOwnersUpdateHandlers:u=[]}])=>{let c;m[e]||(m[e]={});let p=a=>{h({[e]:t(d,a)})};c=m[e].mediaEvents,a.forEach(t=>{c&&P&&(d.media.removeEventListener(t,c),m[e].mediaEvents=void 0),$&&(o.media.addEventListener(t,p),m[e].mediaEvents=p)}),c=m[e].textTracksEvents,i.forEach(t=>{var a,i;c&&N&&(null==(a=d.media.textTracks)||a.removeEventListener(t,c),m[e].textTracksEvents=void 0),j&&(null==(i=o.media.textTracks)||i.addEventListener(t,p),m[e].textTracksEvents=p)}),c=m[e].videoRenditionsEvents,r.forEach(t=>{var a,i;c&&O&&(null==(a=d.media.videoRenditions)||a.removeEventListener(t,c),m[e].videoRenditionsEvents=void 0),K&&(null==(i=o.media.videoRenditions)||i.addEventListener(t,p),m[e].videoRenditionsEvents=p)}),c=m[e].audioTracksEvents,s.forEach(t=>{var a,i;c&&U&&(null==(a=d.media.audioTracks)||a.removeEventListener(t,c),m[e].audioTracksEvents=void 0),F&&(null==(i=o.media.audioTracks)||i.addEventListener(t,p),m[e].audioTracksEvents=p)}),c=m[e].remoteEvents,n.forEach(t=>{var a,i;c&&H&&(null==(a=d.media.remote)||a.removeEventListener(t,c),m[e].remoteEvents=void 0),G&&(null==(i=o.media.remote)||i.addEventListener(t,p),m[e].remoteEvents=p)}),c=m[e].rootEvents,l.forEach(t=>{c&&V&&(d.documentElement.removeEventListener(t,c),m[e].rootEvents=void 0),q&&(o.documentElement.addEventListener(t,p),m[e].rootEvents=p)});let v=m[e].stateOwnersUpdateHandlers;if(v&&W&&(Array.isArray(v)?v:[v]).forEach(e=>{"function"==typeof e&&e()}),Q){let t=u.map(e=>e(p,o)).filter(e=>"function"==typeof e);m[e].stateOwnersUpdateHandlers=1===t.length?t[0]:t}else W&&(m[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(o).forEach(([e,t])=>{d[e]=t}),c(),o=void 0};return p({media:e,fullscreenElement:t,documentElement:a,options:s}),{dispatch(e){let{type:t,detail:a}=e;r[t]&&null==u.mediaErrorCode?h(r[t](i,d,e)):"mediaelementchangerequest"===t?p({media:a}):"fullscreenelementchangerequest"===t?p({fullscreenElement:a}):"documentelementchangerequest"===t?p({documentElement:a}):"optionschangerequest"===t&&(Object.entries(null!=a?a:{}).forEach(([e,t])=>{d.options[e]=t}),c())},getState:()=>u,subscribe:e=>(p({},l.length+1),l.push(e),e(u),()=>{let t=l.indexOf(e);t>=0&&(p({},l.length-1),l.splice(t,1))})}})({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(i0),defaultDuration:this.hasAttribute(i3)?+this.getAttribute(i3):void 0,defaultStreamType:null!=(e=this.getAttribute(i2))?e:void 0,liveEdgeOffset:this.hasAttribute(ri)?+this.getAttribute(ri):void 0,seekToLiveOffset:this.hasAttribute(ru)?+this.getAttribute(ru):this.hasAttribute(ri)?+this.getAttribute(ri):void 0,noAutoSeekToLive:this.hasAttribute(rr),noVolumePref:this.hasAttribute(rd),noMutedPref:this.hasAttribute(ro),noSubtitlesLangPref:this.hasAttribute(rl)}})},B=new WeakMap,$=new WeakSet,j=function(e){var t;let{metaKey:a,altKey:i,key:r,shiftKey:s}=e,n=s&&("/"===r||"?"===r);if(n&&(null==(t=iz(this,P))?void 0:t.open)||a||i||!n&&!i1.includes(r))return void this.removeEventListener("keyup",iz(this,B));let o=e.target,l=o instanceof HTMLElement&&("media-volume-range"===o.tagName.toLowerCase()||"media-time-range"===o.tagName.toLowerCase());![" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r)||iz(this,R).contains(`no${r.toLowerCase()}`)||" "===r&&iz(this,R).contains("nospace")||l||e.preventDefault(),this.addEventListener("keyup",iz(this,B),{once:!0})},K=new WeakSet,F=function(){iz(this,P)||(iX(this,P,af.createElement("media-keyboard-shortcuts-dialog")),this.appendChild(iz(this,P))),iz(this,P).open=!0};let rc=Object.values(tz),rm=Object.values(tQ),rp=e=>{var t,a,i,r;let{observedAttributes:s}=e.constructor;!s&&(null==(t=e.nodeName)?void 0:t.includes("-"))&&(ay.customElements.upgrade(e),{observedAttributes:s}=e.constructor);let n=null==(r=null==(i=null==(a=null==e?void 0:e.getAttribute)?void 0:a.call(e,tq.MEDIA_CHROME_ATTRIBUTES))?void 0:i.split)?void 0:r.call(i,/\s+/);return Array.isArray(s||n)?(s||n).filter(e=>rc.includes(e)):[]},rv=e=>{var t,a;return(null==(t=e.nodeName)?void 0:t.includes("-"))&&ay.customElements.get(null==(a=e.nodeName)?void 0:a.toLowerCase())&&!(e instanceof ay.customElements.get(e.nodeName.toLowerCase()))&&ay.customElements.upgrade(e),rm.some(t=>t in e)||!!rp(e).length},rE=e=>{var t;return null==(t=null==e?void 0:e.join)?void 0:t.call(e,":")},rg={[tz.MEDIA_SUBTITLES_LIST]:ic,[tz.MEDIA_SUBTITLES_SHOWING]:ic,[tz.MEDIA_SEEKABLE]:rE,[tz.MEDIA_BUFFERED]:e=>null==e?void 0:e.map(rE).join(" "),[tz.MEDIA_PREVIEW_COORDS]:e=>null==e?void 0:e.join(" "),[tz.MEDIA_RENDITION_LIST]:function(e){return null==e?void 0:e.map(t6).join(" ")},[tz.MEDIA_AUDIO_TRACK_LIST]:function(e){return null==e?void 0:e.map(t8).join(" ")}},rb=async(e,t,a)=>{var i,r;if(e.isConnected||await ae(0),"boolean"==typeof a||null==a)return aV(e,t,a);if("number"==typeof a)return aU(e,t,a);if("string"==typeof a)return aB(e,t,a);if(Array.isArray(a)&&!a.length)return e.removeAttribute(t);let s=null!=(r=null==(i=rg[t])?void 0:i.call(rg,a))?r:a;return e.setAttribute(t,s)},ry=(e,t)=>{var a;if(null==(a=e.closest)?void 0:a.call(e,'*[slot="media"]'))return;let i=(e,t)=>{var a,i;rv(e)&&t(e);let{children:r=[]}=null!=e?e:{};[...r,...null!=(i=null==(a=null==e?void 0:e.shadowRoot)?void 0:a.children)?i:[]].forEach(e=>ry(e,t))},r=null==e?void 0:e.nodeName.toLowerCase();r.includes("-")&&!rv(e)?ay.customElements.whenDefined(r).then(()=>{i(e,t)}):i(e,t)},rf=(e,t,a)=>{e.forEach(e=>{if(t in e){e[t]=a;return}let i=rp(e),r=t.toLowerCase();i.includes(r)&&rb(e,r,a)})},rw=(e,t,a)=>{ry(e,t);let i=e=>{var a;t(null!=(a=null==e?void 0:e.composedPath()[0])?a:e.target)},r=e=>{var t;a(null!=(t=null==e?void 0:e.composedPath()[0])?t:e.target)};e.addEventListener(tG.REGISTER_MEDIA_STATE_RECEIVER,i),e.addEventListener(tG.UNREGISTER_MEDIA_STATE_RECEIVER,r);let s=[],n=e=>{let i=e.target;"media"!==i.name&&(s.forEach(e=>ry(e,a)),(s=[...i.assignedElements({flatten:!0})]).forEach(e=>ry(e,t)))};e.addEventListener("slotchange",n);let o=new MutationObserver(e=>{e.forEach(e=>{let{addedNodes:i=[],removedNodes:r=[],type:s,target:n,attributeName:o}=e;"childList"===s?(Array.prototype.forEach.call(i,e=>ry(e,t)),Array.prototype.forEach.call(r,e=>ry(e,a))):"attributes"===s&&o===tq.MEDIA_CHROME_ATTRIBUTES&&(rv(n)?t(n):a(n))})});return o.observe(e,{childList:!0,attributes:!0,subtree:!0}),()=>{ry(e,a),e.removeEventListener("slotchange",n),o.disconnect(),e.removeEventListener(tG.REGISTER_MEDIA_STATE_RECEIVER,i),e.removeEventListener(tG.UNREGISTER_MEDIA_STATE_RECEIVER,r)}};ay.customElements.get("media-controller")||ay.customElements.define("media-controller",rh);try{var rM="u">typeof window?window:e.g;rM._sentryModuleMetadata=rM._sentryModuleMetadata||{},rM._sentryModuleMetadata[(new rM.Error).stack]=Object.assign({},rM._sentryModuleMetadata[(new rM.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let rA="placement",r_="bounds";class rk extends ay.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e,t;if(!ax(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let a=this.placement;if("left"===a||"right"===a)return void this.style.removeProperty("--media-tooltip-offset-x");let i=getComputedStyle(this),r=null!=(e=aD(this,"#"+this.bounds))?e:null!=(t=function(e){var t,a,i;let{MEDIA_CONTROLLER:r}=tq,s=e.getAttribute(r);if(s){let r;return null==(t=(r=null==(i=null==(a=e)?void 0:a.getRootNode)?void 0:i.call(a))instanceof ShadowRoot||r instanceof Document?r:null)?void 0:t.getElementById(s)}}(this))?t:aD(this,"media-controller");if(!r)return;let{x:s,width:n}=r.getBoundingClientRect(),{x:o,width:l}=this.getBoundingClientRect(),d=i.getPropertyValue("--media-tooltip-offset-x"),u=d?parseFloat(d.replace("px","")):0,h=i.getPropertyValue("--media-tooltip-container-margin"),c=h?parseFloat(h.replace("px","")):0,m=o-s+u-c,p=o+l-(s+n)+u+c;m<0?this.style.setProperty("--media-tooltip-offset-x",`${m}px`):p>0?this.style.setProperty("--media-tooltip-offset-x",`${p}px`):this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[rA,r_]}get placement(){return aW(this,rA)}set placement(e){aB(this,rA,e)}get bounds(){return aW(this,r_)}set bounds(e){aB(this,r_,e)}}rk.shadowRootOptions={mode:"open"},rk.getTemplateHTML=function(e){return`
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
  `},ay.customElements.get("media-tooltip")||ay.customElements.define("media-tooltip",rk);try{var rI="u">typeof window?window:e.g;rI._sentryModuleMetadata=rI._sentryModuleMetadata||{},rI._sentryModuleMetadata[(new rI.Error).stack]=Object.assign({},rI._sentryModuleMetadata[(new rI.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var rT=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},rC=(e,t,a)=>(rT(e,t,"read from private field"),a?a.call(e):t.get(e)),rL=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},rS=(e,t,a,i)=>(rT(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);let rR="tooltipplacement",rD="disabled",rx="notooltip";class rP extends ay.HTMLElement{constructor(){if(super(),rL(this,Y),rL(this,G,void 0),this.preventClick=!1,this.tooltipEl=null,rL(this,q,e=>{this.preventClick||this.handleClick(e),setTimeout(rC(this,Q),0)}),rL(this,Q,()=>{var e,t;null==(t=null==(e=this.tooltipEl)?void 0:e.updateXOffset)||t.call(e)}),rL(this,Z,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener("keyup",rC(this,Z))}),rL(this,z,e=>{let{metaKey:t,altKey:a,key:i}=e;t||a||!this.keysUsed.includes(i)?this.removeEventListener("keyup",rC(this,Z)):this.addEventListener("keyup",rC(this,Z),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",rR,tq.MEDIA_CONTROLLER,tz.MEDIA_LANG]}enable(){this.addEventListener("click",rC(this,q)),this.addEventListener("keydown",rC(this,z)),this.tabIndex=0}disable(){this.removeEventListener("click",rC(this,q)),this.removeEventListener("keydown",rC(this,z)),this.removeEventListener("keyup",rC(this,Z)),this.tabIndex=-1}attributeChangedCallback(e,t,a){var i,r,s,n,o;e===tq.MEDIA_CONTROLLER?(t&&(null==(r=null==(i=rC(this,G))?void 0:i.unassociateElement)||r.call(i,this),rS(this,G,null)),a&&this.isConnected&&(rS(this,G,null==(s=this.getRootNode())?void 0:s.getElementById(a)),null==(o=null==(n=rC(this,G))?void 0:n.associateElement)||o.call(n,this))):"disabled"===e&&a!==t?null==a?this.enable():this.disable():e===rR&&this.tooltipEl&&a!==t?this.tooltipEl.placement=a:e===tz.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),rC(this,Q).call(this)}connectedCallback(){var e,t,a;let{style:i}=aP(this.shadowRoot,":host");i.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let r=this.getAttribute(tq.MEDIA_CONTROLLER);r&&(rS(this,G,null==(e=this.getRootNode())?void 0:e.getElementById(r)),null==(a=null==(t=rC(this,G))?void 0:t.associateElement)||a.call(t,this)),ay.customElements.whenDefined("media-tooltip").then(()=>{var e,t;return(e=Y,t=X,rT(this,e,"access private method"),t).call(this)})}disconnectedCallback(){var e,t;this.disable(),null==(t=null==(e=rC(this,G))?void 0:e.unassociateElement)||t.call(e,this),rS(this,G,null),this.removeEventListener("mouseenter",rC(this,Q)),this.removeEventListener("focus",rC(this,Q)),this.removeEventListener("click",rC(this,q))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return aW(this,rR)}set tooltipPlacement(e){aB(this,rR,e)}get mediaController(){return aW(this,tq.MEDIA_CONTROLLER)}set mediaController(e){aB(this,tq.MEDIA_CONTROLLER,e)}get disabled(){return aH(this,rD)}set disabled(e){aV(this,rD,e)}get noTooltip(){return aH(this,rx)}set noTooltip(e){aV(this,rx,e)}handleClick(e){}}G=new WeakMap,q=new WeakMap,Q=new WeakMap,Z=new WeakMap,z=new WeakMap,Y=new WeakSet,X=function(){this.addEventListener("mouseenter",rC(this,Q)),this.addEventListener("focus",rC(this,Q)),this.addEventListener("click",rC(this,q));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},rP.shadowRootOptions={mode:"open"},rP.getTemplateHTML=function(e,t={}){return`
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
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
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

    ${this.getSlotTemplateHTML(e,t)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${rk.shadowRootOptions.mode}">
          ${rk.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},rP.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},rP.getTooltipContentHTML=function(){return""},ay.customElements.get("media-chrome-button")||ay.customElements.define("media-chrome-button",rP);try{var rN="u">typeof window?window:e.g;rN._sentryModuleMetadata=rN._sentryModuleMetadata||{},rN._sentryModuleMetadata[(new rN.Error).stack]=Object.assign({},rN._sentryModuleMetadata[(new rN.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let rO=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,rU=e=>{let t=e.mediaIsAirplaying?as("stop airplay"):as("start airplay");e.setAttribute("aria-label",t)};class rH extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_IS_AIRPLAYING,tz.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),rU(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_IS_AIRPLAYING&&rU(this)}get mediaIsAirplaying(){return aH(this,tz.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){aV(this,tz.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return aW(this,tz.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){aB(this,tz.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new ay.CustomEvent(tG.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}}rH.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tz.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${tz.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tz.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${tz.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${rO}</slot>
      <slot name="exit">${rO}</slot>
    </slot>
  `},rH.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${as("start airplay")}</slot>
    <slot name="tooltip-exit">${as("stop airplay")}</slot>
  `},ay.customElements.get("media-airplay-button")||ay.customElements.define("media-airplay-button",rH);try{var rV="u">typeof window?window:e.g;rV._sentryModuleMetadata=rV._sentryModuleMetadata||{},rV._sentryModuleMetadata[(new rV.Error).stack]=Object.assign({},rV._sentryModuleMetadata[(new rV.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let rW=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,rB=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,r$=e=>{var t;e.setAttribute("aria-checked",(!!(null==(t=e.mediaSubtitlesShowing)?void 0:t.length)||e.hasAttribute(tz.MEDIA_SUBTITLES_SHOWING)).toString())};class rj extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_SUBTITLES_LIST,tz.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","button"),this.setAttribute("aria-label",as("closed captions")),r$(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_SUBTITLES_SHOWING&&r$(this)}get mediaSubtitlesList(){return rK(this,tz.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){rF(this,tz.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return rK(this,tz.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){rF(this,tz.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new ay.CustomEvent(tG.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}rj.getSlotTemplateHTML=function(e){return`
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
      <slot name="on">${rW}</slot>
      <slot name="off">${rB}</slot>
    </slot>
  `},rj.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${as("Enable captions")}</slot>
    <slot name="tooltip-disable">${as("Disable captions")}</slot>
  `};let rK=(e,t)=>{let a=e.getAttribute(t);return a?id(a):[]},rF=(e,t,a)=>{if(!(null==a?void 0:a.length))return void e.removeAttribute(t);let i=ic(a);e.getAttribute(t)!==i&&e.setAttribute(t,i)};ay.customElements.get("media-captions-button")||ay.customElements.define("media-captions-button",rj);try{var rG="u">typeof window?window:e.g;rG._sentryModuleMetadata=rG._sentryModuleMetadata||{},rG._sentryModuleMetadata[(new rG.Error).stack]=Object.assign({},rG._sentryModuleMetadata[(new rG.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let rq=e=>{let t=e.mediaIsCasting?as("stop casting"):as("start casting");e.setAttribute("aria-label",t)};class rQ extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_IS_CASTING,tz.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),rq(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_IS_CASTING&&rq(this)}get mediaIsCasting(){return aH(this,tz.MEDIA_IS_CASTING)}set mediaIsCasting(e){aV(this,tz.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return aW(this,tz.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){aB(this,tz.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?tG.MEDIA_EXIT_CAST_REQUEST:tG.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new ay.CustomEvent(e,{composed:!0,bubbles:!0}))}}rQ.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tz.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${tz.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tz.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${tz.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
      <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
    </slot>
  `},rQ.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${as("Start casting")}</slot>
    <slot name="tooltip-exit">${as("Stop casting")}</slot>
  `},ay.customElements.get("media-cast-button")||ay.customElements.define("media-cast-button",rQ);try{var rZ="u">typeof window?window:e.g;rZ._sentryModuleMetadata=rZ._sentryModuleMetadata||{},rZ._sentryModuleMetadata[(new rZ.Error).stack]=Object.assign({},rZ._sentryModuleMetadata[(new rZ.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var rz=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},rY=(e,t,a)=>(rz(e,t,"read from private field"),a?a.call(e):t.get(e)),rX=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},rJ=(e,t,a,i)=>(rz(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a),r1=(e,t,a)=>(rz(e,t,"access private method"),a);let r0="open";class r2 extends ay.HTMLElement{constructor(){super(),rX(this,ea),rX(this,er),rX(this,en),rX(this,el),rX(this,eu),rX(this,ec),rX(this,J,!1),rX(this,ee,null),rX(this,et,null)}static get observedAttributes(){return[r0,"anchor"]}get open(){return aH(this,r0)}set open(e){aV(this,r0,e)}handleEvent(e){switch(e.type){case"invoke":r1(this,el,ed).call(this,e);break;case"focusout":r1(this,eu,eh).call(this,e);break;case"keydown":r1(this,ec,em).call(this,e)}}connectedCallback(){r1(this,ea,ei).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,t,a){r1(this,ea,ei).call(this),e===r0&&a!==t&&(this.open?r1(this,er,es).call(this):r1(this,en,eo).call(this))}focus(){rJ(this,ee,function e(t=document){var a;let i=null==t?void 0:t.activeElement;return i?null!=(a=e(i.shadowRoot))?a:i:null}());let e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||t)return;let a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==a||a.focus()}get keysUsed(){return["Escape","Tab"]}}J=new WeakMap,ee=new WeakMap,et=new WeakMap,ea=new WeakSet,ei=function(){if(!rY(this,J)&&(rJ(this,J,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=aP(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}},er=new WeakSet,es=function(){var e;null==(e=rY(this,et))||e.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},en=new WeakSet,eo=function(){var e;null==(e=rY(this,et))||e.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},el=new WeakSet,ed=function(e){rJ(this,et,e.relatedTarget),aR(this,e.relatedTarget)||(this.open=!this.open)},eu=new WeakSet,eh=function(e){var t;!aR(this,e.relatedTarget)&&(null==(t=rY(this,ee))||t.focus(),rY(this,et)&&rY(this,et)!==e.relatedTarget&&this.open&&(this.open=!1))},ec=new WeakSet,em=function(e){var t,a,i,r,s;let{key:n,ctrlKey:o,altKey:l,metaKey:d}=e;o||l||d||this.keysUsed.includes(n)&&(e.preventDefault(),e.stopPropagation(),"Tab"===n?(e.shiftKey?null==(a=null==(t=this.previousElementSibling)?void 0:t.focus)||a.call(t):null==(r=null==(i=this.nextElementSibling)?void 0:i.focus)||r.call(i),this.blur()):"Escape"===n&&(null==(s=rY(this,ee))||s.focus(),this.open=!1))},r2.shadowRootOptions={mode:"open"},r2.getTemplateHTML=function(e){return`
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
    ${this.getSlotTemplateHTML(e)}
  `},r2.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},ay.customElements.get("media-chrome-dialog")||ay.customElements.define("media-chrome-dialog",r2);try{var r3="u">typeof window?window:e.g;r3._sentryModuleMetadata=r3._sentryModuleMetadata||{},r3._sentryModuleMetadata[(new r3.Error).stack]=Object.assign({},r3._sentryModuleMetadata[(new r3.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var r7=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},r4=(e,t,a)=>(r7(e,t,"read from private field"),a?a.call(e):t.get(e)),r5=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},r6=(e,t,a,i)=>(r7(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a),r8=(e,t,a)=>(r7(e,t,"access private method"),a);class r9 extends ay.HTMLElement{constructor(){if(super(),r5(this,eA),r5(this,ek),r5(this,eT),r5(this,eL),r5(this,eR),r5(this,ex),r5(this,eN),r5(this,eU),r5(this,ep,void 0),r5(this,ev,void 0),r5(this,eE,void 0),r5(this,eg,void 0),r5(this,eb,{}),r5(this,ey,[]),r5(this,ef,()=>{if(this.range.matches(":focus-visible")){let{style:e}=aP(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),r5(this,ew,()=>{let{style:e}=aP(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),r5(this,eM,()=>{let e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector("#container"),r6(this,eE,this.shadowRoot.querySelector("#startpoint")),r6(this,eg,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",tq.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,a){var i,r,s,n,o;e===tq.MEDIA_CONTROLLER?(t&&(null==(r=null==(i=r4(this,ep))?void 0:i.unassociateElement)||r.call(i,this),r6(this,ep,null)),a&&this.isConnected&&(r6(this,ep,null==(s=this.getRootNode())?void 0:s.getElementById(a)),null==(o=null==(n=r4(this,ep))?void 0:n.associateElement)||o.call(n,this))):("disabled"===e||"aria-disabled"===e&&t!==a)&&(null==a?(this.range.removeAttribute(e),r8(this,ek,eI).call(this)):(this.range.setAttribute(e,a),r8(this,eT,eC).call(this)))}connectedCallback(){var e,t,a;let{style:i}=aP(this.shadowRoot,":host");i.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),r4(this,eb).pointer=aP(this.shadowRoot,"#pointer"),r4(this,eb).progress=aP(this.shadowRoot,"#progress"),r4(this,eb).thumb=aP(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),r4(this,eb).activeSegment=aP(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let r=this.getAttribute(tq.MEDIA_CONTROLLER);r&&(r6(this,ep,null==(e=this.getRootNode())?void 0:e.getElementById(r)),null==(a=null==(t=r4(this,ep))?void 0:t.associateElement)||a.call(t,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",r4(this,ef)),this.shadowRoot.addEventListener("focusout",r4(this,ew)),r8(this,ek,eI).call(this),ak(this.container,r4(this,eM))}disconnectedCallback(){var e,t;r8(this,eT,eC).call(this),null==(t=null==(e=r4(this,ep))?void 0:e.unassociateElement)||t.call(e,this),r6(this,ep,null),this.shadowRoot.removeEventListener("focusin",r4(this,ef)),this.shadowRoot.removeEventListener("focusout",r4(this,ew)),aI(this.container,r4(this,eM))}updatePointerBar(e){var t;null==(t=r4(this,eb).pointer)||t.style.setProperty("width",`${100*this.getPointerRatio(e)}%`)}updateBar(){var e,t;let a=100*this.range.valueAsNumber;null==(e=r4(this,eb).progress)||e.style.setProperty("width",`${a}%`),null==(t=r4(this,eb).thumb)||t.style.setProperty("left",`${a}%`)}updateSegments(e){let t=this.shadowRoot.querySelector("#segments-clipping");if(t.textContent="",this.container.classList.toggle("segments",!!(null==e?void 0:e.length)),!(null==e?void 0:e.length))return;let a=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];r6(this,ey,[...a]);let i=a.pop();for(let[e,r]of a.entries()){let[s,n]=[0===e,e===a.length-1],o=s?"calc(var(--segments-gap) / -1)":`${100*r}%`,l=n?i:a[e+1],d=`calc(${(l-r)*100}%${s||n?"":" - var(--segments-gap)"})`,u=af.createElementNS("http://www.w3.org/2000/svg","rect"),h=aN(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);h.style.setProperty("x",o),h.style.setProperty("width",d),t.append(u)}}getPointerRatio(e){var t,a,i,r;let s,n,o;return t=e.clientX,a=e.clientY,i=r4(this,eE).getBoundingClientRect(),s=(r=r4(this,eg).getBoundingClientRect()).x-i.x,0==(o=s*s+(n=r.y-i.y)*n)?0:Math.max(0,Math.min(1,((t-i.x)*s+(a-i.y)*n)/o))}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":r8(this,eU,eH).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":r8(this,eR,eD).call(this,e);break;case"pointerdown":r8(this,eL,eS).call(this,e);break;case"pointerup":r8(this,ex,eP).call(this);break;case"pointerleave":r8(this,eN,eO).call(this)}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}ep=new WeakMap,ev=new WeakMap,eE=new WeakMap,eg=new WeakMap,eb=new WeakMap,ey=new WeakMap,ef=new WeakMap,ew=new WeakMap,eM=new WeakMap,eA=new WeakSet,e_=function(e){let t=r4(this,eb).activeSegment;if(!t)return;let a=this.getPointerRatio(e),i=r4(this,ey).findIndex((e,t,i)=>{let r=i[t+1];return null!=r&&a>=e&&a<=r}),r=`#segments-clipping rect:nth-child(${i+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},ek=new WeakSet,eI=function(){!this.hasAttribute("disabled")&&this.isConnected&&(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},eT=new WeakSet,eC=function(){var e,t;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),null==(e=ay.window)||e.removeEventListener("pointerup",this),null==(t=ay.window)||t.removeEventListener("pointermove",this)},eL=new WeakSet,eS=function(e){var t;r6(this,ev,e.composedPath().includes(this.range)),null==(t=ay.window)||t.addEventListener("pointerup",this,{once:!0})},eR=new WeakSet,eD=function(e){var t;"mouse"!==e.pointerType&&r8(this,eL,eS).call(this,e),this.addEventListener("pointerleave",this,{once:!0}),null==(t=ay.window)||t.addEventListener("pointermove",this)},ex=new WeakSet,eP=function(){var e;null==(e=ay.window)||e.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},eN=new WeakSet,eO=function(){var e,t;this.removeEventListener("pointerleave",this),null==(e=ay.window)||e.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),null==(t=r4(this,eb).activeSegment)||t.style.removeProperty("transform")},eU=new WeakSet,eH=function(e){("pen"!==e.pointerType||0!==e.buttons)&&(this.toggleAttribute("dragging",1===e.buttons||"mouse"!==e.pointerType),this.updatePointerBar(e),r8(this,eA,e_).call(this,e),this.dragging&&("mouse"!==e.pointerType||!r4(this,ev))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))},r9.shadowRootOptions={mode:"open"},r9.getTemplateHTML=function(e){return`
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
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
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
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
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

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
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
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(e)}
    </div>
    <div id="rightgap"></div>
  `},r9.getContainerTemplateHTML=function(e){return""},ay.customElements.get("media-chrome-range")||ay.customElements.define("media-chrome-range",r9);try{var se="u">typeof window?window:e.g;se._sentryModuleMetadata=se._sentryModuleMetadata||{},se._sentryModuleMetadata[(new se.Error).stack]=Object.assign({},se._sentryModuleMetadata[(new se.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var st=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},sa=(e,t,a)=>(st(e,t,"read from private field"),a?a.call(e):t.get(e)),si=(e,t,a,i)=>(st(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);class sr extends ay.HTMLElement{constructor(){super();var e=eV;if(e.has(this))throw TypeError("Cannot add the same private member more than once");if(e instanceof WeakSet?e.add(this):e.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tq.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,a){var i,r,s,n,o;e===tq.MEDIA_CONTROLLER&&(t&&(null==(r=null==(i=sa(this,eV))?void 0:i.unassociateElement)||r.call(i,this),si(this,eV,null)),a&&this.isConnected&&(si(this,eV,null==(s=this.getRootNode())?void 0:s.getElementById(a)),null==(o=null==(n=sa(this,eV))?void 0:n.associateElement)||o.call(n,this)))}connectedCallback(){var e,t,a;let i=this.getAttribute(tq.MEDIA_CONTROLLER);i&&(si(this,eV,null==(e=this.getRootNode())?void 0:e.getElementById(i)),null==(a=null==(t=sa(this,eV))?void 0:t.associateElement)||a.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=sa(this,eV))?void 0:e.unassociateElement)||t.call(e,this),si(this,eV,null)}}eV=new WeakMap,sr.shadowRootOptions={mode:"open"},sr.getTemplateHTML=function(e){return`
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
  `},ay.customElements.get("media-control-bar")||ay.customElements.define("media-control-bar",sr);try{var ss="u">typeof window?window:e.g;ss._sentryModuleMetadata=ss._sentryModuleMetadata||{},ss._sentryModuleMetadata[(new ss.Error).stack]=Object.assign({},ss._sentryModuleMetadata[(new ss.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var sn=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},so=(e,t,a)=>(sn(e,t,"read from private field"),a?a.call(e):t.get(e)),sl=(e,t,a,i)=>(sn(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);class sd extends ay.HTMLElement{constructor(){super();var e=eW;if(e.has(this))throw TypeError("Cannot add the same private member more than once");if(e instanceof WeakSet?e.add(this):e.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tq.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,a){var i,r,s,n,o;e===tq.MEDIA_CONTROLLER&&(t&&(null==(r=null==(i=so(this,eW))?void 0:i.unassociateElement)||r.call(i,this),sl(this,eW,null)),a&&this.isConnected&&(sl(this,eW,null==(s=this.getRootNode())?void 0:s.getElementById(a)),null==(o=null==(n=so(this,eW))?void 0:n.associateElement)||o.call(n,this)))}connectedCallback(){var e,t,a;let{style:i}=aP(this.shadowRoot,":host");i.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let r=this.getAttribute(tq.MEDIA_CONTROLLER);r&&(sl(this,eW,null==(e=this.getRootNode())?void 0:e.getElementById(r)),null==(a=null==(t=so(this,eW))?void 0:t.associateElement)||a.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=so(this,eW))?void 0:e.unassociateElement)||t.call(e,this),sl(this,eW,null)}}eW=new WeakMap,sd.shadowRootOptions={mode:"open"},sd.getTemplateHTML=function(e,t={}){return`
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
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}
  `},sd.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},ay.customElements.get("media-text-display")||ay.customElements.define("media-text-display",sd);try{var su="u">typeof window?window:e.g;su._sentryModuleMetadata=su._sentryModuleMetadata||{},su._sentryModuleMetadata[(new su.Error).stack]=Object.assign({},su._sentryModuleMetadata[(new su.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var sh=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},sc=(e,t,a)=>(sh(e,t,"read from private field"),a?a.call(e):t.get(e));class sm extends sd{constructor(){super();var e,t,a,i=eB;if(i.has(this))throw TypeError("Cannot add the same private member more than once");i instanceof WeakSet?i.add(this):i.set(this,void 0),t=eB,a=this.shadowRoot.querySelector("slot"),sh(this,t,"write to private field"),t.set(this,a),sc(this,eB).textContent=ad(null!=(e=this.mediaDuration)?e:0)}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_DURATION]}attributeChangedCallback(e,t,a){e===tz.MEDIA_DURATION&&(sc(this,eB).textContent=ad(+a)),super.attributeChangedCallback(e,t,a)}get mediaDuration(){return aO(this,tz.MEDIA_DURATION)}set mediaDuration(e){aU(this,tz.MEDIA_DURATION,e)}}eB=new WeakMap,sm.getSlotTemplateHTML=function(e,t){return`
    <slot>${ad(t.mediaDuration)}</slot>
  `},ay.customElements.get("media-duration-display")||ay.customElements.define("media-duration-display",sm);try{var sp="u">typeof window?window:e.g;sp._sentryModuleMetadata=sp._sentryModuleMetadata||{},sp._sentryModuleMetadata[(new sp.Error).stack]=Object.assign({},sp._sentryModuleMetadata[(new sp.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let sv={2:as("Network Error"),3:as("Decode Error"),4:as("Source Not Supported"),5:as("Encryption Error")},sE={2:as("A network error caused the media download to fail."),3:as("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:as("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:as("The media is encrypted and there are no keys to decrypt it.")},sg=e=>{var t,a;return 1===e.code?null:{title:null!=(t=sv[e.code])?t:`Error ${e.code}`,message:null!=(a=sE[e.code])?a:e.message}};try{var sb="u">typeof window?window:e.g;sb._sentryModuleMetadata=sb._sentryModuleMetadata||{},sb._sentryModuleMetadata[(new sb.Error).stack]=Object.assign({},sb._sentryModuleMetadata[(new sb.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var sy=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)};function sf(e){var t;let{title:a,message:i}=null!=(t=sg(e))?t:{},r="";return a&&(r+=`<slot name="error-${e.code}-title"><h3>${a}</h3></slot>`),i&&(r+=`<slot name="error-${e.code}-message"><p>${i}</p></slot>`),r}let sw=[tz.MEDIA_ERROR_CODE,tz.MEDIA_ERROR_MESSAGE];class sM extends r2{constructor(){super(...arguments);var e=e$;if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,null)}static get observedAttributes(){return[...super.observedAttributes,...sw]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,t,a){var i;if(super.attributeChangedCallback(e,t,a),!sw.includes(e))return;let r=null!=(i=this.mediaError)?i:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=r.code&&null!==sg(r),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(r),!this.hasAttribute("aria-label"))){let{title:e}=sg(r);e&&this.setAttribute("aria-label",e)}}get mediaError(){var e;return sy(this,e=e$,"read from private field"),e.get(this)}set mediaError(e){var t;sy(this,t=e$,"write to private field"),t.set(this,e)}get mediaErrorCode(){return aO(this,"mediaerrorcode")}set mediaErrorCode(e){aU(this,"mediaerrorcode",e)}get mediaErrorMessage(){return aW(this,"mediaerrormessage")}set mediaErrorMessage(e){aB(this,"mediaerrormessage",e)}}e$=new WeakMap,sM.getSlotTemplateHTML=function(e){return`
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
      ${sf({code:+e.mediaerrorcode,message:e.mediaerrormessage})}
    </slot>
  `},sM.formatErrorMessage=sf,ay.customElements.get("media-error-dialog")||ay.customElements.define("media-error-dialog",sM);try{var sA="u">typeof window?window:e.g;sA._sentryModuleMetadata=sA._sentryModuleMetadata||{},sA._sentryModuleMetadata[(new sA.Error).stack]=Object.assign({},sA._sentryModuleMetadata[(new sA.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var s_=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot read from private field");return a?a.call(e):t.get(e)},sk=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)};class sI extends r2{constructor(){super(...arguments),sk(this,ej,e=>{var t;if(!this.open)return;let a=null==(t=this.shadowRoot)?void 0:t.querySelector("#content");if(!a)return;let i=e.composedPath(),r=i[0]===this||i.includes(this),s=i.includes(a);r&&!s&&(this.open=!1)}),sk(this,eK,e=>{if(!this.open)return;let t=e.shiftKey&&("/"===e.key||"?"===e.key);"Escape"!==e.key&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",s_(this,ej)),document.addEventListener("keydown",s_(this,eK)))}disconnectedCallback(){this.removeEventListener("click",s_(this,ej)),document.removeEventListener("keydown",s_(this,eK))}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),"open"===e&&(this.open?(this.addEventListener("click",s_(this,ej)),document.addEventListener("keydown",s_(this,eK))):(this.removeEventListener("click",s_(this,ej)),document.removeEventListener("keydown",s_(this,eK))))}}ej=new WeakMap,eK=new WeakMap,sI.getSlotTemplateHTML=function(e){let t;return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${t=[{keys:["Space","k"],description:"Toggle Playback"},{keys:["m"],description:"Toggle mute"},{keys:["f"],description:"Toggle fullscreen"},{keys:["c"],description:"Toggle captions or subtitles, if available"},{keys:["p"],description:"Toggle Picture in Picture"},{keys:["←","j"],description:"Seek back 10s"},{keys:["→","l"],description:"Seek forward 10s"},{keys:["↑"],description:"Turn volume up"},{keys:["↓"],description:"Turn volume down"},{keys:["< (SHIFT+,)"],description:"Decrease playback rate"},{keys:["> (SHIFT+.)"],description:"Increase playback rate"}].map(({keys:e,description:t})=>{let a=e.map((e,t)=>t>0?`<span class="key-separator">or</span><span class="key">${e}</span>`:`<span class="key">${e}</span>`).join("");return`
      <tr>
        <td>
          <div class="key-combo">${a}</div>
        </td>
        <td class="description">${t}</td>
      </tr>
    `}).join(""),`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${t}</table>
  `}
    </slot>
  `},ay.customElements.get("media-keyboard-shortcuts-dialog")||ay.customElements.define("media-keyboard-shortcuts-dialog",sI);try{var sT="u">typeof window?window:e.g;sT._sentryModuleMetadata=sT._sentryModuleMetadata||{},sT._sentryModuleMetadata[(new sT.Error).stack]=Object.assign({},sT._sentryModuleMetadata[(new sT.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var sC=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)};let sL=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,sS=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,sR=e=>{let t=e.mediaIsFullscreen?as("exit fullscreen mode"):as("enter fullscreen mode");e.setAttribute("aria-label",t)};class sD extends rP{constructor(){super(...arguments);var e=eF;if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,null)}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_IS_FULLSCREEN,tz.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),sR(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_IS_FULLSCREEN&&sR(this)}get mediaFullscreenUnavailable(){return aW(this,tz.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){aB(this,tz.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return aH(this,tz.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){aV(this,tz.MEDIA_IS_FULLSCREEN,e)}handleClick(e){var t,a;sC(this,t=eF,"write to private field"),t.set(this,e);let i=(sC(this,a=eF,"read from private field"),a.get(this)instanceof PointerEvent),r=this.mediaIsFullscreen?new ay.CustomEvent(tG.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new ay.CustomEvent(tG.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(r)}}eF=new WeakMap,sD.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tz.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${tz.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tz.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${tz.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${sL}</slot>
      <slot name="exit">${sS}</slot>
    </slot>
  `},sD.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${as("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${as("Exit fullscreen mode")}</slot>
  `},ay.customElements.get("media-fullscreen-button")||ay.customElements.define("media-fullscreen-button",sD);try{var sx="u">typeof window?window:e.g;sx._sentryModuleMetadata=sx._sentryModuleMetadata||{},sx._sentryModuleMetadata[(new sx.Error).stack]=Object.assign({},sx._sentryModuleMetadata[(new sx.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let{MEDIA_TIME_IS_LIVE:sP,MEDIA_PAUSED:sN}=tz,{MEDIA_SEEK_TO_LIVE_REQUEST:sO,MEDIA_PLAY_REQUEST:sU}=tG,sH=e=>{var t;let a=e.mediaPaused||!e.mediaTimeIsLive,i=a?as("seek to live"):as("playing live");e.setAttribute("aria-label",i);let r=null==(t=e.shadowRoot)?void 0:t.querySelector('slot[name="text"]');r&&(r.textContent=as("live")),a?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled","true")};class sV extends rP{static get observedAttributes(){return[...super.observedAttributes,sP,sN]}connectedCallback(){super.connectedCallback(),sH(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),sH(this)}get mediaPaused(){return aH(this,tz.MEDIA_PAUSED)}set mediaPaused(e){aV(this,tz.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return aH(this,tz.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){aV(this,tz.MEDIA_TIME_IS_LIVE,e)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new ay.CustomEvent(sO,{composed:!0,bubbles:!0})),this.hasAttribute(sN)&&this.dispatchEvent(new ay.CustomEvent(sU,{composed:!0,bubbles:!0})))}}sV.getSlotTemplateHTML=function(e){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${sP}]:not([${sN}])) slot[name=indicator] > *,
      :host([${sP}]:not([${sN}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${sP}]:not([${sN}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator"><svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg></slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${as("live")}</slot>
  `},ay.customElements.get("media-live-button")||ay.customElements.define("media-live-button",sV);try{var sW="u">typeof window?window:e.g;sW._sentryModuleMetadata=sW._sentryModuleMetadata||{},sW._sentryModuleMetadata[(new sW.Error).stack]=Object.assign({},sW._sentryModuleMetadata[(new sW.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var sB=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},s$=(e,t,a)=>(sB(e,t,"read from private field"),a?a.call(e):t.get(e)),sj=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},sK=(e,t,a,i)=>(sB(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);let sF="loadingdelay",sG="noautohide",sq=`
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
`;class sQ extends ay.HTMLElement{constructor(){if(super(),sj(this,eG,void 0),sj(this,eq,500),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tq.MEDIA_CONTROLLER,tz.MEDIA_PAUSED,tz.MEDIA_LOADING,sF]}attributeChangedCallback(e,t,a){var i,r,s,n,o;e===sF&&t!==a?this.loadingDelay=Number(a):e===tq.MEDIA_CONTROLLER&&(t&&(null==(r=null==(i=s$(this,eG))?void 0:i.unassociateElement)||r.call(i,this),sK(this,eG,null)),a&&this.isConnected&&(sK(this,eG,null==(s=this.getRootNode())?void 0:s.getElementById(a)),null==(o=null==(n=s$(this,eG))?void 0:n.associateElement)||o.call(n,this)))}connectedCallback(){var e,t,a;let i=this.getAttribute(tq.MEDIA_CONTROLLER);i&&(sK(this,eG,null==(e=this.getRootNode())?void 0:e.getElementById(i)),null==(a=null==(t=s$(this,eG))?void 0:t.associateElement)||a.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=s$(this,eG))?void 0:e.unassociateElement)||t.call(e,this),sK(this,eG,null)}get loadingDelay(){return s$(this,eq)}set loadingDelay(e){sK(this,eq,e);let{style:t}=aP(this.shadowRoot,":host");t.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return aH(this,tz.MEDIA_PAUSED)}set mediaPaused(e){aV(this,tz.MEDIA_PAUSED,e)}get mediaLoading(){return aH(this,tz.MEDIA_LOADING)}set mediaLoading(e){aV(this,tz.MEDIA_LOADING,e)}get mediaController(){return aW(this,tq.MEDIA_CONTROLLER)}set mediaController(e){aB(this,tq.MEDIA_CONTROLLER,e)}get noAutohide(){return aH(this,sG)}set noAutohide(e){aV(this,sG,e)}}eG=new WeakMap,eq=new WeakMap,sQ.shadowRootOptions={mode:"open"},sQ.getTemplateHTML=function(e){return`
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

      :host([${tz.MEDIA_LOADING}]:not([${tz.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${tz.MEDIA_LOADING}]:not([${tz.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${tz.MEDIA_LOADING}]:not([${tz.MEDIA_PAUSED}])) #status {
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

    <slot name="icon">${sq}</slot>
    <div id="status" role="status" aria-live="polite">${as("media loading")}</div>
  `},ay.customElements.get("media-loading-indicator")||ay.customElements.define("media-loading-indicator",sQ);try{var sZ="u">typeof window?window:e.g;sZ._sentryModuleMetadata=sZ._sentryModuleMetadata||{},sZ._sentryModuleMetadata[(new sZ.Error).stack]=Object.assign({},sZ._sentryModuleMetadata[(new sZ.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let sz=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,sY=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,sX=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,sJ=e=>{let t="off"===e.mediaVolumeLevel?as("unmute"):as("mute");e.setAttribute("aria-label",t)};class s1 extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),sJ(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_VOLUME_LEVEL&&sJ(this)}get mediaVolumeLevel(){return aW(this,tz.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){aB(this,tz.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e="off"===this.mediaVolumeLevel?tG.MEDIA_UNMUTE_REQUEST:tG.MEDIA_MUTE_REQUEST;this.dispatchEvent(new ay.CustomEvent(e,{composed:!0,bubbles:!0}))}}s1.getSlotTemplateHTML=function(e){return`
    <style>
      :host(:not([${tz.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${tz.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${tz.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${tz.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${tz.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${tz.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${tz.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${sz}</slot>
      <slot name="low">${sY}</slot>
      <slot name="medium">${sY}</slot>
      <slot name="high">${sX}</slot>
    </slot>
  `},s1.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${as("Mute")}</slot>
    <slot name="tooltip-unmute">${as("Unmute")}</slot>
  `},ay.customElements.get("media-mute-button")||ay.customElements.define("media-mute-button",s1);try{var s0="u">typeof window?window:e.g;s0._sentryModuleMetadata=s0._sentryModuleMetadata||{},s0._sentryModuleMetadata[(new s0.Error).stack]=Object.assign({},s0._sentryModuleMetadata[(new s0.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let s2=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,s3=e=>{let t=e.mediaIsPip?as("exit picture in picture mode"):as("enter picture in picture mode");e.setAttribute("aria-label",t)};class s7 extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_IS_PIP,tz.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),s3(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_IS_PIP&&s3(this)}get mediaPipUnavailable(){return aW(this,tz.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){aB(this,tz.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return aH(this,tz.MEDIA_IS_PIP)}set mediaIsPip(e){aV(this,tz.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?tG.MEDIA_EXIT_PIP_REQUEST:tG.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new ay.CustomEvent(e,{composed:!0,bubbles:!0}))}}s7.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tz.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${tz.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${tz.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${tz.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${s2}</slot>
      <slot name="exit">${s2}</slot>
    </slot>
  `},s7.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${as("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${as("Exit picture in picture mode")}</slot>
  `},ay.customElements.get("media-pip-button")||ay.customElements.define("media-pip-button",s7);try{var s4="u">typeof window?window:e.g;s4._sentryModuleMetadata=s4._sentryModuleMetadata||{},s4._sentryModuleMetadata[(new s4.Error).stack]=Object.assign({},s4._sentryModuleMetadata[(new s4.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var s5=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot read from private field");return a?a.call(e):t.get(e)};let s6="rates",s8=[1,1.2,1.5,1.7,2];function s9(e){return Math.round(100*e)/100}class ne extends rP{constructor(){super();var e,t=eQ,a=new is(this,s6,{defaultValue:s8});if(t.has(this))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(this):t.set(this,a),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${s9(null!=(e=this.mediaPlaybackRate)?e:1)}x`}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_PLAYBACK_RATE,s6]}attributeChangedCallback(e,t,a){if(super.attributeChangedCallback(e,t,a),e===s6&&(s5(this,eQ).value=a),e===tz.MEDIA_PLAYBACK_RATE){let e=a?+a:0/0,t=s9(Number.isNaN(e)?1:e);this.container.innerHTML=`${t}x`,this.setAttribute("aria-label",as("Playback rate {playbackRate}",{playbackRate:t}))}}get rates(){return s5(this,eQ)}set rates(e){e?Array.isArray(e)?s5(this,eQ).value=e.join(" "):"string"==typeof e&&(s5(this,eQ).value=e):s5(this,eQ).value=""}get mediaPlaybackRate(){return aO(this,tz.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){aU(this,tz.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,t;let a=Array.from(s5(this,eQ).values(),e=>+e).sort((e,t)=>e-t),i=null!=(t=null!=(e=a.find(e=>e>this.mediaPlaybackRate))?e:a[0])?t:1,r=new ay.CustomEvent(tG.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(r)}}eQ=new WeakMap,ne.getSlotTemplateHTML=function(e){let t=e.mediaplaybackrate?s9(+e.mediaplaybackrate):1;return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${t}x</slot>
  `},ne.getTooltipContentHTML=function(){return as("Playback rate")},ay.customElements.get("media-playback-rate-button")||ay.customElements.define("media-playback-rate-button",ne);try{var nt="u">typeof window?window:e.g;nt._sentryModuleMetadata=nt._sentryModuleMetadata||{},nt._sentryModuleMetadata[(new nt.Error).stack]=Object.assign({},nt._sentryModuleMetadata[(new nt.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let na=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,ni=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,nr=e=>{let t=e.mediaPaused?as("play"):as("pause");e.setAttribute("aria-label",t)};class ns extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_PAUSED,tz.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),nr(this)}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),(e===tz.MEDIA_PAUSED||e===tz.MEDIA_LANG)&&nr(this)}get mediaPaused(){return aH(this,tz.MEDIA_PAUSED)}set mediaPaused(e){aV(this,tz.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?tG.MEDIA_PLAY_REQUEST:tG.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new ay.CustomEvent(e,{composed:!0,bubbles:!0}))}}ns.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${tz.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${tz.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${tz.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${tz.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${na}</slot>
      <slot name="pause">${ni}</slot>
    </slot>
  `},ns.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${as("Play")}</slot>
    <slot name="tooltip-pause">${as("Pause")}</slot>
  `},ay.customElements.get("media-play-button")||ay.customElements.define("media-play-button",ns);try{var nn="u">typeof window?window:e.g;nn._sentryModuleMetadata=nn._sentryModuleMetadata||{},nn._sentryModuleMetadata[(new nn.Error).stack]=Object.assign({},nn._sentryModuleMetadata[(new nn.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let no="placeholdersrc";class nl extends ay.HTMLElement{static get observedAttributes(){return[no,"src"]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,t,a){if("src"===e&&(null==a?this.image.removeAttribute("src"):this.image.setAttribute("src",a)),e===no)if(null==a)this.image.style.removeProperty("background-image");else{var i;i=this.image,i.style["background-image"]=`url('${a}')`}}get placeholderSrc(){return aW(this,no)}set placeholderSrc(e){aB(this,"src",e)}get src(){return aW(this,"src")}set src(e){aB(this,"src",e)}}nl.shadowRootOptions={mode:"open"},nl.getTemplateHTML=function(e){return`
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
  `},ay.customElements.get("media-poster-image")||ay.customElements.define("media-poster-image",nl);try{var nd="u">typeof window?window:e.g;nd._sentryModuleMetadata=nd._sentryModuleMetadata||{},nd._sentryModuleMetadata[(new nd.Error).stack]=Object.assign({},nd._sentryModuleMetadata[(new nd.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var nu=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)};class nh extends sd{constructor(){super();var e,t,a=eZ;if(a.has(this))throw TypeError("Cannot add the same private member more than once");a instanceof WeakSet?a.add(this):a.set(this,void 0),e=eZ,t=this.shadowRoot.querySelector("slot"),nu(this,e,"write to private field"),e.set(this,t)}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_PREVIEW_CHAPTER,tz.MEDIA_LANG]}attributeChangedCallback(e,t,a){if(super.attributeChangedCallback(e,t,a),(e===tz.MEDIA_PREVIEW_CHAPTER||e===tz.MEDIA_LANG)&&a!==t&&null!=a){var i;if((nu(this,i=eZ,"read from private field"),i.get(this)).textContent=a,""!==a){let e=as("chapter: {chapterName}",{chapterName:a});this.setAttribute("aria-valuetext",e)}else this.removeAttribute("aria-valuetext")}}get mediaPreviewChapter(){return aW(this,tz.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){aB(this,tz.MEDIA_PREVIEW_CHAPTER,e)}}eZ=new WeakMap,ay.customElements.get("media-preview-chapter-display")||ay.customElements.define("media-preview-chapter-display",nh);try{var nc="u">typeof window?window:e.g;nc._sentryModuleMetadata=nc._sentryModuleMetadata||{},nc._sentryModuleMetadata[(new nc.Error).stack]=Object.assign({},nc._sentryModuleMetadata[(new nc.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var nm=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},np=(e,t,a)=>(nm(e,t,"read from private field"),a?a.call(e):t.get(e)),nv=(e,t,a,i)=>(nm(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);class nE extends ay.HTMLElement{constructor(){super();var e=ez;if(e.has(this))throw TypeError("Cannot add the same private member more than once");if(e instanceof WeakSet?e.add(this):e.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=aC(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[tq.MEDIA_CONTROLLER,tz.MEDIA_PREVIEW_IMAGE,tz.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,t,a;let i=this.getAttribute(tq.MEDIA_CONTROLLER);i&&(nv(this,ez,null==(e=this.getRootNode())?void 0:e.getElementById(i)),null==(a=null==(t=np(this,ez))?void 0:t.associateElement)||a.call(t,this))}disconnectedCallback(){var e,t;null==(t=null==(e=np(this,ez))?void 0:e.unassociateElement)||t.call(e,this),nv(this,ez,null)}attributeChangedCallback(e,t,a){var i,r,s,n,o;[tz.MEDIA_PREVIEW_IMAGE,tz.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===tq.MEDIA_CONTROLLER&&(t&&(null==(r=null==(i=np(this,ez))?void 0:i.unassociateElement)||r.call(i,this),nv(this,ez,null)),a&&this.isConnected&&(nv(this,ez,null==(s=this.getRootNode())?void 0:s.getElementById(a)),null==(o=null==(n=np(this,ez))?void 0:n.associateElement)||o.call(n,this)))}get mediaPreviewImage(){return aW(this,tz.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){aB(this,tz.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(tz.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(tz.MEDIA_PREVIEW_COORDS,e.join(" ")):this.removeAttribute(tz.MEDIA_PREVIEW_COORDS)}update(){let e,t,a=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(a&&i))return;let[r,s,n,o]=a,l=i.split("#")[0],d=getComputedStyle(this),{maxWidth:u,maxHeight:h,minWidth:c,minHeight:m}=d;if("fill"===(d.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain")){let a=parseInt(u)/n,i=parseInt(h)/o,r=parseInt(c)/n,s=parseInt(m)/o;e=a<1?a:Math.max(a,r),t=i<1?i:Math.max(i,s)}else{let a=Math.min(parseInt(u)/n,parseInt(h)/o),i=Math.max(parseInt(c)/n,parseInt(m)/o),r=a<1?a:i>1?i:1;e=r,t=r}let{style:p}=aP(this.shadowRoot,":host"),v=aP(this.shadowRoot,"img").style,E=this.shadowRoot.querySelector("img"),g=1>Math.min(e,t)?"min":"max";p.setProperty(`${g}-width`,"initial","important"),p.setProperty(`${g}-height`,"initial","important"),p.width=`${n*e}px`,p.height=`${o*t}px`;let b=()=>{v.width=`${this.imgWidth*e}px`,v.height=`${this.imgHeight*t}px`,v.display="block"};E.src!==l&&(E.onload=()=>{this.imgWidth=E.naturalWidth,this.imgHeight=E.naturalHeight,b(),E.onload=null},E.src=l,b()),b(),v.transform=`translate(-${r*e}px, -${s*t}px)`}}ez=new WeakMap,nE.shadowRootOptions={mode:"open"},nE.getTemplateHTML=function(e){return`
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
  `},ay.customElements.get("media-preview-thumbnail")||ay.customElements.define("media-preview-thumbnail",nE);try{var ng="u">typeof window?window:e.g;ng._sentryModuleMetadata=ng._sentryModuleMetadata||{},ng._sentryModuleMetadata[(new ng.Error).stack]=Object.assign({},ng._sentryModuleMetadata[(new ng.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var nb=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},ny=(e,t,a)=>(nb(e,t,"read from private field"),a?a.call(e):t.get(e));class nf extends sd{constructor(){super();var e,t,a=eY;if(a.has(this))throw TypeError("Cannot add the same private member more than once");a instanceof WeakSet?a.add(this):a.set(this,void 0),e=eY,t=this.shadowRoot.querySelector("slot"),nb(this,e,"write to private field"),e.set(this,t),ny(this,eY).textContent=ad(0)}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_PREVIEW_TIME&&null!=a&&(ny(this,eY).textContent=ad(parseFloat(a)))}get mediaPreviewTime(){return aO(this,tz.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){aU(this,tz.MEDIA_PREVIEW_TIME,e)}}eY=new WeakMap,ay.customElements.get("media-preview-time-display")||ay.customElements.define("media-preview-time-display",nf);try{var nw="u">typeof window?window:e.g;nw._sentryModuleMetadata=nw._sentryModuleMetadata||{},nw._sentryModuleMetadata[(new nw.Error).stack]=Object.assign({},nw._sentryModuleMetadata[(new nw.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let nM="seekoffset";class nA extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_CURRENT_TIME,nM]}connectedCallback(){super.connectedCallback(),this.seekOffset=aO(this,nM,30)}attributeChangedCallback(e,t,a){var i;super.attributeChangedCallback(e,t,a),i=this.seekOffset,this.setAttribute("aria-label",as("seek back {seekOffset} seconds",{seekOffset:i})),e===nM&&(this.seekOffset=aO(this,nM,30))}get seekOffset(){return aO(this,nM,30)}set seekOffset(e){aU(this,nM,e),this.setAttribute("aria-label",as("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),aL(aS(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return aO(this,tz.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(e){aU(this,tz.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),t=new ay.CustomEvent(tG.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}}nA.getSlotTemplateHTML=function(e,t){let a;return`
    <slot name="icon">${a=t.seekOffset,`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${a}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`}</slot>
  `},nA.getTooltipContentHTML=function(){return as("Seek backward")},ay.customElements.get("media-seek-backward-button")||ay.customElements.define("media-seek-backward-button",nA);try{var n_="u">typeof window?window:e.g;n_._sentryModuleMetadata=n_._sentryModuleMetadata||{},n_._sentryModuleMetadata[(new n_.Error).stack]=Object.assign({},n_._sentryModuleMetadata[(new n_.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let nk="seekoffset";class nI extends rP{static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_CURRENT_TIME,nk]}connectedCallback(){super.connectedCallback(),this.seekOffset=aO(this,nk,30)}attributeChangedCallback(e,t,a){var i;super.attributeChangedCallback(e,t,a),i=this.seekOffset,this.setAttribute("aria-label",as("seek forward {seekOffset} seconds",{seekOffset:i})),e===nk&&(this.seekOffset=aO(this,nk,30))}get seekOffset(){return aO(this,nk,30)}set seekOffset(e){aU(this,nk,e),this.setAttribute("aria-label",as("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),aL(aS(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return aO(this,tz.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(e){aU(this,tz.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,t=new ay.CustomEvent(tG.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}}nI.getSlotTemplateHTML=function(e,t){let a;return`
    <slot name="icon">${a=t.seekOffset,`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${a}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`}</slot>
  `},nI.getTooltipContentHTML=function(){return as("Seek forward")},ay.customElements.get("media-seek-forward-button")||ay.customElements.define("media-seek-forward-button",nI);try{var nT="u">typeof window?window:e.g;nT._sentryModuleMetadata=nT._sentryModuleMetadata||{},nT._sentryModuleMetadata[(new nT.Error).stack]=Object.assign({},nT._sentryModuleMetadata[(new nT.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var nC=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},nL=(e,t,a)=>(nC(e,t,"read from private field"),a?a.call(e):t.get(e)),nS=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},nR=(e,t,a,i)=>(nC(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a),nD=(e,t,a)=>(nC(e,t,"access private method"),a);let nx={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},nP=[...Object.values(nx),tz.MEDIA_CURRENT_TIME,tz.MEDIA_DURATION,tz.MEDIA_SEEKABLE],nN=["Enter"," "],nO="&nbsp;/&nbsp;",nU=(e,{timesSep:t=nO}={})=>{var a,i;let r=null!=(a=e.mediaCurrentTime)?a:0,[,s]=null!=(i=e.mediaSeekable)?i:[],n=0;Number.isFinite(e.mediaDuration)?n=e.mediaDuration:Number.isFinite(s)&&(n=s);let o=e.remaining?ad(0-(n-r)):ad(r);return e.showDuration?`${o}${t}${ad(n)}`:o};class nH extends sd{constructor(){super(),nS(this,e0),nS(this,e3),nS(this,e4),nS(this,e6),nS(this,eX,void 0),nS(this,eJ,null),nS(this,e1,e=>{let{metaKey:t,altKey:a,key:i}=e;t||a||!nN.includes(i)?this.removeEventListener("keyup",nL(this,eJ)):this.addEventListener("keyup",nL(this,eJ))}),nR(this,eX,this.shadowRoot.querySelector("slot")),nL(this,eX).innerHTML=`${nU(this)}`}static get observedAttributes(){return[...super.observedAttributes,...nP,"disabled"]}connectedCallback(){let{style:e}=aP(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",as("playback time")),nD(this,e4,e5).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),nD(this,e3,e7).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,a){this.setAttribute("aria-label",as("playback time")),nP.includes(e)?this.update():"disabled"===e&&a!==t?null==a?nD(this,e4,e5).call(this):nD(this,e6,e8).call(this):e===nx.NO_TOGGLE&&a!==t&&(this.noToggle?nD(this,e6,e8).call(this):nD(this,e4,e5).call(this)),super.attributeChangedCallback(e,t,a)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return aH(this,nx.REMAINING)}set remaining(e){aV(this,nx.REMAINING,e)}get showDuration(){return aH(this,nx.SHOW_DURATION)}set showDuration(e){aV(this,nx.SHOW_DURATION,e)}get noToggle(){return aH(this,nx.NO_TOGGLE)}set noToggle(e){aV(this,nx.NO_TOGGLE,e)}get mediaDuration(){return aO(this,tz.MEDIA_DURATION)}set mediaDuration(e){aU(this,tz.MEDIA_DURATION,e)}get mediaCurrentTime(){return aO(this,tz.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){aU(this,tz.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(tz.MEDIA_SEEKABLE);if(e)return e.split(":").map(e=>+e)}set mediaSeekable(e){null==e?this.removeAttribute(tz.MEDIA_SEEKABLE):this.setAttribute(tz.MEDIA_SEEKABLE,e.join(":"))}update(){let e=nU(this);(e=>{var t;let a=e.mediaCurrentTime,[,i]=null!=(t=e.mediaSeekable)?t:[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(i)&&(r=i),null==a||null===r)return e.setAttribute("aria-description",as("video not loaded, unknown time."));let s=e.remaining?al(0-(r-a)):al(a);if(!e.showDuration)return e.setAttribute("aria-description",s);let n=as("{currentTime} of {totalTime}",{currentTime:s,totalTime:al(r)});e.setAttribute("aria-description",n)})(this),e!==nL(this,eX).innerHTML&&(nL(this,eX).innerHTML=e)}}eX=new WeakMap,eJ=new WeakMap,e1=new WeakMap,e0=new WeakSet,e2=function(){nL(this,eJ)||(nR(this,eJ,e=>{let{key:t}=e;nN.includes(t)?this.toggleTimeDisplay():this.removeEventListener("keyup",nL(this,eJ))}),this.addEventListener("keydown",nL(this,e1)),this.addEventListener("click",this.toggleTimeDisplay))},e3=new WeakSet,e7=function(){nL(this,eJ)&&(this.removeEventListener("keyup",nL(this,eJ)),this.removeEventListener("keydown",nL(this,e1)),this.removeEventListener("click",this.toggleTimeDisplay),nR(this,eJ,null))},e4=new WeakSet,e5=function(){this.noToggle||this.hasAttribute("disabled")||(this.setAttribute("role","button"),this.enable(),nD(this,e0,e2).call(this))},e6=new WeakSet,e8=function(){this.removeAttribute("role"),this.disable(),nD(this,e3,e7).call(this)},nH.getSlotTemplateHTML=function(e,t){return`
    <slot>${nU(t)}</slot>
  `},ay.customElements.get("media-time-display")||ay.customElements.define("media-time-display",nH);try{var nV="u">typeof window?window:e.g;nV._sentryModuleMetadata=nV._sentryModuleMetadata||{},nV._sentryModuleMetadata[(new nV.Error).stack]=Object.assign({},nV._sentryModuleMetadata[(new nV.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var nW=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},nB=(e,t,a)=>(nW(e,t,"read from private field"),a?a.call(e):t.get(e)),n$=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},nj=(e,t,a,i)=>(nW(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a);class nK{constructor(e,t,a){n$(this,e9,void 0),n$(this,te,void 0),n$(this,tt,void 0),n$(this,ta,void 0),n$(this,ti,void 0),n$(this,tr,void 0),n$(this,ts,void 0),n$(this,tn,void 0),n$(this,to,0),n$(this,tl,(e=performance.now())=>{nj(this,to,requestAnimationFrame(nB(this,tl))),nj(this,ta,performance.now()-nB(this,tt));let t=1e3/this.fps;if(nB(this,ta)>t){let a,i;nj(this,tt,e-nB(this,ta)%t);let r=1e3/((e-nB(this,te))/++(a=this,i=ti,{set _(e){nj(a,i,e,void 0)},get _(){return nB(a,i,void 0)}})._),s=(e-nB(this,tr))/1e3/this.duration,n=nB(this,ts)+s*this.playbackRate;n-nB(this,e9).valueAsNumber>0?nj(this,tn,this.playbackRate/this.duration/r):(nj(this,tn,.995*nB(this,tn)),n=nB(this,e9).valueAsNumber+nB(this,tn)),this.callback(n)}}),nj(this,e9,e),this.callback=t,this.fps=a}start(){0===nB(this,to)&&(nj(this,tt,performance.now()),nj(this,te,nB(this,tt)),nj(this,ti,0),nB(this,tl).call(this))}stop(){0!==nB(this,to)&&(cancelAnimationFrame(nB(this,to)),nj(this,to,0))}update({start:e,duration:t,playbackRate:a}){let i=e-nB(this,e9).valueAsNumber,r=Math.abs(t-this.duration);(i>0||i<-.03||r>=.5)&&this.callback(e),nj(this,ts,e),nj(this,tr,performance.now()),this.duration=t,this.playbackRate=a}}e9=new WeakMap,te=new WeakMap,tt=new WeakMap,ta=new WeakMap,ti=new WeakMap,tr=new WeakMap,ts=new WeakMap,tn=new WeakMap,to=new WeakMap,tl=new WeakMap;try{var nF="u">typeof window?window:e.g;nF._sentryModuleMetadata=nF._sentryModuleMetadata||{},nF._sentryModuleMetadata[(new nF.Error).stack]=Object.assign({},nF._sentryModuleMetadata[(new nF.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var nG=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot "+a)},nq=(e,t,a)=>(nG(e,t,"read from private field"),a?a.call(e):t.get(e)),nQ=(e,t,a)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,a)},nZ=(e,t,a,i)=>(nG(e,t,"write to private field"),i?i.call(e,a):t.set(e,a),a),nz=(e,t,a)=>(nG(e,t,"access private method"),a);let nY=(e,t=e.mediaCurrentTime)=>{let a=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,i=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(i)?0:Math.max(0,Math.min((t-a)/(i-a),1))},nX=(e,t=e.range.valueAsNumber)=>{let a=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,i=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(i)?0:t*(i-a)+a};class nJ extends r9{constructor(){super(),nQ(this,tf),nQ(this,tA),nQ(this,tk),nQ(this,tT),nQ(this,tL),nQ(this,tR),nQ(this,tx),nQ(this,td,null),nQ(this,tu,void 0),nQ(this,th,void 0),nQ(this,tc,void 0),nQ(this,tm,void 0),nQ(this,tp,void 0),nQ(this,tv,void 0),nQ(this,tE,void 0),nQ(this,tg,void 0),nQ(this,tb,void 0),nQ(this,ty,()=>{nz(this,tf,tw).call(this)?nq(this,tu).start():nq(this,tu).stop()}),nQ(this,tM,e=>{!this.dragging&&(t9(e)&&(this.range.valueAsNumber=e),nq(this,tb)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),nZ(this,th,this.shadowRoot.querySelectorAll('[part~="box"]')),nZ(this,tm,this.shadowRoot.querySelector('[part~="preview-box"]')),nZ(this,tp,this.shadowRoot.querySelector('[part~="current-box"]'));let e=getComputedStyle(this);nZ(this,tv,parseInt(e.getPropertyValue("--media-box-padding-left"))),nZ(this,tE,parseInt(e.getPropertyValue("--media-box-padding-right"))),nZ(this,tu,new nK(this.range,nq(this,tM),60))}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_PAUSED,tz.MEDIA_DURATION,tz.MEDIA_SEEKABLE,tz.MEDIA_CURRENT_TIME,tz.MEDIA_PREVIEW_IMAGE,tz.MEDIA_PREVIEW_TIME,tz.MEDIA_PREVIEW_CHAPTER,tz.MEDIA_BUFFERED,tz.MEDIA_PLAYBACK_RATE,tz.MEDIA_LOADING,tz.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",as("seek")),nq(this,ty).call(this),nZ(this,td,this.getRootNode()),null==(e=nq(this,td))||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),nq(this,tu).stop(),null==(e=nq(this,td))||e.removeEventListener("transitionstart",this),nZ(this,td,null)}attributeChangedCallback(e,t,a){if(super.attributeChangedCallback(e,t,a),t!=a){if(e===tz.MEDIA_CURRENT_TIME||e===tz.MEDIA_PAUSED||e===tz.MEDIA_ENDED||e===tz.MEDIA_LOADING||e===tz.MEDIA_DURATION||e===tz.MEDIA_SEEKABLE){let e,t,a,i;nq(this,tu).update({start:nY(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),nq(this,ty).call(this),e=this.range,t=al(+nX(this)),a=al(+this.mediaSeekableEnd),i=t&&a?as("{currentTime} of {totalTime}",{currentTime:t,totalTime:a}):as("video not loaded, unknown time."),e.setAttribute("aria-valuetext",i)}else e===tz.MEDIA_BUFFERED&&this.updateBufferedBar();(e===tz.MEDIA_DURATION||e===tz.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=nq(this,tg),this.updateBar())}}get mediaChaptersCues(){return nq(this,tg)}set mediaChaptersCues(e){var t;nZ(this,tg,e),this.updateSegments(null==(t=nq(this,tg))?void 0:t.map(e=>({start:nY(this,e.startTime),end:nY(this,e.endTime)})))}get mediaPaused(){return aH(this,tz.MEDIA_PAUSED)}set mediaPaused(e){aV(this,tz.MEDIA_PAUSED,e)}get mediaLoading(){return aH(this,tz.MEDIA_LOADING)}set mediaLoading(e){aV(this,tz.MEDIA_LOADING,e)}get mediaDuration(){return aO(this,tz.MEDIA_DURATION)}set mediaDuration(e){aU(this,tz.MEDIA_DURATION,e)}get mediaCurrentTime(){return aO(this,tz.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){aU(this,tz.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return aO(this,tz.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){aU(this,tz.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(tz.MEDIA_BUFFERED);return e?e.split(" ").map(e=>e.split(":").map(e=>+e)):[]}set mediaBuffered(e){if(!e)return void this.removeAttribute(tz.MEDIA_BUFFERED);let t=e.map(e=>e.join(":")).join(" ");this.setAttribute(tz.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(tz.MEDIA_SEEKABLE);if(e)return e.split(":").map(e=>+e)}set mediaSeekable(e){null==e?this.removeAttribute(tz.MEDIA_SEEKABLE):this.setAttribute(tz.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;let[,t=this.mediaDuration]=null!=(e=this.mediaSeekable)?e:[];return t}get mediaSeekableStart(){var e;let[t=0]=null!=(e=this.mediaSeekable)?e:[];return t}get mediaPreviewImage(){return aW(this,tz.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){aB(this,tz.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return aO(this,tz.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){aU(this,tz.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return aH(this,tz.MEDIA_ENDED)}set mediaEnded(e){aV(this,tz.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;let t,a=this.mediaBuffered;if(!a.length)return;if(this.mediaEnded)t=1;else{let i=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=null!=(e=a.find(([e,t])=>e<=i&&i<=t))?e:[];t=nY(this,r)}let{style:i}=aP(this.shadowRoot,"#buffered");i.setProperty("width",`${100*t}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let e=aP(this.shadowRoot,"#current-rail"),t=aP(this.shadowRoot,'[part~="current-box"]'),a=nz(this,tA,t_).call(this,nq(this,tp)),i=nz(this,tk,tI).call(this,a,this.range.valueAsNumber),r=nz(this,tT,tC).call(this,a,this.range.valueAsNumber);e.style.transform=`translateX(${i})`,e.style.setProperty("--_range-width",`${a.range.width}`),t.style.setProperty("--_box-shift",`${r}`),t.style.setProperty("--_box-width",`${a.box.width}px`),t.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":nz(this,tx,tP).call(this);break;case"pointermove":nz(this,tL,tS).call(this,e);break;case"pointerup":nq(this,tb)&&nZ(this,tb,!1);break;case"pointerdown":nZ(this,tb,!0);break;case"pointerleave":nz(this,tR,tD).call(this,null);break;case"transitionstart":aR(e.target,this)&&setTimeout(()=>nq(this,ty).call(this),0)}}}td=new WeakMap,tu=new WeakMap,th=new WeakMap,tc=new WeakMap,tm=new WeakMap,tp=new WeakMap,tv=new WeakMap,tE=new WeakMap,tg=new WeakMap,tb=new WeakMap,ty=new WeakMap,tf=new WeakSet,tw=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&ax(this)},tM=new WeakMap,tA=new WeakSet,t_=function(e){var t;let a=(null!=(t=this.getAttribute("bounds")?aD(this,`#${this.getAttribute("bounds")}`):this.parentElement)?t:this).getBoundingClientRect(),i=this.range.getBoundingClientRect(),r=e.offsetWidth,s=-(i.left-a.left-r/2),n=a.right-i.left-r/2;return{box:{width:r,min:s,max:n},bounds:a,range:i}},tk=new WeakSet,tI=function(e,t){let a=`${100*t}%`,{width:i,min:r,max:s}=e.box;if(!i)return a;if(!Number.isNaN(r)){let e=`calc(1 / var(--_range-width) * 100 * ${r}% + var(--media-box-padding-left))`;a=`max(${e}, ${a})`}if(!Number.isNaN(s)){let e=`calc(1 / var(--_range-width) * 100 * ${s}% - var(--media-box-padding-right))`;a=`min(${a}, ${e})`}return a},tT=new WeakSet,tC=function(e,t){let{width:a,min:i,max:r}=e.box,s=t*e.range.width;if(s<i+nq(this,tv)){let t=e.range.left-e.bounds.left-nq(this,tv);return`${s-a/2+t}px`}if(s>r-nq(this,tE)){let t=e.bounds.right-e.range.right-nq(this,tE);return`${s+a/2-t-e.range.width}px`}return 0},tL=new WeakSet,tS=function(e){let t=[...nq(this,th)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this)))return void nz(this,tR,tD).call(this,null);let a=this.mediaSeekableEnd;if(!a)return;let i=aP(this.shadowRoot,"#preview-rail"),r=aP(this.shadowRoot,'[part~="preview-box"]'),s=nz(this,tA,t_).call(this,nq(this,tm)),n=(e.clientX-s.range.left)/s.range.width;n=Math.max(0,Math.min(1,n));let o=nz(this,tk,tI).call(this,s,n),l=nz(this,tT,tC).call(this,s,n);i.style.transform=`translateX(${o})`,i.style.setProperty("--_range-width",`${s.range.width}`),r.style.setProperty("--_box-shift",`${l}`),r.style.setProperty("--_box-width",`${s.box.width}px`),1>Math.abs(Math.round(nq(this,tc))-Math.round(n*a))&&n>.01&&n<.99||(nZ(this,tc,n*a),nz(this,tR,tD).call(this,nq(this,tc)))},tR=new WeakSet,tD=function(e){this.dispatchEvent(new ay.CustomEvent(tG.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},tx=new WeakSet,tP=function(){nq(this,tu).stop();let e=nX(this);this.dispatchEvent(new ay.CustomEvent(tG.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},nJ.shadowRootOptions={mode:"open"},nJ.getContainerTemplateHTML=function(e){return`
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

      :host(:is([${tz.MEDIA_PREVIEW_IMAGE}], [${tz.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${tz.MEDIA_PREVIEW_IMAGE}], [${tz.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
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

      :host([${tz.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${tz.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${tz.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${tz.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${tz.MEDIA_PREVIEW_TIME}]:hover) {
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

      :host([${tz.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${tz.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${tz.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${tz.MEDIA_PREVIEW_CHAPTER}]) {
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

      :host([${tz.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${tz.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${tz.MEDIA_PREVIEW_TIME}]:hover) {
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
          <template shadowrootmode="${nE.shadowRootOptions.mode}">
            ${nE.getTemplateHTML({})}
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
  `},ay.customElements.get("media-time-range")||ay.customElements.define("media-time-range",nJ);try{var n1="u">typeof window?window:e.g;n1._sentryModuleMetadata=n1._sentryModuleMetadata||{},n1._sentryModuleMetadata[(new n1.Error).stack]=Object.assign({},n1._sentryModuleMetadata[(new n1.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}var n0=(e,t,a)=>{if(!t.has(e))throw TypeError("Cannot read from private field");return a?a.call(e):t.get(e)};class n2 extends r9{constructor(){super(...arguments);var e=tN,t=()=>{let e=this.range.value,t=new ay.CustomEvent(tG.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)};if(e.has(this))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(this):e.set(this,t)}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_VOLUME,tz.MEDIA_MUTED,tz.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",as("volume")),this.range.addEventListener("input",n0(this,tN))}disconnectedCallback(){this.range.removeEventListener("input",n0(this,tN)),super.disconnectedCallback()}attributeChangedCallback(e,t,a){if(super.attributeChangedCallback(e,t,a),e===tz.MEDIA_VOLUME||e===tz.MEDIA_MUTED){let e;this.range.valueAsNumber=this.mediaMuted?0:this.mediaVolume,this.range.setAttribute("aria-valuetext",(e=this.range.valueAsNumber,`${Math.round(100*e)}%`)),this.updateBar()}}get mediaVolume(){return aO(this,tz.MEDIA_VOLUME,1)}set mediaVolume(e){aU(this,tz.MEDIA_VOLUME,e)}get mediaMuted(){return aH(this,tz.MEDIA_MUTED)}set mediaMuted(e){aV(this,tz.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return aW(this,tz.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){aB(this,tz.MEDIA_VOLUME_UNAVAILABLE,e)}}tN=new WeakMap,ay.customElements.get("media-volume-range")||ay.customElements.define("media-volume-range",n2);try{var n3="u">typeof window?window:e.g;n3._sentryModuleMetadata=n3._sentryModuleMetadata||{},n3._sentryModuleMetadata[(new n3.Error).stack]=Object.assign({},n3._sentryModuleMetadata[(new n3.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}class n7 extends rP{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,tz.MEDIA_LOOP]}connectedCallback(){var e;super.connectedCallback(),this.container=(null==(e=this.shadowRoot)?void 0:e.querySelector("#icon"))||null,this.container&&(this.container.textContent=as("Loop"))}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e===tz.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return aH(this,tz.MEDIA_LOOP)}set mediaLoop(e){aV(this,tz.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,t=new ay.CustomEvent(tG.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}}n7.getSlotTemplateHTML=function(e){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${tz.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `},n7.getTooltipContentHTML=function(){return as("Loop")},ay.customElements.get("media-loop-button")||ay.customElements.define("media-loop-button",n7);try{var n4="u">typeof window?window:e.g;n4._sentryModuleMetadata=n4._sentryModuleMetadata||{},n4._sentryModuleMetadata[(new n4.Error).stack]=Object.assign({},n4._sentryModuleMetadata[(new n4.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}try{var n5="u">typeof window?window:e.g;n5._sentryModuleMetadata=n5._sentryModuleMetadata||{},n5._sentryModuleMetadata[(new n5.Error).stack]=Object.assign({},n5._sentryModuleMetadata[(new n5.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}function n6(e){return"boolean"==typeof e?e?"":void 0:"function"==typeof e?void 0:Array.isArray(e)&&e.every(e=>"string"==typeof e||"number"==typeof e||"boolean"==typeof e)?e.join(" "):"object"!=typeof e||null===e?e:void 0}tj({tagName:"media-gesture-receiver",elementClass:aG,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-container",elementClass:a9,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});let n8=tj({tagName:"media-controller",elementClass:rh,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});tj({tagName:"media-tooltip",elementClass:rk,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-chrome-button",elementClass:rP,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-airplay-button",elementClass:rH,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-captions-button",elementClass:rj,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-cast-button",elementClass:rQ,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-chrome-dialog",elementClass:r2,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-chrome-range",elementClass:r9,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});let n9=tj({tagName:"media-control-bar",elementClass:sr,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});tj({tagName:"media-text-display",elementClass:sd,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-duration-display",elementClass:sm,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-error-dialog",elementClass:sM,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-keyboard-shortcuts-dialog",elementClass:sI,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});let oe=tj({tagName:"media-fullscreen-button",elementClass:sD,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});tj({tagName:"media-live-button",elementClass:sV,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-loading-indicator",elementClass:sQ,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});let ot=tj({tagName:"media-mute-button",elementClass:s1,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});tj({tagName:"media-pip-button",elementClass:s7,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-playback-rate-button",elementClass:ne,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});let oa=tj({tagName:"media-play-button",elementClass:ns,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});tj({tagName:"media-poster-image",elementClass:nl,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-preview-chapter-display",elementClass:nh,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-preview-thumbnail",elementClass:nE,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-preview-time-display",elementClass:nf,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-seek-backward-button",elementClass:nA,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-seek-forward-button",elementClass:nI,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-time-display",elementClass:nH,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});let oi=tj({tagName:"media-time-range",elementClass:nJ,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});tj({tagName:"media-volume-range",elementClass:n2,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}}),tj({tagName:"media-loop-button",elementClass:n7,react:tU.default,toAttributeValue:n6,defaultProps:{suppressHydrationWarning:!0}});var or=e.i(542586),os=e.i(551360);try{var on=window;on._sentryModuleMetadata=on._sentryModuleMetadata||{},on._sentryModuleMetadata[(new on.Error).stack]=Object.assign({},on._sentryModuleMetadata[(new on.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}let oo=(0,or.default)(()=>e.A(619312),{loadableGenerated:{modules:[255488]},ssr:!1});function ol(){return(0,tO.jsxs)(oa,{noTooltip:!0,className:"rounded-lg",children:[(0,tO.jsx)("span",{slot:"play",className:"p-1.5",children:(0,tO.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tO.jsx)("path",{d:"M5.43555 1.62549C5.98108 1.57205 6.51212 1.74998 7.05566 2.00732C7.60307 2.26652 8.27219 2.66222 9.10742 3.15576L14.6533 6.43311C15.4634 6.91177 16.1141 7.29567 16.5928 7.64111C17.0691 7.98492 17.4715 8.35556 17.6885 8.84814C18.0116 9.58184 18.0116 10.4182 17.6885 11.1519C17.4715 11.6444 17.0691 12.0151 16.5928 12.3589C16.1141 12.7043 15.4633 13.0883 14.6533 13.5669L9.10742 16.8442C8.27222 17.3378 7.60306 17.7335 7.05566 17.9927C6.51214 18.25 5.98106 18.427 5.43555 18.3735C4.62573 18.2942 3.88848 17.8732 3.4082 17.2163C3.0847 16.7738 2.96706 16.2263 2.91211 15.6274C2.85681 15.0243 2.85742 14.2469 2.85742 13.2769V6.72217C2.85742 5.75216 2.85678 4.97466 2.91211 4.37158C2.96708 3.77282 3.08473 3.22514 3.4082 2.78271C3.8885 2.1261 4.62588 1.70483 5.43555 1.62549ZM5.5752 3.04736C5.17028 3.08705 4.80069 3.29804 4.56055 3.62646C4.47114 3.74895 4.38225 3.9764 4.33398 4.50244C4.28606 5.02476 4.28516 5.72399 4.28516 6.72217V13.2769C4.28516 14.2753 4.28606 14.9752 4.33398 15.4976C4.38227 16.0237 4.47112 16.2511 4.56055 16.3735C4.80069 16.702 5.17028 16.913 5.5752 16.9526C5.72609 16.9673 5.96697 16.9277 6.44434 16.7017C6.91845 16.4772 7.52132 16.1217 8.38086 15.6138L13.9268 12.3364C14.7609 11.8435 15.3439 11.4987 15.7568 11.2007C16.172 10.9011 16.3201 10.7137 16.3809 10.5757C16.5424 10.2089 16.5423 9.79111 16.3809 9.42432C16.3201 9.28634 16.172 9.09894 15.7568 8.79932C15.3439 8.50131 14.7609 8.15649 13.9268 7.66357L8.38086 4.38623C7.52131 3.87831 6.91845 3.52283 6.44434 3.29834C5.96691 3.07231 5.7261 3.03268 5.5752 3.04736Z",fill:"currentColor"})})}),(0,tO.jsx)("span",{slot:"pause",className:"p-1.5",children:(0,tO.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tO.jsx)("path",{d:"M6.42871 2.85791C6.82309 2.85795 7.14246 3.17742 7.14258 3.57178V16.4282C7.14236 16.8225 6.82303 17.142 6.42871 17.1421C6.03436 17.1421 5.71506 16.8225 5.71484 16.4282V3.57178C5.71496 3.17739 6.0343 2.85791 6.42871 2.85791ZM13.5713 2.85791C13.9657 2.85791 14.285 3.17739 14.2852 3.57178V16.4282C14.2849 16.8225 13.9656 17.1421 13.5713 17.1421C13.177 17.142 12.8576 16.8225 12.8574 16.4282V3.57178C12.8575 3.17742 13.1769 2.85795 13.5713 2.85791Z",fill:"currentColor"})})})]})}function od(){return(0,tO.jsxs)(ot,{noTooltip:!0,className:"rounded-lg",children:[(0,tO.jsx)("span",{slot:"off",className:"p-1.5",children:(0,tO.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tO.jsx)("path",{d:"M8.7666 2.95117C9.07088 2.96363 9.36101 3.08464 9.58496 3.29102L9.69141 3.40137L9.76758 3.50293C9.92708 3.74517 9.96331 4.01951 9.97949 4.20215C10 4.4343 10 4.73171 10 5.06348V14.8926C10 15.2182 9.99989 15.512 9.97949 15.7412C9.96102 15.9485 9.91656 16.2716 9.69531 16.5332C9.43129 16.8451 9.03468 17.013 8.62695 16.9854C8.28498 16.962 8.02102 16.7697 7.85938 16.6387C7.68073 16.4938 7.47092 16.289 7.2373 16.0625L5.33398 14.2168C4.9068 13.8027 4.33517 13.5713 3.74023 13.5713H3.5918C1.60956 13.5709 0.00616855 11.9558 0.0205078 9.97363C0.0349539 8.01174 1.62994 6.42812 3.5918 6.42773H3.75C4.36042 6.42774 4.94624 6.18547 5.37793 5.75391L7.21973 3.91211C7.45435 3.67748 7.66408 3.46604 7.84277 3.31641C8.00343 3.1819 8.26789 2.98141 8.61328 2.9541L8.7666 2.95117ZM8.22949 4.92285L6.38867 6.76367C5.68906 7.46323 4.73937 7.85646 3.75 7.85645H3.5918C2.41491 7.85683 1.45804 8.80649 1.44922 9.9834C1.44046 11.1728 2.40249 12.1422 3.5918 12.1426H3.74023C4.7065 12.1426 5.63537 12.5188 6.3291 13.1914L8.23145 15.0361C8.36848 15.169 8.47807 15.274 8.56738 15.3574C8.56968 15.2352 8.57129 15.0837 8.57129 14.8926V5.06348C8.57129 4.86833 8.56974 4.71391 8.56738 4.58887C8.47732 4.67562 8.36739 4.78494 8.22949 4.92285ZM17.3506 7.35254C17.6294 7.07363 18.0814 7.07374 18.3604 7.35254C18.6393 7.6314 18.6392 8.08331 18.3604 8.3623L16.7236 10L18.3623 11.6377C18.6413 11.9166 18.6413 12.3695 18.3623 12.6484C18.0833 12.9272 17.6305 12.9273 17.3516 12.6484L15.7139 11.0098L14.0781 12.6484C13.7992 12.9272 13.3463 12.9272 13.0674 12.6484C12.7887 12.3697 12.789 11.9177 13.0674 11.6387L14.7041 10L13.0664 8.3623C12.7875 8.08341 12.7876 7.6315 13.0664 7.35254C13.3453 7.0736 13.7972 7.0736 14.0762 7.35254L15.7129 8.98926L17.3506 7.35254Z",fill:"currentColor"})})}),(0,tO.jsx)("span",{slot:"high",className:"p-1.5",children:(0,tO.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tO.jsx)("path",{d:"M8.7666 2.95117C9.07088 2.96363 9.36101 3.08464 9.58496 3.29102L9.69141 3.40137L9.76758 3.50293C9.92708 3.74517 9.96331 4.01951 9.97949 4.20215C10 4.4343 10 4.73171 10 5.06348V14.8926C10 15.2182 9.99989 15.512 9.97949 15.7412C9.96102 15.9485 9.91656 16.2716 9.69531 16.5332C9.43129 16.8451 9.03468 17.013 8.62695 16.9854C8.28498 16.962 8.02102 16.7697 7.85938 16.6387C7.68073 16.4938 7.47092 16.289 7.2373 16.0625L5.33398 14.2168C4.9068 13.8027 4.33517 13.5713 3.74023 13.5713H3.5918C1.60956 13.5709 0.00616855 11.9558 0.0205078 9.97363C0.0349539 8.01174 1.62994 6.42812 3.5918 6.42773H3.75C4.36042 6.42774 4.94624 6.18547 5.37793 5.75391L7.21973 3.91211C7.45435 3.67748 7.66408 3.46604 7.84277 3.31641C8.00343 3.1819 8.26789 2.98141 8.61328 2.9541L8.7666 2.95117ZM16.71 3.54199C17.0142 3.29117 17.4648 3.33463 17.7158 3.63867C19.1959 5.4341 20.0039 7.68981 20 10.0166C19.9959 12.3436 19.1798 14.5973 17.6934 16.3877C17.4413 16.6909 16.9909 16.7323 16.6875 16.4805C16.3845 16.2284 16.3429 15.778 16.5947 15.4746C17.8687 13.94 18.5678 12.0091 18.5713 10.0146C18.5747 8.02018 17.8819 6.08686 16.6133 4.54785C16.3627 4.24356 16.4059 3.79288 16.71 3.54199ZM8.22949 4.92285L6.38867 6.76367C5.68906 7.46323 4.73937 7.85646 3.75 7.85645H3.5918C2.41491 7.85683 1.45804 8.80649 1.44922 9.9834C1.44046 11.1728 2.40249 12.1422 3.5918 12.1426H3.74023C4.7065 12.1426 5.63537 12.5188 6.3291 13.1914L8.23145 15.0361C8.36848 15.169 8.47807 15.274 8.56738 15.3574C8.56968 15.2352 8.57129 15.0837 8.57129 14.8926V5.06348C8.57129 4.86833 8.56974 4.71391 8.56738 4.58887C8.47732 4.67562 8.36739 4.78494 8.22949 4.92285ZM13.9189 5.78027C14.2211 5.52683 14.6712 5.56611 14.9248 5.86816C15.8862 7.01398 16.4182 8.45942 16.4287 9.95508C16.4391 11.4509 15.9278 12.9043 14.9824 14.0635C14.7333 14.3689 14.2832 14.4147 13.9775 14.166C13.6719 13.9167 13.6257 13.4659 13.875 13.1602C14.6102 12.2587 15.008 11.129 15 9.96582C14.9919 8.80242 14.5788 7.67741 13.8311 6.78613C13.5775 6.48395 13.6168 6.03385 13.9189 5.78027ZM11.6113 8.44238C11.9347 8.27762 12.3304 8.40612 12.4951 8.72949C12.6955 9.12299 12.7998 9.5584 12.7998 10C12.7998 10.4418 12.6957 10.8778 12.4951 11.2715C12.3303 11.5947 11.9346 11.7232 11.6113 11.5586C11.288 11.3938 11.1595 10.9982 11.3242 10.6748C11.4306 10.466 11.4863 10.2344 11.4863 10C11.4863 9.76583 11.4304 9.53486 11.3242 9.32617C11.1595 9.00284 11.2881 8.60719 11.6113 8.44238Z",fill:"currentColor"})})})]})}function ou(){return(0,tO.jsxs)(oe,{noTooltip:!0,className:"rounded-lg",children:[(0,tO.jsx)("span",{slot:"enter",className:"p-1.5",children:(0,tO.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tO.jsx)("path",{d:"M6.6377 12.3525C6.91664 12.0736 7.36949 12.0736 7.64844 12.3525C7.92694 12.6314 7.92705 13.0835 7.64844 13.3623L4.58203 16.4287H7.14355C7.53778 16.429 7.85742 16.7493 7.85742 17.1436C7.85711 17.5376 7.53758 17.8571 7.14355 17.8574H2.85742C2.46313 17.8574 2.14387 17.5378 2.14355 17.1436V13.5713C2.14378 13.177 2.46307 12.8574 2.85742 12.8574C3.2517 12.8575 3.57106 13.177 3.57129 13.5713V15.4189L6.6377 12.3525ZM12.3525 12.3516C12.6314 12.0731 13.0835 12.0729 13.3623 12.3516L16.4287 15.418V13.5713C16.4288 13.1769 16.7491 12.8564 17.1436 12.8564C17.5377 12.8568 17.8573 13.1771 17.8574 13.5713V17.1426C17.8574 17.3318 17.7822 17.5135 17.6484 17.6475C17.5146 17.7813 17.3328 17.8563 17.1436 17.8564H13.5713C13.177 17.8562 12.8574 17.5369 12.8574 17.1426C12.8575 16.7483 13.177 16.4289 13.5713 16.4287H15.4189L12.3525 13.3623C12.0736 13.0834 12.0736 12.6305 12.3525 12.3516ZM6.42871 2.14355C6.82301 2.14378 7.14258 2.46307 7.14258 2.85742C7.14249 3.2517 6.82295 3.57106 6.42871 3.57129H4.58105L7.64746 6.6377C7.92641 6.91664 7.9264 7.36949 7.64746 7.64844C7.36856 7.92694 6.91654 7.92705 6.6377 7.64844L3.57129 4.58203V6.42871C3.57122 6.82313 3.25088 7.14354 2.85645 7.14355C2.46229 7.14324 2.14268 6.82292 2.14258 6.42871V2.85742C2.14258 2.66813 2.2178 2.48646 2.35156 2.35254C2.48541 2.21868 2.66716 2.14367 2.85645 2.14355H6.42871ZM17.1426 2.14258C17.5369 2.14258 17.8561 2.46224 17.8564 2.85645V6.42871C17.8562 6.82301 17.5369 7.14258 17.1426 7.14258C16.7483 7.14249 16.4289 6.82295 16.4287 6.42871V4.58105L13.3623 7.64746C13.0834 7.92641 12.6305 7.92641 12.3516 7.64746C12.0731 7.36855 12.073 6.91653 12.3516 6.6377L15.418 3.57129H13.5713C13.1769 3.5712 12.8564 3.25088 12.8564 2.85645C12.8568 2.46228 13.1771 2.14266 13.5713 2.14258H17.1426Z",fill:"currentColor"})})}),(0,tO.jsx)("span",{slot:"exit",className:"p-1.5",children:(0,tO.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tO.jsx)("path",{d:"M7.14844 12.1431C7.54279 12.1431 7.86208 12.4626 7.8623 12.8569V16.4292C7.86193 16.8234 7.54269 17.1431 7.14844 17.1431C6.75431 17.1429 6.43495 16.8233 6.43457 16.4292V14.5815L3.36816 17.6479C3.0892 17.9266 2.63627 17.9268 2.35742 17.6479C2.07885 17.3691 2.07903 16.9171 2.35742 16.6382L5.42383 13.5718H2.8623C2.46823 13.5714 2.14859 13.2511 2.14844 12.8569C2.14866 12.4629 2.46828 12.1434 2.8623 12.1431H7.14844ZM16.4346 12.1431C16.8288 12.1433 17.1484 12.4626 17.1484 12.8569C17.1484 13.2513 16.8289 13.5706 16.4346 13.5708H14.5869L17.6533 16.6372C17.9323 16.9162 17.9323 17.369 17.6533 17.6479C17.3744 17.9265 16.9224 17.9266 16.6436 17.6479L13.5771 14.5815V16.4282C13.5771 16.8227 13.2568 17.1431 12.8623 17.1431C12.4681 17.1427 12.1484 16.8225 12.1484 16.4282V12.8569C12.1485 12.6677 12.2237 12.4859 12.3574 12.3521C12.4912 12.2183 12.6731 12.1433 12.8623 12.1431H16.4346ZM16.6436 2.35205C16.9225 2.07331 17.3754 2.07317 17.6543 2.35205C17.9328 2.63088 17.9327 3.08293 17.6543 3.36182L14.5879 6.42822H16.4346C16.8289 6.42838 17.1493 6.74873 17.1494 7.14307C17.1492 7.53727 16.8288 7.85679 16.4346 7.85693H12.8633C12.4689 7.85693 12.1497 7.53735 12.1494 7.14307V3.5708C12.1497 3.17657 12.469 2.85693 12.8633 2.85693C13.2575 2.85708 13.5768 3.17666 13.5771 3.5708V5.41846L16.6436 2.35205ZM2.3584 2.35107C2.6373 2.07255 3.08932 2.07245 3.36816 2.35107L6.43457 5.41748V3.5708C6.43456 3.17631 6.75492 2.85597 7.14941 2.85596C7.54357 2.85633 7.86327 3.17655 7.86328 3.5708V7.14209C7.86328 7.3314 7.78808 7.51304 7.6543 7.64697C7.52047 7.7808 7.33866 7.85581 7.14941 7.85596H3.57715C3.18285 7.85573 2.86328 7.53644 2.86328 7.14209C2.86328 6.74774 3.18285 6.42845 3.57715 6.42822H5.4248L2.3584 3.36182C2.07945 3.08287 2.07946 2.63002 2.3584 2.35107Z",fill:"currentColor"})})})]})}e.s(["f",0,function({src:e,autoPlay:t,fallback:a,isPlaying:i,loop:r=!1,muted:s,playsInline:n=!0,preload:o="auto",onVideoEnded:l,className:d}){return(0,tO.jsxs)(n8,{className:(0,os.f)("relative",d),style:{"--media-box-arrow-background":"var(--color-black-100)","--media-control-background":"rgba(0, 0, 0, 0.12)","--media-control-height":"32px","--media-control-hover-background":"rgba(0, 0, 0, 0.32)","--media-control-padding":"0px","--media-font-family":"var(--font-inter)","--media-preview-time-background":"var(--color-black-100)","--media-primary-color":"var(--color-white-100)","--media-range-padding-left":"12px","--media-range-padding-right":"12px","--media-range-track-border-radius":"4px","--media-secondary-color":"var(--color-black-100)",contain:"paint"},children:[(0,tO.jsx)(oo,{slot:"media",playing:i,src:e,controls:!1,autoPlay:t,fallback:a,preload:o,loop:r,muted:s,playsInline:n,config:{vimeo:{background:!1,byline:!1,controls:!1,portrait:!1,responsive:!0,title:!1,vimeo_logo:!1}},onEnded:l,width:"100%",height:"100%",className:"absolute inset-0 size-full"}),(0,tO.jsx)("div",{className:"w-full p-4",children:(0,tO.jsxs)(n9,{className:"w-full gap-x-2",children:[(0,tO.jsx)(ol,{}),(0,tO.jsx)(oi,{className:"rounded-lg"}),(0,tO.jsx)(od,{}),(0,tO.jsx)(ou,{})]})})]})}],637142)},559968,e=>{"use strict";var t=e.i(944775);try{var a=window;a._sentryModuleMetadata=a._sentryModuleMetadata||{},a._sentryModuleMetadata[(new a.Error).stack]=Object.assign({},a._sentryModuleMetadata[(new a.Error).stack],{"_sentryBundlerPluginAppKey:attio/polaris":!0})}catch(e){}e.s(["f",0,function({...e}){return(0,t.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M4.15692 2.9802C3.86361 2.81399 3.5 3.02587 3.5 3.36301V8.63681C3.5 8.97395 3.86361 9.18584 4.15693 9.01962L8.81028 6.38272C9.10771 6.21418 9.10771 5.78565 8.81028 5.6171L4.15692 2.9802ZM2.5 3.36301C2.5 2.25964 3.68998 1.5662 4.64994 2.11018L9.30329 4.74708C10.2767 5.29868 10.2767 6.70114 9.30329 7.25274L4.64994 9.88964C3.68998 10.4336 2.5 9.74018 2.5 8.63681V3.36301Z",fill:"currentColor"})})}])}]);

//# debugId=4c947eeb-c11d-d055-ed04-4bb49e6b432d