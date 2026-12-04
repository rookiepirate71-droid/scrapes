!function(){"use strict";var r=[],t=[];window.Levenshtein={get:function(e,n){var o,f,i,u,c,h,a=e.length,d=n.length;if(0===a)return d;if(0===d)return a;for(i=0;i<d;++i)r[i]=i,t[i]=n.charCodeAt(i);for(r[d]=d,i=0;i<a;++i){for(f=i+1,u=0;u<d;++u)o=f,h=e.charCodeAt(i)===t[u],(f=r[u]+(h?0:1))>(c=o+1)&&(f=c),f>(c=r[u+1]+1)&&(f=c),r[u]=o;r[u]=f}return f}}}();


/**
 * Anything up here BLOCKS PAGE LOAD - exercise extreme caution.
 * Functions are probably okay - as long as they don't load 3rd party content
 * We're putting global helpers into a custom object to avoid namespace issues
 */

var AsanaTranslations =  {
  // ##KeepInSyncLangCodes
  // TODO: Consolidate lang code logic - https://app.asana.com/1/15793206719/project/1203879366251455/task/1213599996623261
  // Full set of language codes that appear as URL path prefixes, including en-gb/en-au.
  // Mirrors LANGUAGE_CODES from src/lib/i18n.js. Used for path-stripping in metrics.
  languageCodePaths: ['de', 'es', 'fr', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'sv', 'zh-tw', 'en-gb', 'en-au'],
  getCurrentPageLanguage: function () {
    const defaultLanguage = 'en'
    // ##KeepInSyncLangCodes
    // TODO: Consolidate lang code logic - https://app.asana.com/1/15793206719/project/1203879366251455/task/1213599996623261
    const languageCodes = ['de', 'es', 'fr', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'sv', 'zh-tw']

    var currentPathFirstSegment = window.location.pathname.split('/')[1];

    return languageCodes.indexOf(currentPathFirstSegment) > -1
      ? currentPathFirstSegment
      : defaultLanguage;
  },
  getLanguagePreference: function () {
    const languagePreferenceCookieName = 'lang_pref'
    return AsanaStorage.getCookie(languagePreferenceCookieName) || null;
  },
  /**
   * Removes the language code prefix from a pathname, if present.
   *
   * Keep in sync with removeLanguageFromPath in src/lib/i18n.js.
   * ##KeepInSyncRemoveLanguageFromPath 
   *
   * TODO: Consolidate lang code logic - https://app.asana.com/1/15793206719/project/1203879366251455/task/1213599996623261
   * 
   * @param {string} pathname - The URL pathname.
   * @returns {string} The pathname with any leading language segment removed.
   */
  removeLanguageFromPath: function (pathname) {
    var segments = pathname.replace(/^\//, '').split('/');
    if (this.languageCodePaths.indexOf(segments[0]) > -1) segments.shift();
    return '/' + segments.join('/');
  },
}

//BEGIN of duplicative email code
//This is to avoid needing imports or changing scripts to modules
//PERSONAL_DOMAINS is also used by signup.js (bundled via //= include below)
const EMAIL_REGEX = /^([a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)$/i;

function isValidEmail(email) {
  return EMAIL_REGEX.test(email);
}

const PERSONAL_DOMAINS = [
  "126.com",
  "163.com",
  "1and1.com",
  "aol.com",
  "aol.it",
  "att.net",
  "bbox.fr",
  "bellsouth.net",
  "bigpond.com",
  "bigpond.com.au",
  "bigpond.net.au",
  "bluewin.ch",
  "btinternet.com",
  "charter.net",
  "comcast.net",
  "cox.net",
  "earthlink.net",
  "email.com",
  "excite.com",
  "facebook.com",
  "fastmail.fm",
  "free.fr",
  "freenet.de",
  "front.ru",
  "frontier.com",
  "frontiernet.net",
  "fuse.net",
  "gmail.com",
  "gmx.at",
  "gmx.com",
  "gmx.de",
  "gmx.fr",
  "gmx.li",
  "gmx.net",
  "googlemail.com",
  "home.nl",
  "home.no.net",
  "home.ro",
  "home.se",
  "hotmail.be",
  "hotmail.co.il",
  "hotmail.co.uk",
  "hotmail.com",
  "hotmail.com.ar",
  "hotmail.com.br",
  "hotmail.com.mx",
  "hotmail.de",
  "hotmail.es",
  "hotmail.fr",
  "hotmail.it",
  "hotmail.kg",
  "hotmail.kz",
  "hotmail.ru",
  "icloud.com",
  "inbox.com",
  "inbox.ru",
  "juno.com",
  "laposte.net",
  "libero.it",
  "list.ru",
  "live.be",
  "live.ca",
  "live.co.uk",
  "live.com",
  "live.com.ar",
  "live.com.au",
  "live.com.mx",
  "live.de",
  "live.fr",
  "live.it",
  "live.nl",
  "livemail.tw",
  "mac.com",
  "mail.com",
  "mail.ru",
  "mailinator.com",
  "me.com",
  "mindspring.com",
  "msn.com",
  "netscape.net",
  "netzero.net",
  "neuf.fr",
  "notmailinator.com",
  "numericable.fr",
  "orange.fr",
  "outlook.com",
  "outlook.com.br",
  "pacbell.net",
  "planet.nl",
  "pobox.com",
  "post.com",
  "post.cz",
  "prodigy.net",
  "prodigy.net.mx",
  "protonmail.com",
  "qq.com",
  "rediffmail.com",
  "roadrunner.com",
  "sbcglobal.net",
  "sfr.fr",
  "shaw.ca",
  "sina.cn",
  "sina.com",
  "sinamail.com",
  "sky.com",
  "sky.com.br",
  "sky.com.mx",
  "skynet.be",
  "spamarrest.com",
  "spamfence.net",
  "spamgourmet.com",
  "t-online.de",
  "telenet.be",
  "telus.net",
  "terra.com.br",
  "tiscali.co.uk",
  "tiscali.it",
  "uol.com.br",
  "usa.net",
  "verizon.net",
  "wanadoo.fr",
  "web.de",
  "windowslive.com",
  "ya.ru",
  "yahoo.ca",
  "yahoo.co.id",
  "yahoo.co.in",
  "yahoo.co.jp",
  "yahoo.co.kr",
  "yahoo.co.nz",
  "yahoo.co.uk",
  "yahoo.com",
  "yahoo.com.ar",
  "yahoo.com.au",
  "yahoo.com.br",
  "yahoo.com.cn",
  "yahoo.com.hk",
  "yahoo.com.is",
  "yahoo.com.mx",
  "yahoo.com.ph",
  "yahoo.com.ru",
  "yahoo.com.sg",
  "yahoo.de",
  "yahoo.dk",
  "yahoo.es",
  "yahoo.fr",
  "yahoo.ie",
  "yahoo.in",
  "yahoo.it",
  "yahoo.jp",
  "yahoo.ru",
  "yahoo.se",
  "yandex.com",
  "yandex.ru",
  "ymail.com",
  "yopmail.com",
  "yopmail.fr",
  "zoho.com",
]

function isPersonalEmail(email) {
  // technically you can have multiple @'s in an email address
  const parts = email.split("@");

  // get the last chunk, which will be a domain
  const domain = parts[parts.length - 1];

  return PERSONAL_DOMAINS.includes(domain);
}
//END of duplicative email code

//BEGIN of duplicative offering validation code
//This is to avoid needing imports or changing scripts to modules
//Mirrors the Offering enum in src/lib/utils/signup/offering.ts - keep in sync
const OFFERING = Object.freeze({
  CLIENT_MANAGEMENT: 'client-management',
  SERVICE_MANAGEMENT: 'service-management',
  COMMAND: 'command',
});

function isValidOffering(value) {
  return Object.values(OFFERING).indexOf(value) > -1;
}
//END of duplicative offering validation code

/**
 * top-level utilities for all asana sites
 */

// TODO: update this to window.AsanaHelpers after completing the upgrade to ESLint 9.x
// @see https://app.asana.com/1/15793206719/task/1213127771359458
// eslint-disable-next-line no-redeclare
var AsanaHelpers = {

  generateNewXsrfToken: function () {
    // Compact UUID4 algorithm from https://gist.github.com/jed/982883
    function b(a) {
      return a
        ? (a ^ ((Math.random() * 16) >> (a / 4))).toString(16)
        : ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, b);
    }

    if (window.crypto && window.crypto.getRandomValues && window.Uint32Array) {
      return crypto.getRandomValues(new Uint32Array(4)).join('-');
    } else {
      // Old browser
      return b();
    }
  },

  /**
   * Return an xsrf token corresponding to the value in the xsrf_token cookie.
   * If there is no cookie then create one.
   */
  getOrCreateXsrfToken: function () {
    var xsrf_token = AsanaStorage.getCookie('xsrf_token');
    if (!xsrf_token) {
      xsrf_token = this.generateNewXsrfToken();
    }
    AsanaStorage.setCookie('xsrf_token', xsrf_token, AsanaStorage.CATEGORY.NECESSARY, 1 / 24, true); // expires in 1hr

    return xsrf_token;
  },

  /**
   * Whether the current instance of the site is pointed at a Asana app
   * developer sandbox. (ie. via z sand sync)
   */
  isAsanaAppSandbox: function () {
    // Please do not change "false"
    // That is going to be replaced when running the dev server or when the site is built
    // setting the environment variable "IS_SANDBOX" to any value.
    // " and " are part of a template system that takes care of the replacement.
    // It was specially formatted this way to avoid any lint issue.
    // The default value would be "false" if the env variable "IS_SANDBOX" is not set at all
    return false;
  },

  /**
   * if on localhost, use sandbox, otherwise go to the web app
   * append options for signup, auth, and experiments to url
   */
  appUrl: function (opt_suffix, opt_prefix) {
    if (opt_suffix === undefined) {
      opt_suffix = '';
    }

    if (!opt_prefix) {
      opt_prefix = '';
    } else {
      opt_prefix += '.';
    }

    if (window.location.hostname === 'local.asana.com' && this.isAsanaAppSandbox()) {
      return 'https://localhost.asana.com:8180' + opt_suffix;
    } else {
      return 'https://' + opt_prefix + 'app.asana.com' + opt_suffix;
    }
  },

  /**
   * if on i18n page, adjust link with prefix
   */
  asanaDotComUrl: function (english_path) {
    if (english_path === undefined) {
      english_path = '';
    }

    var currentLang = AsanaTranslations.getCurrentPageLanguage();

    return currentLang === 'en' ? english_path : '/' + currentLang + english_path;
  },

  /**
   * returns true for either android or ios userAgents
   */
  isMobilePlatform: function () {
    var ua = navigator.userAgent;
    if (ua.match(/(iPhone|iPod|iPad)/)) {
      return true;
    }
    if (ua.match(/Android|Pixel/)) {
      return true;
    }
    return false;
  },

  /**
   * Enables, disables or toggles background scrolling via class on <html>.
   *
   * @param {boolean|undefined} enable - Optional. True to allow background scroll, False to disable, undefined to toggle.
   * @returns {void}
   */
  setBackgroundScroll: function (enable) {
    var noScrollClass = '-no-scroll';

    // Determine behavior in toggle case
    if (typeof enable === 'undefined') {
      enable = document.querySelector("html").classList.contains(noScrollClass);
    }

    if (enable) {
      document.querySelector("html").classList.remove(noScrollClass);
    } else {
      document.querySelector("html").classList.add(noScrollClass);
    }
  },

  /** Our modals are #anchored elements styled via :target attributes, so you just
   * need to navigate to them! Pass the modal's ID in to simulate visiting that URL
   *
   * Sets currentModal and disables background scrolling.
   *
   * @param {string} modal - Modal name.
   * @param {Object} data - Data from the modal's opener.
   * @param {HTMLElement} opener - Element that triggered modal opening.
   * @returns {void}
   */
  showModal: function (modal, data, opener) {
    AsanaHelpers.currentModal = {
      name: modal,
      element: () => document.getElementById(modal),
      opener: opener,
      data: data || {},
    };
    AsanaHelpers.setBackgroundScroll(false);

    window.location.hash = modal;
  },

  /**
   * When a modal is shown, this contains: {
   *   name: string         Name of the modal
   *   element: HTMLElement The DOM element for the modal
   *   opener: any          Whatever caused the modal to open. Usually this is
   *                        an HTMLAnchorElement, but can be anything if opened
   *                        from code.
   *   data: Object         Any data associated with triggering the modal. If a
   *                        link triggered the modal, this will be the link's
   *                        `.dataset`
   * }
   */
  currentModal: null,

  /**
   * Set of utilities to manage the "tier" property on the ecommerceConfig object.
   * This information is consumed by the signup endpoint.
   * The tier can be set through the user journey via the setTier{TIER_NAME}() method.
   */

  tier: {
    defaultTier: null,

    tierNamesById: {
      'tier-0-free': 'free',
      'tier-starter': 'starter',
      'tier-advanced': 'advanced',
      'tier-2-enterprise': 'enterprise',
    },

    /**
     * Gets the human readable name of the provided tier id
     *
     * @param tierId
     * @return {string|null}
     */
    getTierNameById: function (tierId) {
      return this.tierNamesById[tierId] || null;
    },

    /**
     * Gets the currently set tier id
     *
     * @return {"tier-0-free"|"tier-starter"|"tier-advanced"|"tier-2-enterprise"|null}
     */
    getCurrentTier: function () {
      var config = AsanaStorage.getEcommerceConfig();
      return config['tier'] || this.defaultTier;
    },

    /**
     * Gets the current tier human readable name
     *
     * @return {"free"|"starter"|"advanced"|"enterprise"|null}
     */
    getCurrentTierName: function () {
      return this.getTierNameById(this.getCurrentTier());
    },

    setCurrentTier: function (tierId) {
      if (!this.tierNamesById[tierId] && tierId !== null) {
        window.AsanaErrors.notifyException(tierId + ' is not a valid tierId', 'invalid setCurrentTier param');
        return;
      }

      AsanaStorage.updateEcommerceConfig(function (config) {
        config['tier'] = tierId;
        return config;
      });
    },

    setTierFree: function () {
      this.setCurrentTier('tier-0-free');
    },

    /**
     * @return {boolean}
     */
    isTierFree: function () {
      return this.getCurrentTier() === 'tier-0-free';
    },

    setTierPremium: function () {
      this.setCurrentTier('tier-starter');
    },

    /**
     * @return {boolean}
     */
    isTierPremium: function () {
      return this.getCurrentTier() === 'tier-starter';
    },

    setTierBusiness: function () {
      this.setCurrentTier('tier-advanced');
    },

    /**
     * @return {boolean}
     */
    isTierBusiness: function () {
      return this.getCurrentTier() === 'tier-advanced';
    },

    setTierDefault: function () {
      this.setCurrentTier(this.defaultTier);
    },
  },

  signupEmailType: {
    validEmailTypes: ['personal', 'work'],

    getSignupEmailType: function () {
      var config = AsanaStorage.getEcommerceConfig();
      return config['signup_email_type'] || null;
    },

    setSignupEmailType: function (signupEmailType) {
      if (!this.validEmailTypes.includes(signupEmailType)) {
        window.AsanaErrors.notifyException(
          signupEmailType + ' is not a valid signup email type',
          'invalid setSignupEmailType param',
        );
        return;
      }

      AsanaStorage.updateEcommerceConfig(function (config) {
        config['signup_email_type'] = signupEmailType;
        return config;
      });
    },

    setSignupEmailTypePersonal: function () {
      this.setSignupEmailType('personal');
    },

    /**

     * @return {boolean}
     */
    isSignupEmailTypePersonal: function () {
      return this.getSignupEmailType() === 'personal';
    },

    setSignupEmailTypeWork: function () {
      this.setSignupEmailType('work');
    },

    /**
     * @return {boolean}
     */
    isSignupEmailTypeWork: function () {
      return this.getSignupEmailType() === 'work';
    },
  },

  billableGroupType: {
    CONFIG_KEY: 'billable_group_type',

    validBillableGroupTypes: [
      '', // The org is fully paid
      'org', // The org is partially paid with 5 or more users
      'team', // The org is partially paid with 4 or fewer users
      'new_org', // This is new org
      'workspace', // This is a workspace
    ],

    setUsingEmail: function (email) {
      if (isPersonalEmail(email)) {
        this.setWorkspace();
      } else {
        this.setNewOrg();
      }
    },

    /**
     * @return {null|string}
     */
    get: function () {
      var config = AsanaStorage.getEcommerceConfig();
      return config[this.CONFIG_KEY];
    },

    set: function (billableGroupType) {
      if (!this.validBillableGroupTypes.includes(billableGroupType)) {
        window.AsanaErrors.notifyException(
          billableGroupType + ' is not a valid signup email type',
          'invalid setBillableGroupType param',
        );
        return;
      }

      var config = AsanaStorage.getEcommerceConfig();
      config[this.CONFIG_KEY] = billableGroupType;
      AsanaStorage.setEcommerceConfig(config);
    },

    setFullyPaid: function () {
      this.set('');
    },

    setNewOrg: function () {
      this.set('new_org');
    },

    setWorkspace: function () {
      this.set('workspace');
    },
  },

  /**
   * The default state of signing up for trials is now true. A user at the
   * moment should only signup for trial false if they are in the free tier.
   * isInTrialFlow the variable is passed in when signing up
   */
  trial: {
    isInTrialFlow: true,

    setTrialDefault: function () {
      AsanaHelpers.trial.isInTrialFlow = true;
    },

    setTrialTrue: function () {
      AsanaHelpers.trial.isInTrialFlow = true;
    },

    setTrialFalse: function () {
      AsanaHelpers.trial.isInTrialFlow = false;
    },
  },

  enterFreeSignupFlow: function () {
    AsanaHelpers.trial.setTrialFalse();
    AsanaHelpers.tier.setTierFree();
    var ecommerceConfig = AsanaStorage.getEcommerceConfig();
    ecommerceConfig['free_user'] = true;
    ecommerceConfig['is_trial'] = 'false';
    AsanaStorage.setEcommerceConfig(ecommerceConfig);
  },

  recordPurchaseIntent: function () {
    AsanaHelpers.trial.setTrialFalse();
    var ecommerceConfig = AsanaStorage.getEcommerceConfig();
    ecommerceConfig['free_user'] = false;
    ecommerceConfig['is_purchase'] = true;
    AsanaStorage.setEcommerceConfig(ecommerceConfig);
  },

  recordTrialIntent: function () {
    AsanaHelpers.trial.setTrialTrue();
    var ecommerceConfig = AsanaStorage.getEcommerceConfig();
    ecommerceConfig['free_user'] = false;
    ecommerceConfig['is_trial'] = 'true';
    ecommerceConfig['is_purchase'] = false;
    AsanaStorage.setEcommerceConfig(ecommerceConfig);
  },

  /**
   * Callbacks that can be overridden with with component-specific functionality
   * These are global references meant to be overridden with React-specific functionality
   * These can be removed when signup code is all React-ified
   */
  signupPreventedCallbacks: {
    /**
     * Callback to be fired when API returns a rejected signup because of personal email
     */
    personalEmailErrorCallback: function () { },
    /**
     * Callback to be fired when API returns a rejected channel signup 
     */
    partnershipEmailBlockedByChannel: function (blockReason) { },
    /**
     * Callback to be fired when API returns a rejected signup because of an invalid partnership value
     */
    invalidPartnershipErrorCallback: function () { },
    /**
     * Callback to be fired when API returns user_can_self_serve_channel: true for an existing user
     */
    partnershipExistingUserSelfServeCallback: function (userEmail) { },
    /**
     * Callback to be fired when API returns user_can_self_serve_channel: false for an existing user
     */
    partnershipExistingUserSelfServeBlockCallback: function (userEmail) { },
    /**
     * Callback to be fired when API returns user_can_self_serve_channel: false for a new user
     */
    partnershipNewUserSelfServeBlockCallback: function (userEmail) { },
    /**
     * Callback to be fired when signupWithEmail returns early due to an invalid email
     */
    invalidEmailErrorCallback: function () { },
    /**
     * Callback to be fired when signupWithEmail returns early due to an invalid reCAPTCHA token
     */
    invalidRecaptchaErrorCallback: function () { },
  },

  /**
   * Begins the email signup flow, approximately 2/3rds of signups, pushes
   * relevant analytics data. Major updates to this function should include test
   * coverage
   *
   * @param {HTMLElement} form - A DOM node of form element
   * @param {options} [options] - An optional object with additional data
   * @param {boolean} [options.isContentful] - A boolean noting whether the form is from Contentful
   * @param {string} [options.partnershipChannel] - A string identifying the partnership channel if needed
   * @param {string} [options.registeredWithOffering] - A string identifying the P3 offering the signup originated from, if any. Silently dropped if not a recognized offering value (see OFFERING)
   * @param {string} [options.isAutoSignup] - A boolean noting whether the signup was triggered automatically
   * @param {boolean} [options.supportsPinVerification] - A boolean noting whether the signup supports email verification by PIN
   * @param {string} [options.shareLinkKey] - A string identifying the share link key if needed
   * @param {string} [options.shareLinkDomain] - A string identifying the domain the share link will take the user to if needed
   * @param {string} [options.recaptchaToken] - A string identifying the reCAPTCHA token for use in validating the user server-side upon signup
   * @param {boolean} [options.useRecaptchaV2] - A boolean noting whether to use the v2 reCAPTCHA site key for validation
   */
  signupWithEmail: function (form, options) {
    var isContentful = options && options.isContentful;
    var isReactManagedSignupForm = !!form?.hasAttribute('data-react-signup-form');
    var partnershipChannel = options && options.partnershipChannel;
    var registeredWithOffering = options && options.registeredWithOffering;
    var isAutoSignup = options && options.isAutoSignup;
    var supportsPinVerification = options && options.supportsPinVerification;

    // this property is used to track signups originating from external pages, such as forms, across the create-account page and the webapp
    // more information can be found here: https://app.asana.com/0/1201398057588196/1201490079187963/f
    var inviteUiSource = AsanaHelpers.getUrlParams.get('invite_ui_source');

    // this property is used to track signups originating from the login page where the user was redirected
    // more information can be found here: https://app.asana.com/0/1199982652463212/1203290381854355/f
    var loginRedirectSource = AsanaHelpers.getUrlParams.get('login_target_url');

    // this property is used to determine if and where we should redirect the user after signup
    // that is initiated from a mobile context
    var redirectUrl = AsanaHelpers.getUrlParams.get('u');

    // START createAccountAutoSignup
    var emailAlreadySubmitted = AsanaHelpers.getUrlParams.get('email_already_submitted');
    // END createAccountAutoSignup

    // temp cond for contentful enabled signup flow
    var email_input = isContentful ? form.querySelector('input[type="text"]') : form.querySelector('.input--email');
    var email = email_input ? email_input.value : '';
    AsanaAnalytics.trackSignupEventsInGtm.storeGtmSignupSubmissionData();

    // temp cond for contentful enabled signup flow
    if (!isContentful) {
      // display error message and cancel form submission if an email suggestion is available
      if (!AsanaSignupUtils.validateDomain.validateEmailSuggestion(form)) {
        AsanaHelpers.signupPreventedCallbacks.invalidEmailErrorCallback();
        return;
      }

      if (!isValidEmail(email)) {
        AsanaHelpers.signupPreventedCallbacks.invalidEmailErrorCallback();
        AsanaSignupUtils.validateDomain.showEmailFormatValidationError(form);
        return;
      }
    }

    // temp cond for contentful enabled signup flow
    // isReactManagedSignupForm decouples the legacy button class mutations from the React button class mutations
    if (!isContentful && !isReactManagedSignupForm) {
      var button = form.querySelector('.signupForm-submit');
      AsanaSignupUtils.signupButtons.request(button);
    }

    var submitData = {
      email: email.trim(),
      xsrf_token: AsanaHelpers.getOrCreateXsrfToken(),
      extra: JSON.stringify(("getFullVisitAttribution" in AsanaHelpers) ? AsanaHelpers.getFullVisitAttribution() : {}),
      seen_tos: true,
      lang_pref: AsanaTranslations.getLanguagePreference(),
      ref_lang: AsanaTranslations.getCurrentPageLanguage(),
      registered_with_trial: AsanaHelpers.trial.isInTrialFlow.toString(),
    };

    /* BEGIN FX Asanadotcom > NUX https://app.asana.com/0/1204894739732349/1204919236662848 */
    // strip any locale prefix so localized paths (eg: /fr/create-account or /fr/pricing)
    // report the same sign up source as their non-localized equivalents
    let signUpSourcePath = AsanaTranslations.removeLanguageFromPath(window.location.pathname);
    try {
      // if we're on the create-account page, use the previous page as the sign up source
      // in the case of document.referrer being empty, signUpSourcePath defaults to current url path
      if (signUpSourcePath.startsWith('/create-account')) {
        signUpSourcePath = AsanaTranslations.removeLanguageFromPath(new URL(document.referrer).pathname);
      }
      // eslint-disable-next-line no-empty
    } catch {}

    submitData.asanadotcom_signup_source = signUpSourcePath;
    /* END FX Asanadotcom > NUX */

    /* BEGIN conditionally added params */
    if (inviteUiSource) {
      submitData.invite_ui_source = inviteUiSource;
    }

    if (redirectUrl || loginRedirectSource) {
      submitData.login_redirect_source = redirectUrl || loginRedirectSource;
    }

    if (emailAlreadySubmitted) {
      submitData.is_optimized_signup_flow_enabled = emailAlreadySubmitted;
    }

    // if a user signs up through a partnership page (eg: /align-create-account), add query param
    if (partnershipChannel) {
      submitData.registered_with_channel = partnershipChannel;
    }

    // if a user signs up through a P3 offering entry point (eg: Client Management), add typed param
    if (registeredWithOffering && isValidOffering(registeredWithOffering)) {
      submitData.registered_with_offering = registeredWithOffering;
    }

    if (supportsPinVerification) {
      submitData.supports_pin_verification = supportsPinVerification;
    }

    if (options && options.shareLinkKey) {
      submitData.share_link_key = options.shareLinkKey;
    }
    
    if (options && options.shareLinkDomain){
      submitData.share_link_domain = options.shareLinkDomain;
    }
    
    /* END conditionally added params */

    var currentTierName = AsanaHelpers.tier.getCurrentTierName();
    if (currentTierName) {
      // endpoint expects a name like "premium" instead of an id like "tier-starter"
      submitData.registered_with_tier = currentTierName;
    } else {
      //sets default (fallback) tier k/v pair in tier object to premium.
      AsanaHelpers.tier.defaultTier = 'tier-starter';
      //sets ecom config "tier" property to default value set above.
      AsanaHelpers.tier.setTierDefault();
      //sets value to fallback
      submitData.registered_with_tier = AsanaHelpers.tier.getCurrentTierName();
    }

    // Check for and add UTM params if they exist
    // Needed for PartnerStack referral tracking
    try {
      var utmMedium = AsanaHelpers.getUrlParams.get('utm_medium');
      var utmSource = AsanaHelpers.getUrlParams.get('utm_source');
      var utmCampaign = AsanaHelpers.getUrlParams.get('utm_campaign');
      var newSubmitExtraData = {};
      if (utmMedium && utmSource && utmCampaign) {
        newSubmitExtraData = JSON.parse(submitData.extra);
        newSubmitExtraData.utm_medium = utmMedium;
        newSubmitExtraData.utm_source = utmSource;
        newSubmitExtraData.utm_campaign = utmCampaign;
        submitData.extra = JSON.stringify(newSubmitExtraData);
      }
    } catch (error) {
      console.error('Failed to add utm parameters to /-/signup.', error);
      window.AsanaErrors.notifyException(error);
    }

    var ecommerceConfig_collectInfoBeforeSignup = AsanaStorage.getEcommerceConfig();
    ecommerceConfig_collectInfoBeforeSignup['buy_on_static_site_enabled'] =
      !AsanaHelpers.isMobilePlatform();
    ecommerceConfig_collectInfoBeforeSignup['is_trial'] = submitData.registered_with_trial;
    AsanaStorage.setEcommerceConfig(ecommerceConfig_collectInfoBeforeSignup);

    /*--- Prepare and make the AJAX request to the /-/signup endpoint ---*/

    // 1. Create xhr object and initialize settings
    var xhr = new XMLHttpRequest();
    xhr.open('POST', AsanaHelpers.appUrl('/-/signup'), true);
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
    xhr.setRequestHeader('Accept','application/json, text/javascript, */*; q=0.01');
    xhr.timeout = 30000;
    xhr.withCredentials = true;
    
    // 2. Register the onload function to be called upon receiving response from /-/signup
    xhr.onload = function() {
      // Handle successful (200) responses
      if (xhr.status === 200) {
        var data = JSON.parse(xhr.responseText);
        handleSignupSuccess(data, submitData, isContentful);
      } 
      // If response is not 200 handle call our error handler
      else {
        handleSignupWithEmailRequestError(xhr, isContentful, isAutoSignup);
      }
    };
    
    // 3. Register error handler for requests that encounter network errors
    xhr.onerror = function() {
      handleSignupWithEmailRequestError(xhr, isContentful, isAutoSignup);
    };

    // 4. Add the reCAPTCHA token to the request if it exists
    if (options && options.recaptchaToken) {
      submitData["g-recaptcha-enterprise-response"] = options.recaptchaToken;
    }
    
    if (options && options.useRecaptchaV2) {
      submitData["use-recaptcha-v2"] = (!!options.useRecaptchaV2).toString()
    }

    // 5. Initiate request
    try {
      AsanaHelpers.sendSignupMetric('high_value_actions.signup_api.request', {
        tier: submitData.registered_with_tier,
      });
    } catch (e) { /* metrics should never disrupt signup flow */ }
    xhr.send(urlEncodeObject(submitData));

    /**
     * Handler for both network errors and non-200 responses for requests to /-/signup
     * 
     * @param {XMLHttpRequest} xhr   - The XMLHttpRequest object used to make the AJAX call to /-/signup
     * @param {boolean} isContentful - A boolean noting whether the form is from Contentful
     * @param {string} [options.isAutoSignup] - A boolean noting whether the signup was triggered automatically
     */
    function handleSignupWithEmailRequestError(xhr, isContentful, isAutoSignup) {
      try {
        AsanaHelpers.sendSignupMetric('high_value_actions.signup_api.response', {
          tier: submitData.registered_with_tier,
          result: xhr.status === 429 ? 'rate_limited' : 'error',
        });
      } catch (e) { /* metrics should never disrupt signup flow */ }
      if (!isContentful) AsanaSignupUtils.signupButtons.reset();
      AsanaAnalytics.trackSignupEventsInGtm.init(
        'SignupError',
        'Error Couldnt Sign Up',
        xhr.status.toString(),
      );
      
      AsanaHelpers.trial.setTrialDefault();
      
      if (xhr.statusText) {
        window.AsanaErrors.notifyException(
          'Failed signup[refactored] - showing signup failed modal ' + xhr.statusText
        );
      } else {
        window.AsanaErrors.notifyException(
          'Failed signup[refactored] - showing signup failed modal',
        );
      }

      if (xhr.status === 429) {
        AsanaHelpers.showModal('signup-failed', {
          rate_limit_exceeded: true,
        });
        return;
      } else if (isAutoSignup) {
        const signupFailedUrl = window.AsanaHelpers.asanaDotComUrl("/create-account#signup-failed");
        const url = new URL(signupFailedUrl, window.location.origin);
        url.search = window.location.search;
        window.location.href = url.toString();
        return;
      }
      AsanaHelpers.showModal('signup-failed');  
    }

    /**
     * Takes an object and URL encodes it
     * This is used on our submitData so we can send it with Content-Type: "application/x-www-form-urlencoded; charset=UTF-8" to /-/signup
     *
     * @param {object} obj - The object to be URL encoded
     *
     * @return {string}    - The string containing the URL encoded version of the object
    */
    function urlEncodeObject(obj) {
      var encodedString = '';
      for (var key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          if (encodedString.length > 0) {
            encodedString += '&';
          }
          encodedString += encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]);
        }
      }
      return encodedString;
    }

    /**
     * Handler for successful signup requests
     * Called after a successful request to /-/signup endpoint
     *
     * @param {object}             responseData - An object containing data from the response from the /-/signup api
     * @param {boolean|undefined}  responseData.user_is_new - If the user is a new signup
     * @param {boolean|undefined}  responseData.is_personal_email - If the user's email was determined to be a personal email
     * @param {string|undefined}   responseData.email_blocked_by_channel_reason - The reason the user's email was blocked by the partnership channel. Undefined if it was not blocked.
     * @param {boolean|undefined}  responseData.invalid_channel - If signup request contained an invalid partnership channel
     * @param {boolean|undefined}  responseData.user_can_self_serve_channel - If the user can self-serve the partnership channel for signup
     * @param {string|undefined}   responseData.email_domain_provider - The user's email provider
     * @param {object|undefined}   responseData.saml_sso - An object with data related to SAML
     * @param {string|undefined}   responseData.saml_sso.state - "off", "enabled" or "required"
     * @param {string|undefined}   responseData.saml_sso.sign_on_url - The SAML url
     * @param {string[]|undefined} responseData.billable_group_types_available_for_purchase - "team", "workspace", "new_org"
     * @param {string|undefined}   responseData.encrypted_user_id - The encrypted user id
     * @param {string|null}        responseData.status - "check-email" is signup email was sent, null if not
     * @param {boolean|undefined}  responseData.user_is_claimed - If the user is claimed or not
     * @param {boolean|undefined}  responseData.should_use_pin_verification - If the user can use pin verification
     * @param {object}             submitData - An object containing data which was submitted to /-/signup
     * @param {string}             submitData.registered_with_trial - A stringified version of a boolean indicating if this was a trial signup
     * @param {string}             submitData.email - The email address used in the signup request
     * @param {string|undefined}   submitData.registered_with_channel - The partnership channel for signup, if one exists
     * @param {string|undefined}   submitData.login_redirect_source - url to redirect user to after signup
     * @param {string|undefined}   submitData.inactive_link - If the sharelink used is an inactive link
     * @param {string|undefined}   submitData.user_exists_for_share_link - If the sharelink used is already associated with a user
     * @param {string|undefined}   submitData.invalid_email - If the email used to accept the sharelink is incompatible
     * @param {boolean}            isContentful - A boolean noting whether the form is from Contentful
     */
    function handleSignupSuccess(responseData, submitData, isContentful) {
      try {
        AsanaHelpers.sendSignupMetric('high_value_actions.signup_api.response', {
          tier: submitData.registered_with_tier,
          result: AsanaHelpers.getSignupResult(responseData),
        });
      } catch (e) { /* metrics should never disrupt signup flow */ }

      // If user has invalid email, show them an error message
      const emailDomainProvider = responseData.email_domain_provider;
      if (!isContentful) {
        if (emailDomainProvider === 'invalid') {
          AsanaSignupUtils.signupButtons.reset();
          AsanaAnalytics.trackSignupEventsInGtm.init(
            'SignupError',
            'Error Invalid Email Domain',
            'No Suggestion',
          );
          AsanaHelpers.showModal('signup-failed', {
            is_invalid_email_domain_provider: true,
          });
          AsanaHelpers.trial.setTrialDefault();
          return;
        }
      }

      if (responseData.recaptcha_invalid) {
        AsanaHelpers.signupPreventedCallbacks.invalidRecaptchaErrorCallback();
        return;
      }

      // For partnership signups, check for prevented signups and return if found
      if (submitData.registered_with_channel) {
        // Signup request contained an invalid channel value
        if (responseData.invalid_channel) {
          AsanaAnalytics.trackSignupEventsInGtm.init(
            'SignupError',
            'Error invalid partnership channel',
            'No Suggestion',
          );
          window.AsanaErrors.notify(
            'Failed partnership signup - invalid partnership channel',
          );
          // Run the callback function containing react-specific functionality
          AsanaHelpers.signupPreventedCallbacks.invalidPartnershipErrorCallback();
          return;
        }
        
        // Signup request contained a personal email address, and channel does not allow personal emails
        if (responseData.email_blocked_by_channel_reason) {
          
          let eventMessage = ''
          if (responseData.email_blocked_by_channel_reason === 'personal_email_blocked') eventMessage = 'Error partnership channel does not accept personal emails';
          if (responseData.email_blocked_by_channel_reason === 'non_personal_email_blocked') eventMessage = 'Error partnership blocked non personal email';

          AsanaAnalytics.trackSignupEventsInGtm.init(
            'SignupError',
            eventMessage,
            'No Suggestion',
          );
          window.AsanaErrors.notify(
            'Failed channel signup - ' + responseData.email_blocked_by_channel_reason + ' for channel:' + submitData.registered_with_channel,
          );
          // Run the callback function containing react-specific functionality
          AsanaHelpers.signupPreventedCallbacks.partnershipEmailBlockedByChannel(responseData.email_blocked_by_channel_reason);
          return;
        }
      }

      if (responseData.invalid_email || responseData.inactive_link || responseData.user_exists_for_share_link) {
        handleShareLinkSignup(responseData, submitData);
        return;
      }

      var requiredOauthProvider = responseData.required_oauth_provider;
      var samlSSOState = responseData.saml_sso ? responseData.saml_sso.state : null;
      var samlSSORedirect = responseData.saml_sso ? responseData.saml_sso.sign_on_url : null;
      AsanaSignupUtils.setLoginWithSSOSAMLCookie(
        emailDomainProvider,
        requiredOauthProvider,
        samlSSOState,
        samlSSORedirect,
      );
      AsanaStorage.setCookie("should_use_pin_verification", responseData.should_use_pin_verification, AsanaStorage.CATEGORY.NECESSARY);
      AsanaStorage.setCookie("invite_email_suppressed", responseData.invite_email_suppressed, AsanaStorage.CATEGORY.NECESSARY);

      var billableGroupTypeResponse = responseData.billable_group_types_available_for_purchase;
      if (Array.isArray(billableGroupTypeResponse)) {
        if (billableGroupTypeResponse[0]) {
          AsanaHelpers.billableGroupType.set(billableGroupTypeResponse[0]);
        } else {
          AsanaHelpers.billableGroupType.setFullyPaid();
          AsanaStorage.updateEcommerceConfig(function (config) {
            config['is_trial'] = 'false';
            return config;
          });
        }
      }

      // Signups that are not allowed to buy on AsanaDotCom are defaulted to workspace
      var ecommConfig = AsanaStorage.getEcommerceConfig();
      if (!ecommConfig['buy_on_static_site_enabled']) {
        AsanaHelpers.billableGroupType.setUsingEmail(email);
      }

      // Pass encrypted_user_id received from signup endpoint response to GTM dataLayer
      var encryptedUserId = responseData.encrypted_user_id;
      if (encryptedUserId) {
        AsanaStorage.setEncryptedUserId(encryptedUserId);
        AsanaAnalytics.pushDataLayerVars({ event:"var-event_cd3", cd3: encryptedUserId });
      }

      // Push user's hashed email to GTM dataLayer
      AsanaAnalytics.sendHashedEmailToGTM(submitData.email);

      // responseData.status should almost always equal "check-email"
      if (responseData.status === 'check-email') { 
        if (responseData.user_is_new || !responseData.user_is_claimed) {
          redirectNewUser(responseData, submitData);
        } else {
          handleExistingUser(responseData, submitData);
        }
      }
      // Existing users can use /-/signup to associate domains with a channel
      else if ( submitData.registered_with_channel && responseData.user_is_claimed ) {
        handleExistingUser(responseData, submitData);
      }
      // This else block is just a fail safe
      else { 
        AsanaSignupUtils.signupButtons.reset();
        AsanaHelpers.showModal('signup-failed');
        window.AsanaErrors.notify(
          'Failed signup - request succeeded but responseData.status !== check-email - refactoredSignup',
        );
      }

      /**
       * Redirects a new user
       * Called after a successful request to /-/signup endpoint
       *
       * @param {object}            response - An object containing data from the response from the /-/signup api
       * @param {boolean|undefined} response.user_is_new - If the user is a new signup
       * @param {boolean|undefined} response.is_personal_email - If the user's email was determined to be a personal email
       * @param {boolean|undefined} response.user_can_self_serve_channel - If the user can self-serve the partnership channel for signup
       * @param {object}            submitData - An object containing data which was submitted to /-/signup
       * @param {string|undefined}  submitData.registered_with_trial - A stringified version of a boolean indicating if this was a trial signup
       * @param {string|undefined}  submitData.registered_with_channel - The partnership channel for signup, if one exists
       * @param {string}            submitData.email - The email address used in the signup request
       * @param {string|undefined}  submitData.login_redirect_source - url to redirect user to after signup
       */
      function redirectNewUser(response, submitData) {
        if (submitData.registered_with_channel && !response.user_can_self_serve_channel) {
          AsanaHelpers.signupPreventedCallbacks.partnershipNewUserSelfServeBlockCallback(submitData.email);
          return;
        }
        // If user is unclaimed (unclaimed = has never logged in),
        // treat them as new in terms of messaging, but not analytics
        if (response.user_is_new === true) {
          AsanaAnalytics.trackGTM('all_signup');
          AsanaAnalytics.trackGTM('signup_with_email');
          if (submitData.registered_with_offering === OFFERING.CLIENT_MANAGEMENT) {
            AsanaAnalytics.trackGTM('acm_ots'); //@see https://app.asana.com/1/15793206719/project/1210872333591980/task/1218889199402107?focus=true
          }
        }
        // Track successful trial signups
        if (submitData.registered_with_trial === 'true') {
          AsanaAnalytics.trackGTM('trial_signup');
        }
        // Set the SignupEmailType in ecomm-config to personal or work and
        // track "email type" specific signup events
        if (response.is_personal_email) {
          AsanaHelpers.signupEmailType.setSignupEmailTypePersonal();
          AsanaAnalytics.trackGTM('signup_with_personal_email');
        } else {
          AsanaHelpers.signupEmailType.setSignupEmailTypeWork();
          AsanaAnalytics.trackGTM('signup_with_work_email');
        }
        AsanaStorage.setUserEmailCookie(submitData.email);
        // Send signup event to Segment
        sendSignupEventToSegment();
        // Potentially redirect to sharelink invite confirmation

        let redirect;
        if (submitData.share_link_key && submitData.share_link_domain) {
          redirect = AsanaHelpers?.generateUrlWithParams("/invite-confirmation", [
            { name: "share_link_key", value: submitData.share_link_key },
            { name: "share_link_domain", value: submitData.share_link_domain },
          ]);
        } else {
          redirect = AsanaSignupUtils.getConfirmationPageRedirect(submitData.login_redirect_source);
        }
        // Navigate user to confirmation page
        window.location.href = AsanaHelpers.asanaDotComUrl(redirect);
        // Remove all modals from screen
        window.location.hash = '';
      }

      /**
       * For existing users, tracks the event, and redirects to the app with query parameters
       * Called after a successful request to /-/signup endpoint when responseData.user_is_new: false, responseData.user_is_claimed: true
       *
       * @param {object}            responseData - An object containing data from the response from the /-/signup api
       * @param {object}            submitData - An object containing data which was submitted to /-/signup
       * @param {string|undefined}  submitData.registered_with_channel - The partnership channel for signup, if one exists
       * @param {boolean|undefined} responseData.user_can_self_serve_channel - If the user can self-serve the partnership channel for signup
       * @param {string}            submitData.email - The email address used in the signup request
       */
      function handleExistingUser(responseData, submitData) {
        AsanaAnalytics.trackGTM('existing_user_signup');
        AsanaAnalytics.trackSignupEventsInGtm.init('SignupError', 'Existing User');

        if (submitData.registered_with_channel) {
          if (responseData.user_can_self_serve_channel) {
            AsanaHelpers.signupPreventedCallbacks.partnershipExistingUserSelfServeCallback(submitData.email);
            return;
          } else {
            AsanaHelpers.signupPreventedCallbacks.partnershipExistingUserSelfServeBlockCallback(submitData.email);
            return;
          }
        }

        const existingParams = new URLSearchParams(window.location.search || '');
        let redirectUrl = 'https://app.asana.com/-/login';

        const url = new URL(redirectUrl);
        existingParams.forEach((value, key) => {
          url.searchParams.set(key, value);
        });
        window.location = url.toString();
      }

      /**
       * Defensivly tries to send a signup event to Segment
       */
      function sendSignupEventToSegment() {
        try {
          if (AsanaAnalytics?.SegmentAnalytics?.api?.track && AsanaAnalytics.SegmentAnalytics?.events?.SIGNUP) {
            AsanaAnalytics.SegmentAnalytics.api.track(AsanaAnalytics.SegmentAnalytics.events.SIGNUP);
          }
        } catch (error) {
          console.error('Failed to send signup event to Segment', error);
        }
      }

      function handleShareLinkSignup(responseData, submitData) {
        const { location } = window;
        if (responseData.invalidEmail) {
          AsanaHelpers.signupPreventedCallbacks.invalidEmailErrorCallback();
        } else if (responseData.inactive_link) {
          location.hash = "";
          location.href = AsanaHelpers?.asanaDotComUrl("/inactive-link");
        } else if (responseData.user_exists_for_share_link) {
          const shareLinkLoginUrl = AsanaHelpers.generateUrlWithParams("/-/login_with_share_link", [
            { name: "share_link_key", value: submitData.share_link_key },
            { name: "share_link_domain", value: submitData.share_link_domain },
            { name: "email", value: submitData.email },
          ]);

          location.hash = ""
          location.href = AsanaHelpers.appUrl(shareLinkLoginUrl);
        }
      }
    }
  },

  getParameterByName: function (name, url) {
    if (!url) {
      url = window.location.href;
    }
    name = name.replace(/[[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
      results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
  },

  // @TODO Revisit when URLSearchParams has better support
  // https://github.com/Asana/asanastatic/pull/269
  // https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
  getUrlParams: {
    get: function (name) {
      name = name.replace(/[[]/, '\\[').replace(/[\]]/, '\\]');
      var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
      var results = regex.exec(location.search);
      return results === null ? results : decodeURIComponent(results[1].replace(/\+/g, ' '));
    },
  },

  generateUrlWithParams: function (base, params) {
    var url = base;
    url += '?';
    for (var i = 0; i < params.length; i++) {
      url += encodeURIComponent(params[i].name);
      url += '=';
      url += encodeURIComponent(params[i].value);
      if (i !== params.length - 1) {
        url += '&';
      }
    }
    return url;
  },

  /**
   * Returns the path group (used in metric tags) based on the given pathname.
   * 
   * Ignores the language code (if present)
   * Returns the first URL segment in lowercase, and replaces non-alphanumeric characters with underscores
   * Limits the normalized segment to 80 characters to fit the metric tag
   * Returns "homepage" if the pathname is "/"
   * 
   * Ex: pathname "/" => "homepage"
   * Ex: pathname "/es/resources/some-page" => "resources"
   * Ex: pathname "/create-account" => "create_account"
   * @param {string} pathname - The URL pathname.
   * @returns {string} The formatted signup source group string.
   */
  getPathGroup: function (pathname) {
    var stripped = AsanaTranslations.removeLanguageFromPath(pathname).replace(/^\//, '');
    var firstSegment = stripped.split('/')[0];
    return (firstSegment || 'homepage').toLowerCase().replace(/[^a-z0-9_.]/g, '_').slice(0, 80);
  },

  /**
   * Returns the signup result category based on the API response data.
   *
   * @param {object} responseData - The response from the signup API.
   * @returns {string} The result category: 'recaptcha_invalid', 'invalid_email_domain', or 'success'.
   */
  getSignupResult: function (responseData) {
    if (responseData.recaptcha_invalid) return 'recaptcha_invalid';
    if (responseData.email_domain_provider === 'invalid') return 'invalid_email_domain';
    return 'success';
  },

  /**
   * Sends a signup metric to the server endpoint for analytics.
   *
   * Constructs a tags array from the provided tags object, always includes
   * signup_source_group derived from the current pathname, and sends the
   * metric via `navigator.sendBeacon`.
   *
   * @param {string} metric - The name of the metric to increment.
   * @param {Object<string, string>} tags - Key-value pairs to send as Datadog tags.
   */
  sendSignupMetric: function (metric, tags) {
    try {
      var tagPairs = ['signup_source_group:' + AsanaHelpers.getPathGroup(window.location.pathname)];
      for (var key in tags) {
        if (Object.prototype.hasOwnProperty.call(tags, key)) {
          tagPairs.push(key + ':' + (tags[key] || 'unknown'));
        }
      }
      navigator.sendBeacon(
        '/api/update-metric?' +
          new URLSearchParams({
            type: 'increment',
            metric: metric,
            value: '1',
            tags: tagPairs.join(','),
          }).toString()
      );
    } catch (e) {
      window.AsanaErrors.notifyException('[signupWithEmail] Failed to send Datadog metric: ' + metric);
    }
  },

};

// TODO: update this to window.AsanaAnalytics after completing the upgrade to ESLint 9.x
// @see https://app.asana.com/1/15793206719/task/1213127771359458
// eslint-disable-next-line no-redeclare
var AsanaSignupUtils = {

  /**
   * Controls the state of signup buttons as request is made
   *
   * @param {object} element - jQuery object for the element we are working with
   */
  signupButtons: {
    requestClassName: '-request',
    submitButtonClassName: '.signupForm-submit',

    /**
     * signupButtons.request()
     * Applies a class for styling the signup button during a pending request
     * 
     * @param {HTMLAnchorElement|HTMLButtonElement} anchorOrButtonElement - The HTML Anchor or Button Element which initiated the request
     */
    request: function (anchorOrButtonElement) {
      if (anchorOrButtonElement) { anchorOrButtonElement.classList.add(this.requestClassName); }
    },

    /**
     * signupButtons.reset()
     * Removes the pending request styling from signup buttons
     *
     */
    reset: function () {
      var submitButton = document.querySelector(this.submitButtonClassName);
      if (submitButton) submitButton.classList.remove(this.requestClassName);
    }
  },

  validateDomain: {
    levenshteinThreshold: 1,
    hasTriedInvalidDomain: false,
    signupForm: null,
    emailInput: null,
    invalidDomainError: null,
    closeDomainError: null,
    badFormatError: null,
    activeErrorClass: '-active',
    invalidInputClass: '-invalid',

    /**
     * Attaches this object properties to the provided form
     * @param {HTMLFormElement} form
     */
    setFormElements: function (form) {
      this.signupForm = form;
      this.emailInput = this.signupForm.querySelector('input.signup-email');
      this.invalidDomainError = this.signupForm.querySelector('#signup-email__invalid-domain');
      this.closeDomainError = this.signupForm.querySelector('#signup-email__close-domain');
      this.badFormatError = this.signupForm.querySelector('#signup-email__bad_format');

      this.emailInput.addEventListener('input', this.clearErrors.bind(this));
    },

    /**
     * Shows an error message in case an email address has failed basic validation
     * in isValidEmail()
     *
     * @param {HTMLFormElement} form
     * @return {null} Displays error message as side effect
     */
    showEmailFormatValidationError: function (form) {
      this.setFormElements(form);
      this.showError(this.emailInput, this.badFormatError);
    },

    /**
     * Check if the provided form has been submit with an email that is likely to be a misspelled email domain,
     * then show an error with a suggested email.
     *
     * @param {HTMLFormElement} form
     * @return {boolean} returns true if a suggestion exists and an error has been displayed, false if no suggestion
     * is available
     */
    validateEmailSuggestion: function (form) {
      if (this.hasTriedInvalidDomain) return true;

      this.setFormElements(form);
      var closest = this.findClosestDomain(this.emailInput.value, this.levenshteinThreshold);
      if (closest && closest.distance !== 0) {
        this.hasTriedInvalidDomain = true;
        AsanaAnalytics.trackSignupEventsInGtm.init(
          "SignupError",
          "Error Invalid Email Domain",
          "Includes Suggestion"
        );
        this.showSuggestionError(this.emailInput, this.closeDomainError, closest);
        return false;
      }
      return true;
    },

    showSuggestionError: function (invalidInput, errorMessage, closest) {
      try {
        errorMessage.querySelector('.suggested-email').innerText = closest.account + '@' + closest.domain;
      } catch (e) {
        window.AsanaErrors.notify("Email Suggestion failed - could not find .suggested-email selector in error message");
      }
      this.showError(invalidInput, errorMessage);
    },

    showError: function (invalidInput, errorMessage) {
      this.clearErrors();
      invalidInput.classList.add(this.invalidInputClass);
      errorMessage.classList.add(this.activeErrorClass);
    },

    hideError: function (invalidInput, errorMessage) {
      invalidInput.classList.remove(this.invalidInputClass);
      errorMessage.classList.remove(this.activeErrorClass);
    },

    clearErrors: function () {
      this.hideError(this.emailInput, this.invalidDomainError);
      this.hideError(this.emailInput, this.closeDomainError);
      this.hideError(this.emailInput, this.badFormatError);
    },

    findClosestDomain: function (email, threshold) {
      var domain = email.split("@")[1];
      var account = email.split("@")[0];
      if (!domain) return false;

      return PERSONAL_DOMAINS.reduce(function (closest, current) {
        var distance = window.Levenshtein.get(current, domain);
        if (distance > threshold) return closest;
        if (!closest || distance < closest.distance) return {domain: current, distance: distance, account: account};
        return closest;
      }, false);
    }
  },

  /**
   * sets various domain and sso cookies used by Optimize
   */
  setLoginWithSSOSAMLCookie: function (emailDomainProvider, requiredOauthProvider, samlSSOState, samlSSORedirect) {

    // Clear existing SSO cookies if present
    AsanaStorage.deleteCookie("sso_status");
    AsanaStorage.deleteCookie("sso_redirect");
    AsanaStorage.deleteCookie("oauth_provider");
    AsanaStorage.deleteCookie("email_domain_provider");

    if (emailDomainProvider) {
      AsanaStorage.setCookie("email_domain_provider", emailDomainProvider, AsanaStorage.CATEGORY.NECESSARY);
    }

    const effectiveOauthProvider = requiredOauthProvider;

    if (effectiveOauthProvider) {
      AsanaStorage.setCookie("sso_status", "oauth_required", AsanaStorage.CATEGORY.NECESSARY);
      AsanaStorage.setCookie("oauth_provider", effectiveOauthProvider, AsanaStorage.CATEGORY.NECESSARY);
    } else if (samlSSOState === "enabled") {
      AsanaStorage.setCookie("sso_status", "saml_optional", AsanaStorage.CATEGORY.NECESSARY);
      AsanaStorage.setCookie("sso_redirect", samlSSORedirect, AsanaStorage.CATEGORY.NECESSARY);
    } else if (samlSSOState === "required") {
      AsanaStorage.setCookie("sso_status", "saml_required", AsanaStorage.CATEGORY.NECESSARY);
      AsanaStorage.setCookie("sso_redirect", samlSSORedirect, AsanaStorage.CATEGORY.NECESSARY);
    } else if (emailDomainProvider === "gsuite" || emailDomainProvider === "gmail") {
      // Google-associated email domain with no SSO restrictions — offer Google as a convenience
      AsanaStorage.setCookie("sso_status", "oauth_optional", AsanaStorage.CATEGORY.NECESSARY);
      AsanaStorage.setCookie("oauth_provider", "google", AsanaStorage.CATEGORY.NECESSARY);
    } else if (emailDomainProvider === "microsoft") {
      // Microsoft-associated email domain with no SSO restrictions — offer Microsoft as a convenience
      AsanaStorage.setCookie("sso_status", "oauth_optional", AsanaStorage.CATEGORY.NECESSARY);
      AsanaStorage.setCookie("oauth_provider", "microsoft", AsanaStorage.CATEGORY.NECESSARY);
    }
  },

  /**
   * Returns the url of the confirmation page the user should be redirected to based on the
   * current tier and email type
   *
   * As of 04/2019, there are 6 pages users get directed to after signup:
   * These are used for marketing tracking purposes. Marketing watches both
   * page views (ie traffic stats to /thanks) and, since this new ecommerce flow,
   * tracks other information about the user that gets collected on the page itself.
   * For more info about this flow, see this task:
   * https://app.asana.com/0/inbox/963821827159036/1119275354323349/1120078175110555
   *
   * @return {string}
   */
  getConfirmationPageRedirect: function (redirect_url) {
    var isPersonalEmail = AsanaHelpers.signupEmailType.isSignupEmailTypePersonal();
    var isWorkEmail = AsanaHelpers.signupEmailType.isSignupEmailTypeWork();
    var redirect_param = redirect_url ? ('?login_redirect_source=' + encodeURIComponent(redirect_url)) : "";
    if (AsanaHelpers.tier.isTierFree() && isWorkEmail) return "/thanks" + redirect_param;
    if (AsanaHelpers.tier.isTierFree() && isPersonalEmail) return "/thank" + redirect_param;
    if (AsanaHelpers.tier.isTierPremium() && isWorkEmail) return "/thank-you" + redirect_param;
    if (AsanaHelpers.tier.isTierPremium() && isPersonalEmail) return "/thankyou" + redirect_param;
    if (AsanaHelpers.tier.isTierBusiness() && isWorkEmail) return "/confirm" + redirect_param;
    if (AsanaHelpers.tier.isTierBusiness() && isPersonalEmail) return "/confirmation" + redirect_param;
    return "/thank"; // Fallback url
  },
};

