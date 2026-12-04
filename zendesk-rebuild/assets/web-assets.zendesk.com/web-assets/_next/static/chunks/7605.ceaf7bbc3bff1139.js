"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7605,4087],{47666:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.globalListStyles=t.UnorderedListRoot=t.UlTextContainer=t.UlIconContainer=t.OrderedListRoot=void 0;var n=r(o(19521)),l=o(19722),s=o(97540),a=o(4591),c=o(80507);(t.OrderedListRoot=n.default.ol.withConfig({displayName:"Liststyle__OrderedListRoot",componentId:"sc-1ptcc0u-0"})(["",""],({bullet:e,color:t,theme:o})=>_({tag:"ol",bullet:e,color:t,theme:o}))).defaultProps={theme:a.greenhouse};let i=t.UnorderedListRoot=n.default.ul.withConfig({displayName:"Liststyle__UnorderedListRoot",componentId:"sc-1ptcc0u-1"})(["",""],({bullet:e,color:t,theme:o})=>_({tag:"ul",bullet:e,color:t,theme:o}));t.UlIconContainer=n.default.div.withConfig({displayName:"Liststyle__UlIconContainer",componentId:"sc-1ptcc0u-2"})(["flex:1 0 auto;margin:4px 0 0;",""],({level:e,theme:t})=>1===e?`
      svg {
        height: 32px;
        margin-top: 6px;
        width: 32px;

        ${(0,c.mediaQuery)("up","md",t)} {
          height: 40px;
          margin-top: 10px;
          width: 40px;
        }

        ${(0,c.mediaQuery)("up","lg",t)} {
          height: 48px;
          margin-top: 16px;
          width: 48px;
        }
      }
    `:2===e?`
      svg {
        height: 30px;
        margin-top: 4px;
        width: 30px;

        ${(0,c.mediaQuery)("up","md",t)} {
          height: 34px;
          margin-top: 6px;
          width: 34px;
        }

        ${(0,c.mediaQuery)("up","lg",t)} {
          height: 40px;
          margin-top: 8px;
          width: 40px;
        }
      }
    `:3===e?`
      svg {
        height: 20px;
        margin-top: 3px;
        width: 20px;

        ${(0,c.mediaQuery)("up","md",t)} {
          height: 22px;
          margin-top: 4px;
          width: 22px;
        }

        ${(0,c.mediaQuery)("up","lg",t)} {
          height: 24px;
          margin-top: 8px;
          width: 24px;
        }
      }
      `:4===e?`
      svg {
        height: 18px;
        margin-top: 2px;
        width: 18px;

        ${(0,c.mediaQuery)("up","md",t)} {
          height: 20px;
          width: 20px;
        }

        ${(0,c.mediaQuery)("up","lg",t)} {
          height: 22px;
          width: 22px;
        }
      }
      `:""),t.UlTextContainer=n.default.div.withConfig({displayName:"Liststyle__UlTextContainer",componentId:"sc-1ptcc0u-3"})(["flex:1 1 100%;"]),i.defaultProps={theme:a.greenhouse},t.globalListStyles=()=>`
  ol.bullet-default {
    ${()=>_({tag:"ol",bullet:"default"})}
  }
  ol.bullet-circled {
    ${()=>_({tag:"ol",bullet:"circled"})}
  }
  ul.bullet-default {
    ${()=>_({tag:"ul",bullet:"default"})}
  }
  ul.bullet-icon {
    ${()=>_({tag:"ul",bullet:"icon"})}
  }
  ul.bullet-none {
    ${()=>_({tag:"ul",bullet:"none"})}
  }
  ul.bullet-large {
    ${()=>_({tag:"ul",bullet:"large"})}
  }
`;let _=e=>{let{tag:t,bullet:o,color:r,theme:n}=e,a=`
    li {
      position: relative;
      color: ${n.colors.foreground};
      margin-top: 16px;
      margin-bottom: 16px;
      line-height: 1.5;

      ${(0,c.mediaQuery)("down","sm",n)} {
        text-align: left;
      }

      ${"icon"===o?`
              display: flex;
              gap: 16px;
            `:`
              padding-left: 0.5rem;
            `}

      ${"circled"===o?`
              counter-increment: listCounter;
              margin-bottom: 32px;
              padding: 0 0 0 40px;

              &:before {
                align-items: center;
                border-radius: 100%;
                border: 2px solid ${n.palette.kale};
                color: ${n.palette.kale};
                content: counter(listCounter);
                display: flex;
                font-size: 14px;
                height: 24px;
                justify-content: center;
                left: 0;
                position: absolute;
                top: 2px;
                width: 24px;
              }
            `:""}

      ${l.HeadingRoot} {
        margin-bottom: 0.5rem;
      }

      ${s.TextRoot} {
        margin-top: 0;
      }

      &:before {
        background: ${n.palette[r]};
      }

      svg {
        color: ${n.palette[r]};
      }
    }
  `;if("ol"===t)return"circled"!==o?a:`
      counter-reset: listCounter;
      list-style: none;
      padding: 0;
      ${a}
    `;let i="";return"default"!==o&&(i+=`
      list-style: none;
    `),"none"===o&&(i+=`
      padding: 0;
    `),"large"===o&&(i+=`
      li:before {
        border-radius: 100%;
        content: "";
        display: block;
        height: 16px;
        left: -24px;
        position: absolute;
        top: 4px;
        width: 16px;
      }
    `),"icon"===o&&(i+=`
      padding: 0;
    `),`
    ${i}
    ${a}
  `}},21022:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=r(o(10434)),l=r(o(67294)),s=r(o(45697)),a=o(81328),c=o(47666),i=o(75575),_=o(57065);let u=({items:e,bullet:t="default",...o})=>l.default.createElement(c.OrderedListRoot,(0,n.default)({bullet:t,className:`bullet-${t}`},o),e.map(({heading:e,body:t},o)=>l.default.createElement("li",{key:o},l.default.createElement(a.HtmlParserContextProvider,{isInline:!0},e&&l.default.createElement(i.Heading,{variant:"h5"},e),"string"==typeof t?l.default.createElement(_.Text,null,t):t))));u.propTypes={items:s.default.arrayOf(s.default.shape({body:s.default.oneOfType([s.default.string,s.default.node]),heading:s.default.oneOfType([s.default.string,s.default.node])})).isRequired,bullet:s.default.oneOf(["default","circled"])},t.default=u},70706:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=r(o(10434)),l=r(o(67294)),s=r(o(45697)),a=o(81328),c=o(47666),i=o(75575),_=o(57065);let u=({items:e,bullet:t="default",color:o,...r})=>{let s={bullet:t,color:o,...r};return l.default.createElement(c.UnorderedListRoot,(0,n.default)({className:`bullet-${t}`},s),e.map(({Icon:e,heading:o,body:r},n)=>{let s="icon"===t&&!!e,u=l.default.createElement(l.default.Fragment,null),p=5;if("string"==typeof o)u=l.default.createElement(i.Heading,{variant:"h5",override:"h3"},o);else if(o?.text)u=l.default.createElement(i.Heading,{variant:o.variant||"h5",override:o.override||"h3"},o.text),o.variant?.startsWith("h")&&(p=parseInt(o.variant.substring(1)));else{u=o;try{o.props?.variant.startsWith("h")&&(p=parseInt(o.props.variant.substring(1)))}catch{}}return l.default.createElement("li",{key:n},l.default.createElement(a.HtmlParserContextProvider,{isInline:!0},s?l.default.createElement(c.UlIconContainer,{level:p},e):null,l.default.createElement(d,{isBulletIcon:s},u,"string"==typeof r?l.default.createElement(_.Text,null,r):r)))}))};u.propTypes={items:s.default.arrayOf(s.default.shape({body:s.default.oneOfType([s.default.string,s.default.node]),heading:s.default.oneOfType([s.default.string,s.default.node,s.default.shape({text:s.default.string,variant:s.default.string,override:s.default.string})]),icon:s.default.node})).isRequired,bullet:s.default.oneOf(["default","icon","none","large"]),color:s.default.string};let d=({isBulletIcon:e,children:t})=>e?l.default.createElement(c.UlTextContainer,null,t):t;d.propTypes={isBulletIcon:s.default.bool,children:s.default.node},t.default=u},41244:function(e,t,o){var r=o(64836);Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"OrderedList",{enumerable:!0,get:function(){return n.default}}),Object.defineProperty(t,"UnorderedList",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(t,"globalListStyles",{enumerable:!0,get:function(){return s.globalListStyles}});var n=r(o(21022)),l=r(o(70706)),s=o(47666)},7605:function(e,t,o){o.r(t),o.d(t,{GlobalFooter:function(){return G}});var r=o(85893),n=o(67294),l=o(45697),s=o.n(l),a=o(79198),c=o(19521),i=o(93610),_=o(26875),u=o(32690),d=o(8167),p=o(4087);let m=e=>p[e]||"",g={itemPropUrl:"https://www.zendesk.com",socialObjects:[{icon:"twitter",name:"Twitter",url:"https://www.twitter.com/zendesk"},{icon:"facebook",name:"Facebook",url:u.Multilingual.instance.getL10nVariant({default:"https://www.facebook.com/zendesk",gb:"https://www.facebook.com/ZendeskEMEA",fr:"https://www.facebook.com/ZendeskFrance",de:"https://www.facebook.com/ZendeskDE"})},{icon:"linkedin",name:"LinkedIn",url:"https://www.linkedin.com/company/zendesk"},{icon:"youtube",name:"Youtube",url:"https://www.youtube.com/zendesk"},{icon:"instagram",name:"Instagram",url:"https://www.instagram.com/zendesk"},{name:"Tiktok",url:"https://www.tiktok.com/@zendesk",icon:"tiktok"}]},f=e=>({sections:[{sectionTitle:e("col_products"),category:m("col_products"),links:[{text:e("col_pricing"),enTitle:m("col_pricing"),url:"/pricing/",active:!0},{text:e("col_products_customer_service"),enTitle:m("col_products_customer_service"),url:"/service/",active:!0},{text:e("col_products_employee_service"),enTitle:m("col_products_employee_service"),url:"/employee-service/",active:u.Multilingual.instance.isLocaleIn(["us","gb","de","fr","es","it","nl","mx","br","jp","in","sg","au"])},{text:e("col_products_contactcenter"),enTitle:m("col_products_contactcenter"),url:"/service/contact-center/",active:u.Multilingual.instance.isLocaleIn(["us","gb","in","au","sg"])},{text:e("col_products_integrations"),enTitle:m("col_products_integrations"),url:"/marketplace/",active:!0},{text:e("col_products_system"),enTitle:m("col_products_system"),url:"https://status.zendesk.com/",external:!0,active:!0},{text:e("col_products_signin"),enTitle:m("col_products_signin"),url:"/login/",active:!0},{text:e("col_products_demo"),enTitle:m("col_products_demo"),url:"/demo/",active:!0},{text:e("col_products_zendeskforenterprise"),enTitle:m("col_products_zendeskforenterprise"),url:"/business/enterprise/",active:!0},{text:e("col_products_zendeskforsmb"),enTitle:m("col_products_zendeskforsmb"),url:"/business/smb/",active:!0},{text:e("col_products_zendeskforstartups"),enTitle:m("col_products_zendeskforstartups"),url:"/business/startups/",active:!0}].filter(e=>e.active)},{sectionTitle:e("col_features"),category:m("col_features"),links:[{text:e("col_features_ai_agents"),enTitle:m("col_features_ai_agents"),url:"/service/ai/ai-agents/"},{text:e("col_features_specialized_ai_agents"),enTitle:m("col_features_specialized_ai_agents"),url:"/service/ai/ai-agents/specialized-agents/"},{text:e("col_features_copilot"),enTitle:m("col_features_copilot"),url:"/service/ai/copilot/"},{text:e("col_features_ai"),enTitle:m("col_features_ai"),url:"/service/ai/"},{text:e("col_features_messaging"),enTitle:m("col_features_messaging"),url:"/service/messaging/"},{text:e("col_features_adpp"),enTitle:m("col_features_adpp"),url:"/service/customer-data-privacy-protection/"},{text:e("col_features_knowledgebase"),enTitle:m("col_features_knowledgebase"),url:"/service/knowledge/"},{text:e("col_features_ticketing"),enTitle:m("col_features_ticketing"),url:"/service/ticketing-system/"},{text:e("col_features_voice"),enTitle:m("col_features_voice"),url:"/service/voice/"},{text:e("col_features_community"),enTitle:m("col_features_community"),url:"/service/community-forum/"},{text:e("col_features_reporting"),enTitle:m("col_features_reporting"),url:"/service/analytics/"},{text:e("col_features_workforce_management"),enTitle:m("col_features_workforce_management"),url:"/service/workforce-management/"},{text:e("col_features_qualityassurance"),enTitle:m("col_features_qualityassurance"),url:"/service/quality-assurance/"},{text:e("col_features_live_chat"),enTitle:m("col_features_live_chat"),url:"/service/ai/live-chat/"},{text:e("col_features_client_portal"),enTitle:m("col_features_client_portal"),url:"/service/customer-portal/"}].filter(e=>!1!==e.active)},{sectionTitle:e("col_resources"),category:m("col_resources"),links:[{text:e("col_resources_helpcenter"),enTitle:m("col_resources_helpcenter"),url:u.Multilingual.instance.getLocalHelpCenter(),active:!0},{text:e("col_resources_security"),enTitle:m("col_resources_security"),url:"/trust-center/"},{text:e("col_resources_developers"),enTitle:m("col_resources_developers"),url:"/developers/"},{text:e("col_resources_blog"),enTitle:m("col_resources_blog"),url:"/blog/"},{text:e("col_resources_ai_research"),enTitle:m("col_resources_ai_research"),url:"/blog/ai/zendesk-ai/"},{text:e("col_resources_events"),enTitle:m("col_resources_events"),url:"/company/events/",active:!u.Multilingual.instance.isLocaleIn(["dk","se"])},{text:e("col_resources_customerstories"),enTitle:m("col_resources_customerstories"),url:"/customer/"},{text:e("col_resources_training"),enTitle:m("col_resources_training"),url:u.Multilingual.instance.getL10nVariant({default:"https://academy.zendesk.com/",fr:"https://academy.zendesk.com/page/fr",de:"https://academy.zendesk.com/page/de",es:"https://academy.zendesk.com/page/es",jp:"https://academy.zendesk.com/page/ja",br:"https://academy.zendesk.com/page/pt"})},{text:e("col_resources_partners"),enTitle:m("col_resources_partners"),url:"/partner/"},{text:e("col_resources_services"),enTitle:m("col_resources_services"),url:"/professional-services/"},{text:e("col_resources_trial"),enTitle:m("col_resources_trial"),url:"/free-trial/",active:u.Multilingual.instance.isLocaleIn(["us","gb","au","in","sg","mx","br","fr","de","jp"])}].filter(e=>!1!==e.active)},{sectionTitle:e("col_company"),category:m("col_company"),links:[{text:e("col_company_about"),enTitle:m("col_company_about"),url:"/company/"},{text:e("col_company_newsroom"),enTitle:m("col_company_newsroom"),url:"/newsroom/",active:u.Multilingual.instance.isLocale("us")},{text:e("col_products_whatiszendesk"),enTitle:m("col_products_whatiszendesk"),url:"/what-is-zendesk/"},{text:e("col_company_careers"),enTitle:m("col_company_careers"),url:u.Multilingual.instance.getLocalCareersSite(),external:!0},{text:e("col_company_belonging"),enTitle:m("col_company_belonging"),url:"/company/belonging/"},{text:e("col_company_accessibility"),enTitle:m("col_company_accessibility"),url:"https://support.zendesk.com/hc/en-us/articles/10831381898650-Zendesk-Accessibility-Plan",active:u.Multilingual.instance.isLocale("us")},{text:e("col_popular_sustainability"),enTitle:m("col_popular_sustainability"),url:"/company/sustainability/"},{text:e("col_company_foundation"),enTitle:m("col_company_foundation"),url:"https://www.zendesk.org/"},{text:e("col_company_ventures"),enTitle:m("col_company_ventures"),url:"/company/ventures/"},{text:e("col_company_legal"),enTitle:m("col_company_legal"),url:"/company/legal/"}].filter(e=>!1!==e.active),sections:[{sectionTitle:e("col_company_compare"),category:m("col_company_compare"),links:[{text:e("col_company_compare_intercom"),enTitle:m("col_company_compare_intercom"),url:"/why-zendesk/zendesk-vs-intercom/",active:"en"===u.Multilingual.instance.getLangCode()},{text:e("col_company_compare_salesforce"),enTitle:m("col_company_compare_salesforce"),url:"/why-zendesk/zendesk-vs-salesforce/",active:"en"===u.Multilingual.instance.getLangCode()},{text:e("col_company_compare_freshdesk"),enTitle:m("col_company_compare_freshdesk"),url:"/why-zendesk/zendesk-vs-freshdesk/",active:"en"===u.Multilingual.instance.getLangCode()}].filter(e=>!1!==e.active)}].filter(e=>{var t;let{links:o}=e;return(null!==(t=null==o?void 0:o.length)&&void 0!==t?t:0)>0})},{sectionTitle:e("col_popular"),category:m("col_popular"),links:[{text:e("col_popular_cx"),enTitle:m("col_popular_cx"),url:u.Multilingual.instance.getL10nVariant({default:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_AMER_-_Content_-_CX_Trends_2027_Global_Report_US_English",us:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_AMER_-_Content_-_CX_Trends_2027_Global_Report_US_English",gb:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_EMEA_-_Content_-_CX_Trends_2027_Global_Report_UKI_English",au:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Australia_EN",in:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Australia_EN",sg:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Australia_EN",de:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_EMEA_-_Content_-_CX_Trends_2027_Global_Report_German",es:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_EMEA_-_Content_-_CX_Trends_2027_Global_Report_Spanish_ES",fr:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_EMEA_-_Content_-_CX_Trends_2027_Global_Report_French",it:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_EMEA_-_Content_-_CX_Trends_2027_Global_Report_Italian",nl:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_EMEA_-_Content_-_CX_Trends_2027_Global_Report_Dutch",jp:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Japanese",kr:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Korean",hk:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Traditional_Chinese",tw:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_APAC_-_Content_-_CX_Trends_2027_Global_Report_Traditional_Chinese",br:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_LATAM_-_Content_-_CX_Trends_2027_Global_Report_Portuguese_BR",mx:"/cxtrends/?utm_source=footer&utm_medium=webpromo&utm_campaign=FY27_-_Q4_-_LATAM_-_Content_-_CX_Trends_2027_Global_Report_Spanish_LATAM"})},{text:e("col_products_updates"),enTitle:m("col_products_updates"),url:u.Multilingual.instance.getL10nVariant({default:"https://support.zendesk.com/hc/en-us/sections/4405298877338-What-s-New-in-Zendesk/",de:"https://support.zendesk.com/hc/de/sections/4405298877338-What-s-New-in-Zendesk/",es:"https://support.zendesk.com/hc/es/sections/4405298877338-What-s-New-in-Zendesk/",fr:"https://support.zendesk.com/hc/fr/sections/4405298877338-What-s-New-in-Zendesk/",it:"https://support.zendesk.com/hc/it/sections/4405298877338-What-s-New-in-Zendesk/",mx:"https://support.zendesk.com/hc/es/sections/4405298877338-What-s-New-in-Zendesk/",br:"https://support.zendesk.com/hc/pt-br/sections/4405298877338-What-s-New-in-Zendesk/",tw:"https://support.zendesk.com/hc/zh-cn/sections/4405298877338-What-s-New-in-Zendesk/",jp:"https://support.zendesk.com/hc/ja/sections/4405298877338-What-s-New-in-Zendesk/",ko:"https://support.zendesk.com/hc/ko/sections/4405298877338-What-s-New-in-Zendesk/",hk:"https://support.zendesk.com/hc/zh-cn/sections/4405298877338-What-s-New-in-Zendesk/"})},{text:e("col_popular_join"),enTitle:m("col_popular_join"),url:"/programs/experience-research-panel/",active:u.Multilingual.instance.isLocale("us")},{text:e("col_popular_customerservicesoftware"),enTitle:m("col_popular_customerservicesoftware"),url:"/service/ticketing-system/customer-service-management-software/"},{text:e("col_popular_help_desk_ticketing_software"),enTitle:m("col_popular_help_desk_ticketing_software"),url:"/service/help-desk-software/ticketing-system/"},{text:e("col_popular_livechatsoftware"),enTitle:m("col_popular_livechatsoftware"),url:"/service/messaging/live-chat-software/"},{text:e("col_popular_forumsoftware"),enTitle:m("col_popular_forumsoftware"),url:"/service/knowledge/online-community-software/"},{text:e("col_popular_helpdesksoftware"),enTitle:m("col_popular_helpdesksoftware"),url:"/service/help-desk-software/"},{text:e("col_features_client_portal_software"),enTitle:m("col_features_client_portal_software"),url:"/service/knowledge/client-portal/"},{text:e("col_features_knowledgebase_software"),enTitle:m("col_features_knowledgebase_software"),url:"/service/knowledge/knowledge-base-software/"},{text:e("col_popular_top_ai_agents"),enTitle:m("col_popular_top_ai_agents"),url:"/service/ai/top-ai-agents/"}].filter(e=>!1!==e.active)}]});var h=o(77832),x=o(41244),w=o(567);let k=(0,c.default)(x.UnorderedList).withConfig({componentId:"sc-70d743a6-0"})(["margin:0;padding:0;li{padding:0;}p{margin:0 0 12px;line-height:18px;}"]),y=(0,c.default)(w.r).withConfig({componentId:"sc-70d743a6-1"})(["+ span{#main-content[lang='ja-JP'] &{font-size:12px;}}"]),v=(0,c.default)((0,_.I)("LinkGroup")).withConfig({componentId:"sc-70d743a6-2"})(["align-items:flex-start;display:grid;grid-template-columns:repeat(2,1fr);"]),b=(0,c.default)((0,_.I)("Grid")).withConfig({componentId:"sc-70d743a6-3"})(["--mobileGap:36px;--desktopGap:64px;display:flex;flex-direction:column;gap:var(--mobileGap);","{gap:var(--desktopGap);}& > [data-garden-id='grid.row']{order:0;row-gap:var(--mobileGap);&:nth-child(2){padding:0;& > [data-garden-id='grid.col']{&::before,&::after{content:'';border-top:1px solid ",";width:100%;","{display:block;}}&::before{margin-bottom:var(--desktopGap);}&::after{margin-top:var(--desktopGap);}}","{order:-1;}}&:first-child{padding-top:0;}}"],e=>{let{theme:t}=e;return(0,h.Z)("up","sm",t)},e=>{let{theme:t}=e;return t.colors.backgroundAlt},e=>{let{theme:t}=e;return(0,h.Z)("up","sm",t)},e=>{let{theme:t}=e;return(0,h.Z)("down","xs",t)}),T=c.default.footer.withConfig({componentId:"sc-70d743a6-4"})([""]),C=c.default.div.withConfig({componentId:"sc-70d743a6-5"})(["background:",";padding:40px 0 40px;","{padding-top:94px;}"],e=>{let{theme:t}=e;return t.colors.background},e=>{let{theme:t}=e;return(0,h.Z)("up","sm",t)}),j=c.default.div.withConfig({componentId:"sc-70d743a6-6"})(["margin-top:36px;","{margin-top:64px;}"],e=>{let{theme:t}=e;return(0,h.Z)("up","sm",t)}),I=(0,c.default)((0,_.I)("Heading")).withConfig({componentId:"sc-70d743a6-7"})(["font-weight:500;margin-bottom:1em;","{margin:0;}"],e=>{let{theme:t}=e;return(0,h.Z)("up","md",t)}),z=(0,c.default)(w.r).withConfig({componentId:"sc-70d743a6-8"})(["color:",";white-space:nowrap;font-family:inherit;font-size:inherit;span{background-image:linear-gradient( 90deg,"," 0%,"," 40%,transparent 40%,transparent 60%,"," 60%,"," 100% ) !important;padding-bottom:0 !important;}&:hover,&:focus,&:focus-visible,&:active{color:",";}"],e=>{let{theme:t}=e;return t.colors.accent},e=>{let{theme:t}=e;return t.colors.accent},e=>{let{theme:t}=e;return t.colors.accent},e=>{let{theme:t}=e;return t.colors.accent},e=>{let{theme:t}=e;return t.colors.accent},e=>{let{theme:t}=e;return t.colors.accent}),A=(0,c.default)((0,_.I)("Col")).withConfig({componentId:"sc-70d743a6-9"})(["display:flex;justify-content:flex-end;","{justify-content:center;}"],e=>{let{theme:t}=e;return(0,h.Z)("down","sm",t)});c.default.div.withConfig({componentId:"sc-70d743a6-10"})(["","{justify-content:center;}"],e=>{let{theme:t}=e;return(0,h.Z)("down","md",t)}),(0,c.default)((0,_.I)("LinkGroup")).withConfig({componentId:"sc-70d743a6-11"})(["","{flex-flow:row wrap;justify-content:center;}"],e=>{let{theme:t}=e;return(0,h.Z)("down","sm",t)});let L=(0,c.default)((0,_.I)("Row")).withConfig({componentId:"sc-70d743a6-12"})(["&&{padding-bottom:0;}[data-garden-id='grid.col']{","{display:flex;justify-content:center;flex-wrap:wrap;}}"],e=>{let{theme:t}=e;return(0,h.Z)("down","sm",t)}),Z=(0,c.default)((0,_.I)("Heading")).withConfig({componentId:"sc-70d743a6-13"})(["position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);border:0;"]),E=(0,c.default)((0,_.I)("Col")).withConfig({componentId:"sc-70d743a6-14"})(["","{display:none;}"],e=>{let{theme:t}=e;return(0,h.Z)("up","sm",t)}),M=c.default.br.withConfig({componentId:"sc-70d743a6-15"})(["","{display:none;}"],e=>{let{theme:t}=e;return(0,h.Z)("up","md",t)}),R=(0,c.default)((0,_.I)("Col")).withConfig({componentId:"sc-70d743a6-16"})(["","{display:none;}"],e=>{let{theme:t}=e;return(0,h.Z)("down","xs",t)});var P=o(18655);let F=e=>{let t,o,{belowFooter:l,...s}=e,p=(0,c.useTheme)(),m=(0,i.getColorTheme)(p,"dark"),{t:h}=(0,a.Z)("globalFooter"),[x,w,F,G,Q,$,N]=(0,_.o)(["Row","Col","Container","Sticker","Accordion","Heading","SocialBlock"]),S=f(h),O=(e,t)=>{(0,P.d2)({enTitle:t||"",category:e||"",origin:"footer"})},X=(e,t,o)=>(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(y,{variant:"secondary",href:e.url,"data-location":o,onClick:()=>O(t,e.enTitle),children:e.text},e.url),"  ",e.tag&&(0,r.jsx)(G,{variant:"rectangle",color:"matcha",children:e.tag})]}),U=(e,t,o)=>e.map(e=>(0,r.jsx)("div",{children:X(e,t,o)},e.url)),Y=(e,t)=>e.map(e=>({body:X(e,t,"footer")})),H=(e,t,o)=>(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)($,{variant:"h5",as:"h3",children:e}),(0,r.jsx)(k,{bullet:"none",items:Y(o,t)})]});return(0,r.jsx)(c.ThemeProvider,{theme:m,children:(0,r.jsxs)(C,{children:[(0,r.jsxs)(T,{...s,children:[(0,r.jsx)(Z,{children:"Footer"}),(0,r.jsx)(F,{children:(0,r.jsxs)(b,{children:[(0,r.jsxs)(x,{children:[(0,r.jsx)(E,{children:(0,r.jsx)(Q,{level:5,items:(t=S.sections,o=(e,t,o)=>({body:(0,r.jsx)(v,{children:U(o,t)}),heading:{text:e}}),t.flatMap(e=>{let{sectionTitle:t,category:r,links:n,sections:l}=e,s=o(t,r,n);return l?[s,...l.map(e=>{let{sectionTitle:t,category:r,links:n}=e;return o(t,r,n)})]:[s]}))})}),S.sections.map(e=>{let{sectionTitle:t,category:o,links:l,sections:s}=e;return(0,r.jsxs)(R,{sm:4,md:!1,children:[H(t,o,l),s&&s.map(e=>{let{sectionTitle:t,category:o,links:l}=e;return(null==l?void 0:l.length)>0?(0,r.jsx)(n.Fragment,{children:H(t,o,l)},t):null})]},t)})]}),(0,r.jsx)(x,{children:(0,r.jsx)(w,{children:(0,r.jsxs)(x,{alignItems:"center",children:[(0,r.jsx)(w,{md:7,lg:8,textAlignXs:"center",textAlignMd:"start",children:(0,r.jsxs)(I,{variant:"h2",forwardedAs:"h3",children:[h("tagline"),(0,r.jsx)(M,{})," ",(0,r.jsx)(z,{href:"/contact/","data-location":"footer",children:h("tagline_link")})]})}),(0,r.jsx)(A,{md:5,lg:4,children:(0,r.jsx)(N,{style:{marginTop:0},linkProps:{variant:"secondary"},...g})})]})})}),(0,r.jsx)(L,{children:(0,r.jsx)(w,{children:(0,r.jsx)(d.Z,{align:"start"})})})]})})]}),!u.Multilingual.instance.isLocale("jp")&&l&&(0,r.jsx)(j,{children:(0,r.jsx)(F,{children:(0,r.jsx)(L,{children:(0,r.jsx)(w,{children:l})})})})]})})};F.propTypes={isGdpr:s().bool,belowFooter:s().node};var G=F},4087:function(e){e.exports=JSON.parse('{"col_company":"Company","col_company_about":"About us","col_company_accessibility":"Accessibility Plan","col_company_careers":"Careers","col_company_compare":"Compare","col_company_compare_freshdesk":"Zendesk vs. Freshdesk","col_company_compare_intercom":"Zendesk vs. Intercom","col_company_compare_salesforce":"Zendesk vs. Salesforce","col_company_diversity":"Diversity and inclusion","col_company_belonging":"Inclusion & Belonging","col_company_foundation":"Zendesk Foundation","col_company_legal":"Legal","col_company_newsroom":"Newsroom","col_company_social":"Social impact","col_company_ventures":"Zendesk Ventures","col_features":"Features","col_features_adpp":"Advanced Data Privacy and Protection","col_features_ai":"Zendesk AI","col_features_ai_agents":"AI agents","col_features_specialized_ai_agents":"Specialized AI agents","col_features_copilot":"Copilot","col_features_client_portal":"Client portal","col_features_client_portal_software":"Client portal software","col_features_community":"Community forums","col_features_helpcenter":"Help center","col_features_knowledgebase":"Knowledge base","col_features_knowledgebase_software":"Knowledge base software","col_features_live_chat":"Live chat","col_features_messaging":"Messaging and live chat","col_features_qualityassurance":"Quality assurance","col_features_reporting":"Reporting and analytics","col_features_ticketing":"Ticketing","col_features_ticketing_system":"Ticketing system","col_features_voice":"Voice","col_features_workforce_management":"Workforce management","col_item_new":"New","col_pricing":"Pricing","col_products":"Products","col_products_contactcenter":"Zendesk for contact center","col_products_customer_service":"Zendesk for customer service","col_products_demo":"Demo","col_products_employee_service":"Zendesk for employee service","col_products_integrations":"Integrations","col_products_sales":"Zendesk for sales","col_products_service":"Zendesk for Service","col_products_signin":"Sign in","col_products_system":"System status","col_products_updates":"Product updates","col_products_whatiszendesk":"What is Zendesk?","col_products_zendeskbenchmark":"Zendesk Benchmark","col_products_zendeskforenterprise":"Zendesk for Enterprise","col_products_zendeskforsmb":"Zendesk for Small Business","col_products_zendeskforstartups":"Zendesk for Startups","col_resources":"Resources","col_resources_blog":"Blog","col_resources_ai_research":"AI research","col_resources_developers":"API and developers","col_resources_crmsoftwareguide":"CRM software guide","col_resources_customerstories":"Customer stories","col_resources_events":"Events and webinars","col_resources_helpcenter":"Help center","col_resources_partners":"Partners","col_resources_security":"Security","col_resources_services":"Professional services","col_resources_trial":"Trial experience & FAQs","col_resources_support":"Support","col_resources_training":"Academy","col_resources_whatiscrm":"What is CRM?","col_trending":"Trending","col_trending_customerservicesoftware":"Customer service software","col_trending_cx":"CX Trends 2026","col_trending_forumsoftware":"Forum software","col_trending_gartner":"Gartner Magic Quadrant","col_trending_help_desk_ticketing_software":"Help desk ticketing software","col_trending_helpdesksoftware":"Help desk software","col_trending_join":"Join our research panel","col_trending_livechatsoftware":"Live chat software","col_trending_roi":"AI agents ROI calculator","col_trending_sustainability":"Sustainability report","col_trending_ticketingsystemsoftware":"Ticketing system software","col_popular":"Popular topics","col_popular_customerservicesoftware":"Customer service software","col_popular_cx":"CX Trends 2026","col_popular_forumsoftware":"Forum software","col_popular_gartner":"Gartner Magic Quadrant","col_popular_help_desk_ticketing_software":"Help desk ticketing software","col_popular_helpdesksoftware":"Help desk software","col_popular_join":"Join our research panel","col_popular_livechatsoftware":"Live chat software","col_popular_roi":"ROI calculator","col_popular_sustainability":"Sustainability report","col_popular_ticketingsystemsoftware":"Ticketing system software","col_popular_top_ai_agents":"Top AI agents","legal_cookie_notice":"Cookie Notice","legal_impressum_de":"Legal notice","legal_msa":"Main Services Agreement","legal_onetrust":"Cookie settings","legal_privacy_notice":"Privacy Notice","legal_slavery_statement":"Modern slavery act statement","legal_terms_of_use":"Terms of Use","legal_trust_center":"Trust Center","tagline":"How can we help?","tagline_link":"Contact us."}')}}]);