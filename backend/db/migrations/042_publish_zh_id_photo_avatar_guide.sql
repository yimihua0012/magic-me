-- Publish the reviewed Chinese ID-photo avatar guide.
-- This migration is idempotent and can run after 041 without being overwritten.

BEGIN;

ALTER TABLE blog_posts DROP CONSTRAINT IF EXISTS blog_posts_locale_check;
ALTER TABLE blog_posts
  ADD CONSTRAINT blog_posts_locale_check
  CHECK (locale IN ('en', 'es', 'fr', 'de', 'ja', 'zh'));

INSERT INTO blog_posts (
  id, locale, translation_group_id, slug, status, title, description, keywords,
  category, cover_image_url, cover_image_alt, intro, content, seo_enhancement,
  localized_slugs, published_at
) VALUES (
  'e7ca0443-1631-ec2e-7e4e-d33608c06148'::uuid,
  'zh',
  'd8f45a3f-49fe-7655-0e55-86d7b9facec5'::uuid,
  'id-photo-avatar-guide',
  'published',
  '证件照头像怎么拍：简历、工牌与职业资料指南',
  '了解证件照头像在简历、工牌、企业通讯录和职业资料里的尺寸、背景、构图与文件大小，附手机拍摄步骤、导出方法和 AI 使用边界。',
  ARRAY['证件照头像', '简历照片', '工牌头像', '一寸照片', '二寸照片', '白底证件照'],
  '证件照',
  '/home-pages/Ai%20headshot-linkedin-professional.jpg',
  '用于简历和职业资料的横版职业头像示例',
  '证件照头像是正面、五官清楚、背景简洁的本人头像，用于简历、工牌、通讯录和职业资料。制作时先服从接收方规格，再决定背景、构图和文件大小。',
  jsonb_build_object(
    'sections',
    jsonb_build_array(
      jsonb_build_object(
        'heading', $h$先确认：这张照片到底由谁定规则？$h$,
        'body', $b$它介于正式证件照与普通职业头像之间。正式护照、签证、考试和政务申请必须遵守签发机构规则；简历、企业内部系统和个人资料页则通常允许更自然的服装与背景。本文把常见用途、尺寸、背景、拍摄、导出和 AI 使用边界放在同一套流程里。

制作前先确认四项要求：**尺寸、背景、文件格式和文件大小**。只要接收方提供了其中一项，就按它的要求处理；完全没说明时，再使用通用建议。

英国政府的[护照照片要求](https://www.gov.uk/photos-for-passports)和美国国务院的[护照照片要求](https://travel.state.gov/content/travel/en/passports/how-apply/photos.html)都按具体证件和提交渠道说明规则。它们能帮助理解官方标准为什么严格，但不能互相替代，也不能代替你所在机构的当前规定。

**规则优先级：签发机构或报名系统 > 企业内部规定 > 本文的非官方通用建议。**$b$
      ),
      jsonb_build_object(
        'heading', $h$证件照头像有哪些类型？$h$,
        'body', $b$不同类型的共同点是“正面、清楚、能认出本人”，差别在于真实性、比例和背景是否被强制约束。

| 类型 | 主要用途 | 判断重点 | 能否直接用于官方证件 |
| --- | --- | --- | --- |
| 正式证件照 | 护照、签证、考试、政务申请 | 拍摄时间、真实性、五官比例、背景和尺寸均有明确规则 | 只有签发机构认可时才可用 |
| 企业内部证件照头像 | 工牌、通讯录、内部系统 | 同事样式统一，小尺寸下能认出本人 | 不能替代护照等官方照片 |
| 简历与招聘资料照片 | 简历、求职申请、招聘平台 | 正面自然、背景克制、符合行业习惯 | 不能替代护照等官方照片 |
| 职业资料头像 | LinkedIn、个人网站、作品集 | 本人辨识度、职业气质和裁切适配 | 不能替代护照等官方照片 |

“看起来像证件照”不等于“符合证件照标准”。白底再干净，只要尺寸、时间、五官比例或真实性不符合要求，仍可能被官方系统拒绝。$b$
      ),
      jsonb_build_object(
        'heading', $h$不同用途应该用多大尺寸？$h$,
        'body', $b$**尺寸由最终显示位置决定：简历看版式，通讯录看方形裁切，工牌看实物模板，官方证件看签发机构。**

以下是没有任何明确要求时的通用建议，不是官方规格表：

| 用途 | 常见比例或参考 | 没有明确规定时的交付建议 | 需要避免 |
| --- | --- | --- | --- |
| 电子简历 | 3:4 竖版或随模板 | 头肩完整，导出足够清晰的 JPG 或 PNG | 把横图硬压成竖图 |
| 企业通讯录 | 1:1 方形 | 先按方形裁切，再导出至少 600×600 像素 | 只交无法裁切的半身大图 |
| 员工工牌 | 通常由工牌系统给出毫米或像素 | 同时取得打印尺寸与模板，确认头肩位置 | 只看手机大图，不看工牌模板 |
| 招聘平台和个人资料 | 多为 1:1 | 脸居中、双肩完整，圆形裁切不切掉下巴 | 裁切后只剩半个肩膀 |
| 纸质照片 | 常见称呼有一寸、二寸 | 向接收方确认毫米尺寸、数量和 DPI | 把民间叫法当成统一规格 |
| 官方证件 | 由签发机构逐项规定 | 只使用该机构当前页面或系统里的要求 | 套用别国、别考试或旧规格 |

有毫米尺寸时，可以按 `像素 = 毫米 ÷ 25.4 × DPI` 换算。比如一寸按 25×35 毫米计算，在 300 DPI 下约为 295×413 像素；二寸按 35×49 毫米计算，约为 413×579 像素。300 DPI 是常见打印目标，**不是所有机构的统一标准**。提高 DPI 数值也不会凭空增加照片细节。

平台没有给出尺寸时，不要反复猜像素。准备一张清晰、无拉伸的原图，再保存 1:1 和 3:4 两个版本，比交一张额头或下巴被裁掉的图更稳妥。可以用[免费证件照制作工具](/zh/free-id-photo-tool)裁切和导出，但打印前必须在真实模板中预览。$b$
      ),
      jsonb_build_object(
        'heading', $h$白色、蓝色还是浅灰背景？$h$,
        'body', $b$**没有品牌规范时，白底或浅灰底最省事；只有接收方指定时才使用蓝底或红底。**

| 背景 | 更适合的非官方场景 | 优点 | 需要注意 |
| --- | --- | --- | --- |
| 白色 | 简历、工牌、通讯录、招聘资料 | 通用、干净，方便排版 | 白衬衫容易与背景融在一起 |
| 浅灰 | 互联网、设计、咨询、个人网站 | 比纯白柔和，有轻微空间感 | 过深的灰色会像背景未处理 |
| 蓝色 | 明确偏好蓝色的组织或系统 | 正式、识别度高 | 深蓝衣服可能失去肩线 |
| 红色 | 接收方明确要求时 | 识别作用强 | 不适合作为通用默认色 |
| 实景背景 | 个人品牌、作品集、职业资料 | 能补充工作环境 | 不能替代官方背景，也不能有干扰五官的文字 |

换底色不只是填充色块。头发、耳缘和衣服边缘要保留自然过渡，不能为了“干净”把发丝切平，也不能顺带改变脸型、眼睛或皮肤纹理。正式证件的背景只服从官方规则。$b$
      ),
      jsonb_build_object(
        'heading', $h$手机拍摄与构图：七步得到可用原图$h$,
        'body', $b$1. **先记下规则。** 确认尺寸、背景、格式和截止时间，避免拍完才发现比例不对。
2. **选择稳定光线。** 白天面向窗户，让光落在脸的前侧。避开一侧强光、顶灯阴影和逆光。
3. **站在干净背景前。** 人与墙留出距离，减少明显投影。头发与背景不能融成一色。
4. **用后置摄像头。** 手机固定在眼睛高度，请别人拍摄；独自拍摄时用支架和定时器。关闭重度美颜、夸张滤镜和明显广角畸变。
5. **保持自然正面。** 头部直立、双眼平视、双肩基本平齐。不要过度仰头、收下巴或耸肩。
6. **为裁切留空间。** 头顶、下巴和双肩都不要贴边。先拍得稍宽，再按模板裁切。
7. **检查原图再导出。** 放大看眼睛、鼻翼、耳缘和发丝，缩小到手机缩略图检查识别度。

目标不是“脸越大越好”。简历、方形头像和圆形裁切会使用不同边界，原图要保留自然肩线和少量头顶空间。不要通过横向或纵向拉伸填满模板，正确做法是按原比例裁切。$b$
      ),
      jsonb_build_object(
        'heading', $h$文件大小、格式与导出顺序$h$,
        'body', $b$**格式和大小以接收方为准；没有要求时，真实照片内容通常优先用 JPG，透明背景或继续编辑再用 PNG。**

WebP 适合网页，但部分旧申报系统不接受，不应默认使用。如果平台没给大小上限，可以先把最终文件控制在约 100–500 KB 并检查清晰度。这只是便于传输的起点，不是官方通用范围。

文件太大时按以下顺序处理：

1. **确认像素尺寸。** 不要只压缩一张宽 4000 像素、实际只需 600 像素的大图。
2. **保持比例裁切。** 先裁切，再缩放；不要拉伸脸型和肩宽。
3. **降低 JPG 质量。** 每次降低一档，都回到真实模板检查五官边缘。
4. **最后换格式。** 只有接收方接受 WebP 时才转换；不清楚时保留 JPG 和 PNG。
5. **在真实位置预览。** 放进简历版式、工牌模板、圆形头像和手机缩略图。

需要缩放或压缩时，可以使用[图片处理工具](/zh/photo-tools)。屏幕版本优先检查实际像素、裁切和大小；打印版本还要核对毫米尺寸与 DPI。$b$
      ),
      jsonb_build_object(
        'heading', $h$AI 证件照头像可以用吗？$h$,
        'body', $b$**AI 证件照头像只适合接收方允许的非官方场景，不能默认用于护照、签证、考试或政务申请。**

用于简历、招聘资料页或个人网站时，先确认平台条款，再检查结果是否仍然是本人。发布前至少检查：

- 脸型、眼距、鼻型、年龄感和肤色是否与近期照片明显不同。
- 是否凭空生成徽章、制服、公司标志或其他身份信息。
- 牙齿、耳朵、发际线、眼镜和衣领是否有明显变形。
- 上传的自拍是否露出身份证、工牌、门牌或电脑屏幕。
- 接收方是否要求“未经生成或修改的近期照片”；有这种要求时不要使用 AI 版本。

简历场景可参考[简历职业形象照](/zh/ai-headshot-resume)，方形资料头像可查看 [LinkedIn 职业头像](/zh/ai-headshot-linkedin)。正式证件始终以签发机构说明为准。$b$
      ),
      jsonb_build_object(
        'heading', $h$最常见的错误$h$,
        'body', $b$- **脸太小。** 大图里很完整，到通讯录里只剩一个很小的头。
- **头太大。** 额头、发顶或下巴被裁掉，圆形头像尤其明显。
- **拉伸图片。** 为填满模板改变脸型和肩宽。
- **背景与衣服同色。** 白衣白底、深蓝衣服蓝底都会丢掉肩线。
- **过度磨皮。** 皮肤纹理和五官被改变，本人辨识度下降。
- **只看原图。** 没有放进简历、工牌、圆形头像和缩略图检查。
- **错用民间规格。** 一寸、二寸在不同机构可能有不同毫米值。

提交前检查八项：

- 尺寸、比例、背景、格式和大小符合要求。
- 双眼、鼻、嘴、下巴和双肩完整。
- 头部端正，没有明显俯拍、仰拍或广角变形。
- 背景颜色单一，头发和肩膀边缘自然。
- 图片没有被横向或纵向拉伸。
- 五官没有被重度美颜、滤镜或 AI 重绘改变。
- 在最终尺寸、圆形裁切和手机缩略图里都清楚。
- 文件名、提交版本和截止时间都已确认。$b$
      ),
      jsonb_build_object(
        'heading', $h$常见问题$h$,
        'body', ''
      ),
      jsonb_build_object(
        'heading', $h$自拍可以直接做证件照头像吗？$h$,
        'body', $b$非官方场景可以使用自拍，但要避免近距离广角、手臂高低不一和镜像翻转。正式证件应遵守官方对拍摄方式的要求。$b$,
        'level', 3
      ),
      jsonb_build_object(
        'heading', $h$可以自己给证件照换底色吗？$h$,
        'body', $b$非官方头像可以，前提是发丝、耳缘和肩线自然，五官没有被改变。官方证件是否允许后期处理，以签发机构规则为准。$b$,
        'level', 3
      ),
      jsonb_build_object(
        'heading', $h$证件照头像用白底还是蓝底？$h$,
        'body', $b$没有明确要求时，白底或浅灰底更适合简历、工牌和通讯录。蓝底或红底只在接收方指定时使用。$b$,
        'level', 3
      ),
      jsonb_build_object(
        'heading', $h$AI 生成的图片能当官方证件照吗？$h$,
        'body', $b$不要默认可以。护照、签证、考试和政务照片通常要求近期真实照片，应由具体签发机构确认是否允许生成或修改。$b$,
        'level', 3
      ),
      jsonb_build_object(
        'heading', $h$简历和 LinkedIn 必须用同一张吗？$h$,
        'body', $b$不必。简历通常使用 3:4 竖版或按版式裁切，LinkedIn 通常使用 1:1 方形；可以来自同一组拍摄，但要分别检查。$b$,
        'level', 3
      ),
      jsonb_build_object(
        'heading', $h$文件越小越好吗？$h$,
        'body', $b$不是。先满足像素和格式要求，再逐级压缩并检查清晰度；平台没有上限时，也没有“越小越合格”的统一规则。$b$,
        'level', 3
      ),
      jsonb_build_object(
        'heading', $h$下一步：先选对版本，再决定要不要生成$h$,
        'body', $b$先确认提交规则，再决定尺寸和背景；用自然光拍好原图；最后在真实模板和缩略图中检查。白底或浅灰底适合多数非官方资料，一寸、二寸等称呼必须回到具体毫米要求。AI 可以完善简历和个人资料头像，但不能替代官方证件的真实性规则。

只是尺寸、换底色或压缩问题，可以先用[免费证件照工具](/zh/free-id-photo-tool)。需要更自然的职业气质时，可以查看[前后效果示例](/zh/sample)，再决定是否制作[简历职业形象照](/zh/ai-headshot-resume)或 [LinkedIn 头像](/zh/ai-headshot-linkedin)。$b$
      )
    )
  ),
  jsonb_build_object(
    'category', '证件照',
    'audience', '准备简历、工牌、企业通讯录、招聘平台头像或个人职业资料的读者',
    'searchIntent', '读者想知道证件照头像的尺寸、背景、构图、导出方法和 AI 使用边界，并希望直接照做。',
    'uniqueAngle', '按照“接收方规则优先”的顺序，把正式证件、企业内部头像和职业资料照片分开，并用公式解释毫米、DPI 与像素的关系。',
    'author', jsonb_build_object(
      'name', 'hungmingtao',
      'bio', 'Magic-Headshot 网站维护者'
    ),
    'actionSteps', jsonb_build_array(
      '先确认尺寸、背景、文件格式和大小',
      '按用途裁切并保留自然头肩比例',
      '使用自然光与后置摄像头取得清晰原图',
      '压缩后放入实际模板和缩略图检查'
    ),
    'qualityChecks', jsonb_build_array(
      jsonb_build_object('label', '规则匹配', 'detail', '尺寸、背景、格式和文件大小符合接收方要求'),
      jsonb_build_object('label', '本人辨识度', 'detail', '五官比例没有被拉伸、重度美颜或 AI 重绘改变')
    ),
    'avoid', jsonb_build_array(
      '把非官方通用建议当成官方证件标准',
      '拉伸照片填满模板',
      '只看大图，不检查圆形头像和缩略图'
    ),
    'internalLinks', jsonb_build_array(
      jsonb_build_object('href', '/zh/free-id-photo-tool', 'label', '免费证件照制作工具', 'reason', '按用途裁切和导出证件照头像'),
      jsonb_build_object('href', '/zh/photo-tools', 'label', '图片处理工具', 'reason', '缩放、压缩与准备打印文件'),
      jsonb_build_object('href', '/zh/ai-headshot-resume', 'label', '简历职业形象照', 'reason', '制作适合简历版式的职业头像'),
      jsonb_build_object('href', '/zh/ai-headshot-linkedin', 'label', 'LinkedIn 职业头像', 'reason', '制作适合方形和圆形裁切的资料头像'),
      jsonb_build_object('href', '/zh/sample', 'label', '前后效果示例', 'reason', '在生成前比较自然度与裁切效果')
    ),
    'relatedSlugs', jsonb_build_array(
      'artisan-professional-avatar-guide',
      'post-resignation-professional-avatar'
    )
  ),
  '{"zh":"id-photo-avatar-guide"}'::jsonb,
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
