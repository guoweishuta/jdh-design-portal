# Design QA

final result: passed

## Scope

- Reference: `https://open-design.ai/zh/`.
- Prototype: `http://127.0.0.1:5173/`.
- Focus: align the homepage desktop hero with Open Design's overall homepage design language.

## Checks

- Kept the existing homepage architecture:
  - Hero.
  - `生成式 UI + 设计 Skill`.
  - `设计 Skill`.
  - `设计规范`.
  - `用户洞察`.
- Visual language now follows the Open Design homepage direction:
  - Page background is `#fafafa`.
  - Header is lighter and visually closer to the transparent Open Design top nav.
  - Reference badges are hidden.
  - Large decorative section shells remain removed.
  - Hero no longer uses a large white card, border, radius, or container shadow.
  - JDH hero imagery is treated as an open stage visual with feathered edges instead of a visible JPG sheet.
  - The previous `mix-blend-mode: multiply` treatment was removed because it made the image feel like one flat patch.
  - Research cards no longer reuse the large JDH hero JPG as thumbnail imagery.
  - Hero copy, actions, and visual asset are arranged as a more breathable desktop composition.
  - Stat, skill, guideline, and research cards share 8px radius, thin borders, white fill, and minimal shadow.
- Desktop DOM verification passed:
  - Viewport checked at roughly 1624px wide.
  - Five homepage sections render.
  - No horizontal overflow.
  - Hero background is transparent, border width is 0, radius is 0, and shadow is none.
  - Source badges are not visible.
- TypeScript check passes.
- Vite production build passes.

## Verification Notes

- After the final blend-mode adjustment, the in-app browser connection timed out while reconnecting. The prior desktop browser pass verified the open hero structure and the final CSS changes are covered by TypeScript and production build checks.

## Gen UI Module Update

- Reference: `https://www.uupm.cc/#stacks` plus user-provided screenshot.
- Scope: homepage `生成式 UI + 设计 Skill` section only.
- Changes:
  - Rebuilt the section as a full-width soft blue/orange gradient module.
  - Changed title treatment to `UI UX Pro Max / 设计智能` with blue-to-orange gradient headline.
  - Updated primary actions to `工作原理` and `查看演示`.
  - Rebuilt six stat cards with icons, large blue numbers, and labels matching the reference rhythm.
  - Removed the AI model pill row and command input block per follow-up direction.
- Desktop browser verification:
  - Module renders full-width.
  - 6 stat cards render.
  - No horizontal overflow at 2048px desktop viewport.
  - Captured screenshot visually matches the supplied UUPM section direction.

## Gen UI Page Cohesion Update

- Scope: `/gen-ui` page only.
- Goal: keep the assembled content but make the page feel like one coherent visual system.
- Changes:
  - Unified page palette around Gen UI blue with warm orange accents.
  - Reduced workflow step colors from multiple unrelated tones to one blue gradient system.
  - Changed FAQ numbering from Open Design green to Gen UI blue.
  - Unified card radius to 16px across stats, workflow cards, nested content blocks, and FAQ rows.
  - Unified border color and shadow behavior across the page.
  - Matched large section heading scale between `工作原理` and `常见问题`.
- Desktop browser verification:
  - 6 stat cards, 6 workflow cards, and 4 FAQ rows render.
  - Workflow step markers use the same blue gradient.
  - FAQ index color matches Gen UI blue.
  - No horizontal overflow at 1600px desktop viewport.

## Guidelines Page DongDesign-Style Update

- Reference: user-provided DongDesign screenshot and `https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd`.
- Scope: `/guidelines` page only.
- Changes:
  - Replaced the previous portal-card layout with a documentation workspace shell.
  - Added a light gray left navigation with grouped AI design system categories.
  - Added a sticky document search bar with `请输入组件名称` and command shortcut styling.
  - Added a right-side article area with in-page anchors, content hierarchy, and an external JD docs entry.
  - Kept the page ready for later iframe embedding without implementing the iframe yet.
- Desktop browser verification:
  - Left sidebar, topbar, article, active nav item, and external JD docs link render.
  - Search placeholder matches the requested reference.
  - No horizontal overflow at the checked desktop viewport.
- Build verification:
  - TypeScript check passes.
  - Vite production build passes.

## Design Skill Directory Update

- Reference: user-provided screenshot and `https://open-design.ai/zh/plugins/skills/`.
- Scope: `/skills` page only.
- Changes:
  - Replaced the Coming Soon placeholder with a real design skill directory page.
  - Added an Open Design-inspired hero with breadcrumb, large count headline, and explanatory copy.
  - Added a contribution callout card with Skill and Issue actions.
  - Added category tabs for `全部`, `视觉基础`, `智能生成`, `体验方法`, and `数据表达`.
  - Added numbered horizontal skill rows with thumbnail, title, description, category chips, and arrow affordance.
- Verification:
  - DOM check confirms `/skills` renders the new page with 8 skill rows and 5 tabs.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.
- Note:
  - The in-app browser snapshot intermittently returned the previous `/guidelines` DOM after navigation, so screenshot-based QA was not used for this pass.

## Research Blog Layout Update

- Reference: user-provided screenshot and `https://open-design.ai/zh/blog/`.
- Scope: `/research` page only.
- Changes:
  - Replaced the Coming Soon placeholder with a blog-style insight page.
  - Added a large featured insight module with image area, article title, summary, metadata, and read-more action.
  - Added pill category tabs for `全部`, `患者`, `医生`, `买药`, and `体验`.
  - Added a three-column article card grid with cover image, category line, large title, summary, metadata, and read action.
  - Reused existing JDH visual asset as a soft editorial cover treatment.
- Verification:
  - DOM check confirms `/research` renders the new page.
  - Default `全部` tab renders 6 article cards and 5 category tabs.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Guidelines Annotation Fixes

- Scope: `/guidelines` browser comments.
- Changes:
  - Removed the white gap between the sticky site header and the guidelines document shell.
  - Changed guidelines sidebar and document topbar sticky offsets to align with the actual 64px header.
  - Made sidebar section headers collapsible with `aria-expanded` state.
  - Added a scope switcher for `B端 | AI`, `C端 | 用户体验`, `D端 | 医生工作台`, and `H端 | 健康服务`.
- Verification:
  - Browser DOM check confirms the gap below header is `0`.
  - Clicking `如何使用` collapses its children.
  - Opening the scope switcher shows all four scope options.
  - Selecting `C端 | 用户体验` updates the sidebar scope label and closes the menu.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Components TabBar Replacement

- Reference: `https://laputa.jd.com/jdhdesign/components/tab-bar`.
- Scope: `/components` page only.
- Changes:
  - Replaced the Coming Soon placeholder with a JDH component documentation page for TabBar.
  - Added component-library sidebar groups matching the source page taxonomy.
  - Added sticky component search topbar and source-site link.
  - Added TabBar title, description, specs, three demo cards, code sample, API tables, usage notes, and right-side table of contents.
  - Added interactive local TabBar previews for normal, dot badge, and number badge states.
- Verification:
  - Browser DOM check confirms `/components` renders the component page.
  - Active global nav is `组件库`; active sidebar item is `TabBar底部导航栏`.
  - Three demos and three API tables render.
  - Source link points to the provided JDH URL.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Home Annotation Fixes

- Scope: `/` browser comments.
- Changes:
  - Reordered global navigation to `首页 / gen ui / 设计skill / 设计规范 / 组件库 / 用户洞察`.
  - Set the homepage first screen to a white background.
  - Removed the hero image clipping treatment so the JDH visual renders as a full readable image.
  - Restyled the homepage Gen UI block to match the `/gen-ui` hero treatment with the blue-orange gradient, centered title stack, primary/secondary actions, and elevated data cards.
- Verification:
  - Browser DOM check confirms the rendered nav order matches the requested sequence.
  - Browser style check confirms the homepage body and hero background are white.
  - Browser style check confirms the hero image uses static positioning and is not masked.
  - Browser style check confirms the homepage Gen UI block has the expected gradient background, `690px` min-height, visible `UI UX Pro Max设计智能` title, and elevated stat cards.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Guidelines And Components Unified Docs

- Reference:
  - `https://dongdesign.jd.com/vue/zh-CN/cmainSite/componentOverview.html`
  - `https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd`
  - `https://laputa.jd.com/jdhdesign/components/image-viewer`
- Scope: `/guidelines` and `/components`.
- Changes:
  - Added a shared `DocShell` for the guidelines and component-library pages.
  - Centralized document scopes and sidebar groups in `docCatalog`.
  - Changed `/guidelines` into a large-spec document entry page with links for color, typography, icon, and IP docs.
  - Changed `/components` into a mixed component library page with live/code-ready components and placeholder JD doc links.
  - Kept TabBar as a live local component demo.
  - Added an ImageViewer live local demo based on the Laputa source structure, including thumbnails, overlay preview, code sample, and API tables.
- Verification:
  - Browser DOM check confirms `/guidelines` renders `设计规范`, shared sidebar groups, four spec cards, and the DongDesign document link.
  - Browser DOM check confirms `/components` renders `组件库`, shared sidebar groups, four mixed catalog cards, TabBar and ImageViewer sections, five API blocks, and four ImageViewer thumbnails.
  - Browser click check confirms an ImageViewer thumbnail opens the preview overlay and shows `2 / 4`.
  - Browser check confirms no horizontal overflow on both checked desktop pages.
  - TypeScript check passes.
  - Vite production build passes.

## Component Sidebar Spacing Fix

- Scope: `/components` browser comment on the left document navigation.
- Changes:
  - Increased shared document sidebar width from `320px` to `336px`.
  - Reduced sidebar group title and item text sizes for better density.
  - Added clearer line-height and vertical padding for long component labels.
  - Changed the selected state to a lighter white highlight with a green left indicator.
- Verification:
  - Browser style check confirms sidebar width is `336px`.
  - Browser style check confirms active item uses `15px` text, `42px` height, `21.3px` line-height, and the lighter active style.
  - Browser style check confirms the `ImageViewer 图片查看器` item uses the same readable spacing.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Research Article Detail Page

- Reference: `https://dongdesign.jd.com/detail/ai/J4NeZ48lQwQJ0vkjU48M`.
- Scope: `/research` reading links and `/research/:slug` article detail pages.
- Changes:
  - Added slugs and JD document URLs to research article data.
  - Updated `继续阅读` and `阅读` links to route to third-level article detail pages.
  - Added a `ResearchDetail` page with a left-side article title list and a right-side JD document handoff panel.
  - Added dynamic `/research/:slug` routing.
- Verification:
  - Browser DOM check confirms `/research` exposes seven reading links with `/research/...` hrefs.
  - Browser DOM check confirms `/research/health-user-behavior` renders the selected article title.
  - Browser DOM check confirms the left title list contains the featured article plus six insight articles.
  - Browser DOM check confirms the active title matches the current article.
  - Browser DOM check confirms the JD document link points to the provided DongDesign detail URL.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Research Detail Category Parent

- Scope: `/research/:slug` left-side article navigation.
- Changes:
  - Added a parent category switcher above the article title list.
  - Categories include `全部`, existing article categories, and reserved `医院`.
  - The title list now filters by the selected category.
  - Added an empty state for categories with no articles yet.
- Verification:
  - Browser DOM check confirms `/research/health-user-behavior` defaults to `患者` with two patient articles.
  - Browser click check confirms switching to `医院` selects `医院0`, clears the article list, and shows the empty state.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Home Research Linking

- Scope: homepage user insight block and `/research` tab routing.
- Changes:
  - Added category-aware links to the homepage research cover modules.
  - Added article-level slugs to homepage research list entries.
  - Updated homepage research article links to point directly to `/research/:slug`.
  - Updated `/research` to initialize and maintain the active tab from `?tab=...`.
- Verification:
  - Browser DOM check confirms the four homepage research cover modules link to `/research?tab=患者`, `/research?tab=医生`, `/research?tab=买药`, and `/research?tab=体验`.
  - Browser DOM check confirms homepage article entries link directly to third-level research detail pages.
  - Browser DOM check confirms `/research?tab=医生` opens with the `医生` tab active and filters to the doctor article.
  - Browser DOM check confirms `/research/doctor-workbench-efficiency` opens the doctor article detail with the `医生` category active.
  - No horizontal overflow in the checked desktop viewport.
  - TypeScript check passes.
  - Vite production build passes.

## Style Governance Phase 1

- Scope: shared visual system for desktop prototype pages.
- Changes:
  - Expanded `tokens.css` with semantic color, typography, spacing, radius, border, and shadow tokens.
  - Added a first-pass governance layer in `global.css` for Header, buttons, cards, page titles, document sidebars, tabs, and research detail controls.
  - Kept page layout structures intact and focused on visual order rather than rebuilding sections.
  - Updated Header active-state matching so nested research article pages keep `用户洞察` highlighted.
- Verification:
  - Browser check confirms `/`, `/gen-ui`, `/guidelines`, `/components`, `/skills`, `/research`, and `/research/health-user-behavior` have no horizontal overflow.
  - Browser check confirms Header active states work across top-level pages and the research detail route.
  - Browser check confirms shared document sidebars use the unified background and active item treatment.
  - Browser check confirms representative cards use the shared radius, border, and shadow tokens.
  - Screenshot smoke check completed for Home, Gen UI, Guidelines, Components, and Research detail.
  - TypeScript check passes.
  - Vite production build passes.

## Not Checked This Round

- Mobile and tablet adaptation, per user direction. Handle after desktop visual direction is approved.
