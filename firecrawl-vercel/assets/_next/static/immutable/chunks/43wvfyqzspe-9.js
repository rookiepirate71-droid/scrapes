;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="1b412d8b-b017-f61b-b9a3-0cfb66bd990d")}catch(e){}}();
(()=>{"use strict";(globalThis["TURBOPACK_remote_chunk_loading_global_vercel-marketing"]||(globalThis["TURBOPACK_remote_chunk_loading_global_vercel-marketing"]=[])).push(["object"==typeof document?document.currentScript:void 0,6091280,a=>{var b=a.i(8457307),c=a.i(3463022),d=a.i(8019020),e=a.i(8152790),f=a.i(4395264);function g({prompt:a}){let[d,e]=(0,c.useState)(!1),f=(0,c.useRef)(null),h=(0,c.useCallback)(()=>{let a=f.current;a&&e(a.scrollHeight-a.scrollTop-a.clientHeight<2)},[]);return(0,b.jsxs)("div",{className:"relative h-40 w-96",children:[(0,b.jsx)("div",{ref:f,className:"h-full overflow-y-auto overflow-x-hidden text-copy-13-mono whitespace-pre-line break-words",onScroll:h,children:a}),!d&&(0,b.jsx)("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background-100 to-transparent"})]})}a.s(["CopyableSnippet",0,function({prompt:a,className:h}){let[i,j]=(0,c.useState)(!1),k=(0,c.useRef)(null),l=(0,c.useCallback)(b=>{b?.preventDefault(),b?.stopPropagation(),navigator.clipboard.writeText(a),j(!0),k.current&&clearTimeout(k.current),k.current=setTimeout(()=>j(!1),1e3)},[a]);return(0,b.jsx)(e.l,{content:(0,b.jsx)(g,{prompt:a}),side:"top",className:(0,f.f)("!w-full",h),children:(0,b.jsx)("div",{role:"button",tabIndex:0,"aria-label":"copy content","data-card-snippet":!0,onClickCapture:a=>a.preventDefault(),onClick:l,onKeyDownCapture:a=>{("Enter"===a.key||" "===a.key)&&a.preventDefault()},onKeyDown:a=>{("Enter"===a.key||" "===a.key)&&(a.preventDefault(),l())},className:"cursor-pointer w-full",children:(0,b.jsx)(d.f,{copied:i,text:"Copy install prompt",copyText:a,prompt:!1,width:"100%"})})})}])},8298606,a=>{var b=a.i(8457307),c=a.i(1800254),d=a.i(3463022),e=a.i(8456641),f=a.i(4395264),g=a.i(57106),h=a.i(361075),i=a.i(150710),j=a.i(6071462),k=a.i(8875269),l=a.i(7038010),m=a.i(4787497),n=a.i(697786),o=a.i(9133488),p=a.i(1079816),q=a.i(6213804),r=a.i(5294884),s=a.i(9779371),t=a.i(6145838),u=a.i(5174628),v=a.i(9174392),w=a.i(1027668),x=a.i(4152605);let y=[{id:"openai",Icon:h.f,label:"OpenAI"},{id:"anthropic",Icon:i.f,label:"Anthropic"},{id:"google",Icon:j.f,label:"Google"},{id:"grok",Icon:k.f,label:"Grok"},{id:"mistral",Icon:l.f,label:"Mistral"},{id:"meta",Icon:m.f,label:"Meta"},{id:"perplexity",Icon:n.f,label:"Perplexity"},{id:"elevenlabs",Icon:r.f,label:"ElevenLabs"},{id:"deepseek",Icon:o.f,label:"DeepSeek"},{id:"cohere",Icon:u.f,label:"Cohere"},{id:"amazon",Icon:s.f,label:"Amazon"},{id:"alibaba",Icon:t.f,label:"Alibaba"},{id:"moonshot",Icon:p.f,label:"Moonshot"},{id:"zai",Icon:q.f,label:"Zai"},{id:"bfl",Icon:v.f,label:"Black Forest Labs"},{id:"bytedance",Icon:w.f,label:"ByteDance"},{id:"klingai",Icon:x.f,label:"Kling AI"}],z={openai:"openai",anthropic:"anthropic",google:"google",grok:"xai",mistral:"mistral",meta:"meta",perplexity:"perplexity",deepseek:"deepseek",moonshot:"moonshot",zai:"zai",elevenlabs:"elevenlabs",cohere:"cohere",amazon:"amazon",alibaba:"alibaba",bfl:"bfl",bytedance:"bytedance",klingai:"klingai"},A={openai:{importLine:"import { openai } from '@ai-sdk/openai';"},anthropic:{importLine:"import { anthropic } from '@ai-sdk/anthropic';"},google:{importLine:"import { google } from '@ai-sdk/google';"},grok:{importLine:"import { xai } from '@ai-sdk/xai';"},mistral:{importLine:"import { mistral } from '@ai-sdk/mistral';"},meta:{importLine:"import { meta } from '@ai-sdk/meta';"},perplexity:{importLine:"import { perplexity } from '@ai-sdk/perplexity';"},deepseek:{importLine:"import { deepseek } from '@ai-sdk/deepseek';"},moonshot:{importLine:"import { moonshot } from '@ai-sdk/moonshot';"},zai:{importLine:"import { zai } from '@ai-sdk/zai';"},elevenlabs:{importLine:"import { elevenlabs } from '@ai-sdk/elevenlabs';"},cohere:{importLine:"import { cohere } from '@ai-sdk/cohere';"},amazon:{importLine:"import { amazon } from '@ai-sdk/amazon-bedrock';"},alibaba:{importLine:"import { alibaba } from '@ai-sdk/alibaba';"},bfl:{importLine:"import { bfl } from '@ai-sdk/bfl';"},bytedance:{importLine:"import { bytedance } from '@ai-sdk/bytedance';"},klingai:{importLine:"import { klingai } from '@ai-sdk/klingai';"}};function B(a,b,c){let d,e,f=z[b.providerId];"gateway"===c?(d=`'${b.gatewayId}'`,e=null):"custom"===c?(d="yourProvider('your-model-id')",e="import { yourProvider } from 'your-custom-provider';"):(d="call"===a.providerMethod?`${f}('${b.modelId}')`:`${f}.${a.providerMethod}('${b.modelId}')`,e=A[b.providerId].importLine);let g=[a.sdkImport,e,a.extraImport].filter(a=>!!a).join("\n");return`${g}

${a.bodyTemplate.replace("__MODEL__",d)}`}let C=[{label:"Text Generation",filename:"generate-text.ts",kind:"text",getCode:(a,b)=>B({sdkImport:"import { generateText } from 'ai';",providerMethod:"call",bodyTemplate:`const { text } = await generateText({
  model: __MODEL__,
  prompt: 'Explain the concept of quantum entanglement.',
});

console.log(text);`},a,b)},{label:"Speech",filename:"generate-speech.ts",kind:"speech",getCode:(a,b)=>B({sdkImport:"import { generateSpeech } from 'ai';",providerMethod:"speech",bodyTemplate:`const { audio } = await generateSpeech({
  model: __MODEL__,
  text: "You can build and host many different types of applications",
});

console.log(audio);`},a,b)},{label:"Transcription",filename:"transcribe.ts",kind:"transcription",getCode:(a,b)=>B({sdkImport:"import { transcribe } from 'ai';",providerMethod:"transcription",bodyTemplate:`const { text } = await transcribe({
  model: __MODEL__,
  audio: new URL('https://example.com/audio.mp3'),
});

console.log(text);`},a,b)},{label:"Image Generation",filename:"generate-image.ts",kind:"image",getCode:(a,b)=>B({sdkImport:"import { generateImage } from 'ai';",providerMethod:"image",bodyTemplate:`const { image } = await generateImage({
  model: __MODEL__,
  prompt: 'A teddy bear wearing a black hat hiking in the mountains',
});

console.log(image.base64);`},a,b)},{label:"Video Generation",filename:"generate-video.ts",kind:"video",getCode:(a,b)=>B({sdkImport:"import { experimental_generateVideo as generateVideo } from 'ai';",providerMethod:"video",bodyTemplate:`const { video } = await generateVideo({
  model: __MODEL__,
  prompt: 'A hippo chasing a cheetah through New York',
});

console.log(video.base64);`},a,b)},{label:"Tool Calling",filename:"tool-calling.ts",kind:"text",getCode:(a,b)=>B({sdkImport:"import { generateText, tool } from 'ai';",providerMethod:"call",bodyTemplate:`const { text } = await generateText({
  model: __MODEL__,
  prompt: 'What is the weather in San Francisco?',
  tools: {
    getWeather: tool({
      description: 'Get the weather for a location',
      inputSchema: z.object({
        location: z.string(),
      }),
      execute: async ({ location }) => ({
        temperature: 72,
        condition: 'sunny',
      }),
    }),
  },
});`},a,b)},{label:"Error Handling",filename:"error-handling.ts",kind:"text",getCode:(a,b)=>B({sdkImport:"import { streamText } from 'ai';",providerMethod:"call",bodyTemplate:`const result = streamText({
  model: __MODEL__,
  prompt: 'Write a short story.',
});

for await (const part of result.fullStream) {
  if (part.type === 'error') {
    console.error('Stream error:', part.error);
  } else if (part.type === 'text-delta') {
    process.stdout.write(part.text);
  }
}`},a,b)},{label:"DevTools",filename:"devtools.ts",kind:"text",getCode:(a,b)=>B({sdkImport:"import { generateText, wrapLanguageModel } from 'ai';",providerMethod:"call",extraImport:"import { devToolsMiddleware } from '@ai-sdk/devtools';",bodyTemplate:`const model = wrapLanguageModel({
  model: __MODEL__,
  middleware: devToolsMiddleware(),
});

const { text } = await generateText({
  model,
  prompt: 'Why is the sky blue?',
});`},a,b)}];function D(a,b,c){return{label:a,filename:b,kind:"text",getCode:()=>c}}D("useChat","chat.tsx",`'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function Chat() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  });
  const [input, setInput] = useState('');

  return (
    <>
      {messages.map(message => (
        <div key={message.id}>
          {message.role === 'user' ? 'User: ' : 'AI: '}
          {message.parts.map((part, i) =>
            part.type === 'text' ? (
              <span key={i}>{part.text}</span>
            ) : null,
          )}
        </div>
      ))}
      <form onSubmit={e => {
        e.preventDefault();
        sendMessage({ text: input });
        setInput('');
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={status !== 'ready'}
        />
      </form>
    </>
  );
}`),D("useCompletion","completion.tsx",`'use client';

import { useCompletion } from '@ai-sdk/react';

export default function Completion() {
  const {
    completion,
    input,
    handleInputChange,
    handleSubmit,
  } = useCompletion({
    api: '/api/completion',
  });

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="prompt"
        value={input}
        onChange={handleInputChange}
      />
      <button type="submit">Submit</button>
      <div>{completion}</div>
    </form>
  );
}`),D("useObject","object-generation.tsx",`'use client';

import {
  experimental_useObject as useObject,
} from '@ai-sdk/react';
import { z } from 'zod';

const notificationSchema = z.object({
  notifications: z.array(z.object({
    name: z.string(),
    message: z.string(),
  })),
});

export default function Notifications() {
  const { object, submit } = useObject({
    api: '/api/notifications',
    schema: notificationSchema,
  });

  return (
    <>
      <button
        onClick={() =>
          submit('Messages during finals week.')
        }
      >
        Generate
      </button>
      {object?.notifications?.map((n, i) => (
        <div key={i}>
          <p>{n?.name}</p>
          <p>{n?.message}</p>
        </div>
      ))}
    </>
  );
}`),D("Chat with Tools","chat-tools.tsx",`'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function Chat() {
  const { messages, sendMessage, addToolOutput } =
    useChat({
      transport: new DefaultChatTransport({
        api: '/api/chat',
      }),
      async onToolCall({ toolCall }) {
        if (toolCall.toolName === 'getLocation') {
          addToolOutput({
            tool: 'getLocation',
            toolCallId: toolCall.toolCallId,
            output: 'San Francisco',
          });
        }
      },
    });
  const [input, setInput] = useState('');

  return (
    <form onSubmit={e => {
      e.preventDefault();
      sendMessage({ text: input });
      setInput('');
    }}>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
      />
    </form>
  );
}`),D("Generative UI","generative-ui.tsx",`'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

type WeatherProps = {
  temperature: number;
  weather: string;
  location: string;
};

export const Weather = ({ temperature, weather, location }: WeatherProps) => {
  return (
    <div>
      <h2>Current Weather for {location}</h2>
      <p>Condition: {weather}</p>
      <p>Temperature: {temperature}\xb0C</p>
    </div>
  );
};

export default function Chat() {
  const { messages, sendMessage, input, setInput } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  });

  return (
    <>
      {messages.map(message => (
        <div key={message.id}>
          {message.parts.map((part, i) => {
            if (part.type === 'text') {
              return <span key={i}>{part.text}</span>;
            }
            if (part.type === 'tool-displayWeather') {
              switch (part.state) {
                case 'input-available':
                  return <div key={i}>Loading...</div>;
                case 'output-available':
                  return (
                    <Weather key={i} {...part.output} />
                  );
              }
            }
          })}
        </div>
      ))}
      <form onSubmit={e => {
        e.preventDefault();
        sendMessage({ text: input });
        setInput('');
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
        />
      </form>
    </>
  );
}`),D("Streaming Data","streaming-data.tsx",`'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat({
    api: '/api/chat',
    onData: dataPart => {
      if (dataPart.type === 'data-notification') {
        console.log(dataPart.data.message);
      }
    },
  });

  return (
    <>
      {messages.map(m => (
        <div key={m.id}>
          {m.parts
            .filter(p => p.type === 'data-weather')
            .map((p, i) => (
              <span key={i}>
                Weather in {p.data.city}:
                {p.data.weather}
              </span>
            ))}
          {m.parts
            .filter(p => p.type === 'text')
            .map((p, i) => (
              <div key={i}>{p.text}</div>
            ))}
        </div>
      ))}
    </>
  );
}`),D("Chat Persistence","chat-persistence.tsx",`'use client';

import { UIMessage, useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function Chat({
  id,
  initialMessages,
}: {
  id?: string;
  initialMessages?: UIMessage[];
}) {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat({
    id,
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  });

  return (
    <div>
      {messages.map(m => (
        <div key={m.id}>
          {m.role === 'user' ? 'User: ' : 'AI: '}
          {m.parts
            .map(p => p.type === 'text' ? p.text : '')
            .join('')}
        </div>
      ))}
      <form onSubmit={e => {
        e.preventDefault();
        sendMessage({ text: input });
        setInput('');
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
        />
      </form>
    </div>
  );
}`),D("Stream Status","stream-status.tsx",`'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status, stop } =
    useChat({
      transport: new DefaultChatTransport({
        api: '/api/chat',
      }),
    });

  return (
    <>
      {messages.map(m => (
        <div key={m.id}>
          {m.parts.map((p, i) =>
            p.type === 'text' ? (
              <span key={i}>{p.text}</span>
            ) : null,
          )}
        </div>
      ))}
      {status === 'streaming' && (
        <button onClick={stop}>Stop generating</button>
      )}
      {status === 'submitted' && <div>Thinking...</div>}
      <form onSubmit={e => {
        e.preventDefault();
        sendMessage({ text: input });
        setInput('');
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={status !== 'ready'}
        />
      </form>
    </>
  );
}`);let E=["text","image","speech","transcription","video"],F={text:"Text",image:"Image",speech:"Speech",transcription:"Transcription",video:"Video"},G=new Set([]);new Map(y.map((a,b)=>[a.id,b])),new Set(y.map(a=>a.id)),new Map(C.reduce((a,b)=>(a.has(b.kind)||a.set(b.kind,b),a),new Map));var H=a.i(2329576),I=a.i(1394251);function J({entries:a,selectedGatewayId:c,onSelect:e,providerMap:h,className:i}){let[j,k]=(0,d.useState)(""),l=(0,d.useMemo)(()=>{let b=j.trim().toLowerCase();return b?a.filter(a=>{let c=h[a.providerId]?.label??"";return a.modelName.toLowerCase().includes(b)||c.toLowerCase().includes(b)}):a},[a,j,h]);return(0,b.jsxs)("div",{className:(0,f.f)("flex flex-col w-64 material-modal overflow-hidden bg-background-100",i),children:[(0,b.jsxs)("label",{className:"flex items-center gap-2 p-3 border-b border-gray-alpha-200",children:[(0,b.jsx)(I.f,{color:"gray-900",size:16,className:"ml-1"}),(0,b.jsx)("input",{"aria-label":"Search models",autoFocus:!0,className:"flex-1 ml-1 bg-transparent outline-none text-copy-14 text-gray-1000 placeholder:text-gray-800",onChange:a=>k(a.target.value),placeholder:"Search models...",type:"text",value:j})]}),(0,b.jsx)("ul",{className:"max-h-52 overflow-y-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",children:0===l.length?(0,b.jsxs)("li",{className:"px-2.5 py-4 text-copy-14 text-gray-800",children:["Find more models on"," ",(0,b.jsx)(g.Link,{href:"/ai-gateway/models",className:"hover:text-gray-1000! hover:underline underline-offset-4 text-gray-1000!",children:"AI Gateway"})]}):l.map(a=>{let d=h[a.providerId];if(!d)return null;let f=a.gatewayId===c;return(0,b.jsx)("li",{children:(0,b.jsxs)("button",{"aria-selected":f,className:"w-full flex items-center gap-3 px-2.5 py-2 text-label-14 text-gray-1000 text-left hover:bg-gray-alpha-100 transition-colors rounded-md",onClick:()=>e(a.gatewayId),role:"option",type:"button",children:[(0,b.jsx)("span",{className:"shrink-0",children:d.icon}),(0,b.jsx)("span",{className:"flex-1 truncate",children:a.modelName}),f?(0,b.jsx)(H.f,{color:"gray-1000",size:14}):null]})},a.gatewayId)})})]})}let K=(0,c.default)(()=>a.A(5477482).then(a=>a.AnimatedCodeBlock),{loadableGenerated:{modules:[5123970]}});a.s(["HeroViz",0,function({className:a,heroTabs:c,heroCodeSnippets:h,providerMap:i}){let[j,k]=(0,d.useState)("text"),[l,m]=(0,d.useState)(c.text[0]?.gatewayId??""),[n,o]=(0,d.useState)(!0),p=c[j],q=(0,d.useMemo)(()=>p.find(a=>a.gatewayId===l)??p[0],[p,l]),r=(0,d.useMemo)(()=>(function(a){let b=new Set,c=[];for(let d of a)b.has(d.providerId)||(b.add(d.providerId),c.push(d));return c})(p).slice(0,8),[p]),s=!G.has(j),t=n&&s?"gateway":"provider",u=h[j]?.[q?.gatewayId??""]?.[t]??"";return(0,b.jsxs)("div",{className:(0,f.f)("relative w-full min-w-0",a),children:[(0,b.jsxs)("div",{className:"flex flex-col w-full material-large overflow-hidden max-lg:max-w-[655px] max-lg:mx-auto @lg:-mt-8",children:[(0,b.jsx)("div",{role:"tablist","aria-label":"AI SDK capabilities",className:"flex items-stretch bg-background-200 shadow-[0_-1px_0_0_var(--ds-gray-alpha-200)_inset]",children:E.map(a=>{let d=j===a;return(0,b.jsx)("button",{type:"button",role:"tab","aria-selected":d,onClick:()=>{let b;k(a),!(b=c[a]).some(a=>a.gatewayId===l)&&b[0]&&m(b[0].gatewayId)},className:(0,f.f)("flex-1 min-w-0 px-2 @sm:px-4 @lg:px-3 py-3 text-label-13 @sm:text-label-14 @lg:text-label-13 transition-colors","max-md:truncate @sm:whitespace-nowrap","border-r border-r-gray-200 last:border-r-0",d?"bg-background-100 text-gray-1000":"text-gray-900 hover:text-gray-1000"),children:F[a]},a)})}),(0,b.jsxs)("div",{className:(0,f.f)("relative flex-1 min-w-0 overflow-hidden bg-background-100","[&_pre]:!bg-transparent [&_pre]:!border-0 [&_pre]:!shadow-none [&_pre]:!rounded-none [&_pre]:!my-0","[&_.line]:!flex [&_.line]:!flex-row [&_.line]:!items-start [&_.line]:!h-auto","[&_.line>div]:!flex-1 [&_.line>div]:!min-w-0 [&_.line>div]:!block [&_.line>div]:!whitespace-pre-wrap [&_.line>div]:!break-words","[&>div]:!bg-transparent [&>div]:!border-0 [&>div]:!shadow-none [&>div]:!rounded-none [&>div]:!mt-0"),children:[(0,b.jsx)("div",{className:"overflow-y-auto h-56 @lg:h-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",children:(0,b.jsx)(K,{code:u,"aria-label":`${F[j]} example`,language:"typescript",className:"not-prose !bg-transparent !border-0 !shadow-none !rounded-none !mt-0 @lg:h-48"},j)}),(0,b.jsx)("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background-100 to-transparent"})]})]}),(0,b.jsx)("div",{className:"hidden @lg:flex items-center h-6 ml-60 mt-4",children:s?(0,b.jsx)(e.f,{checked:n,onChange:o,direction:"switch-first","aria-label":"Use with AI Gateway",children:(0,b.jsxs)("span",{className:"text-label-13 text-gray-900",children:["Use with"," ",(0,b.jsx)(g.Link,{href:"/ai-gateway",className:"font-medium hover:underline underline-offset-4",children:"AI Gateway"})]})}):(0,b.jsxs)("p",{className:"text-label-13 text-gray-800",children:["Audio routing on"," ",(0,b.jsx)(g.Link,{href:"/ai-gateway",className:"text-gray-900 font-medium hover:underline underline-offset-4",children:"AI Gateway"})," ","coming soon"]})}),(0,b.jsx)("div",{role:"tablist","aria-label":"Select model",className:"@lg:hidden flex items-center justify-center gap-2 mt-4 flex-wrap",children:r.map(a=>{let c=i[a.providerId];if(!c)return null;let d=q?.providerId===a.providerId;return(0,b.jsxs)("button",{type:"button",role:"tab","aria-selected":d,"aria-label":`Use ${c.label}`,onClick:()=>m(a.gatewayId),className:"relative rounded-full p-3 cursor-pointer transition-colors",children:[d?(0,b.jsx)("span",{"aria-hidden":!0,className:"absolute inset-0 rounded-full bg-background-100 border border-gray-200 shadow-sm"}):null,(0,b.jsx)("span",{className:(0,f.f)("relative z-10 flex items-center justify-center size-4",d?"text-gray-1000":"text-gray-900"),children:c.icon})]},a.gatewayId)})}),(0,b.jsx)("div",{className:"hidden @lg:block absolute @lg:top-[157px] @lg:-left-10",children:(0,b.jsx)(J,{entries:p,selectedGatewayId:q?.gatewayId,onSelect:m,providerMap:i})})]})}],8298606)},7831800,a=>{var b=a.i(8457307),c=a.i(8019020);a.s(["CardSnippet",0,function({text:a,className:d}){return(0,b.jsx)("div",{className:d,"data-agent-command":a,"data-agent-content":"command","data-card-snippet":!0,onClickCapture:a=>a.preventDefault(),onKeyDownCapture:a=>{("Enter"===a.key||" "===a.key)&&a.preventDefault()},children:(0,b.jsx)(c.f,{text:a,width:"100%"})})}])},5759576,a=>{var b=a.i(8457307),c=a.i(3463022),d=a.i(2758521),e=a.i(5275067),f=a.i(700680),g=a.i(5620149),h=a.i(789476),i=a.i(8468605),j=a.i(4395264),k=a.i(3718320),l=a.i(8860190),m=a.i(6416851),n=a.i(6044286),o=a.i(75486),p=a.i(5503442),q=a.i(1574218),r=a.i(6518971),s=a.i(9885895),t=a.i(5975739),u=a.i(5958036),v=a.i(6756191),w=a.i(8926831),x=a.i(8742467),y=a.i(7181400),z=a.i(5263453);function A(a,{active:b,reduce:d}){let[e,f]=(0,c.useState)(0);return(0,c.useEffect)(()=>{let c;if(d)return void f(a.length);if(!b)return;let e=0;f(0);let g=()=>{c=e<a.length?setTimeout(()=>{f(e+=1),g()},a[e]):setTimeout(()=>{e=0,f(0),g()},4200)};return g(),()=>clearTimeout(c)},[b,d,a]),e}function B(){return(0,b.jsx)("span",{"aria-hidden":!0,className:"ml-0.5 inline-block h-[0.8em] w-px animate-pulse bg-gray-1000 align-middle"})}function C({text:a,play:d,reduce:e,className:f}){let[g,h]=(0,c.useState)(e?a.length:0);(0,c.useEffect)(()=>{if(e)return void h(a.length);if(!d)return void h(0);h(0);let b=0,c=setInterval(()=>{h(b+=1),b>=a.length&&clearInterval(c)},26);return()=>clearInterval(c)},[a,d,e]);let i=g>=a.length;return(0,b.jsxs)("span",{className:f,children:[a.slice(0,g),!d||i||e?null:(0,b.jsx)(B,{}),g<a.length?(0,b.jsx)("span",{"aria-hidden":!0,className:"opacity-0",children:a.slice(g)}):null]})}function D({show:a,children:c,className:d}){return(0,b.jsx)("div",{className:(0,j.f)("transition-all duration-500 ease-out",a?"translate-y-0 opacity-100":"translate-y-2 opacity-0",d),children:c})}function E(){return(0,b.jsx)("span",{className:"flex size-7 shrink-0 items-center justify-center self-end rounded-full bg-background-100 text-gray-1000 shadow-[var(--ds-shadow-border-small)] [&_svg]:size-3.5",children:(0,b.jsx)(z.f,{"aria-hidden":!0})})}function F({children:a,flipped:c}){return(0,b.jsxs)("div",{className:"relative rounded-[18px] bg-background-100 px-4 py-2.5 text-label-12 leading-relaxed text-gray-1000 shadow-[var(--ds-shadow-border-small)]",children:[a,c?(0,b.jsx)(x.I,{backgroundFill:100,className:"bottom-[-3px] right-[-7px] -scale-x-100"}):(0,b.jsx)(x.I,{backgroundFill:100,className:"bottom-[-3px] left-[-7px]"})]})}function G({children:a}){return(0,b.jsx)("div",{className:"flex justify-end",children:(0,b.jsx)("div",{className:"max-w-[85%]",children:(0,b.jsx)(F,{flipped:!0,children:a})})})}function H({children:a,className:c}){return(0,b.jsxs)("div",{className:"flex items-end gap-2.5",children:[(0,b.jsx)(E,{}),(0,b.jsx)("div",{className:(0,j.f)("max-w-[85%]",c),children:(0,b.jsx)(F,{children:a})})]})}function I({label:a,children:c}){return(0,b.jsx)("div",{"aria-label":a,className:"flex h-[309px] flex-col gap-3 overflow-hidden p-4 @sm:p-6",role:"img",children:c})}function J({value:a}){return(0,b.jsxs)("div",{className:"flex items-center gap-2 rounded-md border border-gray-alpha-200 bg-background-200 py-1.5 pl-3 pr-1.5",children:[(0,b.jsx)("span",{className:"flex-1 truncate text-label-12 text-gray-900",children:a}),(0,b.jsx)("span",{className:"flex size-6 items-center justify-center rounded bg-gray-1000 text-background-100 [&_svg]:size-3",children:(0,b.jsx)(y.f,{"aria-hidden":!0})})]})}let K=`${q.l}/ai-sdk-landing-page-assets`,L=`${K}/teddy-bear-hiking.png`,M=`${K}/hippo-chases-cheetah.mp4`,N=`${K}/voice.mp3`;function O({active:a,reduce:c}){let d=A(P,{active:a,reduce:c});return(0,b.jsxs)(I,{label:"Live preview of text generation",children:[(0,b.jsxs)("div",{className:"flex flex-1 flex-col justify-center gap-3",children:[(0,b.jsx)(D,{show:d>=1,children:(0,b.jsx)(G,{children:"Explain quantum entanglement."})}),(0,b.jsx)(D,{show:d>=2,children:(0,b.jsx)(H,{children:(0,b.jsx)(C,{play:d>=2,reduce:c,text:"Two particles stay linked, so measuring one instantly determines the other — even across a great distance."})})})]}),(0,b.jsx)(J,{value:"Ask a question…"})]})}let P=[500,700];function Q(a){let[b,d]=(0,c.useState)(0);(0,c.useEffect)(()=>{d(+!!a)},[a]);let e=(0,o.useTween)({to:b,duration:1500,easing:p.z}),f=1===b&&e>=1;return{progress:e,done:f,blur:f?0:20*(1-e)}}function R({progress:a,hidden:c}){let d=a>=1?"100% complete":`${Math.round(100*a)}% complete`;return(0,b.jsx)("span",{className:"pointer-events-none absolute right-3 top-3 inline-flex items-center justify-end rounded-md bg-gray-1000 px-3 py-1.5 text-label-12 font-medium tabular-nums text-background-100 transition-opacity duration-300 ease-out",style:{opacity:+!c},children:d})}function S({label:a,children:c}){return(0,b.jsx)("div",{"aria-label":a,className:"h-[309px] overflow-hidden p-2",role:"img",children:(0,b.jsx)("div",{className:"relative size-full overflow-hidden rounded-[4px]",children:c})})}function T({active:a,reduce:d}){let{progress:e,done:f,blur:g}=Q(a),[h,i]=(0,c.useState)(d);return(0,c.useEffect)(()=>{if(!f||d)return;let a=setTimeout(()=>i(!0),1e3);return()=>clearTimeout(a)},[f,d]),(0,b.jsxs)(S,{label:"Live preview of image generation",children:[(0,b.jsx)("img",{alt:"AI-generated teddy bear hiking in the mountains",className:"size-full object-cover",src:L,style:{filter:`blur(${g}px)`}}),(0,b.jsx)(R,{hidden:h,progress:e})]})}function U({active:a,reduce:d}){let{progress:e,done:f,blur:g}=Q(a),h=(0,c.useRef)(null);return(0,c.useEffect)(()=>{f&&!d&&h.current?.play()},[f,d]),(0,b.jsxs)(S,{label:"Live preview of video generation",children:[(0,b.jsx)("video",{className:"size-full object-cover",loop:!0,muted:!0,playsInline:!0,preload:"auto",ref:h,src:M,style:{filter:`blur(${g}px)`}}),(0,b.jsx)(R,{hidden:f,progress:e})]})}function V(a){let b=Math.floor(a/60),c=Math.floor(a%60);return`${b}:${c.toString().padStart(2,"0")}`}function W({active:a,reduce:d}){let e=(0,c.useRef)(null),[f,g]=(0,c.useState)(!1),[h,i]=(0,c.useState)(!0),[j,k]=(0,c.useState)(0),[l,m]=(0,c.useState)(0);return(0,c.useEffect)(()=>{let b=e.current;b&&(b.currentTime=0,b.muted=!0,i(!0),a&&!d&&b.play().catch(()=>{}))},[a,d]),(0,b.jsx)(I,{label:"Live preview of speech generation",children:(0,b.jsxs)("div",{className:"relative flex flex-1 flex-col items-center justify-center gap-3",children:[(0,b.jsx)("audio",{onEnded:()=>g(!1),onLoadedMetadata:()=>m(e.current?.duration??0),onPause:()=>g(!1),onPlay:()=>g(!0),onTimeUpdate:()=>k(e.current?.currentTime??0),ref:e,src:N}),(0,b.jsxs)("div",{className:"flex w-full items-center gap-3 font-mono text-label-13 text-gray-900",children:[(0,b.jsx)("span",{children:V(j)}),(0,b.jsx)("div",{className:"relative h-1 flex-1 rounded-full bg-gray-200",children:(0,b.jsx)("div",{className:"absolute inset-y-0 left-0 rounded-full bg-gray-1000",style:{width:l?`${j/l*100}%`:"0%"}})}),(0,b.jsx)("span",{children:l?V(l):"0:00"})]}),(0,b.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,b.jsx)("button",{"aria-label":"Rewind 10 seconds",className:"flex shrink-0 items-center justify-center rounded-full border border-gray-400 bg-background-100 p-2 text-gray-900 shadow-sm",onClick:()=>{let a=e.current;a&&(a.currentTime=Math.max(0,a.currentTime-10))},type:"button",children:(0,b.jsx)(u.f,{size:12})}),(0,b.jsx)("button",{"aria-label":f?"Pause":"Play",className:"flex shrink-0 items-center justify-center rounded-full border border-gray-400 bg-background-100 p-3 shadow-sm [&_svg]:size-4",onClick:()=>{let a=e.current;a&&(a.paused?a.play():a.pause())},type:"button",children:f?(0,b.jsx)(s.f,{}):(0,b.jsx)(t.f,{className:"pl-0.5"})}),(0,b.jsx)("button",{"aria-label":"Forward 10 seconds",className:"flex shrink-0 items-center justify-center rounded-full border border-gray-400 bg-background-100 p-2 text-gray-900 shadow-sm",onClick:()=>{let a=e.current;a&&(a.currentTime=Math.min(a.duration||0,a.currentTime+10))},type:"button",children:(0,b.jsx)(r.f,{size:12})})]}),(0,b.jsx)("button",{"aria-label":h?"Unmute":"Mute",className:"absolute bottom-0 right-0 text-gray-600",onClick:()=>{let a=e.current;a&&(a.muted=!a.muted,i(a.muted))},type:"button",children:h?(0,b.jsx)(v.f,{size:16}):(0,b.jsx)(w.f,{size:16})})]})})}let X=[{start:.119,text:"You"},{start:.259,text:" can"},{start:.459,text:" build"},{start:.72,text:" and"},{start:.879,text:" host"},{start:1.36,text:" many"},{start:1.6,text:" different"},{start:1.899,text:" types"},{start:2.119,text:" of"},{start:2.259,text:" applications"},{start:3.48,text:" from"},{start:3.779,text:" static"},{start:4.179,text:" sites"},{start:4.539,text:" with"},{start:4.799,text:" your"},{start:4.96,text:" favorite"},{start:5.319,text:" framework,"},{start:5.96,text:" multi-tenant"},{start:6.559,text:" applications"},{start:7.699,text:" or"},{start:7.859,text:" micro-frontends"},{start:8.78,text:" to"},{start:9.099,text:" AI-powered"},{start:9.82,text:" agents."}];function Y({active:a,reduce:d}){let[e,f]=(0,c.useState)(d?X.length:0);(0,c.useEffect)(()=>{if(d)return void f(X.length);if(!a)return void f(0);f(0);let b=X.map((a,b)=>setTimeout(()=>f(b+1),700*a.start));return()=>b.forEach(clearTimeout)},[a,d]);let g=e>0&&e<X.length;return(0,b.jsx)(I,{label:"Live preview of audio transcription",children:(0,b.jsxs)("div",{className:"flex flex-1 flex-col justify-between gap-3",children:[(0,b.jsx)("p",{className:"text-copy-14 leading-relaxed",children:X.map((a,c)=>(0,b.jsx)("span",{className:(0,j.f)("transition-opacity duration-500",c<e?"opacity-100":"opacity-0",c===e-1?"text-gray-1000":"text-gray-900"),children:a.text},a.start))}),(0,b.jsxs)("div",{"aria-hidden":!0,className:(0,j.f)("flex items-end gap-[3px] self-end transition-opacity duration-300",g?"opacity-100":"opacity-0"),children:[(0,b.jsx)("span",{className:"h-[18px] w-[4.5px] origin-bottom rounded-full bg-gray-400 animate-bar-pulse"}),(0,b.jsx)("span",{className:"h-[24px] w-[4.5px] origin-bottom rounded-full bg-gray-400 animate-bar-pulse [animation-delay:0.25s]"}),(0,b.jsx)("span",{className:"h-[15px] w-[4.5px] origin-bottom rounded-full bg-gray-400 animate-bar-pulse [animation-delay:0.5s]"})]})]})})}function Z({previewId:a,active:c,reduce:d}){switch(a){case"text":return(0,b.jsx)(O,{active:c,reduce:d});case"image":return(0,b.jsx)(T,{active:c,reduce:d});case"video":return(0,b.jsx)(U,{active:c,reduce:d});case"speech":return(0,b.jsx)(W,{active:c,reduce:d});case"transcription":return(0,b.jsx)(Y,{active:c,reduce:d});default:return null}}function $({previewId:a}){let{ref:c,phase:d}=(0,o.useSight)({threshold:.35}),e=(0,o.usePrefersReducedMotion)();return(0,b.jsx)("div",{ref:c,children:(0,b.jsx)(Z,{active:"visible"===d,previewId:a,reduce:e},a)})}var _=a.i(8150928),aa=a.i(2688667),ab=a.i(1480762),ac=a.i(4162959),ad=a.i(3770665);function ae({active:a,reduce:c}){let d=A(af,{active:a,reduce:c});return(0,b.jsxs)(I,{label:"Live preview of a chat interface built with useChat",children:[(0,b.jsxs)("div",{className:"flex flex-1 flex-col justify-center gap-3",children:[(0,b.jsx)(D,{show:d>=1,children:(0,b.jsx)(G,{children:"How does streaming work?"})}),(0,b.jsx)(D,{show:d>=2,children:(0,b.jsx)(H,{className:"@lg:w-[75%]",children:(0,b.jsx)(C,{play:d>=2,reduce:c,text:"Tokens arrive incrementally, so the interface updates in real time as the model responds."})})})]}),(0,b.jsx)(J,{value:"Ask a question…"})]})}let af=[500,700];function ag({active:a,reduce:c}){let d=A(ah,{active:a,reduce:c});return(0,b.jsx)(I,{label:"Live preview of a text completion built with useCompletion",children:(0,b.jsxs)("div",{className:"flex flex-1 flex-col justify-center gap-4",children:[(0,b.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,b.jsx)("span",{className:"text-label-12 font-medium text-gray-700",children:"Prompt"}),(0,b.jsx)(J,{value:"Write a tagline for a coffee shop"})]}),(0,b.jsx)(D,{show:d>=1,children:(0,b.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,b.jsx)("span",{className:"text-label-12 font-medium text-gray-700",children:"Completion"}),(0,b.jsx)("div",{className:"material-small w-full @lg:w-[30%] px-3 py-2.5 text-label-12 text-gray-1000",children:(0,b.jsx)(C,{play:d>=1,reduce:c,text:"Where every cup tells a story."})})]})})]})})}let ah=[600],ai=[{name:"Study Group",message:"Finals week session moved to 6:00 PM."},{name:"Library",message:"Extended hours all weekend before exams."}];function aj({name:a,message:c,showMessage:d,reduce:e}){return(0,b.jsxs)("div",{className:"material-small flex items-start gap-2.5 px-3 py-2.5",children:[(0,b.jsx)("span",{className:"mt-0.5 flex size-6 items-center justify-center rounded-full bg-gray-100 text-gray-1000 [&_svg]:size-3",children:(0,b.jsx)(aa.f,{"aria-hidden":!0})}),(0,b.jsxs)("div",{className:"flex min-w-0 flex-col gap-0.5",children:[(0,b.jsx)("span",{className:"text-label-12 font-medium text-gray-1000",children:a}),(0,b.jsx)("span",{className:"min-h-[1rem] text-label-12 text-gray-900",children:(0,b.jsx)(C,{play:d,reduce:e,text:c})})]})]})}function ak({active:a,reduce:c}){let d=A(al,{active:a,reduce:c});return(0,b.jsxs)(I,{label:"Live preview of a structured object streaming in with useObject",children:[(0,b.jsxs)("div",{className:"flex items-center gap-1.5 text-gray-700",children:[(0,b.jsx)("span",{className:"text-label-12 font-medium",children:"Notifications"}),d>0&&d<al.length&&!c?(0,b.jsx)(_.f,{"aria-label":"Streaming",size:"sm"}):null]}),(0,b.jsxs)("div",{className:"flex flex-col justify-center w-full @lg:w-1/2 gap-2.5",children:[(0,b.jsx)(D,{show:d>=1,children:(0,b.jsx)(aj,{message:ai[0].message,name:ai[0].name,reduce:c,showMessage:d>=2})}),(0,b.jsx)(D,{show:d>=3,children:(0,b.jsx)(aj,{message:ai[1].message,name:ai[1].name,reduce:c,showMessage:d>=4})})]})]})}let al=[450,1350,800,1350];function am({resolved:a}){return(0,b.jsxs)("div",{className:"inline-flex items-center gap-2 font-mono text-[11px]",children:[(0,b.jsxs)("span",{className:"flex items-center gap-1.5 text-gray-900 [&_svg]:size-3",children:[(0,b.jsx)(ac.f,{"aria-hidden":!0}),"getLocation"]}),(0,b.jsx)("span",{className:"text-gray-500",children:"→"}),a?(0,b.jsxs)("span",{className:"flex items-center gap-1 text-gray-900 [&_svg]:size-3",children:[(0,b.jsx)(ab.f,{"aria-hidden":!0}),"San Francisco"]}):(0,b.jsxs)("span",{className:"flex items-center gap-1.5 text-gray-900",children:[(0,b.jsx)(_.f,{"aria-label":"Calling tool",size:"sm"}),"Locating…"]})]})}function an({active:a,reduce:c}){let d=A(ao,{active:a,reduce:c});return(0,b.jsxs)(I,{label:"Live preview of a chat calling a tool built with useChat and tools",children:[(0,b.jsxs)("div",{className:"flex flex-1 flex-col justify-center gap-3",children:[(0,b.jsx)(D,{show:d>=1,children:(0,b.jsx)(G,{children:"What's the weather near me?"})}),(0,b.jsx)(D,{show:d>=2,children:(0,b.jsx)(am,{resolved:d>=3})}),(0,b.jsx)(D,{show:d>=4,children:(0,b.jsx)(H,{children:(0,b.jsx)(C,{play:d>=4,reduce:c,text:"It's 72°F and sunny in San Francisco."})})})]}),(0,b.jsx)(J,{value:"Ask a question…"})]})}let ao=[500,650,1100,500];function ap(){return(0,b.jsxs)("div",{className:"flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-gray-alpha-200 bg-background-200 px-3.5 py-3",children:[(0,b.jsxs)("div",{className:"flex flex-col gap-0.5",children:[(0,b.jsx)("span",{className:"text-label-12 text-gray-800",children:"San Francisco"}),(0,b.jsx)("span",{className:"text-heading-24 font-semibold text-gray-1000",children:"72°F"}),(0,b.jsx)("span",{className:"text-label-12 text-gray-900",children:"Sunny"})]}),(0,b.jsx)(ad.f,{"aria-hidden":!0,size:24,color:"amber-800"})]})}function aq({active:a,reduce:c}){let d=A(ar,{active:a,reduce:c});return(0,b.jsxs)(I,{label:"Live preview of a chat rendering a React component built with generative UI",children:[(0,b.jsxs)("div",{className:"flex flex-1 flex-col justify-center gap-3",children:[(0,b.jsx)(D,{show:d>=1,children:(0,b.jsx)(G,{children:"What's the weather in San Francisco?"})}),(0,b.jsx)(D,{show:d>=2,children:(0,b.jsx)(H,{children:(0,b.jsx)(C,{play:d>=2,reduce:c,text:"Here's the current weather:"})})}),(0,b.jsx)(D,{show:d>=3,children:(0,b.jsx)("div",{className:"ml-[2.375rem] w-fit",children:(0,b.jsx)(ap,{})})})]}),(0,b.jsx)(J,{value:"Ask a question…"})]})}let ar=[500,700,1e3];function as({previewId:a,active:c,reduce:d}){switch(a){case"use-chat":return(0,b.jsx)(ae,{active:c,reduce:d});case"use-completion":return(0,b.jsx)(ag,{active:c,reduce:d});case"use-object":return(0,b.jsx)(ak,{active:c,reduce:d});case"chat-tools":return(0,b.jsx)(an,{active:c,reduce:d});case"generative-ui":return(0,b.jsx)(aq,{active:c,reduce:d});default:return null}}function at({previewId:a}){let{ref:c,phase:d}=(0,o.useSight)({threshold:.35}),e=(0,o.usePrefersReducedMotion)();return(0,b.jsx)("div",{ref:c,children:(0,b.jsx)(as,{active:"visible"===d,previewId:a,reduce:e},a)})}a.s(["CodeExamples",0,function({sections:a}){let[o,p]=(0,c.useState)(a[0]?.id??""),q=a.find(a=>a.id===o)??a[0],[r,s]=(0,c.useState)(q.examples[0]?.id??""),t=q.examples.find(a=>a.id===r)??q.examples[0],[u,v]=(0,c.useState)("gateway"),w=q.hasModes&&t.codeByMode?t.codeByMode[u]:t.code??"",[x,y]=(0,c.useState)(q.defaultView??"preview"),z=!!q.hasPreview&&"preview"===x&&!!t.previewId;function A(b){p(b);let c=a.find(a=>a.id===b);s(c?.examples[0]?.id??""),y(c?.defaultView??"preview")}return(0,b.jsxs)("div",{className:"grid grid-cols-1 gap-10 @lg:grid-cols-12 @lg:gap-8",children:[(0,b.jsxs)("div",{className:"flex flex-col gap-10 @lg:col-span-4 @lg:col-start-1",children:[a.map((a,d)=>{let e=a.id===q.id;return(0,b.jsxs)(c.Fragment,{children:[d>0?(0,b.jsx)(l.f,{variant:"gradient-right"}):null,(0,b.jsxs)("button",{className:"group text-left",onClick:()=>A(a.id),type:"button",children:[(0,b.jsx)("p",{className:(0,j.f)("text-heading-16 @sm:text-heading-24 transition-colors duration-250 font-medium!",e?"text-gray-1000":"text-gray-700 group-hover:text-gray-1000"),children:a.label}),(0,b.jsx)("p",{className:(0,j.f)("mt-3 text-copy-16 transition-colors duration-250",e?"text-gray-900":"text-gray-700 group-hover:text-gray-900"),children:a.description})]})]},a.id)}),(0,b.jsx)(d.ButtonLink,{className:"self-start",href:"https://ai-sdk.dev/playground",shape:"rounded",suffix:(0,b.jsx)(k.f,{}),tab:!0,children:"AI Playground"})]}),(0,b.jsxs)("div",{className:"flex flex-col gap-4 @lg:col-span-6 @lg:col-start-7 @lg:-mt-16",children:[(0,b.jsx)(m.f.Root,{onValueChange:s,value:t.id,children:(0,b.jsxs)(m.f.List,{"aria-label":`${q.label} examples`,children:[q.examples.map(a=>(0,b.jsx)(m.f.Tab,{value:a.id,children:a.label},a.id)),(0,b.jsx)(m.f.Indicator,{})]})}),(0,b.jsxs)(n.d,{className:"group",style:{"--browser-header-height":"44px"},children:[(0,b.jsx)(n.a,{className:(0,j.f)("mb-px",q.hasPreview&&"[&>h3]:hidden @sm:[&>h3]:flex"),title:t.filename}),q.hasPreview?(0,b.jsx)("div",{className:"absolute right-2 top-0 z-20 flex h-(--browser-header-height) items-center",children:(0,b.jsxs)(h.f,{className:"!h-7 !rounded-[4px] !p-0.5",name:"ai-sdk-ui-view",size:"small",children:[(0,b.jsx)(i.f,{checked:"code"===x,innerDivClassName:"!rounded-[2px] !px-2.5 !text-[13px]",label:"Code",onChange:()=>y("code"),value:"code"}),(0,b.jsx)(i.f,{checked:"preview"===x,innerDivClassName:"!rounded-[2px] !px-2.5 !text-[13px]",label:"Preview",onChange:()=>y("preview"),value:"preview"})]})}):null,z?"core"===q.id?(0,b.jsx)($,{previewId:t.previewId??""}):(0,b.jsx)(at,{previewId:t.previewId??""}):(0,b.jsx)("div",{className:"h-[309px] overflow-y-auto [&>div]:m-0 [&_[data-section=content]]:border-0 [&_[data-testid='copy/button']]:hidden",children:(0,b.jsx)(e.CodeBlock,{"aria-label":`${t.label} example`,hideLineNumbers:!0,language:"typescript",preClassName:"py-6 px-2",children:w},`${t.id}-${u}`)}),z?null:(0,b.jsx)(f.CopyButton,{className:"!absolute right-4 top-[calc(var(--browser-header-height)+0.75rem)] z-10 !size-8 !rounded-[5px] !bg-[var(--ds-background-200)] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 [&_svg]:!text-[var(--ds-gray-900)]",label:"Copy to clipboard",textToCopy:w}),(0,b.jsx)("div",{"aria-hidden":!0,className:(0,j.f)("pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background-100 to-transparent",z&&"hidden")}),q.hasModes&&!z?(0,b.jsxs)("div",{className:"absolute bottom-4 right-4 z-10 flex items-center gap-2",children:[(0,b.jsx)("span",{className:"text-copy-13 text-gray-900 max-@sm:hidden",children:"Use with"}),(0,b.jsxs)(g.f,{"aria-label":"Use with",onChange:a=>v(a.target.value),size:"small",value:u,children:[(0,b.jsx)("option",{value:"gateway",children:"AI Gateway"}),(0,b.jsx)("option",{value:"provider",children:"Provider"}),(0,b.jsx)("option",{value:"custom",children:"Custom provider"})]})]}):null]}),(0,b.jsx)("div",{"aria-label":"Select SDK",className:"flex items-center justify-center",role:"tablist",children:a.map((c,d)=>{let e=c.id===q.id;return(0,b.jsx)("button",{"aria-label":c.label,"aria-selected":e,className:(0,j.f)("flex items-center justify-center p-2",d===a.length-1&&"-ml-1"),onClick:()=>A(c.id),role:"tab",type:"button",children:(0,b.jsx)("span",{className:(0,j.f)("size-2 rounded-full transition-colors",e?"bg-gray-900":"bg-gray-500")})},c.id)})})]})]})}],5759576)},8019020,a=>{var b=a.i(8457307),c=a.i(3463022),d=a.i(700680),e=a.i(4395264),f=a.i(7259185),g=a.i(9849539);let h=(0,c.memo)(({text:a,copyText:h,onCopy:i,width:j,compact:k=!1,prompt:l=!0,icon:m=!0,dark:n,type:o,fill:p,className:q,variant:r,placeholder:s,notFocusable:t,copied:u,...v})=>{let w=(0,f.q)(o,p,r),x=(0,c.useMemo)(()=>h?h:Array.isArray(a)?a.join("\n"):"string"==typeof a?a:"",[a,h]),y=!!(!a&&s);return(0,b.jsxs)("div",{className:(0,e.f)("relative w-fit text-[var(--themed-fg)] max-w-full rounded-[6px] border border-[var(--themed-border,_var(--ds-gray-alpha-400))] [--themed-fg:_var(--ds-gray-1000)] bg-[var(--themed-bg,_var(--ds-background-100))] py-2.5 pr-12 pl-3","[&_pre]:selection:bg-[var(--geist-selection)] [&_pre]:no-scrollbar","[&_pre]:text-left [&_pre]:m-0  [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-[20px]",{"[&_pre]:before:content-['$_'] [&_pre]:before:select-none":l,"bg-[var(--ds-gray-1000)]! text-[var(--ds-gray-100)]!":n,"opacity-50":y},q,w),...v,"data-geist-snippet":"","data-version":"v1",style:{width:j,height:k?"36px":"auto",...v.style},children:[Array.isArray(a)?a.map((c,d)=>(0,b.jsx)("pre",{className:"geist-overflow-scroll-y",children:c},`snippet-${a}-${c}-${d}`)):(0,b.jsx)("pre",{className:"geist-overflow-scroll-y",style:k?{height:"36px",lineHeight:1}:void 0,children:a||s}),m?(0,b.jsx)("div",{className:"hover:opacity-80 outline-none cursor-pointer absolute size-8 right-1 flex top-1/2 -translate-y-1/2 items-center text-inherit rounded-[var(--geist-radius)_var(--geist-radius)] transition-opacity duration-150 ease-in-out",children:(0,b.jsx)(g.a.Provider,{value:!1,children:(0,b.jsx)(d.CopyButton,{className:"text-inherit shadow-none! bg-transparent! hover:shadow-[0_0_0_1px_var(--themed-border)]!",copied:u,variant:"secondary",shape:"square",size:"small",disabled:t,label:"Copy to clipboard",onClick:()=>{i?.()},textToCopy:x})})}):null]})});a.s(["f",0,h])}]);})()

//# debugId=1b412d8b-b017-f61b-b9a3-0cfb66bd990d
//# sourceMappingURL=3y4n_rrdbb4wr.js.map