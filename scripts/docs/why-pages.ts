export type WhyPage = {
   slug: string;
   kicker: string;
   title: string;
   metaTitle: string;
   metaDescription: string;
   lede: string;
   story: string[];
   costs: Array<{ title: string; text: string }>;
   answerIntro: string;
   answers: Array<{ title: string; text: string }>;
   stops: string[];
   reads: Array<{ href: string; label: string; text: string }>;
   next: { href: string; kicker: string; title: string };
};

export const WHY_PAGES: readonly WhyPage[] = [
   {
      slug: 'the-list',
      kicker: 'Snag 01 · The list',
      title: "Your list lives in someone else's house.",
      metaTitle: "Your list lives in someone else's house | Postwren",
      metaDescription:
         'Newsletter platforms keep growing into media companies while your audience sits in their database. Postwren keeps subscribers, tags, templates and history in your own Cloudflare D1 database.',
      lede: 'Newsletter platforms keep adding wings. Ads, marketplaces, podcasts, a website builder, a community. Somewhere in the middle sits your audience, and leaving means packing years of subscribers and history into a CSV.',
      story: [
         "Hosted platforms are fine when you want their whole suite. The catch is ownership: your subscribers, templates, send history and analytics are rows in someone else's database. Export exists, usually, but the workflow around it does not leave with you.",
         "The bill follows the same shape. You pay for the platform's seats, features and subscriber tiers, whether or not you use the marketplace or the podcast host. When the pricing changes, your list is already inside.",
      ],
      costs: [
         {
            title: 'Moving becomes a project',
            text: 'Tags, custom fields, template versions and campaign history rarely travel as cleanly as the email addresses do.',
         },
         {
            title: 'Pricing grows around you',
            text: "Subscriber tiers and seat counts rise with the platform's roadmap, not only with your send volume.",
         },
         {
            title: 'The off switch is theirs',
            text: 'Terms, pricing or a product sunset can change what happens to the list before you have time to move it.',
         },
      ],
      answerIntro:
         'Postwren keeps the authoring and audience layer in your Cloudflare account. Cloudflare carries the mail; the list stays in a database you can query and take with you.',
      answers: [
         {
            title: 'Subscribers live in D1',
            text: 'Emails, statuses, tags, custom metadata, campaign history and template versions are tables in your own D1 database. Export the list as CSV whenever you like, and back up D1 with wrangler d1 export.',
         },
         {
            title: 'Templates are a portable document',
            text: 'Templates are an IR with immutable revisions, and the @postwren/email renderer is its own MIT-licensed package. Campaigns, recipients and analytics sit in the same database.',
         },
         {
            title: 'Integrations read the same list',
            text: 'Scoped pwr_ API keys, signed webhooks, a public subscribe endpoint, transactional email and an OAuth-protected MCP server all use the same audience and suppression rules. Agents get 25 scoped tools for lists, subscribers, campaigns, templates and sending.',
         },
         {
            title: 'One bill to explain',
            text: 'One Cloudflare Workers Paid plan plus metered email sending. There is no per-seat pricing and no separate queue, database or auth vendor. Sending is not free; the bill is shaped like usage instead of seats.',
         },
      ],
      stops: [
         'D1 and one Worker have a ceiling. If you manage an enterprise-scale list with roles, contributors and several publications, this is not that tool.',
         'One install is one publication. There is one owner account, no team roles and no multi-tenant billing.',
         'The data can leave. D1 exports, CSV downloads and scoped APIs are deliberate; nothing here holds the audience hostage.',
      ],
      reads: [
         {
            href: 'docs/user/subscribers.html',
            label: 'Subscribers and tags',
            text: 'Statuses, CSV import and export, custom metadata and the audience grammar.',
         },
         {
            href: 'docs/developer/architecture.html',
            label: 'Architecture',
            text: 'What lives in D1, R2, Queues and KV, and how the send path fits together.',
         },
         {
            href: 'docs/developer/agent-access.html',
            label: 'Agent access and API keys',
            text: 'Scoped pwr_ keys, the REST API and the OAuth-protected MCP server.',
         },
      ],
      next: {
         href: 'the-preview.html',
         kicker: 'Next snag · The preview',
         title: 'The preview lies.',
      },
   },
   {
      slug: 'the-preview',
      kicker: 'Snag 02 · The preview',
      title: 'The preview lies.',
      metaTitle: 'The preview lies | Postwren',
      metaDescription:
         'Browser page builders show you a web page. Email arrives through Outlook, Gmail and a hundred other doors. Postwren previews and sends through the same table-only renderer.',
      lede: "A page builder shows you a clean browser layout. Email arrives through Gmail, Apple Mail, Outlook and a hundred other doors. Outlook on Windows renders with Word's layout engine, not a browser.",
      story: [
         'That gap is where newsletter pain lives. A two-column section collapses, a button loses its padding, a font drops to Times New Roman, and the preview you approved on Friday is not the message your readers open on Monday.',
         'The usual fixes are a second export step, a pile of client-specific hacks, or a paid email-client lab. The first two drift. The third is another bill, and it still does not make the editor and the send agree.',
      ],
      costs: [
         {
            title: 'Preview is not proof',
            text: 'If the editor renders one way and the send pipeline renders another, every campaign needs a manual test pass.',
         },
         {
            title: 'Outlook is the hard test',
            text: "Word's engine ignores modern layout. Divs and flexbox that look tidy in a browser turn into a broken stack.",
         },
         {
            title: 'Gmail clips by weight',
            text: 'A message that grows past 102,400 bytes gets cut off, and you often find out from a reader.',
         },
      ],
      answerIntro:
         'Postwren treats the email document as the source of truth and gives preview and send the same renderer.',
      answers: [
         {
            title: 'One renderEmail call',
            text: 'The browser preview and the queued send are produced by the same pure function in @postwren/email. Only link resolution differs: preview keeps editor links, and the send rewrites them to tracked URLs.',
         },
         {
            title: 'Built for Outlook on Windows',
            text: 'Output is table, tr and td only, with inline styles and MSO conditional comments. No div, no flex, and no max-width outside the root table. Plain text is generated from the same document.',
         },
         {
            title: 'Eighteen blocks with written limits',
            text: 'Heading, text, markdown, button, image, divider, spacer, columns, social, list, quote, code, link, avatar, gallery, table, section and repeat. Containers have clear limits, and stable block ids survive reordering so notes stay attached.',
         },
         {
            title: 'A byte gauge before Gmail does it for you',
            text: 'The renderer emits a message_too_large warning above 102,400 bytes, and the editor toolbar shows the live byte count while you write. The campaign test action sends one real copy to an address you choose.',
         },
      ],
      stops: [
         'It is a block editor, not a freeform canvas. There is no custom HTML block; the IR is the safety boundary.',
         'It is not a Litmus-style client lab. Postwren renders honestly and lets you test-send; it does not screenshot every mail client for you.',
         'Some edges stay thin. Column vertical alignment is not a first-class control, and there are no attachments or table-of-contents anchors.',
      ],
      reads: [
         {
            href: 'docs/user/templates.html',
            label: 'Templates and the editor',
            text: 'Blocks, revisions, autosave, merge tags, repeat collections and block notes.',
         },
         {
            href: 'docs/developer/architecture.html',
            label: 'Architecture',
            text: 'The email renderer, the IR and the campaign lifecycle in one place.',
         },
         {
            href: 'docs/project/comparison.html',
            label: 'What Postwren does not build',
            text: 'A candid list of what ships, what is thin, what is rented and what is skipped.',
         },
      ],
      next: {
         href: 'the-stack.html',
         kicker: 'Next snag · The glue',
         title: 'Five services and a pile of glue.',
      },
   },
   {
      slug: 'the-stack',
      kicker: 'Snag 03 · The glue',
      title: 'Five services and a pile of glue.',
      metaTitle: 'Five services and a pile of glue | Postwren',
      metaDescription:
         'Self-hosted email usually arrives as fragments: an editor, a sending API, a queue, a database, a bounce handler and a suppression list. Postwren joins the seams in one Cloudflare Worker.',
      lede: 'The self-hosted alternative usually arrives as fragments: an editor library, a sending API, a queue, a database, a bounce webhook and a suppression list. The parts that make email hard are the seams between them.',
      story: [
         'You can wire it together. Plenty of teams do. Then a queue retry sends the same campaign twice, a hard bounce stays subscribed because only one worker knew about it, or a stale template renders into a send that was supposed to be frozen.',
         'Rendering, consent, suppression, retries and idempotency are not features you bolt on after the first send works. They are the send path.',
      ],
      costs: [
         {
            title: 'Double sends',
            text: 'A queue retry without a per-recipient claim can deliver the same message twice.',
         },
         {
            title: 'Suppression that leaks',
            text: 'A complaint recorded in one tool never reaches the campaign, automation or transactional endpoint.',
         },
         {
            title: 'Snapshots that move',
            text: 'Editing a template after scheduling should never change what is already in flight, but glue code often reads the live row.',
         },
      ],
      answerIntro:
         'Postwren ships the loop with the seams already joined, and rents the part a small team should not rebuild.',
      answers: [
         {
            title: 'One deployable unit',
            text: 'The SPA, API, media proxy, MCP endpoint, OAuth provider, queues and cron deploy together as one Worker with D1, R2 and Queues. There is no second service or container to keep alive.',
         },
         {
            title: 'Suppression is one gate',
            text: "A subscriber's status is the single application-level gate for campaigns, automations and transactional email. A complaint or hard bounce from Cloudflare or Resend suppresses the subscriber everywhere and exits active automations.",
         },
         {
            title: 'A send is frozen and claimed once',
            text: 'Scheduling snapshots the IR, campaign metadata and repeat data. Each recipient gets a message id and is claimed with a conditional UPDATE, so replaying a queue batch sends nothing twice. A daily quota pause leaves recipients queued instead of failing them.',
         },
         {
            title: 'The operational edges are present',
            text: 'RFC 8058 one-click unsubscribe, optional double opt-in and Turnstile per subscribe key, signed and retried webhooks with a delivery log, five sending providers pinned per campaign, and linear automations with versioned runs.',
         },
      ],
      stops: [
         'Automations stay linear. Four triggers, six step types and at most 30 steps. There is no branching graph and no workflow canvas.',
         'Deliverability is rented, not guaranteed. Cloudflare owns the MTA and reputation for its service; Resend, Postmark, SendGrid and Mailgun are opt-in alternatives. You still own the domain and the consent.',
         'Workers Paid is required. Queues and sending to arbitrary recipients are not on the free plan, and mail has a metered cost.',
      ],
      reads: [
         {
            href: 'docs/developer/architecture.html',
            label: 'Architecture',
            text: 'The Worker entrypoints, storage layout and the invariants behind the send path.',
         },
         {
            href: 'docs/user/campaigns.html',
            label: 'Campaigns',
            text: 'Scheduling, snapshots, retries, daily quota and the public web version.',
         },
         {
            href: 'docs/developer/email-events.html',
            label: 'Bounces, complaints and providers',
            text: 'How delivery events become suppression changes and how provider adapters fit in.',
         },
      ],
      next: {
         href: '#selfhost',
         kicker: 'Next step · Take it home',
         title: 'Clone it, migrate, run it.',
      },
   },
];
