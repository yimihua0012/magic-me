export const articles = [
  {
    locale: 'en',
    slug: 'remove-background-image-hd',
    title: 'Remove Background from Image in HD: Clean Edges Guide',
    description:
      'Learn how to remove a photo background in HD without losing hair detail, alter the face, or confuse a profile image with an official ID submission.',
    keywords: [
      'remove background from image in hd',
      'hd background remover',
      'remove background image high resolution',
      'clean headshot background',
      'transparent png portrait',
    ],
    category: 'Background Editing',
    intro:
      'Removing a background in HD means preserving a high-resolution master while keeping the hair, ears, glasses and shoulder edges believable. Start with a sharp source photo, remove the old scene without changing the face, then export a transparent PNG master and the final format required by the destination.',
    content: {
      sections: [
        {
          heading: 'What HD background removal actually means',
          body: `High definition is not the same as applying a sharpening filter. A useful HD cutout has enough source pixels, clear facial detail and a clean edge around the subject.

Check four parts:

- the original photo is sharp and in focus;
- the face and skin texture remain unchanged;
- the hair does not end in a hard plastic outline;
- the exported file has enough resolution for its final placement.

Upscaling a small blurry headshot does not recreate detail. Start with the highest-quality original you have.`,
        },
        {
          heading: 'Choose the right source photo',
          body: `A clean source makes more difference than stronger edge settings.

- Use soft front light, such as daylight from a window.
- Keep a small distance from the wall to reduce a hard cast shadow.
- Avoid strong backlight that makes the hair glow or disappear.
- Do not wear transparent or finely fringed materials near the shoulders unless necessary.
- Photograph the full head, both shoulders and upper chest.
- Avoid beauty filters that change the face.

The original background does not have to be white. A plain light or mid-tone wall is enough when the person is clearly separated from it.`,
        },
        {
          heading: 'Resolution needed for the final destination',
          body: `Keep the source larger than the final export. For a normal profile avatar, start from a square crop with enough pixels for the largest display, then create smaller copies for directories or messaging systems. For print, confirm the physical dimensions and required resolution before resizing. A transparent cutout does not need to be printed at its camera size; it needs enough detail for the place where it will appear.`,
        },
        {
          heading: 'Transparent PNG or a finished background?',
          body: `A transparent output is an editable asset. A finished background is the image people see.

| Output | Best use | Main check |
| --- | --- | --- |
| Transparent PNG | Layout, slide, collage or later background change | Alpha edge around hair and shoulders |
| JPG with solid background | LinkedIn, resume or a completed profile image | No halo, gradient or texture |
| High-resolution master | Saving before further crops | Keep it outside the final layout |

MDN's [image format guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) explains PNG transparency and JPEG compression. Use the tool format requested by the final platform instead of assuming that one export works everywhere.`,
        },
        {
          heading: 'Remove a background in HD: step by step',
          body: `1. **Keep the original file.** Store the untouched camera or source image.
2. **Duplicate the working file.** Do all edits on the copy.
3. **Open the background tool.** Start from [remove background](/photo-tools/remove-background).
4. **Check the first mask at 100%.** Inspect hair, ears, glasses and the collar before changing anything else.
5. **Correct the edge if needed.** Avoid cutting off loose hair simply to make the line look hard.
6. **Save the transparent master.** This is the flexible intermediate file.
7. **Choose the final background.** Use [background colour editing](/photo-tools/background-color-tool) when a uniform finish is required.
8. **Crop last.** Return to the final profile or document ratio after the edge work.
9. **Export the destination format.** Use JPG for a finished portrait when appropriate and PNG when transparency is supported.`,
        },
        {
          heading: 'Keep the face unchanged while editing edges',
          body: `Background removal should affect the border between subject and scene, not the person.

- Compare the edited face with the original at the same zoom.
- Check eye shape, jawline, nose, ears and hairline.
- Do not combine heavy skin smoothing with background editing.
- Keep natural skin texture and glasses reflections.
- If an AI tool changes identity, reject the result and use a better source photo.

For an official passport, visa, licence or exam image, background editing may be prohibited. Read the [ID photo background rules guide](/blog/id-photo-background-color-change-requirements) before editing.`,
        },
        {
          heading: 'Check the final crop for each platform',
          body: `- **LinkedIn:** create a square image and test the circular display.
- **Resume:** use the template ratio and keep shoulders complete.
- **Personal website:** a transparent master can be placed on a designed background.
- **Printed material:** confirm physical dimensions and resolution before export.
- **Official documents:** use only the current issuing-authority rule.

LinkedIn's [profile-photo help](https://www.linkedin.com/help/linkedin/answer/a521928) describes how the profile image is displayed. Use the platform preview rather than judging only a large desktop file.`,
        },
        {
          heading: 'Common mistakes with HD background removal',
          body: `- Using a blurry source and expecting HD detail.
- Over-sharpening hair until it forms a white or black outline.
- Removing the background and then resizing the canvas by stretching.
- Choosing a background color that matches the shirt or hair.
- Leaving little pieces of the old room between arms and torso.
- Editing the face at the same time as the background.
- Using a transparent PNG in a system that expects a flat JPG.
- Treating a clean cutout as proof that an official document will accept it.`,
        },
        {
          heading: 'What makes an HD cutout usable in design',
          body: `A transparent master is easier to reuse when the edge is consistent on both sides and the lighting direction matches the new layout. Avoid placing a brightly backlit cutout on a flat studio background or a low-resolution image inside a large design panel. Test the cutout on white, light and dark backgrounds before saving it. If the edge disappears on one color, refine the mask rather than adding a thick artificial border.`,
        },
        {
          heading: 'Frequently asked questions',
          body: '',
        },
        {
          heading: 'Does removing a background reduce image quality?',
          level: 3,
          body: `Not by itself if you work from a sharp source and keep an uncompressed or high-quality master. Quality drops when the source is small or the final JPG is compressed too aggressively.`,
        },
        {
          heading: 'Why does the hair look fake after background removal?',
          level: 3,
          body: `Fine hair can contain pixels from the original background. Improve the source lighting or choose a more careful mask instead of adding strong sharpening.`,
        },
        {
          heading: 'Is transparent PNG better than JPG?',
          level: 3,
          body: `PNG is better as an editable master when transparency is useful. JPG is simpler for a finished profile image when the destination does not need transparency.`,
        },
        {
          heading: 'Can I remove a passport photo background at home?',
          level: 3,
          body: `Only if the issuing authority allows that edit. Some official rules prohibit computer alteration, so check the current government page first.`,
        },
        {
          heading: 'What resolution should the final image have?',
          level: 3,
          body: `There is no single number for every use. Keep a high-resolution master and export according to the platform or print size. A larger pixel count does not compensate for a blurry source.`,
        },
        {
          heading: 'Keep the master clean and the final export simple',
          body: `Use a sharp source, edit only the background, save a transparent master and create a separate finished JPG for the real destination. Compare the [Professional headshot examples](/sample), review the [LinkedIn workflow](/ai-headshot-linkedin) or check [official ID background rules](/blog/id-photo-background-color-change-requirements) before editing a document photo.`,
        },
      ],
    },
    seo_enhancement: {
      category: 'Background Editing',
      audience: 'people who need a high-quality transparent cutout or clean headshot background',
      searchIntent: 'The reader wants to remove a photo background in HD while preserving natural edges and facial detail.',
      uniqueAngle: 'Explains HD as source detail plus clean edges, separates transparent masters from finished exports, and distinguishes portrait editing from official ID rules.',
      author: { name: 'hungmingtao', bio: 'Magic-Headshot 网站维护者' },
      actionSteps: ['Save a sharp untouched source', 'Remove the old background', 'Inspect hair and facial likeness', 'Export PNG master and destination JPG'],
      qualityChecks: [
        { label: 'Edge quality', detail: 'Hair, ears and shoulders do not show halos or clipping' },
        { label: 'Likeness', detail: 'The face and skin texture remain unchanged' },
      ],
      avoid: ['Over-sharpening edges', 'Upscaling a blurry source', 'Treating a cutout as official approval'],
      internalLinks: [
        { href: '/photo-tools/remove-background', label: 'Remove photo background', reason: 'Create the transparent cutout.' },
        { href: '/photo-tools/background-color-tool', label: 'Background color editor', reason: 'Finish the portrait with a solid background.' },
        { href: '/blog/id-photo-background-color-change-requirements', label: 'ID photo background rules', reason: 'Check official document boundaries.' },
        { href: '/sample', label: 'Professional portrait examples', reason: 'Compare natural edges and backgrounds.' },
      ],
      relatedSlugs: [
        'change-remove-background-headshot',
        'id-picture-editor-white-background',
        'id-photo-background-color-change-requirements',
      ],
    },
  },
  {
    locale: 'en',
    slug: 'id-picture-editor-white-background',
    title: 'ID Picture Editor for a White Background: Safe Workflow',
    description:
      'Learn how to use an ID picture editor for a white background safely, when editing is allowed, and how to check official rules before submitting.',
    keywords: [
      'id picture editor white background',
      'ID photo white background',
      'white background ID photo',
      'passport photo editor',
      'ID photo editor online',
    ],
    category: 'ID Photo Guides',
    intro:
      'An ID picture editor can replace a messy background with white only when the receiving authority allows that edit. White is common in some photo rules, but it is not a universal ID background. Confirm the document, country and editing permission first, then process the image without changing the face.',
    content: {
      sections: [
        {
          heading: 'White background is not a universal ID rule',
          body: `Different passports, visas, licences, student cards and exam systems can require different colours and editing limits. Some ask for a plain light background; others require white or another specified color. Some prohibit software alteration entirely.

The UK Government's [passport photo guidance](https://www.gov.uk/photos-for-passports) explains digital and printed requirements separately and says the photo must not be altered by computer software. The U.S. Department of State publishes its own [passport photo requirements](https://travel.state.gov/content/travel/en/passports/how-apply/photos.html). Those sources show why one generic white-background preset cannot decide compliance for every document.`,
        },
        {
          heading: 'When can you use an ID picture editor?',
          body: `Use an editor only after checking two facts:

1. Does the current official rule allow the background to be changed?
2. Does it specify white, off-white, light grey, another color or no fixed colour?

For resumes, internal prototypes or personal profiles, white may be a clean design choice. For an official submission, follow the issuing authority. If editing is prohibited, take a new source photo against the required background instead of trying to fix the old one.`,
        },
        {
          heading: 'Prepare a source image with clean edges',
          body: `- Use soft front light rather than a ceiling lamp.
- Keep the hair separated from the wall.
- Leave space around the head and shoulders.
- Avoid heavy filters or beauty smoothing.
- Remove glasses glare if possible.
- Do not use a group photo or a photo where someone overlaps the subject.
- Start from the highest-resolution source available.

A good cutout cannot recover missing facial detail. If the original is blurry, old or distorted, capture a better source before using any editor.`,
        },
        {
          heading: 'Step-by-step: edit to a white background',
          body: `1. **Save the original.** Keep it unchanged.
2. **Read the current official specification.** Write down color, pixel or print size, format and editing rules.
3. **Remove the old background.** Inspect hair, ears, glasses and collar at 100%.
4. **Add a uniform white fill.** Do not use a gradient, shadow or textured white.
5. **Check contrast.** White shirts and light hair can merge with the background.
6. **Apply the required crop.** Do not change the facial proportions to fit it.
7. **Export the required format.** Use a supported JPG or PNG rather than assuming transparency is accepted.
8. **Review the complete rule again.** Background alone does not guarantee official acceptance.

The [background editor](/photo-tools/background-color-tool) can handle the fill, while the [free ID photo workflow](/free-id-photo-tool) can prepare common document dimensions and layouts.`,
        },
        {
          heading: 'White, off-white or light grey: follow the exact wording',
          body: `Do not replace a named requirement with a visually similar color.

| Official wording | What to check before export |
| --- | --- |
| Plain white | Does the authority define a color value or allow slight variation? |
| Plain light-coloured | Does the current page show acceptable examples? |
| Off-white or cream | Preserve the named direction instead of forcing pure white |
| Specific blue or red | Use that document's instruction; do not use a generic ID preset |
| No computer alteration | Do not remove or replace the original background |

When the official page is ambiguous, contact the receiving office and keep its answer.`,
        },
        {
          heading: 'Quality checks for an ID-style image',
          body: `- Face is recent and recognizable.
- Both eyes are visible.
- Expression and mouth follow the rule.
- Hair does not cover the eyes.
- Glasses do not hide the eyes or create glare.
- Head position and crop are correct.
- Background is one continuous color with no shadow.
- Clothing contrasts with the background.
- No other people or objects remain.
- Dimensions, format, file size and photo age match the current rule.`,
        },
        {
          heading: 'Common errors in a white-background ID editor',
          body: `- Editing when the authority prohibits alteration.
- Claiming that every passport needs pure white.
- Changing face shape or age while cleaning the edge.
- Leaving a grey halo around dark hair.
- Wearing white clothing against a white fill.
- Applying a square crop because it looks tidy even though the document requires another ratio.
- Submitting a transparent PNG where a flat JPG is required.
- Using an old photo simply because the background now looks clean.

For a more detailed comparison, read [official ID background requirements](/blog/id-photo-background-color-change-requirements) and the [background editing tutorial](/blog/how-to-change-id-photo-background).`,
        },
        {
          heading: 'Why the final background must look photographic',
          body: `A pure white fill can look harsh when the original face was lit by a warm lamp or against a shadowed wall. Adjust only the overall exposure enough to make the image plausible, without changing skin tone or facial structure. If the official rule permits only a minor color correction, stay within it. A portrait that looks pasted onto the background is more likely to be questioned than one with natural lighting and a clean, uniform field.`,
        },
        {
          heading: 'Frequently asked questions',
          body: '',
        },
        {
          heading: 'Can I make an ID photo with a white background at home?',
          level: 3,
          body: `You can take the source photo at home, but the final background and editing must meet the issuing authority's current rules. Not every document permits a replaced background.`,
        },
        {
          heading: 'Is a white background required for passports?',
          level: 3,
          body: `It depends on the country and document. Check that passport authority directly. Do not copy another country's white-background requirement.`,
        },
        {
          heading: 'Can the editor change the background and crop for me?',
          level: 3,
          body: `A supported workflow can prepare the background and dimensions, but official compliance still depends on every other rule and on the receiving system.`,
        },
        {
          heading: 'Why does white clothing disappear into the background?',
          level: 3,
          body: `There is too little contrast between the shirt and fill. Check the official rule before changing the background color or clothing.`,
        },
        {
          heading: 'Does a clean white background guarantee acceptance?',
          level: 3,
          body: `No. Photo age, size, expression, lighting, facial visibility, editing permission and other requirements can still cause rejection.`,
        },
        {
          heading: 'Confirm the document rule before using the editor',
          body: `Use white only when the receiving authority allows or requires it. Save the original, validate the current official rule and inspect the final image at the required size. For country and document boundaries, continue with [ID background colour requirements](/blog/id-photo-background-color-change-requirements). For a general profile image, review [remove background in HD](/blog/remove-background-image-hd).`,
        },
      ],
    },
    seo_enhancement: {
      category: 'ID Photo Guides',
      audience: 'people looking for an editor that produces a white-background ID or passport-style photo',
      searchIntent: 'The reader wants to create a clean white-background ID picture and needs to know when that edit is actually permitted.',
      uniqueAngle: 'Replaces generic passport-white promises with an authority-first workflow, exact wording and full photo checks.',
      author: { name: 'hungmingtao', bio: 'Magic-Headshot 网站维护者' },
      actionSteps: ['Check the exact official color wording', 'Confirm whether editing is allowed', 'Prepare a clean source photo', 'Export and verify all required dimensions and other rules'],
      qualityChecks: [
        { label: 'Background accuracy', detail: 'The page does not claim white is universal' },
        { label: 'Official boundary', detail: 'The user is directed to the issuing authority' },
      ],
      avoid: ['Promising acceptance from a background edit', 'Changing facial identity', 'Using one preset for every ID'],
      internalLinks: [
        { href: '/photo-tools/background-color-tool', label: 'Background editor', reason: 'Apply a uniform white fill.' },
        { href: '/free-id-photo-tool', label: 'Free ID photo workflow', reason: 'Prepare supported document dimensions and layouts.' },
        { href: '/blog/id-photo-background-color-change-requirements', label: 'Official ID background requirements', reason: 'Check country and document rules.' },
        { href: '/blog/how-to-change-id-photo-background', label: 'Background editing steps', reason: 'Review the wider editing workflow.' },
      ],
      relatedSlugs: [
        'how-to-change-id-photo-background',
        'id-photo-background-color-change-requirements',
        'remove-background-image-hd',
      ],
    },
  },
  {
    locale: 'en',
    slug: 'how-to-reduce-image-size-in-kb-for-profile-pictures',
    title: 'Reduce Image Size in KB for Profiles: Keep the Face Sharp',
    description:
      'Reduce image size in KB for profile pictures without ruining likeness. Learn pixel size versus file weight, JPG export steps and platform preview checks.',
    keywords: [
      'how to reduce image size in kb',
      'reduce profile picture size in kb',
      'compress headshot jpg',
      'profile picture file size',
      'resize photo for upload',
    ],
    category: 'Image File Optimization',
    intro:
      'To reduce image size in KB without losing the face, first set the pixels needed by the profile, then lower JPG quality in small steps. Pixel dimensions and file weight are different controls. Shrinking a blurry image until it meets a KB limit can still produce a poor portrait.',
    content: {
      sections: [
        {
          heading: 'Pixels, bytes and quality are three different settings',
          body: `- **Pixels:** width and height of the image.
- **Kilobytes or megabytes:** storage weight of the exported file.
- **Compression quality:** how aggressively JPG removes fine detail.

A 600×600 px portrait can be 80 KB or 600 KB depending on compression and image detail. Reducing pixels usually lowers file weight, but a platform limit in KB does not tell you which pixel size to use.

Keep the original high-resolution portrait, set the destination dimensions first and only then adjust compression.`,
        },
        {
          heading: 'Check the destination before compressing',
          body: `LinkedIn and other profile systems may crop the image and apply their own compression. The [LinkedIn profile-photo help](https://www.linkedin.com/help/linkedin/answer/a521928) is about the profile display and crop; it does not turn one generic KB limit into a universal resume rule.

For any upload:

1. Read the maximum file size if given.
2. Check minimum or recommended pixel dimensions.
3. Confirm JPG, PNG or WebP support.
4. Inspect the circular or rectangular crop.
5. Upload a test only after exporting the correct file.

MDN's [image format guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) explains why JPG is common for photographs, PNG preserves transparency and newer formats use different compression.`,
        },
        {
          heading: 'Step-by-step: reduce image size in KB',
          body: `1. **Save the original.** Work on a copy.
2. **Crop to the final proportion.** Remove unneeded background before resizing.
3. **Set the required pixels.** If no size is given, start from the platform display size rather than a huge camera file.
4. **Export JPG at high quality.** This is the master for the upload.
5. **Check the KB value.** Compare it with the platform limit.
6. **Lower JPG quality slightly.** Review eyes, teeth, hair and collar after every step.
7. **Stop at the first value under the limit.** Do not keep compressing for no reason.
8. **Preview at final size.** Check a circular crop and a small thumbnail.

Use [reduce image to KB](/photo-tools/resize-image-to-kb) for the file-weight step or [resize image](/photo-tools/resize-image) when pixels are the main problem.`,
        },
        {
          heading: 'What to inspect after compression',
          body: `- Eyes remain sharp.
- Teeth and mouth have no blocky edges.
- Hair does not merge into the background.
- Skin has natural texture rather than large blur patches.
- Collar, tie and jacket details remain coherent.
- Background gradients do not show rings or banding.
- Text inside the image remains readable.
- The file still meets pixel dimensions after compression.

Always inspect at the size people see. A face that looks acceptable in a full-screen image can become unclear at comment or directory size.`,
        },
        {
          heading: 'JPG, PNG or WebP?',
          body: `| Format | Useful when | Trade-off |
| --- | --- | --- |
| JPG | Finished photographs and profile portraits | No transparency; repeated saving adds loss |
| PNG | Transparency or lossless working files | Usually larger for photographic detail |
| WebP | A supported web page wants smaller delivery | Some older upload systems reject it |

Start with the format requested by the destination. The [sample gallery](/sample) can help compare realistic portrait quality, while the [LinkedIn workflow](/ai-headshot-linkedin) helps prepare a square source.`,
        },
        {
          heading: 'How to avoid losing likeness and facial detail',
          body: `- Do not apply beauty filters before compression.
- Do not stretch a rectangular portrait to make it square.
- Keep at least a high-resolution portrait master outside the upload folder.
- Export separate files for a CV, LinkedIn and a small forum avatar.
- Do not use aggressive sharpening to compensate for too much compression.
- Compare the compressed image with the untouched original.
- If the result looks synthetic, return to the source instead of adding more processing.`,
        },
        {
          heading: 'Keep a file-size comparison log',
          body: `When a platform gives a strict limit, save the high-quality export, then record the pixel dimensions, JPG quality and KB value after each reduction. This prevents repeated random compression. For example, keep a 700-pixel portrait, compare a high-quality export with a medium-quality version, and stop when the first clean version falls below the limit. Delete only temporary experiments, never the untouched original.`,
        },
        {
          heading: 'Common mistakes when reducing KB',
          body: `- Treating KB and pixels as the same unit.
- Making the image tiny and then enlarging it again.
- Saving the same JPG repeatedly.
- Using a 100 KB limit meant for one website on every platform.
- Choosing a transparent PNG where JPG is requested.
- Compressing before cropping and wasting data on empty background.
- Checking only the file size and not the face.
- Assuming a smaller file will be accepted faster or rank better.`,
        },
        {
          heading: 'Frequently asked questions',
          body: '',
        },
        {
          heading: 'How do I reduce a profile photo to under 100 KB?',
          level: 3,
          body: `Crop to the final ratio, set the required pixel size, export JPG and lower quality gradually until the file is under 100 KB. Check the face at final display size before uploading.`,
        },
        {
          heading: 'Does reducing pixels always make the file smaller?',
          level: 3,
          body: `It usually reduces the amount of image data, but the final KB also depends on compression, background detail and file format.`,
        },
        {
          heading: 'Should I use PNG for a LinkedIn headshot?',
          level: 3,
          body: `JPG is usually simpler for a finished photograph without transparency. PNG is useful for an editable master or when transparency is needed.`,
        },
        {
          heading: 'Can I compress an image without losing quality?',
          level: 3,
          body: `Some information is removed during lossy compression, but moderate JPG export from a high-quality master can remain visually clean at the final small size.`,
        },
        {
          heading: 'Why does the photo look blurry after compression?',
          level: 3,
          body: `Too many pixels may have been removed, JPG quality may be too low or the original source was already blurry. Return to the original and change only one setting at a time.`,
        },
        {
          heading: 'Match the file to the place it will be shown',
          body: `Crop first, set the final pixels second and reduce JPG quality last. Keep a high-resolution original and create separate exports for each platform. Use [reduce image to KB](/photo-tools/resize-image-to-kb) for upload limits, [resize image](/photo-tools/resize-image) for dimensions and the [resume photo pixel guide](/blog/resume-photo-size-in-pixels) for document calculations.`,
        },
      ],
    },
    seo_enhancement: {
      category: 'Image File Optimization',
      audience: 'people who need a headshot or resume photo under a specific KB upload limit',
      searchIntent: 'The reader wants to reduce image file size in KB without losing facial clarity and needs the correct compression order.',
      uniqueAngle: 'Separates pixel dimensions, file weight and compression quality, with a stop-at-the-limit workflow and final-size checks.',
      author: { name: 'hungmingtao', bio: 'Magic-Headshot 网站维护者' },
      actionSteps: ['Crop to final ratio', 'Set required pixels', 'Export JPG and lower quality gradually', 'Check face and crop at final display size'],
      qualityChecks: [
        { label: 'Face clarity', detail: 'Eyes, teeth and hair remain clear after compression' },
        { label: 'File fit', detail: 'The final file meets the destination KB and pixel requirements' },
      ],
      avoid: ['Compressing before cropping', 'Repeated JPG saves', 'Treating KB as pixels'],
      internalLinks: [
        { href: '/photo-tools/resize-image-to-kb', label: 'Reduce image to KB', reason: 'Adjust file weight for an upload limit.' },
        { href: '/photo-tools/resize-image', label: 'Resize image', reason: 'Set exact pixel dimensions.' },
        { href: '/ai-headshot-linkedin', label: 'LinkedIn headshot workflow', reason: 'Prepare a square profile image.' },
        { href: '/sample', label: 'Portrait quality examples', reason: 'Compare natural face detail before exporting.' },
      ],
      relatedSlugs: [
        'resume-photo-size-in-pixels',
        'what-size-of-photo-in-resume',
        'resume-photo-size-guide',
      ],
    },
  },
]
