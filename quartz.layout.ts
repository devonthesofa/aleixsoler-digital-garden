import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import Identity from "./garden/Identity"

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "Web personal": "https://aleixsoler.com",
      Contacte: "https://aleixsoler.com/contact",
    },
  }),
}

// Keep the same navigation on notes, tag lists and folders.
const navigation = [
  Identity,
  Component.MobileOnly(Component.Spacer()),
  Component.Flex({
    gap: "0.4rem",
    components: [
      { Component: Component.Search(), grow: true },
      { Component: Component.Darkmode() },
      { Component: Component.ReaderMode() },
    ],
  }),
  Component.Explorer({ title: "Temes", mode: "tags", filterFn: () => true }),
]

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta({ showComma: false }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.TagList(),
  ],
  left: navigation,
  right: [
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "Notes recents",
        limit: 5,
        showTags: false,
        filter: (page) => page.slug !== "index" && !page.slug?.startsWith("tags/"),
      }),
      condition: (page) => page.fileData.slug === "index",
    }),
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.Backlinks(),
    Component.ConditionalRender({
      component: Component.Graph({
        localGraph: { depth: -1, showTags: false, repelForce: 0.15, focusOnHover: true },
      }),
      condition: (page) => page.fileData.slug === "index",
    }),
    Component.ConditionalRender({
      component: Component.Graph({ localGraph: { showTags: false, focusOnHover: true } }),
      condition: (page) => page.fileData.slug !== "index",
    }),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle(), Component.ContentMeta()],
  left: navigation,
  right: [],
}
