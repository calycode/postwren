import {
   AudienceError,
   compileAudience,
   parseAudienceQuery,
} from '../../packages/shared/src/audience/index.ts';

/**
 * Sample rows and matching logic for the landing page's audience desk.
 *
 * The query grammar, validation and SQL come from the real `@postwren/shared`
 * audience compiler. Only the six sample subscribers are local demo data.
 */

export type SampleStatus = 'subscribed' | 'unsubscribed' | 'bounced';

export type SampleSubscriber = {
   name: string;
   email: string;
   tags: string[];
   meta: Record<string, string>;
   status: SampleStatus;
};

export const DEFAULT_QUERY = 'tag:news -tag:internal';

export const SAMPLE_SUBSCRIBERS: readonly SampleSubscriber[] = [
   {
      name: 'Ada',
      email: 'ada@example.com',
      tags: ['news', 'vip'],
      meta: { plan: 'pro' },
      status: 'subscribed',
   },
   {
      name: 'Grace',
      email: 'grace@example.com',
      tags: ['news'],
      meta: { plan: 'free' },
      status: 'subscribed',
   },
   {
      name: 'Linus',
      email: 'linus@example.com',
      tags: ['news', 'internal'],
      meta: { plan: 'pro' },
      status: 'subscribed',
   },
   {
      name: 'Margaret',
      email: 'margaret@example.com',
      tags: ['news', 'vip'],
      meta: { plan: 'pro' },
      status: 'unsubscribed',
   },
   {
      name: 'Alan',
      email: 'alan@example.com',
      tags: ['news'],
      meta: { plan: 'pro' },
      status: 'bounced',
   },
   {
      name: 'Katherine',
      email: 'katherine@example.com',
      tags: ['vip'],
      meta: { plan: 'pro' },
      status: 'subscribed',
   },
];

export type DemoRow = {
   subscriber: SampleSubscriber;
   matched: boolean;
   reason: string;
};

export type AudienceDemoResult =
   | {
        ok: true;
        matched: number;
        rows: DemoRow[];
        rowsHtml: string;
        summary: string;
        sql: string;
        params: string;
     }
   | { ok: false; error: string };

function escapeHtml(value: string): string {
   return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
}

function reasonFor(
   subscriber: SampleSubscriber,
   parsed: ReturnType<typeof parseAudienceQuery>,
): string {
   if (subscriber.status !== 'subscribed') return `out: ${subscriber.status}`;

   for (const tag of parsed.include) {
      if (!subscriber.tags.includes(tag)) return `out: no tag:${tag}`;
   }
   for (const tag of parsed.exclude) {
      if (subscriber.tags.includes(tag)) return `out: has -tag:${tag}`;
   }
   for (const term of parsed.metaInclude) {
      const current = subscriber.meta[term.key];
      if (current !== term.value) {
         return current === undefined
            ? `out: no meta:${term.key}`
            : `out: meta:${term.key}=${current}`;
      }
   }
   for (const term of parsed.metaExclude) {
      if (subscriber.meta[term.key] === term.value) {
         return `out: -meta:${term.key}=${term.value}`;
      }
   }
   return 'in this send';
}

function renderRow(row: DemoRow): string {
   const { subscriber } = row;
   const tags = [
      ...subscriber.tags.map((tag) => `<span class="p-tag">${escapeHtml(tag)}</span>`),
      ...Object.entries(subscriber.meta).map(
         ([key, value]) =>
            `<span class="p-tag p-tag--meta">${escapeHtml(key)}: ${escapeHtml(value)}</span>`,
      ),
   ].join('');

   return (
      `<li class="p-person ${row.matched ? 'is-in' : 'is-out'}">` +
      `<div class="p-person__who"><strong>${escapeHtml(subscriber.name)}</strong>` +
      `<span class="p-person__email">${escapeHtml(subscriber.email)}</span></div>` +
      `<div class="p-person__tags">${tags}</div>` +
      `<span class="p-person__state">${escapeHtml(row.reason)}</span>` +
      `</li>`
   );
}

export function runAudienceDemo(query: string): AudienceDemoResult {
   try {
      const compiled = compileAudience(query);
      const parsed = parseAudienceQuery(query);
      const rows: DemoRow[] = SAMPLE_SUBSCRIBERS.map((subscriber) => {
         const reason = reasonFor(subscriber, parsed);
         return { subscriber, matched: reason === 'in this send', reason };
      });
      // Keep the matched people at the top so the result reads like a sorted list.
      const sortedRows = [...rows].sort((a, b) => Number(b.matched) - Number(a.matched));
      const matched = sortedRows.filter((row) => row.matched).length;
      return {
         ok: true,
         matched,
         rows: sortedRows,
         rowsHtml: sortedRows.map(renderRow).join(''),
         summary:
            matched === 0
               ? 'No one matches'
               : `${matched} ${matched === 1 ? 'person matches' : 'people match'}`,
         sql: `WHERE ${compiled.sql}`,
         params: JSON.stringify(compiled.params),
      };
   } catch (error) {
      if (error instanceof AudienceError) return { ok: false, error: error.message };
      throw error;
   }
}

export { escapeHtml };
