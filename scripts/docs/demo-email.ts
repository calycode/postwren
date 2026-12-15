import { createBlock, createDocument } from '../../packages/email/src/ir/index.ts';
import type { Block, BlockType, Document } from '../../packages/email/src/ir/types.ts';
import { renderEmail } from '../../packages/email/src/render/index.ts';

function make(type: BlockType, patch: Record<string, unknown>): Block {
   return Object.assign(createBlock(type), patch);
}

/**
 * A sample email rendered at build time by the real `@postwren/email`
 * renderer. The landing page shows the output directly in an iframe, so the
 * "what you see is what sends" claim is backed by actual rendered markup.
 */
export function renderDemoEmailHtml(): string {
   const doc: Document = {
      ...createDocument(),
      preheader: 'A short note from the fence post',
      settings: {
         width: 600,
         backgroundColor: '#efeae0',
         contentColor: '#fffdf8',
         textColor: '#14293a',
         linkColor: '#176b67',
         fontFamily: 'GEORGIA',
      },
      children: [
         make('heading', {
            id: 'demo-heading',
            text: 'A short note from the fence post',
            level: 1,
            fontSize: 32,
            lineHeight: 38,
            padding: { top: 28, right: 32, bottom: 8, left: 32 },
         }),
         make('text', {
            id: 'demo-text',
            text: 'Hello neighbour,\n\nThis sample email was rendered by @postwren/email, the same function the editor previews and the queue sends. What you see in this frame is the HTML a reader receives.',
            fontSize: 16,
            lineHeight: 25,
            padding: { top: 0, right: 32, bottom: 16, left: 32 },
         }),
         make('list', {
            id: 'demo-list',
            ordered: false,
            items: 'Table-only layout for Outlook on Windows\nInline styles on every block\nOne renderer for preview and send\nA warning above 102,400 bytes, before Gmail clips',
            fontSize: 15,
            lineHeight: 24,
            padding: { top: 0, right: 32, bottom: 18, left: 32 },
         }),
         make('button', {
            id: 'demo-button',
            text: 'Read how it works',
            href: 'https://github.com/calycode/postwren',
            align: 'left',
            backgroundColor: '#1e817c',
            textColor: '#ffffff',
            borderRadius: 6,
            fontSize: 15,
            fontWeight: 'bold',
            innerPaddingX: 20,
            innerPaddingY: 12,
            padding: { top: 4, right: 32, bottom: 20, left: 32 },
         }),
         make('divider', {
            id: 'demo-divider',
            color: '#dcd4c5',
            thickness: 1,
            widthPercent: 100,
            padding: { top: 4, right: 32, bottom: 8, left: 32 },
         }),
         make('text', {
            id: 'demo-signoff',
            text: 'Sent from one Worker. Your list stays yours.',
            color: '#4c5a64',
            fontSize: 14,
            lineHeight: 22,
            padding: { top: 0, right: 32, bottom: 28, left: 32 },
         }),
      ],
   };

   return renderEmail(doc, {
      unsubscribeUrl: 'https://example.com/unsubscribe',
   }).html;
}
