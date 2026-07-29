# Content Craft Suite

Build a clean, modern SaaS dashboard called “Content Factory” for an AI content generation product.

Design style (Clean Blue + Teal Theme):

- Background: #f0f9ff (very light sky blue)

- Sidebar: #ffffff with soft border

- Cards: #ffffff with soft shadow and light border

- Primary text: #0f172a

- Secondary text: #64748b

- Accent color: #0ea5e9 (Sky-500)

- Secondary accent: Teal (#14b8a6)

- Primary buttons: solid sky blue (#0ea5e9) with white text

- Hover state: #0284c7

- Stats cards: soft sky, soft teal, soft indigo and soft cyan tints

- Status badges: soft sky, emerald, and amber

- Fresh, energetic, clean and modern feel

- Excellent readability and visual hierarchy

- Soft shadows and comfortable spacing

Main layout:

1. Left sidebar (collapsible) with logo “Content Factory”, navigation: Dashboard, New Generation, Content Queue, Brand Voice, Settings

2. Top header with user avatar and “New Content” button

Primary screen – “New Generation” form:

- Large title: “Create Content Package”

- Form fields:

  - Topic / Title (required, large input)

  - Primary Keyword

  - Brand Voice (textarea with placeholder example)

  - Target Audience

  - Call-to-Action

  - Platform multi-select chips: Blog, LinkedIn, Instagram, X (Twitter), YouTube, Facebook (all selected by default)

- Big primary button: “Generate Content Package”

- When clicked: show elegant loading state with progress text (“Generating blog…”, “Creating social posts…”, “Crafting image prompts…”)

- On success: show a beautiful results card with:

  - Blog title preview

  - Short LinkedIn preview

  - Status “Queued for Review”

  - “View Full Package” and “Generate Another” buttons

- On error: friendly error message

Additional:

- Make the form call a configurable webhook URL (put it in a constant at the top)

- Use modern React patterns, Tailwind, shadcn/ui style components

- Mobile responsive

- Add subtle animations

- Include a small “Powered by n8n + AI” footer

Make it look enterprise-ready and client-impressive. Focus on UX that makes the user feel they are using a real product, not a prototype.

Connect the "Generate Content Package" form to my n8n webhook.

Webhook URL:

https://sania001.app.n8n.cloud/webhook/content-factory

When the user clicks the "Generate Content Package" button:

1. Collect these values from the form:

   - topic

   - primary_keyword

   - brand_voice

   - target_audience

   - cta

   - platforms (array of selected platforms)

2. Send a POST request to the webhook URL with this exact JSON body:

{

  "topic": "...",

  "primary_keyword": "...",

  "brand_voice": "...",

  "target_audience": "...",

  "cta": "...",

  "platforms": ["blog", "linkedin", "instagram", "x", "youtube", "facebook"],

  "request_id": "generate a unique id"

}

3. While waiting for the response:

   - Disable the button

   - Show an elegant loading state with changing text:

     “Generating blog…”

     “Creating social posts…”

     “Crafting image prompts…”

4. On success (status 200):

   - Show a success results card

   - Display the blog title and a short LinkedIn preview from the response

   - Show status “Queued for Review”

   - Show “View Full Package” and “Generate Another” buttons

5. On error:

   - Show a clear and friendly error message

Put the webhook URL in a constant at the top of the file so it is easy to change later.

Use modern fetch API.

Connect the Content Queue page to my n8n webhook so it shows real data.

Webhook URL (GET):

https://sania001.app.n8n.cloud/webhook/content-queue

When the Content Queue page loads (and when the user clicks Refresh):

1. Send a GET request to the webhook URL above

2. Show a loading skeleton while fetching

3. On success, display the returned packages in the table with these columns:

   - Topic

   - Blog Title

   - Status (with colored badge)

   - Generated At

   - Actions (View button)

4. If there are no packages, show a nice empty state:

   “No content packages yet. Generate your first one!” with a button that goes to New Generation page.

5. Make the “View” button open a modal showing more details of that package.

Put the webhook URL in a constant at the top of the file.

Update the “View Full Package” button so it opens a beautiful modal showing the full generated content.

When the user clicks “View Full Package”:

1. Open a large, clean modal (or side drawer)

2. Show the content in well-organized sections with tabs or clear headings:

   Tab/Section 1 – Blog

   - Title

   - Meta Description

   - Full blog content (nicely formatted)

   - Key Takeaways

   Tab/Section 2 – Social Media

   - LinkedIn post

   - Instagram caption + hashtags

   - X (Twitter) thread

   - YouTube title + description

   - Facebook post

   Tab/Section 3 – Image Prompts

   - Blog Hero prompt

   - Instagram Visual prompt

   - YouTube Thumbnail prompt

3. Design of the modal:

   - Clean white background

   - Soft shadows

   - Good typography and spacing

   - Easy to read

   - “Copy” button next to each section (so user can easily copy the content)

   - Close button

4. Use the data coming from the n8n webhook response (blog, social, image_prompts).

Make the modal look premium and professional, matching the current Clean Blue + Teal theme.

The “View Full Package” button is not working. When I click it, nothing happens.

Please fix it completely:

1. When a content package is successfully generated, store the full response data (especially blog, social, and image_prompts) in state.

2. Make the “View Full Package” button open a modal.

3. The modal must show the full content with clear sections:

   - Blog (title, meta description, full content, key takeaways)

   - Social Media (LinkedIn, Instagram, X thread, YouTube, Facebook)

   - Image Prompts

4. Add a working Close button on the modal.

5. Make sure the button only appears after a successful generation.

6. Use proper React state (useState) to control whether the modal is open or closed.

Please implement this fully so that clicking “View Full Package” actually opens the modal and displays the content.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/99736e14-9c9a-406f-b7a3-3f0d699496eb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
