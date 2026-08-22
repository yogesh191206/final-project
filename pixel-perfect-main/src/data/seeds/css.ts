import type { CourseSeed } from '@/data/lessonTypes';

export const cssSeed: CourseSeed = {
  courseId: 'css',
  lessons: [
    {
      number: 1,
      title: 'CSS அறிமுகம்',
      titleEn: 'Introduction to CSS',
      introduction:
        'CSS (Cascading Style Sheets) என்பது வலைப்பக்கங்களின் தோற்றத்தை (style) வடிவமைக்க பயன்படும் மொழி. HTML அமைப்பை (structure) வரையறுக்கும் போது, CSS நிறம், அளவு, இடைவெளி போன்ற தோற்றத்தை கட்டுப்படுத்துகிறது. இது வலைத்தளங்களை அழகாகவும் பயனர் நட்பாகவும் மாற்றுகிறது.',
      objectives: [
        'CSS என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'CSS-ஐ HTML உடன் இணைக்கும் மூன்று முறைகளை கற்க',
        'selectors, properties, values பற்றி அறிந்துகொள்ள',
        'அடிப்படை CSS syntax-ஐ பயன்படுத்த',
      ],
      notes:
        'CSS என்பது Cascading Style Sheets-ன் சுருக்கம். இது HTML element-களின் தோற்றத்தை கட்டுப்படுத்தும் style sheet language ஆகும். CSS rule-கள் selector மற்றும் declaration block-ஆக அமைகின்றன. Selector எந்த element-ஐ வடிவமைக்க வேண்டும் என குறிக்கிறது; declaration block-ல் property: value ஜோடிகள் இருக்கும். CSS-ஐ HTML உடன் இணைக்க மூன்று வழிகள் உள்ளன: inline (style attribute), internal (`<style>` tag), external (`.css` கோப்பு). External CSS மறுபயன்பாட்டிற்கு சிறந்தது.',
      explanation: [
        'முதலில் ஒரு `.css` கோப்பை உருவாக்கி அதில் CSS rules எழுதவும்.',
        'HTML-ல் `<link rel="stylesheet" href="style.css">` மூலம் external CSS-ஐ இணைக்கவும்.',
        'Selector எழுதி, பிறகு curly braces `{ }` க்குள் property: value என எழுதவும்.',
        'ஒவ்வொரு declaration-ம் semicolon `;` கொண்டு முடிக்கவும்.',
        'உலாவியில் திறந்து மாற்றங்களை சரிபார்க்கவும்.',
      ],
      examples: [
        {
          title: 'வலைப்பக்க வண்ணம்',
          content: 'வலைப்பக்கத்தின் பின்னணி நிறத்தை `body { background-color: #f0f0f0; }` மூலம் மாற்றலாம்.',
        },
        {
          title: 'உரை நிறம்',
          content: 'தலைப்பின் நிறத்தை `h1 { color: navy; }` என மாற்றி அழகாக்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `/* style.css */
body {
  background-color: #f4f4f4;
  font-family: Arial, sans-serif;
}
h1 {
  color: navy;
  text-align: center;
}`,
          output: 'பக்கத்தின் பின்னணி வெளிர் சாம்பல் நிறம்; h1 தலைப்பு navy நிறத்தில் மையப்படுத்தப்பட்டு காட்டப்படும்.',
        },
        {
          language: 'html',
          code: `<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="style.css">
  <title>CSS சோதனை</title>
</head>
<body>
  <h1>வணக்கம் CSS!</h1>
</body>
</html>`,
          output: 'வணக்கம் CSS! (navy நிறத்தில், மையப்படுத்தப்பட்டு, வெளிர் பின்னணியில் காட்டப்படும்)',
        },
      ],
      practice: [
        'ஒரு external CSS கோப்பை உருவாக்கி HTML பக்கத்துடன் இணைக்கவும்.',
        'body, h1, p ஆகியவற்றிற்கு வெவ்வேறு நிறங்கள் அமைக்கவும்.',
        'inline, internal, external மூன்று முறைகளையும் சோதனை செய்யவும்.',
      ],
      assignment: 'ஒரு HTML பக்கத்தை உருவாக்கி, external CSS மூலம் பின்னணி நிறம், உரை நிறம், எழுத்துரு ஆகியவற்றை வடிவமைக்கவும்.',
      interviewQuestions: [
        'CSS என்றால் என்ன?',
        'CSS-ஐ HTML உடன் இணைக்கும் முறைகள் யாவை?',
        'Inline மற்றும் external CSS வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'CSS ஒரு programming language ஆ?', a: 'இல்லை, CSS ஒரு style sheet language. இது தோற்றத்தை வடிவமைக்கிறது, தர்க்கத்தை (logic) அல்ல.' },
        { q: 'எத்தனை முறை CSS-ஐ இணைக்கலாம்?', a: 'மூன்று முறை: inline (style attribute), internal (`<style>` tag), external (`.css` கோப்பு). External CSS சிறந்த முறை.' },
      ],
      summary:
        'CSS என்பது வலைப்பக்கங்களின் தோற்றத்தை வடிவமைக்கும் மொழி. இது selector மற்றும் declaration block-ஆக அமைகிறது. External CSS மறுபயன்பாட்டிற்கு சிறந்தது.',
      keyPoints: [
        'CSS = Cascading Style Sheets',
        'CSS rule = selector + { property: value; }',
        'மூன்று இணைப்பு முறைகள்: inline, internal, external',
        'External CSS = `.css` கோப்பு (சிறந்த முறை)',
        'ஒவ்வொரு declaration-ம் `;` கொண்டு முடிய வேண்டும்',
      ],
    },
    {
      number: 2,
      title: 'Selectors',
      titleEn: 'Selectors',
      introduction:
        'CSS selectors எந்த HTML element-களை வடிவமைக்க வேண்டும் என தேர்ந்தெடுக்க உதவுகின்றன. Element, class, id, மற்றும் combinator selectors மூலம் துல்லியமாக styling செய்யலாம்.',
      objectives: [
        'element, class, id selectors பயன்படுத்த',
        'grouping மற்றும் descendant selectors கற்க',
        'pseudo-class selectors அறிந்துகொள்ள',
        'selector specificity-ஐ புரிந்துகொள்ள',
      ],
      notes:
        'CSS selectors HTML element-களை தேர்ந்தெடுக்கும் முறைகள். Element selector tag பெயரால் தேர்வு செய்யும் (உதாரணம்: `p`). Class selector `.` கொண்டு தொடங்கும் (உதாரணம்: `.btn`) — ஒரே class பல element-களில் இருக்கலாம். ID selector `#` கொண்டு தொடங்கும் (உதாரணம்: `#header`) — ஒரு பக்கத்தில் ஒரே ஒரு id மட்டும். Descendant selector space மூலம் குழந்தை element-ஐ தேர்வு செய்யும் (உதாரணம்: `div p`). Specificity என்பது எந்த rule முன்னுரிமை பெறும் என தீர்மானிக்கும் — id > class > element வரிசையில்.',
      explanation: [
        'Element selector: `p { color: blue; }` — அனைத்து `<p>` element-களையும் தேர்வு செய்யும்.',
        'Class selector: `.highlight { background: yellow; }` — `class="highlight"` உள்ள element-களை தேர்வு செய்யும்.',
        'ID selector: `#title { font-size: 24px; }` — `id="title"` உள்ள ஒரே element-ஐ தேர்வு செய்யும்.',
        'Grouping selector: `h1, h2, h3 { color: red; }` — பல selector-களுக்கு ஒரே style.',
        'Descendant selector: `div p { color: green; }` — `div`-க்குள் உள்ள `p`-ஐ தேர்வு செய்யும்.',
      ],
      examples: [
        { title: 'பொத்தான் வடிவமைப்பு', content: 'அனைத்து பொத்தான்களுக்கும் `.btn` class தந்து ஒரே style அளிக்கலாம்.' },
        { title: 'முகப்பு தலைப்பு', content: 'முகப்பு தலைப்புக்கு `#main-title` id தந்து தனித்துவமாக வடிவமைக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `/* Element selector */
p { color: #333; }

/* Class selector */
.btn {
  background: blue;
  color: white;
  padding: 10px;
}

/* ID selector */
#main-title { font-size: 28px; }

/* Grouping selector */
h1, h2, h3 { font-family: Georgia; }

/* Descendant selector */
div p { line-height: 1.6; }`,
          output: 'p உரை அடர் சாம்பல் நிறம்; .btn பொத்தான்கள் நீல பின்னணி வெள்ளை உரை; #main-title 28px; h1-h3 Georgia எழுத்துரு; div-க்குள் p 1.6 line-height.',
        },
      ],
      practice: [
        'element, class, id selectors மூன்றையும் பயன்படுத்தி பார்க்கவும்.',
        'grouping selector மூலம் பல heading-களுக்கு ஒரே style அளிக்கவும்.',
        'descendant selector பயன்படுத்தி குழந்தை element-ஐ வடிவமைக்கவும்.',
      ],
      assignment: 'ஐந்து வெவ்வேறு selectors (element, class, id, grouping, descendant) பயன்படுத்தி ஒரு HTML பக்கத்தை வடிவமைக்கவும்.',
      interviewQuestions: [
        'class மற்றும் id selector வேறுபாடு என்ன?',
        'CSS specificity என்றால் என்ன?',
        'descendant selector எவ்வாறு செயல்படுகிறது?',
      ],
      faqs: [
        { q: 'class மற்றும் id வேறுபாடு என்ன?', a: 'class (.) பல element-களில் மீண்டும் பயன்படுத்தலாம்; id (#) ஒரு பக்கத்தில் ஒரே ஒரு முறை மட்டும்.' },
        { q: 'பல selector-களுக்கு ஒரே style எப்படி?', a: 'Grouping selector பயன்படுத்தவும்: `h1, h2 { color: red; }`.' },
      ],
      summary:
        'CSS selectors HTML element-களை தேர்ந்தெடுக்கின்றன. Element (`p`), class (`.btn`), id (`#title`), grouping, descendant selectors முக்கியமானவை. Specificity id > class > element வரிசையில் முன்னுரிமை தருகிறது.',
      keyPoints: [
        'Element selector = tag பெயர் (உதா: `p`)',
        'Class selector = `.` உடன் (உதா: `.btn`) — மீண்டும் பயன்படுத்தலாம்',
        'ID selector = `#` உடன் (உதா: `#title`) — ஒரே ஒரு முறை',
        'Grouping: `h1, h2 { }` — பல selector-கள் ஒரே style',
        'Specificity: id > class > element',
      ],
    },
    {
      number: 3,
      title: 'Colors & Backgrounds',
      titleEn: 'Colors & Backgrounds',
      introduction:
        'CSS-ல் நிறங்கள் மற்றும் பின்னணிகளை அமைக்க color, background-color, background-image, gradient போன்ற properties பயன்படுகின்றன. இவை வலைப்பக்கத்தின் காட்சி அழகை கூட்டுகின்றன.',
      objectives: [
        'color property மூலம் உரை நிறம் அமைக்க',
        'background-color, background-image பயன்படுத்த',
        'HEX, RGB, HSL நிற வடிவங்களை புரிந்துகொள்ள',
        'linear-gradient உருவாக்க',
      ],
      notes:
        'CSS-ல் நிறங்களை குறிக்க பல வடிவங்கள் உள்ளன: named colors (`red`, `blue`), HEX (`#ff0000`), RGB (`rgb(255,0,0)`), HSL (`hsl(0,100%,50%)`). `color` property உரையின் நிறத்தையும், `background-color` element-ன் பின்னணி நிறத்தையும் அமைக்கின்றன. `background-image: url("img.jpg")` மூலம் படத்தை பின்னணியாக அமைக்கலாம். `linear-gradient()` இரண்டு அல்லது அதற்கு மேற்பட்ட நிறங்களின் மெல்லிய கலவையை (gradient) உருவாக்குகிறது.',
      explanation: [
        '`color: red;` — named color மூலம் உரை நிறம்.',
        '`background-color: #f0f0f0;` — HEX மதிப்பு மூலம் பின்னணி.',
        '`background-image: url("photo.jpg");` — படத்தை பின்னணியாக.',
        '`background: linear-gradient(to right, blue, green);` — gradient பின்னணி.',
        '`opacity: 0.5;` — element-ன் ஒளி ஊடுருவலை அமைக்கும்.',
      ],
      examples: [
        { title: 'அழைப்பு பொத்தான்', content: 'அழைப்பு பொத்தானுக்கு gradient பின்னணி தந்து கவரவாக மாற்றலாம்.' },
        { title: 'பக்க பின்னணி', content: 'வலைத்தளத்தின் பின்னணிக்கு மென்மையான நிறம் அல்லது படம் அமைக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `body {
  background-color: #fafafa;
  color: #222;
}
.hero {
  background: linear-gradient(to right, #667eea, #764ba2);
  color: white;
  padding: 40px;
  text-align: center;
}
.card {
  background-image: url("pattern.png");
  opacity: 0.9;
}`,
          output: 'body வெளிர் பின்னணி, அடர் உரை; .hero purple gradient பின்னணி வெள்ளை உரை; .card pattern படம் பின்னணி.',
        },
      ],
      practice: [
        'HEX, RGB, HSL மூன்று வடிவங்களிலும் நிறம் அமைத்து பார்க்கவும்.',
        'ஒரு gradient பின்னணி உருவாக்கவும்.',
        'background-image பயன்படுத்தி படம் அமைக்கவும்.',
      ],
      assignment: 'ஒரு hero section உருவாக்கி gradient பின்னணியும் வெள்ளை உரையும் அமைக்கவும்.',
      interviewQuestions: [
        'CSS-ல் நிறங்களை குறிக்கும் வடிவங்கள் யாவை?',
        'HEX மற்றும் RGB வேறுபாடு என்ன?',
        'linear-gradient எவ்வாறு செயல்படுகிறது?',
      ],
      faqs: [
        { q: 'நிறத்திற்கு எது சிறந்தது — HEX அல்லது RGB?', a: 'இரண்டும் சமம்; HEX சுருக்கமாகவும் RGB வாசிக்க எளிதாகவும் இருக்கும். தேவையை பொறுத்து தேர்வு செய்யவும்.' },
        { q: 'opacity மற்றும் rgba வேறுபாடு என்ன?', a: 'opacity முழு element-ஐயும் ஒளி ஊடுருவலாக்கும்; rgba பின்னணி நிறத்தை மட்டும் ஒளி ஊடுருவலாக்கும்.' },
      ],
      summary:
        'CSS-ல் நிறங்களை named, HEX, RGB, HSL வடிவங்களில் அமைக்கலாம். background-color, background-image, linear-gradient போன்ற properties வலைப்பக்கத்தின் காட்சி அழகை கூட்டுகின்றன.',
      keyPoints: [
        'நிற வடிவங்கள்: named, HEX (#rrggbb), RGB (rgb()), HSL (hsl())',
        '`color` = உரை நிறம், `background-color` = பின்னணி நிறம்',
        '`background-image: url("...")` = படம் பின்னணி',
        '`linear-gradient()` = நிற கலவை பின்னணி',
        '`opacity` = ஒளி ஊடுருவல் (0 முதல் 1)',
      ],
    },
    {
      number: 4,
      title: 'Text Styling',
      titleEn: 'Text Styling',
      introduction:
        'CSS-ல் உரையை அழகாக வடிவமைக்க font-family, font-size, font-weight, text-align, line-height போன்ற properties பயன்படுகின்றன. சரியான உரை வடிவமைப்பு வாசிப்பை எளிதாக்குகிறது.',
      objectives: [
        'font-family, font-size, font-weight பயன்படுத்த',
        'text-align, text-decoration, line-height அமைக்க',
        'letter-spacing, text-transform கற்க',
        'வாசிக்க எளிய உரை வடிவமைப்பை உருவாக்க',
      ],
      notes:
        'Text styling properties உரையின் தோற்றத்தை மேம்படுத்துகின்றன. `font-family` எழுத்துருவை தேர்வு செய்கிறது — web-safe fonts பயன்படுத்த பரிந்துரைக்கப்படுகிறது. `font-size` உரை அளவை (px, em, rem) தீர்மானிக்கிறது. `font-weight` தடிமனை (normal, bold, 100-900) அமைக்கிறது. `text-align` உரையை left, right, center, justify ஆக சீரமைக்கிறது. `line-height` வரிகளுக்கு இடையே இடைவெளி தருகிறது — வாசிப்பிற்கு 1.5-1.6 ஏற்றது.',
      explanation: [
        '`font-family: "Segoe UI", Arial, sans-serif;` — எழுத்துரு தேர்வு, fallback fonts உடன்.',
        '`font-size: 18px;` — உரை அளவு பிக்சலில்.',
        '`text-align: center;` — உரையை மையப்படுத்தும்.',
        '`line-height: 1.6;` — வரிகளுக்கு இடையே ஏற்ற இடைவெளி.',
        '`text-decoration: underline;` — உரையின் கீழ் கோடு.',
      ],
      examples: [
        { title: 'கட்டுரை உரை', content: 'கட்டுரை உரைக்கு line-height 1.6 மற்றும் font-size 18px அமைத்தால் வாசிக்க எளிதாக இருக்கும்.' },
        { title: 'தலைப்பு அமைப்பு', content: 'தலைப்புகளுக்கு font-weight bold மற்றும் text-align center தந்து அழகாக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `body {
  font-family: "Segoe UI", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #333;
}
h1 {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
}
.link {
  text-decoration: underline;
  letter-spacing: 1px;
}
.uppercase-label {
  text-transform: uppercase;
}`,
          output: 'body 16px, 1.6 line-height; h1 32px bold centered; .link underlined 1px letter-spacing; .uppercase-label பெரிய எழுத்து.',
        },
      ],
      practice: [
        'வெவ்வேறு font-family மற்றும் font-size அமைத்து பார்க்கவும்.',
        'text-align நான்கு மதிப்புகளையும் சோதனை செய்யவும்.',
        'ஒரு பத்தியை line-height மாற்றி வாசிப்பு வித்தியாசம் காணவும்.',
      ],
      assignment: 'ஒரு கட்டுரை பக்கத்தை உருவாக்கி heading, paragraph, link ஆகியவற்றிற்கு முறையான text styling அளிக்கவும்.',
      interviewQuestions: [
        'px, em, rem வேறுபாடு என்ன?',
        'line-height ஏன் முக்கியம்?',
        'font-family-ல் fallback fonts ஏன் தேவை?',
      ],
      faqs: [
        { q: 'em மற்றும் rem வேறுபாடு என்ன?', a: 'em parent element-ன் font-size-ஐ அடிப்படையாக கொள்ளும்; rem root (html) element-ன் font-size-ஐ அடிப்படையாக கொள்ளும் — rem கணிக்க எளிது.' },
        { q: 'எந்த line-height சிறந்தது?', a: 'உரை வாசிப்பிற்கு 1.5 முதல் 1.6 வரை line-height ஏற்றது. மிக நெருக்கமான வரி வாசிக்க கடினம்.' },
      ],
      summary:
        'Text styling properties (font-family, font-size, font-weight, text-align, line-height) உரையை அழகாகவும் வாசிக்க எளிதாகவும் மாற்றுகின்றன. சரியான line-height மற்றும் font-size வாசிப்பை மேம்படுத்துகின்றன.',
      keyPoints: [
        '`font-family` = எழுத்துரு (fallback fonts உடன்)',
        '`font-size` = உரை அளவு (px, em, rem)',
        '`text-align` = left, right, center, justify',
        '`line-height` = வரி இடைவெளி (1.5-1.6 ஏற்றது)',
        '`font-weight` = தடிமன் (normal, bold, 100-900)',
      ],
    },
    {
      number: 5,
      title: 'Box Model',
      titleEn: 'Box Model',
      introduction:
        'CSS Box Model ஒவ்வொரு HTML element-உம் ஒரு பெட்டியாக (box) கருதுகிறது. content, padding, border, margin ஆகிய நான்கு பகுதிகள் ஒரு element-ன் மொத்த அளவை தீர்மானிக்கின்றன.',
      objectives: [
        'Box model-ன் நான்கு பகுதிகளை புரிந்துகொள்ள',
        'padding மற்றும் margin வேறுபாடு கற்க',
        'border பயன்படுத்த',
        'box-sizing property புரிந்துகொள்ள',
      ],
      notes:
        'CSS Box Model ஒவ்வொரு element-ஐயும் நான்கு பகுதி பெட்டியாக விளக்குகிறது. மையத்தில் content (உள்ளடக்கம்), அதைச் சுற்றி padding (உள் இடைவெளி), பின்னர் border (எல்லை கோடு), இறுதியாக margin (வெளி இடைவெளி). padding content-க்கும் border-க்கும் இடையே உள்ள இடைவெளி; margin இரண்டு element-களுக்கு இடையே உள்ள இடைவெளி. `box-sizing: border-box;` அமைத்தால் padding மற்றும் border மொத்த width-ல் சேர்க்கப்படும் — அளவு கணிக்க எளிது. margin சுற்றி element-கள் collapse ஆகலாம் (ஒன்றாக இணைந்து பெரிய margin ஆகலாம்).',
      explanation: [
        '`width: 200px; height: 100px;` — content பகுதியின் அளவு.',
        '`padding: 20px;` — content-க்கும் border-க்கும் இடையே உள் இடைவெளி.',
        '`border: 2px solid #ccc;` — எல்லை கோடு (அகலம், வகை, நிறம்).',
        '`margin: 15px;` — element-ன் வெளி இடைவெளி.',
        '`box-sizing: border-box;` — padding மற்றும் border-ஐ width-ல் சேர்க்கும்.',
      ],
      examples: [
        { title: 'அட்டை அமைப்பு', content: 'அட்டை (card) உருவாக்க padding, border, margin மூன்றையும் சரியாக அமைக்க வேண்டும்.' },
        { title: 'பக்க இடைவெளி', content: 'பக்கத்தின் பகுதிகளுக்கு இடையே margin தந்து தனித்துவமாக பிரிக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `.card {
  width: 250px;
  padding: 20px;
  border: 2px solid #ddd;
  margin: 15px;
  box-sizing: border-box;
  background: #fff;
}
.card h2 {
  margin-bottom: 10px;
}`,
          output: '250px அகல அட்டை, 20px padding, 2px எல்லை கோடு, 15px வெளி இடைவெளி. box-sizing border-box-ஆல் மொத்த அகலம் 250px.',
        },
      ],
      practice: [
        'ஒரு card உருவாக்கி padding, border, margin அமைக்கவும்.',
        'box-sizing border-box மற்றும் content-box வேறுபாடு சோதனை செய்யவும்.',
        'margin மற்றும் padding shorthand (top right bottom left) பயன்படுத்தவும்.',
      ],
      assignment: 'மூன்று card-கள் கொண்ட ஒரு layout உருவாக்கி ஒவ்வொன்றுக்கும் சரியான padding, border, margin அமைக்கவும்.',
      interviewQuestions: [
        'CSS Box Model என்றால் என்ன?',
        'padding மற்றும் margin வேறுபாடு என்ன?',
        'box-sizing: border-box ஏன் பயன்படுத்துகிறோம்?',
      ],
      faqs: [
        { q: 'margin collapse என்றால் என்ன?', a: 'இரண்டு adjacent block element-களின் vertical margin ஒன்றாக இணைந்து பெரிய margin ஆகும் — இது margin collapse ஆகும்.' },
        { q: 'box-sizing ஏன் தேவை?', a: 'border-box அமைத்தால் padding மற்றும் border மொத்த width-ல் சேர்க்கப்படுவதால் அளவு கணிக்க எளிதாகும்.' },
      ],
      summary:
        'CSS Box Model ஒவ்வொரு element-ஐயும் content, padding, border, margin நான்கு பகுதி பெட்டியாக விளக்குகிறது. padding உள் இடைவெளி, margin வெளி இடைவெளி. box-sizing: border-box அளவு கணிப்பை எளிதாக்குகிறது.',
      keyPoints: [
        'Box Model = content + padding + border + margin',
        'padding = உள் இடைவெளி (content-க்கும் border-க்கும்)',
        'margin = வெளி இடைவெளி (element-களுக்கு இடையே)',
        '`border: width style color` (உதா: 2px solid red)',
        '`box-sizing: border-box` = padding+border width-ல் சேர்க்கப்படும்',
      ],
    },
    {
      number: 6,
      title: 'Flexbox',
      titleEn: 'Flexbox',
      introduction:
        'Flexbox என்பது CSS-ல் element-களை ஒரு திசையில் (row அல்லது column) எளிதாக சீரமைக்க உதவும் layout system. இது நவீன வலை வடிவமைப்பிற்கு இன்றியமையாதது.',
      objectives: [
        'display: flex பயன்படுத்த',
        'flex-direction, justify-content, align-items கற்க',
        'flex-wrap மற்றும் gap புரிந்துகொள்ள',
        'flexbox மூலம் responsive layout உருவாக்க',
      ],
      notes:
        'Flexbox ஒரு one-dimensional layout system ஆகும் — element-களை ஒரு திசையில் (row அல்லது column) சீரமைக்கிறது. `display: flex;` அமைத்தால் அந்த container flex container ஆகும்; அதன் குழந்தைகள் flex items ஆகும். `flex-direction` row (இயல்புநிலை) அல்லது column அமைக்கலாம். `justify-content` main axis-ல் (பிரதான திசை) items-ஐ சீரமைக்கிறது — flex-start, center, space-between, space-around. `align-items` cross axis-ல் (குறுக்கு திசை) சீரமைக்கிறது. `gap` property items-களுக்கு இடையே இடைவெளி தருகிறது.',
      explanation: [
        '`display: flex;` — container-ஐ flex container ஆக்கும்.',
        '`flex-direction: row;` — items-ஐ கிடைமட்டமாக சீரமைக்கும் (இயல்புநிலை).',
        '`justify-content: center;` — main axis-ல் items-ஐ மையப்படுத்தும்.',
        '`align-items: center;` — cross axis-ல் items-ஐ மையப்படுத்தும்.',
        '`gap: 20px;` — items-களுக்கு இடையே 20px இடைவெளி.',
      ],
      examples: [
        { title: 'பொத்தான் வரிசை', content: 'பல பொத்தான்களை ஒரே வரியில் சமமாக இடைவெளியுடன் flexbox மூலம் சீரமைக்கலாம்.' },
        { title: 'மையப்படுத்தல்', content: 'ஒரு element-ஐ பக்கத்தின் மையத்தில் justify-content மற்றும் align-items center மூலம் வைக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #333;
  padding: 10px 20px;
}
.nav-links {
  display: flex;
  gap: 15px;
}
.nav-links a {
  color: white;
  text-decoration: none;
}`,
          output: 'navbar-ல் உள்ள items இரு முனைகளிலும் சீரமைக்கப்படும்; nav-links 15px இடைவெளியுடன் வரிசையாக.',
        },
        {
          language: 'css',
          code: `.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
.center-box .content {
  background: white;
  padding: 30px;
  border-radius: 8px;
}`,
          output: '.content முழு பக்க உயரத்திலும் மையப்படுத்தப்பட்டு காட்டப்படும்.',
        },
      ],
      practice: [
        'ஒரு navbar உருவாக்கி flexbox மூலம் links-ஐ சீரமைக்கவும்.',
        'ஒரு element-ஐ பக்கத்தின் மையத்தில் வைக்கவும்.',
        'flex-direction row மற்றும் column இரண்டையும் சோதனை செய்யவும்.',
      ],
      assignment: 'ஒரு navbar மற்றும் மூன்று card-கள் கொண்ட row உருவாக்கி flexbox மூலம் சீரமைக்கவும்.',
      interviewQuestions: [
        'Flexbox என்றால் என்ன?',
        'justify-content மற்றும் align-items வேறுபாடு என்ன?',
        'flex-direction வகைகள் யாவை?',
      ],
      faqs: [
        { q: 'Flexbox ஒரு dimensional அல்லது இரண்டு dimensional?', a: 'Flexbox ஒரு one-dimensional layout system — ஒரு திசையில் (row அல்லது column) மட்டும் சீரமைக்கும். இரண்டு திசைக்கு Grid பயன்படுத்தவும்.' },
        { q: 'element-ஐ மையப்படுத்த எளிதான வழி?', a: '`display: flex; justify-content: center; align-items: center;` — இது element-ஐ இரு திசைகளிலும் மையப்படுத்தும்.' },
      ],
      summary:
        'Flexbox ஒரு one-dimensional layout system. `display: flex;` மூலம் container-ஐ flex ஆக்கி, justify-content (main axis) மற்றும் align-items (cross axis) மூலம் items-ஐ சீரமைக்கலாம். gap property இடைவெளி தருகிறது.',
      keyPoints: [
        '`display: flex;` = flex container ஆக்கும்',
        '`flex-direction` = row (இயல்புநிலை) அல்லது column',
        '`justify-content` = main axis சீரமைப்பு (flex-start, center, space-between)',
        '`align-items` = cross axis சீரமைப்பு',
        '`gap` = items-களுக்கு இடையே இடைவெளி',
      ],
    },
    {
      number: 7,
      title: 'Grid Layout',
      titleEn: 'Grid Layout',
      introduction:
        'CSS Grid என்பது two-dimensional layout system — row மற்றும் column இரண்டிலும் element-களை சீரமைக்க உதவுகிறது. இது சிக்கலான வலை அமைப்புகளை உருவாக்க சிறந்தது.',
      objectives: [
        'display: grid பயன்படுத்த',
        'grid-template-columns, grid-template-rows கற்க',
        'gap, grid-column, grid-row புரிந்துகொள்ள',
        'responsive grid layout உருவாக்க',
      ],
      notes:
        'CSS Grid ஒரு two-dimensional layout system ஆகும் — row மற்றும் column இரண்டிலும் ஒரே நேரத்தில் சீரமைக்க முடியும். `display: grid;` அமைத்தால் container grid container ஆகும். `grid-template-columns` column-களின் அளவை தீர்மானிக்கிறது — `repeat(3, 1fr)` மூன்று சம அளவு column. `fr` என்பது fraction unit — கிடைக்கும் இடத்தை பங்கிடும். `gap` row மற்றும் column இடைவெளியை அமைக்கிறது. `grid-column: span 2;` ஒரு item இரண்டு column-ஐ நீட்டிக்க உதவுகிறது.',
      explanation: [
        '`display: grid;` — container-ஐ grid container ஆக்கும்.',
        '`grid-template-columns: 1fr 1fr 1fr;` — மூன்று சம அளவு column.',
        '`grid-template-columns: repeat(3, 1fr);` — மேற்கூறியதே shorthand.',
        '`gap: 20px;` — grid items-களுக்கு இடையே 20px இடைவெளி.',
        '`grid-column: span 2;` — item இரண்டு column-ஐ நீட்டிக்கும்.',
      ],
      examples: [
        { title: 'புகைப்பட கேலரி', content: 'புகைப்பட கேலரியை grid மூலம் சம அளவு column-களில் அமைக்கலாம்.' },
        { title: 'டாஷ்போர்டு', content: 'டாஷ்போர்டு layout-ஐ grid மூலம் sidebar, header, content பகுதிகளாக பிரிக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 20px;
}
.gallery img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}
.featured {
  grid-column: span 2;
}`,
          output: 'மூன்று column கேலரி, 20px இடைவெளி; ஒவ்வொரு படமும் 200px உயரம்; .featured இரண்டு column-ஐ நீட்டிக்கும்.',
        },
      ],
      practice: [
        'மூன்று column grid உருவாக்கி items சேர்க்கவும்.',
        'grid-column span பயன்படுத்தி ஒரு item-ஐ நீட்டிக்கவும்.',
        'repeat() function மூலம் column-கள் உருவாக்கவும்.',
      ],
      assignment: 'ஒரு புகைப்பட கேலரி grid layout உருவாக்கி ஒரு featured image இரண்டு column-ஐ நீட்டிக்கச் செய்யவும்.',
      interviewQuestions: [
        'Grid மற்றும் Flexbox வேறுபாடு என்ன?',
        'fr unit என்றால் என்ன?',
        'grid-column: span 2 என்ன செய்கிறது?',
      ],
      faqs: [
        { q: 'Grid மற்றும் Flexbox எப்போது பயன்படுத்த?', a: 'Flexbox ஒரு திசை (row/column) layout-க்கு; Grid இரண்டு திசை (row+column) சிக்கலான layout-க்கு சிறந்தது.' },
        { q: 'fr unit என்ன?', a: 'fr (fraction) என்பது கிடைக்கும் இடத்தை பங்கிடும் unit. `1fr 1fr` எனில் இரண்டு சம அளவு column.' },
      ],
      summary:
        'CSS Grid ஒரு two-dimensional layout system. `display: grid;` மூலம் grid container ஆக்கி, grid-template-columns, gap, grid-column span மூலம் சிக்கலான layout-ஐ உருவாக்கலாம். fr unit இடத்தை பங்கிடுகிறது.',
      keyPoints: [
        '`display: grid;` = grid container ஆக்கும்',
        'Grid = two-dimensional (row + column)',
        '`grid-template-columns: repeat(3, 1fr)` = மூன்று சம column',
        '`fr` = fraction unit (இடத்தை பங்கிடும்)',
        '`grid-column: span 2` = இரண்டு column நீட்டிப்பு',
      ],
    },
    {
      number: 8,
      title: 'Responsive Design',
      titleEn: 'Responsive Design',
      introduction:
        'Responsive design வலைப்பக்கங்களை எல்லா திரை அளவுகளிலும் (கைபேசி, டேப்லெட், டெஸ்க்டாப்) சிறப்பாக காட்ட உதவுகிறது. Media queries மற்றும் flexible units இதற்கு அடிப்படை.',
      objectives: [
        'responsive design-ன் அவசியத்தை புரிந்துகொள்ள',
        'media queries பயன்படுத்த',
        'viewport meta tag அமைக்க',
        'flexible units (%, vw, vh) கற்க',
      ],
      notes:
        'Responsive design வலைப்பக்கங்களை எல்லா device-களிலும் சிறப்பாக காட்டும் முறை. Media queries திரை அளவை பொறுத்து வெவ்வேறு CSS rules பயன்படுத்த உதவுகின்றன. `@media (max-width: 768px)` 768px-க்கு குறைவான திரைக்கு (கைபேசி) தனி style அளிக்கும். HTML-ல் `<meta name="viewport" content="width=device-width, initial-scale=1">` கட்டாயம் — இல்லையேல் responsive design செயல்படாது. Flexible units: `%` (parent-ன் சதவீதம்), `vw` (viewport width), `vh` (viewport height) பயன்படுத்த பரிந்துரைக்கப்படுகிறது. Mobile-first approach என்பது முதலில் கைபேசி design செய்து பிறகு பெரிய திரைக்கு விரிவாக்குவது.',
      explanation: [
        'HTML `<head>`-ல் viewport meta tag சேர்க்கவும் — responsive design-ன் அடிப்படை.',
        '`@media (max-width: 768px) { }` — 768px-க்கு குறைவான திரைக்கு style.',
        'flexible units: `width: 100%;`, `font-size: 2vw;` பயன்படுத்தவும்.',
        'Mobile-first: முதலில் கைபேசி style, பிறகு `@media (min-width: 768px)` மூலம் பெரிய திரை style.',
        'பல breakpoint-கள் பயன்படுத்தி டேப்லெட், டெஸ்க்டாப் பிரிக்கவும்.',
      ],
      examples: [
        { title: 'கைபேசி navbar', content: 'பெரிய திரையில் கிடைமட்ட navbar, கைபேசியில் column ஆக media query மூலம் மாற்றலாம்.' },
        { title: 'பக்க அகலம்', content: '`max-width: 1200px; margin: auto;` பயன்படுத்தி பெரிய திரையில் content மையப்படுத்தலாம்.' },
      ],
      codeExamples: [
        {
          language: 'html',
          code: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
          output: 'viewport meta tag — responsive design-க்கு கட்டாயம்.',
        },
        {
          language: 'css',
          code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 1024px) and (min-width: 769px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}`,
          output: 'டெஸ்க்டாப்: 3 column; டேப்லெட்: 2 column; கைபேசி: 1 column — media query மூலம்.',
        },
      ],
      practice: [
        'ஒரு grid layout உருவாக்கி media query மூலம் கைபேசியில் 1 column ஆக்கவும்.',
        'viewport meta tag சேர்த்து கைபேசியில் சோதனை செய்யவும்.',
        '% மற்றும் vw units பயன்படுத்தி flexible layout உருவாக்கவும்.',
      ],
      assignment: 'ஒரு முப்படிப்பு layout (header, sidebar, content) உருவாக்கி media query மூலம் கைபேசியில் ஒரே column ஆக மாற்றவும்.',
      interviewQuestions: [
        'Responsive design என்றால் என்ன?',
        'media query எவ்வாறு செயல்படுகிறது?',
        'mobile-first approach என்றால் என்ன?',
      ],
      faqs: [
        { q: 'viewport meta tag ஏன் தேவை?', a: 'கைபேசி உலாவி பக்கத்தை சரியான அளவில் காட்ட viewport meta tag தேவை. இல்லையேல் பக்கம் zoom ஆகி காட்டப்படும்.' },
        { q: 'common breakpoints யாவை?', a: 'பொதுவான breakpoints: 768px (கைபேசி/டேப்லெட்), 1024px (டேப்லெட்/டெஸ்க்டாப்). தேவையை பொறுத்து மாற்றலாம்.' },
      ],
      summary:
        'Responsive design வலைப்பக்கங்களை எல்லா திரை அளவுகளிலும் சிறப்பாக காட்டுகிறது. viewport meta tag கட்டாயம்; media queries திரை அளவுக்கு ஏற்ற style தருகின்றன. flexible units (%, vw, vh) பயன்படுத்த பரிந்துரைக்கப்படுகிறது.',
      keyPoints: [
        'Responsive = எல்லா device-லும் சிறப்பாக காட்டுதல்',
        'viewport meta tag = responsive design-க்கு கட்டாயம்',
        '`@media (max-width: 768px)` = கைபேசி style',
        'Flexible units: %, vw, vh',
        'Mobile-first = முதலில் கைபேசி, பிறகு பெரிய திரை',
      ],
    },
    {
      number: 9,
      title: 'Transitions & Animations',
      titleEn: 'Transitions & Animations',
      introduction:
        'CSS transitions மற்றும் animations வலைப்பக்கத்தில் இயக்கத்தை (movement) சேர்க்கின்றன. Transitions மென்மையான மாற்றத்தையும், animations keyframes மூலம் சிக்கலான இயக்கத்தையும் தருகின்றன.',
      objectives: [
        'transition property பயன்படுத்த',
        '@keyframes animation உருவாக்க',
        'transform (translate, rotate, scale) கற்க',
        'hover effect மற்றும் animation இணைக்க',
      ],
      notes:
        'CSS transitions ஒரு property மதிப்பு மாறும்போது மென்மையான மாற்றத்தை தருகின்றன. `transition: property duration timing-function;` என எழுதுகிறோம் — உதாரணம்: `transition: color 0.3s ease;`. Animations `@keyframes` மூலம் சிக்கலான இயக்கத்தை உருவாக்குகின்றன. `@keyframes`-ல் 0% முதல் 100% வரை பல stage-களில் style வரையறுக்கலாம். `animation: name duration timing-function iteration-count;` மூலம் animation-ஐ பயன்படுத்துகிறோம். `transform` property translate (நகர்த்து), rotate (சுழற்று), scale (அளவு மாற்று) ஆகியவற்றை செய்கிறது.',
      explanation: [
        '`transition: color 0.3s ease;` — color மாற்றம் 0.3 விநாடியில் மென்மையாக.',
        '`@keyframes slide { from { left: 0; } to { left: 100px; } }` — animation definition.',
        '`animation: slide 2s ease infinite;` — slide animation 2s-ல் தொடர்ச்சியாக.',
        '`transform: rotate(45deg);` — element-ஐ 45 பாகை சுழற்றும்.',
        '`:hover` pseudo-class உடன் transition சேர்த்து interactive effect உருவாக்கலாம்.',
      ],
      examples: [
        { title: 'பொத்தான் hover', content: 'பொத்தான் மீது சுட்டி வைக்கும்போது நிறம் மென்மையாக மாற transition பயன்படுத்தலாம்.' },
        { title: 'சுழலும் லோகோ', content: 'லோகோவை தொடர்ச்சியாக சுழற்ற @keyframes animation பயன்படுத்தலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `.btn {
  background: blue;
  color: white;
  padding: 12px 24px;
  border: none;
  transition: background 0.3s ease, transform 0.2s ease;
}
.btn:hover {
  background: darkblue;
  transform: scale(1.05);
}`,
          output: 'பொத்தான் hover செய்யும்போது நிறம் மென்மையாக darkblue ஆகவும், அளவு 1.05 மடங்கு பெரிதாகவும் மாறும்.',
        },
        {
          language: 'css',
          code: `@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.loader {
  width: 40px;
  height: 40px;
  border: 4px solid #ddd;
  border-top: 4px solid blue;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}`,
          output: 'வட்ட லோடர் தொடர்ச்சியாக 1 விநாடியில் ஒரு முறை 360 பாகை சுழற்றப்படும்.',
        },
      ],
      practice: [
        'ஒரு பொத்தானுக்கு hover transition effect சேர்க்கவும்.',
        '@keyframes மூலம் ஒரு animation உருவாக்கவும்.',
        'transform rotate, scale, translate மூன்றையும் சோதனை செய்யவும்.',
      ],
      assignment: 'ஒரு loader animation உருவாக்கி @keyframes மூலம் சுழற்றவும்; மேலும் ஒரு பொத்தானுக்கு hover transition சேர்க்கவும்.',
      interviewQuestions: [
        'transition மற்றும் animation வேறுபாடு என்ன?',
        '@keyframes எவ்வாற் செயல்படுகிறது?',
        'transform செயல்பாடுகள் யாவை?',
      ],
      faqs: [
        { q: 'transition மற்றும் animation வேறுபாடு?', a: 'transition ஒரு property மாறும்போது மென்மையான மாற்றம்; animation @keyframes மூலம் சிக்கலான பல stage இயக்கம்.' },
        { q: 'animation infinite என்ன?', a: '`animation-iteration-count: infinite` — animation தொடர்ச்சியாக மீண்டும் மீண்டும் இயங்கும்.' },
      ],
      summary:
        'CSS transitions மென்மையான property மாற்றத்தையும், animations @keyframes மூலம் சிக்கலான இயக்கத்தையும் தருகின்றன. transform (translate, rotate, scale) element-ன் நிலை, சுழற்சி, அளவை மாற்றுகிறது.',
      keyPoints: [
        '`transition: property duration timing` = மென்மையான மாற்றம்',
        '`@keyframes` = animation definition (from/to அல்லது 0%-100%)',
        '`animation: name duration timing iteration` = animation பயன்பாடு',
        '`transform` = translate, rotate, scale',
        '`:hover` + transition = interactive effect',
      ],
    },
    {
      number: 10,
      title: 'CSS மேம்பட்ட அம்சங்கள்',
      titleEn: 'CSS Advanced Features',
      introduction:
        'CSS-ல் variables, functions, positioning, z-index, overflow போன்ற மேம்பட்ட அம்சங்கள் சிக்கலான வலை அமைப்புகளை உருவாக்க உதவுகின்றன. இவை நவீன CSS-ன் சக்தியை காட்டுகின்றன.',
      objectives: [
        'CSS variables (custom properties) பயன்படுத்த',
        'position (relative, absolute, fixed) கற்க',
        'z-index மற்றும் overflow புரிந்துகொள்ள',
        'CSS functions (calc, var) பயன்படுத்த',
      ],
      notes:
        'CSS variables (custom properties) `--name: value;` என வரையறுத்து `var(--name)` மூலம் பயன்படுத்தலாம் — நிறம், அளவு போன்றவற்றை ஒரே இடத்தில் மாற்ற உதவுகிறது. `position` property element-ன் நிலையை கட்டுப்படுத்துகிறது: static (இயல்புநிலை), relative (சாதாரண நிலையிலிருந்து நகர்த்து), absolute (parent உடன் ஒப்பிட்டு), fixed (திரையில் நிலையாக). `z-index` element-ன் முன்பின் அடுக்கு வரிசையை தீர்மானிக்கிறது — பெரிய எண் மேலே. `overflow` content பெட்டியை தாண்டினால் என்ன செய்வது என தீர்மானிக்கிறது — hidden, scroll, auto. `calc()` function கணித கணக்கீடு செய்ய உதவுகிறது — உதாரணம்: `calc(100% - 50px)`.',
      explanation: [
        '`--primary: #007bff;` — variable வரையறுத்து `var(--primary)` மூலம் பயன்படுத்தவும்.',
        '`position: absolute; top: 10px; left: 20px;` — parent உடன் ஒப்பிட்டு நிலை.',
        '`z-index: 100;` — element-ஐ மேலே அடுக்கு (position உடன் மட்டுமே செயல்படும்).',
        '`overflow: auto;` — content overflow ஆனால் scrollbar காட்டும்.',
        '`width: calc(100% - 40px);` — கணித கணக்கீடு மூலம் அளவு.',
      ],
      examples: [
        { title: 'நிற theme', content: 'CSS variables மூலம் வலைத்தளத்தின் primary நிறத்தை ஒரே இடத்தில் மாற்றி theme மாற்றலாம்.' },
        { title: 'மிதக்கும் sidebar', content: '`position: fixed;` மூலம் scroll செய்தாலும் நிலையாக இருக்கும் sidebar உருவாக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'css',
          code: `:root {
  --primary: #007bff;
  --spacing: 16px;
}
.btn {
  background: var(--primary);
  padding: var(--spacing);
  color: white;
}
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 250px;
  height: 100vh;
  z-index: 100;
}
.content {
  margin-left: calc(250px + 20px);
  overflow-y: auto;
}`,
          output: ':root variables பயன்படுத்தப்படும்; sidebar fixed நிலையில் இடதுபுறம்; content 270px விலகி scrollbar உடன்.',
        },
      ],
      practice: [
        'CSS variables வரையறுத்து பல element-களில் பயன்படுத்தவும்.',
        'position fixed மூலம் ஒரு navbar உருவாக்கவும்.',
        'calc() function பயன்படுத்தி அளவு கணிக்கவும்.',
      ],
      assignment: 'ஒரு fixed sidebar மற்றும் content area கொண்ட layout உருவாக்கி CSS variables மூலம் நிற theme அமைக்கவும்.',
      interviewQuestions: [
        'CSS variables என்றால் என்ன?',
        'position absolute மற்றும் fixed வேறுபாடு என்ன?',
        'z-index எப்படி செயல்படுகிறது?',
      ],
      faqs: [
        { q: 'CSS variables ஏன் பயன்படுத்த?', a: 'ஒரே இடத்தில் மதிப்பு மாற்றி பல இடங்களில் புதுப்பிக்க உதவுகிறது — theme மாற்றம் எளிதாகும்.' },
        { q: 'z-index செயல்பட என்ன தேவை?', a: 'element-க்கு position (relative, absolute, fixed) அமைக்கப்பட்டிருக்க வேண்டும் — இல்லையேல் z-index செயல்படாது.' },
      ],
      summary:
        'CSS மேம்பட்ட அம்சங்கள்: variables (custom properties), position (static, relative, absolute, fixed), z-index (அடுக்கு வரிசை), overflow, calc() function. இவை சிக்கலான வலை அமைப்புகளை உருவாக்க உதவுகின்றன.',
      keyPoints: [
        'CSS variables = `--name: value` + `var(--name)`',
        'position = static, relative, absolute, fixed',
        '`z-index` = அடுக்கு வரிசை (position உடன் மட்டும்)',
        '`overflow` = hidden, scroll, auto',
        '`calc()` = கணித கணக்கீடு (உதா: calc(100% - 50px))',
      ],
    },
  ],
};
