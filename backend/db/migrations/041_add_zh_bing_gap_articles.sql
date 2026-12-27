-- Add three published Chinese articles for Bing search gaps.

BEGIN;

ALTER TABLE blog_posts DROP CONSTRAINT IF EXISTS blog_posts_locale_check;
ALTER TABLE blog_posts
  ADD CONSTRAINT blog_posts_locale_check
  CHECK (locale IN ('en', 'es', 'fr', 'de', 'ja', 'zh'));

INSERT INTO blog_posts (
  id, locale, translation_group_id, slug, status, title, description, keywords,
  category, cover_image_url, cover_image_alt, intro, content, seo_enhancement,
  localized_slugs, published_at
) VALUES
  (
    '8de08c80-8130-e771-895a-b3abe23eb6d4'::uuid, 'zh', '26952fdb-a852-4956-0100-91145d86b028'::uuid, 'artisan-professional-avatar-guide', 'published',
    '工匠职业头像怎么拍：手艺人个人资料照实用指南', '说明工匠和手艺人如何选择工作背景、服装、构图和文件尺寸，让手工工作室、电商主页与职业资料头像更可信自然。', ARRAY['工匠职业头像'], '职业头像',
    '/home-pages/Ai%20headshot-linkedin-professional.jpg', '工匠职业头像示例', '工匠职业头像的重点不是摆出传统商务精英的样子，而是让顾客在很小的头像尺寸里仍然感到你真实、可靠、擅长自己的手艺。工作场景可以使用，但工具和杂物不能抢走脸的注意力。',
    '{"sections":[{"heading":"工匠头像应该突出什么","body":"先让人看清脸，再传达职业身份。顾客在电商主页、社交媒体或预约页面看到头像时，最先判断的是这个人是否可信、是否容易沟通。工匠身份可以通过一件干净的工作围裙、少量工具或整洁的工作台表达，不需要把整个工作室都塞进画面。"},{"heading":"工作背景怎么选才不乱","body":"优先选择干净、采光稳定、能看出工作性质但杂物较少的区域。木工、陶艺、皮具和维修可以保留一种最熟悉的工具或材料作为背景线索，但工具不要从头部旁边伸出，也不要在缩略图中形成杂乱线条。如果现场太乱，靠窗的浅色墙面加一张工作台局部，比整间工作室更稳妥。"},{"heading":"服装和构图","body":"推荐深色纯色上衣、整洁衬衫或干净围裙。围裙可以保留职业感，但要避免油污、明显破损和大面积品牌标志。采用方形构图，头部占画面高度的六到七成，肩膀完整，头顶留出少量空间。人物居中但略偏一侧，能给背景中的工作线索留出位置。"},{"heading":"手机拍摄步骤","body":"白天面向窗户站立，让光从脸的前侧照过来。用后置摄像头，把手机固定在眼睛高度，在约一点五米外拍摄。先关闭人像美颜或把强度降到最低，拍三到五张不同表情。检查眼睛、鼻子边缘和肩膀是否清楚，再决定是否保留工作室背景。"},{"heading":"不同平台怎么导出","body":"预约页面、微信和社交平台头像先导出正方形版本，建议长边至少 800 像素；网站介绍页可以保留更多背景，用 4:5 或 16:10 的竖横版。电商店铺和作品集页面不要使用同一张超大构图，否则头像显示时脸会变得很小。导出 JPG 或 WebP 后，缩到手机小图标检查一次。"},{"heading":"常见问题","body":"问：工匠头像一定要在工作现场拍吗？不一定，干净工作台或与职业相符的深色背景也有效。问：可以拿作品挡在脸旁吗？不建议，作品可以出现在背景边缘，但不要遮住五官。问：围裙是否比西装更合适？对明确以手工艺身份获客的人，干净围裙通常更真实。"}]}'::jsonb, '{"category":"职业头像","audience":"木工、陶艺、皮具、维修、手作电商等需要展示职业身份的工匠和手艺人","searchIntent":"读者想生成一张看起来真实、能体现手艺身份，同时适合工作室主页和职业资料的工匠职业头像","uniqueAngle":"把工作场景、工具和面部可信度放在同一套构图规则里，避免背景抢戏","actionSteps":["选择干净且有职业线索的工作背景","穿深色纯色上衣或整洁围裙","用方形构图保留头部和肩膀","缩到小尺寸检查脸和工具的层次"],"qualityChecks":[{"label":"面部清晰","detail":"眼睛和五官在小头像尺寸下仍然清楚"},{"label":"职业线索","detail":"背景或服装能看出手艺身份但不过度杂乱"}],"avoid":["背景堆满工具","围裙有明显污渍或大品牌标志","使用过强美颜改变五官"],"internalLinks":[{"href":"/zh/ai-headshot-professional-photo","label":"职业形象照","reason":"生成适合个人品牌和工作资料的职业头像"},{"href":"/zh/sample","label":"效果示例","reason":"比较不同职业背景和正式程度"}],"relatedSlugs":["post-resignation-professional-avatar","id-photo-avatar-guide"]}'::jsonb, '{"zh":"artisan-professional-avatar-guide"}'::jsonb,
    NOW()
  ),
  (
    'c4fc2a6d-adac-b7e2-6a60-00ea6212ae62'::uuid, 'zh', '6e41daef-defd-414f-56e7-294b13e25b58'::uuid, 'post-resignation-professional-avatar', 'published',
    '离职后职业头像怎么设置：LinkedIn与个人品牌更新指南', '解释离职后如何用AI离职头像更新LinkedIn、简历和个人资料页，并避免前公司标志、旧背景和过度包装带来的可信度问题。', ARRAY['AI离职头像'], 'LinkedIn头像',
    '/home-pages/headshot-linkedin-professional1.jpeg', 'LinkedIn职业头像示例', '离职后最需要更新的不是简介里的第一句话，而是别人先看到的头像和背景。旧头像如果带着前公司工牌、前台背景或明显团队风格，会让新联系人误以为你仍在原公司。AI离职头像的目标是保留本人辨识度，同时把视觉身份切换到个人职业品牌。',
    '{"sections":[{"heading":"离职后为什么应该更新头像","body":"招聘方和客户通常会同时查看 LinkedIn、简历、个人网站与社交资料。头像仍使用前公司工牌或办公室标志，会造成身份信息过期；完全不换照片又可能让新个人品牌没有视觉锚点。更新头像不需要夸张转型，只要去掉前公司专属元素，换成中性且符合下一阶段方向的专业形象。"},{"heading":"哪些元素必须去掉","body":"先检查工牌、挂绳、背景墙上的公司标志、团队统一色块和旧职位称谓。背景如果不可避免出现办公环境，要确保没有可识别的公司文字。LinkedIn 简介和经历中的前公司信息可以保留，这是职业履历的一部分；头像则应该表达当前个人身份，而不是继续为过去雇主做视觉背书。"},{"heading":"不同平台的头像风格","body":"LinkedIn 适合自然、清晰、可识别度高的方形头像；简历更强调克制和干净背景；个人网站或咨询业务可以允许稍多一点表情和个性。自由职业者、顾问或正在转行的人，可以保留一件熟悉的行业服装，但不要把“转型”表达成完全陌生的造型。"},{"heading":"用AI生成离职头像的步骤","body":"先准备三张近期、光线均匀、没有明显滤镜的自拍，再选择西装、商务休闲或简约针织等接近目标行业的风格。生成后比较眼睛、脸型、年龄感和本人视频画面，保留最像本人的版本。导出正方形用于 LinkedIn 和社交头像，再保存一张竖版用于个人网站或介绍页。"},{"heading":"隐私与可信度检查","body":"上传前确认原始自拍没有身份证、门牌、电脑屏幕或工牌信息。生成结果不要使用前公司标志，不要虚构奖项或更改职业年资。头像的作用是让新联系人更容易认出你，而不是让照片看起来像另一个人。把结果放进 LinkedIn 小圆形裁切再检查一次。"},{"heading":"常见问题","body":"问：离职后一定要删掉前公司经历吗？不需要，经历可以保留，只需更新头像中的前公司视觉元素。问：可以用AI头像找工作吗？可以，前提是照片像本人、风格符合行业且不夸大身份。问：多久更新一次头像比较合适？职位方向、外形或品牌定位发生明显变化时就应该重新检查。"}]}'::jsonb, '{"category":"LinkedIn头像","audience":"离职、转行、开始自由职业或准备重新求职的职场人","searchIntent":"读者想用AI离职头像更新LinkedIn和个人资料，同时避免前公司视觉信息和失真问题","uniqueAngle":"把离职后的视觉身份切换拆成背景、服装、平台和隐私四类检查","actionSteps":["删除带前公司标志的旧头像","准备三张近期清晰自拍","选择接近目标行业的AI职业风格","在圆形和方形裁切中检查本人相似度"],"qualityChecks":[{"label":"身份准确","detail":"照片能立即被同事和朋友认出是本人"},{"label":"前公司元素","detail":"头像和背景不出现旧工牌、标志或团队色"}],"avoid":["继续使用带前公司标志的工牌照","过度改变年龄和脸型","上传带有隐私信息的原始照片"],"internalLinks":[{"href":"/zh/ai-headshot-linkedin","label":"LinkedIn职业头像","reason":"生成适合LinkedIn个人资料的职业头像"},{"href":"/zh/sample","label":"前后效果示例","reason":"查看不同风格对本人辨识度的影响"}],"relatedSlugs":["artisan-professional-avatar-guide","id-photo-avatar-guide"]}'::jsonb, '{"zh":"post-resignation-professional-avatar"}'::jsonb,
    NOW()
  ),
  (
    'e7ca0443-1631-ec2e-7e4e-d33608c06148'::uuid, 'zh', 'd8f45a3f-49fe-7655-0e55-86d7b9facec5'::uuid, 'id-photo-avatar-guide', 'published',
    '证件照头像怎么拍：简历、工牌和职业资料使用指南', '说明证件照头像在简历、工牌、企业通讯录和职业资料中的尺寸、背景与构图差异，并给出手机拍摄和导出方法。', ARRAY['证件照头像'], '证件照',
    '/home-pages/headshot-linkedin-professional2.jpeg', '证件照头像示例', '证件照头像介于正式证件照和普通职业头像之间：既要看清本人，又不需要像护照材料那样严格。用于简历、工牌、企业通讯录和职业资料时，先确认提交平台的规定，再选择背景、构图和文件大小。',
    '{"sections":[{"heading":"证件照和职业头像有什么区别","body":"证件照强调尺寸、背景和面部比例的规范性，职业头像强调职业气质、服装和背景氛围。证件照头像通常用于内部资料、简历和招聘平台，可以保留轻微的职业风格，但不能改变五官比例，也不能使用夸张滤镜或明显虚构的场景。"},{"heading":"常见用途和推荐尺寸","body":"| 用途 | 常见尺寸 | 使用重点 |\n| --- | --- | --- |\n| 电子简历 | 400×400 或 600×600 像素 | 小尺寸下五官清楚 |\n| 企业通讯录 | 400×400 像素左右 | 方形裁切保持一致 |\n| 员工工牌 | 25×35 毫米或平台指定尺寸 | 背景简洁、边缘完整 |\n| 纸质简历 | 一寸或二寸 | 先确认打印比例 |"},{"heading":"背景颜色怎么选","body":"白色最通用，适合简历、工牌和大多数企业通讯录；浅灰更现代，适合设计、互联网和创意行业；蓝色适合要求更正式的资料，但不要穿深蓝衣服直接贴在蓝底上；红色只在明确要求时使用。无论选择哪种颜色，肩膀和头发边缘都要与背景保持清晰对比。"},{"heading":"手机拍摄和构图","body":"站在干净的墙面前，白天面向窗户，用后置摄像头从眼睛高度拍摄。头部占画面高度的六到七成，双肩完整，表情自然，头发不要遮住眉毛和眼睛。关闭重度美颜和夸张滤镜，避免仰拍、俯拍和近距离广角造成的脸型变化。"},{"heading":"导出前检查文件","body":"电子版优先使用 JPG 或平台要求的格式，长边控制在 400 到 1000 像素之间，文件大小通常控制在 50 到 500 KB。纸质版本要确认打印分辨率不低于 300 dpi。导出后分别放到简历版式、手机通讯录和工牌模板里预览，确保脸没有被圆形或矩形边框切掉。"},{"heading":"常见问题","body":"问：证件照头像可以穿商务休闲装吗？简历和企业内部资料可以，正式证件以公告要求为准。问：可以后期换背景吗？可以，但要注意发丝边缘自然且不能改变五官。问：AI生成的图片能当证件照头像吗？用于简历和内部资料通常可行，官方证件必须遵守对应机构的规则。"}]}'::jsonb, '{"category":"证件照","audience":"准备简历、工牌、企业通讯录和招聘平台头像的求职者与员工","searchIntent":"读者想制作一张兼顾证件照清晰度和职业头像观感的方形照片","uniqueAngle":"把用途、尺寸、背景和导出参数放在同一张可执行清单中","actionSteps":["先确认平台要求的尺寸、背景和文件大小","用后置摄像头在均匀光线下拍正面照","选择白底、浅灰或符合要求的蓝底","在真实模板中预览裁切和清晰度"],"qualityChecks":[{"label":"尺寸准确","detail":"像素和文件大小符合提交平台要求"},{"label":"面部自然","detail":"没有改变五官、脸型或年龄感"}],"avoid":["使用重度美颜滤镜","背景与衣服颜色融在一起","用拉伸方式适配非原比例尺寸"],"internalLinks":[{"href":"/zh/free-id-photo-tool","label":"证件照工具","reason":"裁剪、更换背景并导出常见证件尺寸"},{"href":"/zh/photo-tools","label":"图片工具","reason":"压缩文件、调整尺寸或制作打印排版"}],"relatedSlugs":["artisan-professional-avatar-guide","post-resignation-professional-avatar"]}'::jsonb, '{"zh":"id-photo-avatar-guide"}'::jsonb,
    NOW()
  )
ON CONFLICT (locale, slug) DO UPDATE SET
  status = EXCLUDED.status,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  keywords = EXCLUDED.keywords,
  category = EXCLUDED.category,
  cover_image_url = EXCLUDED.cover_image_url,
  cover_image_alt = EXCLUDED.cover_image_alt,
  intro = EXCLUDED.intro,
  content = EXCLUDED.content,
  seo_enhancement = EXCLUDED.seo_enhancement,
  localized_slugs = EXCLUDED.localized_slugs,
  published_at = COALESCE(blog_posts.published_at, EXCLUDED.published_at),
  updated_at = NOW();

COMMIT;
