import type { CourseSeed } from '@/data/lessonTypes';

export const htmlSeed: CourseSeed = {
  courseId: 'html',
  lessons: [
    {
      number: 1,
      title: 'HTML அறிமுகம்',
      titleEn: 'Introduction to HTML',
      introduction:
        'HTML (HyperText Markup Language) என்பது வலைப்பக்கங்களின் அடிப்படை அமைப்பை உருவாக்க பயன்படும் மொழி. இது உலாவியில் (browser) காட்டப்படும் உள்ளடக்கத்தை வரையறுக்கிறது.',
      objectives: [
        'HTML என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'HTML ஆவணத்தின் அடிப்படை அமைப்பை உருவாக்க',
        'tags, elements, attributes பற்றி கற்க',
      ],
      notes:
        'HTML என்பது ஒரு markup language ஆகும். இது tags மூலம் உள்ளடக்கத்தை அமைக்கிறது. ஒவ்வொரு tag-ம் angle brackets `< >` கொண்டு எழுதப்படுகிறது. உதாரணம்: `<p>வணக்கம்</p>`. HTML ஆவணம் `<!DOCTYPE html>` என்ற அறிவிப்புடன் தொடங்குகிறது. பின்னர் `<html>`, `<head>`, `<body>` ஆகிய முக்கிய பகுதிகளை கொண்டிருக்கும்.',
      explanation: [
        'முதலில் உரை எடிட்டர் (text editor) திறக்கவும் — VS Code பரிந்துரைக்கப்படுகிறது.',
        '`<!DOCTYPE html>` என எழுதி HTML5 ஆவணம் என அறிவிக்கவும்.',
        '`<html>` tag-க்குள் `<head>` மற்றும் `<body>` பகுதிகளை சேர்க்கவும்.',
        '`<head>`-ல் `<title>` tag மூலம் பக்கத்தின் தலைப்பை அமைக்கவும்.',
        '`<body>`-ல் காட்டப்படும் உள்ளடக்கத்தை எழுதவும்.',
      ],
      examples: [
        {
          title: 'வலைப்பக்க தலைப்பு',
          content: 'உலாவியின் tab-ல் காட்டப்படும் தலைப்பு `<title>` tag மூலம் அமைக்கப்படுகிறது.',
        },
        {
          title: 'உடல் உள்ளடக்கம்',
          content: 'பயனர் காணும் அனைத்தும் `<body>` tag-க்குள் இருக்கும்.',
        },
      ],
      codeExamples: [
        {
          language: 'html',
          code: `<!DOCTYPE html>
<html lang="ta">
<head>
  <title>என் முதல் பக்கம்</title>
</head>
<body>
  <h1>வணக்கம்! தமிழ்மதிக்கு வரவேற்கிறோம்</h1>
  <p>இது என் முதல் HTML பக்கம்.</p>
</body>
</html>`,
          output: 'வணக்கம்! தமிழ்மதிக்கு வரவேற்கிறோம்\nஇது என் முதல் HTML பக்கம்.',
        },
      ],
      practice: [
        'ஒரு அடிப்படை HTML பக்கத்தை உருவாக்கி உலாவியில் திறக்கவும்.',
        'பக்கத்தின் தலைப்பை மாற்றி பார்க்கவும்.',
      ],
      assignment: 'உங்கள் பெயர், வயது மற்றும் ஊர் கொண்ட ஒரு HTML பக்கம் உருவாக்கவும்.',
      interviewQuestions: [
        'HTML என்றால் என்ன?',
        'DOCTYPE-ன் பயன் என்ன?',
        'HTML-ல் head மற்றும் body வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'HTML ஒரு programming language ஆ?', a: 'இல்லை, HTML ஒரு markup language. இது அமைப்பை (structure) வரையறுக்கிறது, தர்க்கத்தை (logic) அல்ல.' },
        { q: 'HTML கற்க எவ்வளவு நேரம் தேவை?', a: 'அடிப்படை HTML-ஐ சில நாட்களில் கற்கலாம். ஆழமாக கற்க ஒரு வாரம் போதுமானது.' },
      ],
      summary:
        'HTML என்பது வலைப்பக்கங்களின் அடிப்படை. இது tags மூலம் உள்ளடக்கத்தை அமைக்கிறது. ஒவ்வொரு HTML ஆவணமும் DOCTYPE, html, head, body பகுதிகளை கொண்டிருக்கும்.',
      keyPoints: [
        'HTML = HyperText Markup Language',
        'Tags angle brackets `< >` கொண்டு எழுதப்படுகிறது',
        '`<!DOCTYPE html>` HTML5 அறிவிப்பு',
        'head = மேல்நிலை தகவல், body = காட்டப்படும் உள்ளடக்கம்',
      ],
    },
    {
      number: 2,
      title: 'தலைப்புகளும் பத்திகளும்',
      titleEn: 'Headings & Paragraphs',
      introduction:
        'வலைப்பக்கங்களில் உரையை அமைக்க headings (h1-h6) மற்றும் paragraphs (p) பயன்படுகின்றன. இவை உள்ளடக்கத்திற்கு அமைப்பு மற்றும் படிநிலை தருகின்றன.',
      objectives: [
        'h1 முதல் h6 வரை heading tags பயன்படுத்த',
        'paragraph tag `<p>` மூலம் உரை எழுத',
        'heading படிநிலையை புரிந்துகொள்ள',
      ],
      notes:
        'HTML-ல் ஆறு நிலை headings உள்ளன: `<h1>` (பெரிய) முதல் `<h6>` (சிறிய) வரை. ஒரு பக்கத்தில் ஒரே ஒரு `<h1>` இருப்பது நல்லது. பத்திகள் `<p>` tag மூலம் எழுதப்படுகின்றன. உலாவி தானாகவே paragraph-க்கு மேலும் கீழும் இடைவெளி சேர்க்கிறது.',
      explanation: [
        '`<h1>` முதன்மை தலைப்பு — பக்கத்தின் முக்கிய தலைப்புக்கு பயன்படுத்தவும்.',
        '`<h2>` முதல் `<h6>` வரை sub-headings-க்கு பயன்படுத்தவும்.',
        '`<p>` tag-க்குள் ஒரு பத்தி உரையை எழுதவும்.',
        'heading நிலைகளை தாண்டி விடாமல் வரிசையாக பயன்படுத்தவும் (h1 → h2 → h3).',
      ],
      examples: [
        { title: 'வலைப்பதிவு', content: 'வலைப்பதிவு கட்டுரையில் h1 கட்டுரை தலைப்பு, h2 துணை தலைப்புகள், p உரை என அமைக்கலாம்.' },
        { title: 'செய்தி தளம்', content: 'செய்தி தளத்தில் செய்தி தலைப்பு h1, சுருக்கம் p என அமைக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'html',
          code: `<h1>தமிழ் கற்றல்</h1>
<h2>உயிர் எழுத்துக்கள்</h2>
<p>தமிழில் 12 உயிர் எழுத்துக்கள் உள்ளன.</p>
<h3>குற்று உயிர்கள்</h3>
<p>அ, இ, உ, எ, ஒ ஆகியவை குற்று உயிர்கள்.</p>`,
          output: 'தமிழ் கற்றல்\nஉயிர் எழுத்துக்கள்\nதமிழில் 12 உயிர் எழுத்துக்கள் உள்ளன.\nகுற்று உயிர்கள்\nஅ, இ, உ, எ, ஒ ஆகியவை குற்று உயிர்கள்.',
        },
      ],
      practice: ['ஒரு கட்டுரை போல் மூன்று headings மற்றும் இரண்டு paragraphs எழுதவும்.', 'h1 முதல் h6 வரை அனைத்தையும் பயன்படுத்தி பார்க்கவும்.'],
      assignment: 'உங்கள் ஊர் பற்றி ஒரு சிறு கட்டுரை HTML-ல் headings மற்றும் paragraphs கொண்டு எழுதவும்.',
      interviewQuestions: ['HTML-ல் எத்தனை heading நிலைகள் உள்ளன?', 'h1 ஒரு பக்கத்தில் எத்தனை முறை பயன்படுத்தலாம்?', 'paragraph tag-ன் பயன் என்ன?'],
      faqs: [
        { q: 'h1 ஒரு பக்கத்தில் பல முறை பயன்படுத்தலாமா?', a: 'பயன்படுத்தலாம், ஆனால் SEO மற்றும் அணுகல் காரணங்களுக்காக ஒரே ஒரு h1 பயன்படுத்துவது நல்லது.' },
        { q: 'heading நிலைகளை தாண்டலாமா?', a: 'கூடாது. h1-க்கு பிறகு h3 பயன்படுத்தாமல் h2 பயன்படுத்துவது சரியான முறை.' },
      ],
      summary: 'Headings (h1-h6) உள்ளடக்கத்திற்கு படிநிலை தருகின்றன. Paragraphs (p) உரையை அமைக்கின்றன. சரியான heading படிநிலை SEO-க்கு முக்கியம்.',
      keyPoints: ['6 heading நிலைகள்: h1 (பெரிய) → h6 (சிறிய)', 'ஒரு பக்கத்தில் ஒரே ஒரு h1 பயன்படுத்தவும்', 'Paragraphs `<p>` tag மூலம் அமைக்கப்படுகின்றன', 'Heading நிலைகளை தாண்டக் கூடாது'],
    },
    {
      number: 3,
      title: 'உரை வடிவமைப்பு',
      titleEn: 'Text Formatting',
      introduction: 'HTML-ல் உரையை தடித்த, சாய்ந்த, அடிக்கோடிட்ட முறையில் வடிவமைக்க formatting tags பயன்படுகின்றன.',
      objectives: ['bold, italic, underline tags கற்க', 'strong, em semantic tags புரிந்துகொள்ள', 'line break, horizontal rule பயன்படுத்த'],
      notes: 'உரை வடிவமைப்பு tags: `<b>` (bold), `<i>` (italic), `<u>` (underline), `<strong>` (முக்கிய உரை), `<em>` (வலியுறுத்தல்), `<mark>` (சிறப்பு குறியீடு), `<br>` (புதிய வரி), `<hr>` (கிடைமட்ட கோடு). `<strong>` மற்றும் `<em>` semantic meaning தருகின்றன, அதே சமயம் `<b>` மற்றும் `<i>` வெறும் தோற்றத்தை மாற்றுகின்றன.',
      explanation: ['`<strong>` tag முக்கிய உரையை தடித்து காட்டுகிறது.', '`<em>` tag உரையை சாய்ந்து காட்டி வலியுறுத்துகிறது.', '`<br>` tag புதிய வரிக்கு மாற பயன்படுகிறது — இது self-closing tag.', '`<hr>` tag கிடைமட்ட கோடு போட பயன்படுகிறது.'],
      examples: [{ title: 'கட்டுரை', content: 'கட்டுரையில் முக்கிய சொற்களை strong tag மூலம் தடித்து காட்டலாம்.' }, { title: 'குறிப்பு', content: 'குறிப்புகளில் mark tag மூலம் முக்கிய பகுதியை highlight செய்யலாம்.' }],
      codeExamples: [{ language: 'html', code: `<p>இது <strong>முக்கியம்</strong> மற்றும் <em>வலியுறுத்தப்பட்ட</em> உரை.</p>
<p>இது <mark>highlight</mark> செய்யப்பட்டது.</p>
<p>முதல் வரி<br>இரண்டாம் வரி</p>
<hr>
<p>கோட்டிற்கு பிறகு உரை</p>`, output: 'இது முக்கியம் மற்றும் வலியுறுத்தப்பட்ட உரை.\nஇது highlight செய்யப்பட்டது.\nமுதல் வரி\nஇரண்டாம் வரி\n---\nகோட்டிற்கு பிறகு உரை' }],
      practice: ['strong, em, mark tags பயன்படுத்தி உரை வடிவமைக்கவும்.', 'br மற்றும் hr tags பயன்படுத்தி பார்க்கவும்.'],
      assignment: 'ஒரு சிறு கவிதை HTML formatting tags கொண்டு வடிவமைக்கவும்.',
      interviewQuestions: ['b மற்றும் strong வேறுபாடு என்ன?', 'br tag self-closing ஆக ஏன்?', 'em tag-ன் பொருள் என்ன?'],
      faqs: [{ q: 'b மற்றும் strong ஒன்றா?', a: 'தோற்றம் ஒன்று, ஆனால் strong semantic meaning (முக்கியத்துவம்) தருகிறது. b வெறும் தோற்றம்.' }],
      summary: 'HTML formatting tags உரையை தடித்த, சாய்ந்த, அடிக்கோடிட்ட முறையில் காட்டுகின்றன. Semantic tags (strong, em) பொருள் தருகின்றன.',
      keyPoints: ['`<strong>` = முக்கிய உரை (bold)', '`<em>` = வலியுறுத்தல் (italic)', '`<br>` = புதிய வரி (self-closing)', '`<hr>` = கிடைமட்ட கோடு', 'Semantic tags பொருள் தருகின்றன'],
    },
    {
      number: 4,
      title: 'இணைப்புகள் (Links)',
      titleEn: 'Links & Anchors',
      introduction: 'HTML links (`<a>` tag) ஒரு பக்கத்திலிருந்து மற்றொன்றிற்கு செல்ல உதவுகின்றன. இவைதான் வலையின் அடிப்படை — hyperlinks.',
      objectives: ['anchor tag `<a>` பயன்படுத்த', 'href attribute புரிந்துகொள்ள', 'internal, external, email links உருவாக்க'],
      notes: 'Link உருவாக்க `<a href="url">உரை</a>` என எழுதுகிறோம். href attribute சேரும் இடத்தை குறிக்கிறது. External link-க்கு முழு URL தேவை (https://...). Internal link-க்கு கோப்பு பெயர் போதும். `target="_blank"` புதிய tab-ல் திறக்கிறது.',
      explanation: ['`<a href="https://google.com">Google</a>` — external link.', '`<a href="about.html">எங்களை பற்றி</a>` — internal link.', '`<a href="mailto:info@tamilmathi.com">மின்னஞ்சல்</a>` — email link.', '`target="_blank"` சேர்த்தால் புதிய tab-ல் திறக்கும்.'],
      examples: [{ title: 'வலைப்பதிவு', content: 'வலைப்பதிவு கட்டுரையில் மற்ற கட்டுரைகளுக்கு internal links சேர்க்கலாம்.' }, { title: 'சமூக ஊடகம்', content: 'சமூக ஊடக பக்கங்களுக்கு external links சேர்க்கலாம்.' }],
      codeExamples: [{ language: 'html', code: `<a href="https://tamilmathi.com">தமிழ்மதி</a>
<a href="about.html">எங்களை பற்றி</a>
<a href="mailto:info@tamilmathi.com">எங்களுக்கு மின்னஞ்சல்</a>
<a href="https://google.com" target="_blank">Google (புதிய tab)</a>`, output: 'தமிழ்மதி (link)\nஎங்களை பற்றி (link)\nஎங்களுக்கு மின்னஞ்சல் (link)\nGoogle (புதிய tab) (link)' }],
      practice: ['மூன்று வெவ்வேறு links உருவாக்கவும்.', 'target="_blank" பயன்படுத்தி பார்க்கவும்.'],
      assignment: 'ஒரு பக்கத்தில் ஐந்து வெளிப்புற links மற்றும் இரண்டு உள்ளே links சேர்க்கவும்.',
      interviewQuestions: ['a tag-ன் href attribute பயன் என்ன?', 'target="_blank" என்ன செய்கிறது?', 'mailto link எப்படி உருவாக்குவது?'],
      faqs: [{ q: 'link புதிய tab-ல் திறக்க என்ன செய்ய?', a: '`target="_blank"` attribute சேர்க்கவும்.' }],
      summary: 'Links (`<a>` tag) hyperlinks உருவாக்குகின்றன. href attribute இலக்கு இடத்தை குறிக்கிறது. target="_blank" புதிய tab-ல் திறக்கிறது.',
      keyPoints: ['`<a href="url">` — link உருவாக்கும் tag', 'href = இலக்கு URL', 'target="_blank" = புதிய tab', 'mailto: = மின்னஞ்சல் link'],
    },
    {
      number: 5,
      title: 'படங்கள் (Images)',
      titleEn: 'Images',
      introduction: 'வலைப்பக்கங்களில் படங்களை காட்ட `<img>` tag பயன்படுகிறது. இது self-closing tag ஆகும்.',
      objectives: ['img tag பயன்படுத்த', 'src மற்றும் alt attributes புரிந்துகொள்ள', 'படங்களை resize செய்ய'],
      notes: '`<img src="path" alt="description">` — src attribute படத்தின் இடத்தை குறிக்கிறது. alt attribute படம் காட்ட முடியாத போது காட்டப்படும் உரை — இது accessibility-க்கு முக்கியம். width மற்றும் height attributes படத்தின் அளவை தீர்மானிக்கின்றன.',
      explanation: ['`<img src="logo.png" alt="தமிழ்மதி லோகோ">` — உள்ளே படம்.', '`<img src="https://..." alt="...">` — வெளிப்புற படம்.', 'alt attribute கட்டாயம் — screen readers-க்கு தேவை.', 'width/height attributes படத்தின் அளவை நிர்ணயிக்கின்றன.'],
      examples: [{ title: 'முகப்பு பக்கம்', content: 'முகப்பு பக்கத்தில் hero image காட்ட img tag பயன்படுகிறது.' }, { title: 'கேலரி', content: 'பல img tags கொண்டு photo gallery உருவாக்கலாம்.' }],
      codeExamples: [{ language: 'html', code: `<img src="logo.png" alt="தமிழ்மதி லோகோ" width="200" height="100">
<img src="https://picsum.photos/400/300" alt="மாதிரி படம்">`, output: '[படம் காட்டப்படுகிறது]' }],
      practice: ['ஒரு படத்தை பக்கத்தில் காட்டவும்.', 'alt text மாற்றி பார்க்கவும்.'],
      assignment: 'மூன்று படங்கள் கொண்ட ஒரு gallery பக்கம் உருவாக்கவும்.',
      interviewQuestions: ['img tag self-closing ஆக ஏன்?', 'alt attribute ஏன் முக்கியம்?', 'src attribute பயன் என்ன?'],
      faqs: [{ q: 'படம் காட்டவில்லை என்றால்?', a: 'src path சரியாக உள்ளதா சரிபார்க்கவும். alt text காட்டப்படும்.' }],
      summary: '`<img>` tag படங்களை காட்டுகிறது. src = படத்தின் இடம், alt = மாற்று உரை. alt attribute accessibility-க்கு கட்டாயம்.',
      keyPoints: ['`<img>` = self-closing tag', 'src = படத்தின் இடம்', 'alt = மாற்று உரை (accessibility)', 'width/height = அளவு'],
    },
    {
      number: 6,
      title: 'பட்டியல்கள் (Lists)',
      titleEn: 'Lists',
      introduction: 'HTML-ல் இரண்டு வகை பட்டியல்கள் உள்ளன: ordered list (வரிசையுடன்) மற்றும் unordered list (வரிசையின்றி).',
      objectives: ['ol, ul, li tags கற்க', 'ordered மற்றும் unordered lists வேறுபாடு புரிந்துகொள்ள', 'nested lists உருவாக்க'],
      notes: '`<ul>` tag unordered (bullet) list உருவாக்குகிறது. `<ol>` tag ordered (number) list உருவாக்குகிறது. ஒவ்வொரு உருப்படியும் `<li>` tag-க்குள் இருக்கும். Lists-ஐ ஒன்றுக்குள் ஒன்றாக (nested) அமைக்கலாம்.',
      explanation: ['`<ul><li>பொருள் 1</li><li>பொருள் 2</li></ul>` — bullet list.', '`<ol><li>முதல்</li><li>இரண்டாம்</li></ol>` — number list.', '`<ul>`-க்குள் மற்றொரு `<ul>` சேர்த்தால் nested list.', '`<ol type="A">` — எழுத்து வரிசை.'],
      examples: [{ title: 'பாட பட்டியல்', content: 'பாடங்களின் வரிசையை ordered list-ல் காட்டலாம்.' }, { title: 'பொருள் பட்டியல்', content: 'கடையில் பொருட்களை unordered list-ல் காட்டலாம்.' }],
      codeExamples: [{ language: 'html', code: `<h3>தமிழ் உயிர்கள்</h3>
<ul>
  <li>அ</li>
  <li>ஆ</li>
  <li>இ</li>
</ul>
<h3>பாட வரிசை</h3>
<ol>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ol>`, output: 'தமிழ் உயிர்கள்\n• அ\n• ஆ\n• இ\nபாட வரிசை\n1. HTML\n2. CSS\n3. JavaScript' }],
      practice: ['ஒரு ordered list மற்றும் ஒரு unordered list உருவாக்கவும்.', 'nested list ஒன்றை உருவாக்கவும்.'],
      assignment: 'உங்கள் பிடித்த உணவுகள் மற்றும் படிக்க விரும்பும் புத்தகங்கள் இரண்டு பட்டியல்கள் உருவாக்கவும்.',
      interviewQuestions: ['ul மற்றும் ol வேறுபாடு என்ன?', 'li tag-ன் பயன் என்ன?', 'nested list எப்படி உருவாக்குவது?'],
      faqs: [{ q: 'ol-ல் எழுத்து வரிசை எப்படி?', a: '`<ol type="A">` அல்லது `<ol type="a">` பயன்படுத்தவும்.' }],
      summary: 'HTML-ல் இரண்டு list வகைகள்: `<ul>` (bullet) மற்றும் `<ol>` (number). ஒவ்வொரு உருப்படியும் `<li>` tag-க்குள் இருக்கும்.',
      keyPoints: ['`<ul>` = unordered (bullet) list', '`<ol>` = ordered (number) list', '`<li>` = list item', 'Nested lists சாத்தியம்'],
    },
    {
      number: 7,
      title: 'அட்டவணைகள் (Tables)',
      titleEn: 'Tables',
      introduction: 'HTML tables தரவை வரிசை மற்றும் நெடுவரிசையில் காட்ட உதவுகின்றன.',
      objectives: ['table, tr, td, th tags கற்க', 'table structure உருவாக்க', 'header, body பகுதிகள் புரிந்துகொள்ள'],
      notes: 'Table உருவாக்க `<table>` tag பயன்படுகிறது. ஒவ்வொரு வரிசையும் `<tr>` (table row). ஒவ்வொரு கலமும் `<td>` (table data). Header கலங்கள் `<th>` (table header) — இவை தடித்து மையப்படுத்தப்படும். `<thead>` மற்றும் `<tbody>` பகுதிகள் table-ஐ அமைக்க உதவுகின்றன.',
      explanation: ['`<table>` tag அட்டவணையை தொடங்குகிறது.', '`<tr>` tag ஒரு வரிசையை உருவாக்குகிறது.', '`<th>` header கலம், `<td>` சாதாரண கலம்.', '`colspan` மற்றும் `rowspan` attributes கலங்களை இணைக்கின்றன.'],
      examples: [{ title: 'மாணவர் பட்டியல்', content: 'மாணவர்களின் பெயர், வயது, மதிப்பெண் table-ல் காட்டலாம்.' }, { title: 'விலை பட்டியல்', content: 'பொருட்கள் மற்றும் விலை table-ல் காட்டலாம்.' }],
      codeExamples: [{ language: 'html', code: `<table border="1">
  <thead>
    <tr>
      <th>பெயர்</th>
      <th>மதிப்பெண்</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>கணேஷ்</td>
      <td>95</td>
    </tr>
    <tr>
      <td>பார்த்தி</td>
      <td>88</td>
    </tr>
  </tbody>
</table>`, output: 'பெயர் | மதிப்பெண்\nகணேஷ் | 95\nபார்த்தி | 88' }],
      practice: ['ஒரு table உருவாக்கி ஐந்து வரிசைகள் சேர்க்கவும்.', 'colspan பயன்படுத்தி கலங்களை இணைக்கவும்.'],
      assignment: 'உங்கள் வகுப்பு மாணவர்களின் மதிப்பெண் அட்டவணை HTML table-ல் உருவாக்கவும்.',
      interviewQuestions: ['th மற்றும் td வேறுபாடு என்ன?', 'colspan பயன் என்ன?', 'thead ஏன் தேவை?'],
      faqs: [{ q: 'table-ல் border எப்படி?', a: 'CSS border பயன்படுத்தவும் அல்லது `border` attribute சேர்க்கவும்.' }],
      summary: 'Tables தரவை வரிசை-நெடுவரிசையில் காட்டுகின்றன. `<table>`, `<tr>`, `<th>`, `<td>` tags முக்கியம்.',
      keyPoints: ['`<table>` = அட்டவணை', '`<tr>` = வரிசை (row)', '`<th>` = header கலம்', '`<td>` = data கலம்', 'colspan/rowspan = கலங்களை இணைக்க'],
    },
    {
      number: 8,
      title: 'படிவங்கள் (Forms)',
      titleEn: 'Forms',
      introduction: 'HTML forms பயனரிடம் இருந்து தகவல் பெற பயன்படுகின்றன. உதாரணம்: login, registration, contact.',
      objectives: ['form tag மற்றும் input types கற்க', 'label, input, textarea, select tags பயன்படுத்த', 'form attributes புரிந்துகொள்ள'],
      notes: 'Form உருவாக்க `<form>` tag பயன்படுகிறது. உள்ளீடு உருவாக்க `<input>` tag — type attribute மூலம் வகை தீர்மானிக்கப்படுகிறது (text, email, password, checkbox, radio, submit). `<label>` tag input-க்கு பெயர் சேர்க்கிறது. `<textarea>` பல வரி உரைக்கு. `<select>` dropdown-க்கு.',
      explanation: ['`<form action="/submit" method="POST">` — form தொடக்கம்.', '`<input type="text" name="name">` — உரை உள்ளீடு.', '`<input type="password">` — கடவுச்சொல் உள்ளீடு.', '`<input type="submit" value="அனுப்பு">` — சமர்ப்பிக்கும் பொத்தான்.'],
      examples: [{ title: 'பதிவு படிவம்', content: 'புதிய பயனர் பதிவு செய்ய form உருவாக்கலாம் — பெயர், மின்னஞ்சல், கடவுச்சொல்.' }, { title: 'தொடர்பு படிவம்', content: 'தொடர்பு பக்கத்தில் பெயர், மின்னஞ்சல், செய்தி textarea கொண்ட form.' }],
      codeExamples: [{ language: 'html', code: `<form action="/register" method="POST">
  <label for="name">பெயர்:</label>
  <input type="text" id="name" name="name" required>
  <label for="email">மின்னஞ்சல்:</label>
  <input type="email" id="email" name="email" required>
  <label for="pwd">கடவுச்சொல்:</label>
  <input type="password" id="pwd" name="pwd" required>
  <input type="submit" value="பதிவு செய்">
</form>`, output: '[பதிவு படிவம் காட்டப்படுகிறது]' }],
      practice: ['ஒரு login form உருவாக்கவும்.', 'checkbox மற்றும் radio buttons சேர்க்கவும்.'],
      assignment: 'ஒரு முழு பதிவு படிவம் — பெயர், மின்னஞ்சல், கடவுச்சொல், பாலினம் (radio), ஊர் (select) — உருவாக்கவும்.',
      interviewQuestions: ['form-ன் action மற்றும் method attributes பயன் என்ன?', 'GET மற்றும் POST வேறுபாடு என்ன?', 'input types எத்தனை வகை?'],
      faqs: [{ q: 'required attribute பயன் என்ன?', a: 'அந்த input கட்டாயம் என குறிக்கிறது — காலியாக இருந்தால் submit ஆகாது.' }],
      summary: 'Forms பயனர் தகவல் பெற பயன்படுகின்றன. `<form>`, `<input>`, `<label>`, `<textarea>`, `<select>` முக்கிய tags.',
      keyPoints: ['`<form>` = படிவ கொள்கலன்', 'action = சமர்ப்பிக்கும் URL', 'method = GET/POST', 'input types: text, email, password, checkbox, radio, submit', '`<label>` = input பெயர்'],
    },
    {
      number: 9,
      title: 'பிரிவுகளும் குழுக்களும்',
      titleEn: 'Divs & Spans',
      introduction: 'HTML-ல் உள்ளடக்கத்தை குழுவாக அமைக்க `<div>` (block) மற்றும் `<span>` (inline) tags பயன்படுகின்றன.',
      objectives: ['div மற்றும் span வேறுபாடு புரிந்துகொள்ள', 'block vs inline elements கற்க', 'semantic HTML tags அறிந்துகொள்ள'],
      notes: '`<div>` ஒரு block-level element — முழு அகலத்தை எடுத்துக்கொள்ளும், புதிய வரியில் தொடங்கும். `<span>` ஒரு inline element — உரைக்குள் ஒரு பகுதியை குறிக்கும். Semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<aside>` — இவை பொருள் தரும் structural elements.',
      explanation: ['`<div>` — block container, புதிய வரியில் தொடங்கும்.', '`<span>` — inline container, உரைக்குள் பகுதியை குறிக்கும்.', '`<header>`, `<nav>`, `<footer>` — semantic structural tags.', 'Semantic tags SEO மற்றும் accessibility-க்கு முக்கியம்.'],
      examples: [{ title: 'பக்க அமைப்பு', content: 'header, nav, main, section, footer கொண்டு பக்கத்தை அமைக்கலாம்.' }, { title: 'உரை பகுதி', content: 'ஒரு பத்தியில் சில சொற்களை span மூலம் வடிவமைக்கலாம்.' }],
      codeExamples: [{ language: 'html', code: `<div class="card">
  <header>
    <h2>பாடம் 1</h2>
  </header>
  <main>
    <p>இது ஒரு <span class="highlight">முக்கிய</span> பாடம்.</p>
  </main>
  <footer>
    <p>© தமிழ்மதி</p>
  </footer>
</div>`, output: 'பாடம் 1\nஇது ஒரு முக்கிய பாடம்.\n© தமிழ்மதி' }],
      practice: ['div மற்றும் span பயன்படுத்தி பார்க்கவும்.', 'semantic tags கொண்டு பக்க அமைப்பு உருவாக்கவும்.'],
      assignment: 'header, nav, main, section, article, footer கொண்ட ஒரு முழு பக்க அமைப்பு உருவாக்கவும்.',
      interviewQuestions: ['div மற்றும் span வேறுபாடு என்ன?', 'semantic HTML என்றால் என்ன?', 'block vs inline elements வேறுபாடு?'],
      faqs: [{ q: 'div க்கு பதில் semantic tags பயன்படுத்தலாமா?', a: 'ஆம், header, nav, main, section போன்ற semantic tags பயன்படுத்துவது நல்லது.' }],
      summary: '`<div>` block-level, `<span>` inline container. Semantic tags (header, nav, main, section, footer) பொருள் தரும் அமைப்பு தருகின்றன.',
      keyPoints: ['`<div>` = block-level container', '`<span>` = inline container', 'Semantic tags: header, nav, main, section, article, footer, aside', 'Semantic HTML SEO + accessibility க்கு முக்கியம்'],
    },
    {
      number: 10,
      title: 'HTML5 மேம்பட்ட அம்சங்கள்',
      titleEn: 'HTML5 Advanced Features',
      introduction: 'HTML5 பல புதிய features கொண்டுள்ளது: video, audio, canvas, semantic elements, form validation, local storage.',
      objectives: ['video மற்றும் audio tags கற்க', 'canvas அடிப்படை புரிந்துகொள்ள', 'HTML5 form validation பயன்படுத்த'],
      notes: 'HTML5-ல் `<video>` மற்றும் `<audio>` tags மீடியா காட்ட உதவுகின்றன. `<canvas>` graphics வரைய பயன்படுகிறது. Form validation: `required`, `pattern`, `min`, `max` attributes. Local storage API உலாவியில் தரவு சேமிக்க உதவுகிறது.',
      explanation: ['`<video src="video.mp4" controls></video>` — video காட்ட.', '`<audio src="audio.mp3" controls></audio>` — audio காட்ட.', '`<canvas id="c"></canvas>` — JavaScript மூலம் graphics.', '`required`, `pattern` attributes form validation.'],
      examples: [{ title: 'கல்வி வீடியோ', content: 'பாட வீடியோக்களை video tag மூலம் காட்டலாம்.' }, { title: 'பாட ஆடியோ', content: 'பாட ஆடியோவை audio tag மூலம் காட்டலாம்.' }],
      codeExamples: [{ language: 'html', code: `<video width="400" controls>
  <source src="lesson.mp4" type="video/mp4">
  உங்கள் உலாவி video tag-ஐ ஆதரிக்கவில்லை.
</video>
<audio controls>
  <source src="song.mp3" type="audio/mpeg">
</audio>
<canvas id="myCanvas" width="200" height="100"></canvas>`, output: '[வீடியோ பிளேயர்]\n[ஆடியோ பிளேயர்]\n[காலி canvas]' }],
      practice: ['ஒரு video மற்றும் audio tag பயன்படுத்தவும்.', 'canvas element ஒன்றை சேர்க்கவும்.'],
      assignment: 'வீடியோ, ஆடியோ, மற்றும் form validation கொண்ட ஒரு முழு HTML5 பக்கம் உருவாக்கவும்.',
      interviewQuestions: ['HTML5-ல் புதிய features யாவை?', 'video tag-ன் controls attribute பயன்?', 'canvas vs svg வேறுபாடு?'],
      faqs: [{ q: 'HTML5 மற்றும் HTML4 வேறுபாடு?', a: 'HTML5-ல் semantic tags, media support, canvas, form validation, local storage போன்ற புதிய features உள்ளன.' }],
      summary: 'HTML5 video, audio, canvas, semantic elements, form validation, local storage போன்ற புதிய features கொண்டுள்ளது. நவீன வலை தளங்களுக்கு HTML5 அடிப்படை.',
      keyPoints: ['`<video>`, `<audio>` = மீடியா tags', '`<canvas>` = JavaScript graphics', 'Form validation: required, pattern, min, max', 'Local Storage API = உலாவி சேமிப்பு', 'Semantic elements = பொருள் தரும் அமைப்பு'],
    },
  ],
};
