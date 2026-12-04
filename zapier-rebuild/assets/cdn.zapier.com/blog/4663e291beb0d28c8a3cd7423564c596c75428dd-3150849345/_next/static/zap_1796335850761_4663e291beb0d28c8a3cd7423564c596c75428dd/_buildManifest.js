self.__BUILD_MANIFEST = {
  "/_error": [
    "static/chunks/2x-a_na37m8_i.js"
  ],
  "/blog": [
    "static/chunks/1ywddpxbvobda.js"
  ],
  "/blog/404": [
    "static/chunks/3a4nnk1m2txyn.js"
  ],
  "/blog/[slug]": [
    "static/chunks/1bhi7bst2l2os.js"
  ],
  "/blog/all-articles/[[...segments]]": [
    "static/chunks/3qm8r1kn49uvn.js"
  ],
  "/blog/apps/[...appSegments]": [
    "static/chunks/1aps7kr7s_5r8.js"
  ],
  "/blog/author/[slug]": [
    "static/chunks/32xex49y72nmu.js"
  ],
  "/blog/categories": [
    "static/chunks/2h35r1w4puqb_.js"
  ],
  "/blog/categories/[slug]": [
    "static/chunks/302plmk55kcgo.js"
  ],
  "/blog/collections/[...segments]": [
    "static/chunks/1cfux1wtt1s0g.js"
  ],
  "/blog/content-preview/article/[slug]": [
    "static/chunks/2es38yj7g84jr.js"
  ],
  "/blog/feeds/latest": [
    "static/chunks/3np7rywo5pp_5.js"
  ],
  "/blog/sitemap.xml": [
    "static/chunks/1p86armq2zhuk.js"
  ],
  "/blog/tags/[...tagSegments]": [
    "static/chunks/2_y518dqrfl1n.js"
  ],
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/blog/api/:path+",
        "destination": "/api/:path*"
      }
    ],
    "beforeFiles": [
      {
        "source": "/blog/4663e291beb0d28c8a3cd7423564c596c75428dd-3150849345/_next/:path+",
        "destination": "/_next/:path+"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "accept",
            "value": "(.*)text/markdown(.*)"
          }
        ],
        "source": "/blog/:slug/",
        "destination": "/api/markdown/?path=/blog/:slug"
      },
      {
        "source": "/blog/:slug.md",
        "destination": "/api/markdown/?path=/blog/:slug"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error",
    "/api/markdown",
    "/api/markdown.test",
    "/api/preview",
    "/api/preview-disable",
    "/api/proxy/[[...path]]",
    "/api/webhooks/article/published",
    "/blog",
    "/blog/404",
    "/blog/all-articles/[[...segments]]",
    "/blog/apps/[...appSegments]",
    "/blog/author/[slug]",
    "/blog/categories",
    "/blog/categories/[slug]",
    "/blog/collections/[...segments]",
    "/blog/content-preview/article/[slug]",
    "/blog/feeds/latest",
    "/blog/sitemap.xml",
    "/blog/tags/[...tagSegments]",
    "/blog/[slug]"
  ]
};self.__TURBOPACK_PAGE_BOOTSTRAP = {"/blog/404":{"otherChunks":["static/chunks/2k_-bmtg-gzdk.js","static/chunks/0xoc6gkeib03i.js","static/chunks/1wm6spujgvo66.js","static/chunks/2n4hm4l7rks3x.js","static/chunks/1c24itz2s1ty7.js","static/chunks/34qs6jkfm-7cd.js","static/chunks/11aez4_ye_-ji.js","static/chunks/0br0-0byi1juj.js","static/chunks/0mj148ed8l74-.js"],"runtimeModuleIds":[746053,713025]},"/blog/[slug]":{"otherChunks":["static/chunks/2mtkdv2_o2ocq.js","static/chunks/3kl9r4hdu872i.js","static/chunks/0xoc6gkeib03i.js","static/chunks/0mj148ed8l74-.js","static/chunks/1kxzov7f58rb5.js","static/chunks/3aitemgk5h6x9.js","static/chunks/1c24itz2s1ty7.js","static/chunks/34qs6jkfm-7cd.js","static/chunks/1x4f_ldo1ti2o.js","static/chunks/1-3hue28lvdr7.js","static/chunks/10z60dd9b6ttd.js","static/chunks/0icbbnrspj_dn.js","static/chunks/1m0nody8suqc4.css"],"runtimeModuleIds":[746053,239138]},"/blog":{"otherChunks":["static/chunks/2aw69_uqg4mhl.js","static/chunks/34qs6jkfm-7cd.js","static/chunks/0mj148ed8l74-.js"],"runtimeModuleIds":[746053,869371]},"/blog/sitemap.xml":{"otherChunks":["static/chunks/3vexbi36gzcc7.js"],"runtimeModuleIds":[746053,261208]},"/blog/tags/[...tagSegments]":{"otherChunks":["static/chunks/0jjl41hjc5bfe.js","static/chunks/1ga0v48-li_fk.js","static/chunks/0mj148ed8l74-.js","static/chunks/34qs6jkfm-7cd.js"],"runtimeModuleIds":[746053,981409]},"/blog/feeds/latest":{"otherChunks":["static/chunks/1sz4kikgdx8zk.js"],"runtimeModuleIds":[746053,118993]},"/blog/content-preview/article/[slug]":{"otherChunks":["static/chunks/2fke-7cu--sjh.js","static/chunks/3aitemgk5h6x9.js","static/chunks/0xoc6gkeib03i.js","static/chunks/10z60dd9b6ttd.js","static/chunks/0mj148ed8l74-.js","static/chunks/1kxzov7f58rb5.js","static/chunks/0u0oc2aq6r46z.js","static/chunks/0br0-0byi1juj.js","static/chunks/34qs6jkfm-7cd.js","static/chunks/1c24itz2s1ty7.js","static/chunks/1x4f_ldo1ti2o.js","static/chunks/0icbbnrspj_dn.js","static/chunks/11aez4_ye_-ji.js","static/chunks/1-3hue28lvdr7.js","static/chunks/1m0nody8suqc4.css"],"runtimeModuleIds":[746053,611692]},"/blog/collections/[...segments]":{"otherChunks":["static/chunks/27uijxixbs7b0.js","static/chunks/1j9njdxcqghxh.js","static/chunks/0mj148ed8l74-.js","static/chunks/34qs6jkfm-7cd.js"],"runtimeModuleIds":[746053,673425]},"/blog/categories/[slug]":{"otherChunks":["static/chunks/1mjn0wi1njst0.js","static/chunks/1wm6spujgvo66.js","static/chunks/0mj148ed8l74-.js","static/chunks/34qs6jkfm-7cd.js"],"runtimeModuleIds":[746053,59441]},"/blog/categories":{"otherChunks":["static/chunks/37rvir2m9w09n.js"],"runtimeModuleIds":[746053,281852]},"/blog/author/[slug]":{"otherChunks":["static/chunks/1kxzov7f58rb5.js","static/chunks/10z60dd9b6ttd.js","static/chunks/16ofvcqt80euk.js","static/chunks/0mj148ed8l74-.js","static/chunks/34qs6jkfm-7cd.js","static/chunks/1x4f_ldo1ti2o.js","static/chunks/1va33-y5wvods.js","static/chunks/1m0nody8suqc4.css"],"runtimeModuleIds":[746053,171559]},"/blog/apps/[...appSegments]":{"otherChunks":["static/chunks/3ukyibinopjwe.js","static/chunks/1ga0v48-li_fk.js","static/chunks/0mj148ed8l74-.js","static/chunks/34qs6jkfm-7cd.js"],"runtimeModuleIds":[746053,7461]},"/blog/all-articles/[[...segments]]":{"otherChunks":["static/chunks/0xoc6gkeib03i.js","static/chunks/1906dd3hwvjmz.js","static/chunks/3aitemgk5h6x9.js","static/chunks/0mj148ed8l74-.js","static/chunks/0br0-0byi1juj.js","static/chunks/1c24itz2s1ty7.js","static/chunks/1kxzov7f58rb5.js","static/chunks/34qs6jkfm-7cd.js"],"runtimeModuleIds":[746053,111340]},"/_app":{"otherChunks":["static/chunks/1lg587v3ycey7.js","static/chunks/3_glek-jnoupi.js","static/chunks/1nembnl276p9-.js","static/chunks/152fzh13lnxoa.js","static/chunks/3xxoagt8p9cy7.js","static/chunks/3gpc36wdng6--.js","static/chunks/3h_wnjrcjp82k.js","static/chunks/2p6j62enycmar.js","static/chunks/3xokf6vc83-o-.js","static/chunks/3h8wsf9hjt_7o.js","static/chunks/1kzss6tiuw9_w.js","static/chunks/2g08damxm8ljk.js","static/chunks/0-3_98lna1mwn.css"],"runtimeModuleIds":[746053,294757]},"/_error":{"otherChunks":["static/chunks/3hh66o82w9p03.js","static/chunks/21-bw7dps4i-j.js","static/chunks/0mj148ed8l74-.js"],"runtimeModuleIds":[746053,917983]}};self.__TURBOPACK_CHUNK_LOADING_GLOBAL = "TURBOPACK";self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()