import type { CourseSeed } from '@/data/lessonTypes';

export const javascriptSeed: CourseSeed = {
  courseId: 'javascript',
  lessons: [
    {
      number: 1,
      title: 'JS அறிமுகம்',
      titleEn: 'Introduction to JavaScript',
      introduction:
        'JavaScript (JS) என்பது வலைப்பக்கங்களை interactive ஆக்க பயன்படும் programming language. HTML அமைப்பையும் CSS வடிவமைப்பையும் கட்டுப்படுத்தி, பயனர் செயல்களுக்கு பதிலளிக்க JS உதவுகிறது. இன்று JS உலாவி, சேவையகம் (Node.js), மொபைல் ஆகிய அனைத்திலும் இயங்குகிறது.',
      objectives: [
        'JavaScript என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'JS-ஐ HTML பக்கத்தில் இணைக்க',
        'variables, console.log அடிப்படை பயன்பாடு கற்க',
      ],
      notes:
        'JavaScript ஒரு high-level, interpreted programming language. 1995-ல் Brendan Eich உருவாக்கிய இம்மொழி இன்று வலையின் முக்கிய மொழியாக உள்ளது. JS-ஐ HTML-ல் `<script>` tag மூலம் இணைக்கலாம். உலாவி JS-ஐ வரிசையாக படித்து (parse) இயக்கும். `console.log()` மூலம் Developer Tools console-ல் வெளியீடு காணலாம். JS case-sensitive ஆகும் — `name` மற்றும் `Name` வேறுபட்டவை. ஒவ்வொரு statement-ம் semicolon `;` மூலம் முடிவடையும்.',
      explanation: [
        'முதலில் VS Code போன்ற text editor திறந்து `.html` கோப்பு உருவாக்கவும்.',
        '`<script>` tag-ஐ `<body>`-ன் இறுதியில் சேர்க்கவும் — இது HTML load ஆன பின் JS-ஐ இயக்கும்.',
        '`console.log("வணக்கம்");` என எழுதி browser console-ல் வெளியீடு காணவும்.',
        'வெளிப்புற `.js` கோப்பை `<script src="script.js"></script>` மூலம் இணைக்கலாம்.',
        'Developer Tools (F12) → Console திறந்து வெளியீட்டை சரிபார்க்கவும்.',
      ],
      examples: [
        {
          title: 'வரவேற்பு செய்தி',
          content: 'வலைத்தளம் திறக்கும்போது "வணக்கம்!" என alert காட்ட JS-ஐ பயன்படுத்தலாம்.',
        },
        {
          title: 'Console டெஸ்டிங்',
          content: 'Developer Tools console-ல் `console.log()` மூலம் தரவை பரிசோதித்து பிழைகளை (bugs) கண்டறியலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `// HTML பக்கத்தில் இணைக்கப்பட்ட JS
console.log("வணக்கம், தமிழ்மதி!");
let name = "மாணவர்";
console.log("வரவேற்கிறோம் " + name);`,
          output: 'வணக்கம், தமிழ்மதி!\nவரவேற்கிறோம் மாணவர்',
        },
        {
          language: 'javascript',
          code: `// alert உடன் பயனர் அறிவிப்பு
alert("JavaScript-க்கு வரவேற்கிறோம்!");`,
          output: '[உலாவியில் "JavaScript-க்கு வரவேற்கிறோம்!" alert popup காட்டப்படுகிறது]',
        },
      ],
      practice: [
        'ஒரு HTML பக்கம் உருவாக்கி `<script>` tag மூலம் console.log வெளியீடு பார்க்கவும்.',
        'alert() மற்றும் console.log() இரண்டையும் பயன்படுத்தி வேறுபாடு காணவும்.',
      ],
      assignment: 'உங்கள் பெயர் மற்றும் ஊரை console.log மூலம் காட்டும் ஒரு HTML+JS பக்கம் உருவாக்கவும்.',
      interviewQuestions: [
        'JavaScript என்றால் என்ன? அதன் முக்கிய பயன்கள் யாவை?',
        'JavaScript-ஐ HTML-ல் எப்படி இணைப்பீர்கள்?',
        'Java மற்றும் JavaScript வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'JavaScript மற்றும் Java ஒன்றா?', a: 'இல்லை, பெயர் ஒத்திருந்தாலும் இரண்டும் வெவ்வேறு மொழிகள். Java ஒரு compiled language, JavaScript ஒரு interpreted/scripting language.' },
        { q: 'JS-ஐ Node.js இல்லாமல் கற்கலாமா?', a: 'ஆம், உலாவி console-ல் நேரடியாக JS எழுதி இயக்கலாம். Node.js சேவையக அளவில் JS-ஐ இயக்க தேவை.' },
      ],
      summary:
        'JavaScript வலைப்பக்கங்களை interactive ஆக்கும் programming language. இது `<script>` tag மூலம் HTML-ல் இணைக்கப்படுகிறது. `console.log()` மற்றும் `alert()` அடிப்படை வெளியீட்டு முறைகள் ஆகும்.',
      keyPoints: [
        'JavaScript = வலை interactive மொழி',
        '`<script>` tag மூலம் HTML-ல் இணைக்கப்படும்',
        '`console.log()` = console வெளியீடு',
        'JS case-sensitive — semicolon `;` statement முடிவு',
        'Browser + Node.js இரண்டிலும் இயங்கும்',
      ],
    },
    {
      number: 2,
      title: 'Variables & Data Types',
      titleEn: 'Variables & Data Types',
      introduction:
        'Variables என்பவை தரவை சேமித்து வைக்கும் பெயரிடப்பட்ட கொள்கலன்கள். JavaScript-ல் பல வகை data types உள்ளன — string, number, boolean, array, object போன்றவை.',
      objectives: [
        'let, const, var வேறுபாடு புரிந்துகொள்ள',
        'அடிப்படை data types கற்க',
        'type coercion அடிப்படை அறிந்துகொள்ள',
      ],
      notes:
        'Variable உருவாக்க `let` (மாற்றக்கூடிய), `const` (மாற்ற முடியாத), `var` (பழைய முறை) ஆகிய keywords பயன்படுகின்றன. Data types: `string` (உரை), `number` (எண்), `boolean` (true/false), `null` (வெறுமை), `undefined` (வரையறுக்கப்படாத), `object` (பொருள்), `array` (பட்டியல்). `typeof` operator ஒரு value-ன் type-ஐ தருகிறது. JS-ல் number ஒன்றே — int/float வேறுபாடு இல்லை. String ஒற்றை \'...\' அல்லது இரட்டை "..." மேற்கோள் கொண்டு எழுதப்படுகிறது.',
      explanation: [
        '`let name = "கணேஷ்";` — மாற்றக்கூடிய variable.',
        '`const PI = 3.14;` — மாற்ற முடியாத constant.',
        '`typeof "தமிழ்"` → `"string"`, `typeof 42` → `"number"`.',
        'ஒரே variable-ஐ `let` அல்லது `const` மீண்டும் declare செய்யக் கூடாது.',
      ],
      examples: [
        { title: 'மாணவர் தகவல்', content: 'மாணவர் பெயர் (string), வயது (number), தேர்ச்சி (boolean) ஆகியவற்றை variables-ல் சேமிக்கலாம்.' },
        { title: 'விலை கணக்கீடு', content: 'பொருள் விலை மற்றும் அளவு constants-ல் வைத்து மொத்தம் கணக்கிடலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `let name = "பார்த்தி";
const age = 20;
let isStudent = true;
console.log(typeof name);   // string
console.log(typeof age);    // number
console.log(typeof isStudent); // boolean`,
          output: 'string\nnumber\nboolean',
        },
      ],
      practice: [
        'மூன்று வெவ்வேறு data types variables உருவாக்கி typeof காட்டவும்.',
        'const variable-ஐ மாற்ற முயற்சித்து பிழை காணவும்.',
      ],
      assignment: 'உங்கள் பெயர், வயது, ஊர், மாணவரா (boolean) ஆகியவற்றை variables-ல் சேமித்து console.log மூலம் காட்டவும்.',
      interviewQuestions: [
        'let, const, var வேறுபாடு என்ன?',
        'JavaScript-ல் எத்தனை data types உள்ளன?',
        'null மற்றும் undefined வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'const object-ன் property-ஐ மாற்றலாமா?', a: 'ஆம், const object-ன் உள் property-களை மாற்றலாம். ஆனால் object-ஐ வேறு object-க்கு மறு assign செய்ய முடியாது.' },
        { q: 'var பயன்படுத்தலாமா?', a: 'தவிர்க்கவும். var-க்கு function scope உள்ளது, இது பிழைகளை உருவாக்கும். let/const block scope பயன்படுத்துவது நல்லது.' },
      ],
      summary:
        'Variables `let`, `const`, `var` மூலம் உருவாக்கப்படுகின்றன. JavaScript-ல் string, number, boolean, null, undefined, object, array ஆகிய data types உள்ளன. `typeof` operator type-ஐ தருகிறது.',
      keyPoints: [
        '`let` = மாற்றக்கூடிய, `const` = மாற்ற முடியாத',
        'Data types: string, number, boolean, null, undefined, object, array',
        '`typeof` = type காட்டும் operator',
        'number ஒன்றே — int/float வேறுபாடு இல்லை',
        'JS case-sensitive — variable பெயர்கள் கவனமாக',
      ],
    },
    {
      number: 3,
      title: 'Operators',
      titleEn: 'Operators',
      introduction:
        'Operators என்பவை values-ஐ ஒப்பிடவும், கணக்கிடவும், logic செய்யவும் பயன்படும் குறியீடுகள். எண்கணித, ஒப்பீடு, logical, assignment operators முக்கியமானவை.',
      objectives: [
        'எண்கணித மற்றும் assignment operators பயன்படுத்த',
        'ஒப்பீடு மற்றும் logical operators புரிந்துகொள்ள',
        '== மற்றும் === வேறுபாடு கற்க',
      ],
      notes:
        'Arithmetic operators: `+` (கூட்டல்), `-` (கழித்தல்), `*` (பெருக்கல்), `/` (வகுத்தல்), `%` (மீதி), `**` (அடுக்கு). Comparison operators: `==` (மதிப்பு ஒப்பீடு), `===` (மதிப்பு + type ஒப்பீடு), `!=`, `!==`, `>`, `<`, `>=`, `<=`. Logical operators: `&&` (AND), `||` (OR), `!` (NOT). Assignment: `=`, `+=`, `-=`, `*=`, `/=`. `++` மற்றும் `--` increment/decrement. எப்போதும் `===` பயன்படுத்துவது நல்லது — இது type coercion பிழைகளை தவிர்க்கிறது.',
      explanation: [
        '`5 + 3` → 8, `10 % 3` → 1 (மீதி), `2 ** 3` → 8 (அடுக்கு).',
        '`5 == "5"` → true (மதிப்பு மட்டும்), `5 === "5"` → false (type வேறு).',
        '`true && false` → false, `true || false` → true, `!true` → false.',
        '`let x = 10; x += 5;` → x இப்போது 15.',
      ],
      examples: [
        { title: 'மதிப்பெண் தேர்வு', content: 'மாணவர் மதிப்பெண் >= 50 என்றால் "தேர்ச்சி" — comparison operator பயன்பாடு.' },
        { title: 'Login சரிபார்ப்பு', content: 'username மற்றும் password இரண்டும் சரி என்றால் login — `&&` (AND) operator பயன்பாடு.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `let a = 10, b = 3;
console.log(a + b);  // 13
console.log(a % b);  // 1
console.log(a === b); // false
console.log(a > b && b > 0); // true
let score = 75;
console.log(score >= 50 ? "தேர்ச்சி" : "தோல்வி");`,
          output: '13\n1\nfalse\ntrue\nதேர்ச்சி',
        },
      ],
      practice: [
        'இரண்டு எண்கள் கொண்டு அனைத்து arithmetic operators சோதிக்கவும்.',
        '== மற்றும் === வேறுபாட்டை உதாரணம் கொண்டு காட்டவும்.',
      ],
      assignment: 'ஒரு மாணவரின் மூன்று பாட மதிப்பெண்கள் எடுத்து, சராசரி கணக்கிட்டு >= 50 என்றால் "தேர்ச்சி" எனவும் இல்லையென்றால் "தோல்வி" எனவும் காட்டும் program எழுதவும்.',
      interviewQuestions: [
        '== மற்றும் === வேறுபாடு என்ன?',
        'typeof null என்ன தரும்? ஏன்?',
        '&& மற்றும் || வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: '== மற்றும் === எது பயன்படுத்தலாம்?', a: 'எப்போதும் === பயன்படுத்தவும். இது type-உம் மதிப்பும் ஒப்பிடுவதால் பிழை குறைவு.' },
        { q: '% (modulo) operator பயன் என்ன?', a: 'வகுத்தலின் மீதியை தரும். ஒரு எண் இரட்டை/ஒற்றை என காண `n % 2` பயன்படுகிறது.' },
      ],
      summary:
        'Operators values-ஐ கையாள உதவுகின்றன. Arithmetic கணக்கீடு, comparison ஒப்பீடு, logical தர்க்கம் செய்கின்றன. `===` பயன்படுத்துவது நல்ல practice.',
      keyPoints: [
        'Arithmetic: +, -, *, /, %, **',
        'Comparison: == (மதிப்பு), === (மதிப்பு + type)',
        'Logical: && (AND), || (OR), ! (NOT)',
        'Assignment: =, +=, -=, *=, /=',
        'எப்போதும் === பயன்படுத்தவும்',
      ],
    },
    {
      number: 4,
      title: 'Functions',
      titleEn: 'Functions',
      introduction:
        'Function என்பது மீண்டும் மீண்டும் பயன்படுத்தக்கூடிய குறியீட்டு தொகுதி. இது input (parameters) எடுத்து output (return) தருகிறது. Function-ஐ ஒருமுறை எழுதி பல இடங்களில் அழைக்கலாம்.',
      objectives: [
        'function declaration மற்றும் call புரிந்துகொள்ள',
        'parameters மற்றும் return values கற்க',
        'arrow functions அடிப்படை அறிந்துகொள்ள',
      ],
      notes:
        'Function உருவாக்க `function name(params) { ... }` என எழுதுகிறோம். அழைக்க `name(args)` என அழைக்கிறோம். Parameters என்பவை function-ன் input-கள். `return` keyword output-ஐ தருகிறது — return இல்லையென்றால் `undefined` தரப்படும். Default parameters: `function greet(name = "நண்பர்")`. Arrow function: `(a, b) => a + b` — சுருக்கமான எழுத்து முறை. Function-னுள் உள்ள variables local scope கொண்டவை. Function expression மூலம் variable-லும் function சேமிக்கலாம்: `const add = function(a,b){return a+b};`.',
      explanation: [
        '`function greet(name) { return "வணக்கம் " + name; }` — function உருவாக்கம்.',
        '`greet("கணேஷ்")` — function-ஐ அழைத்து "வணக்கம் கணேஷ்" பெறுதல்.',
        '`const add = (a, b) => a + b;` — arrow function சுருக்க முறை.',
        'return இல்லாவிட்டால் function `undefined` தரும்.',
      ],
      examples: [
        { title: 'வரிசை சராசரி', content: 'மூன்று மதிப்பெண்கள் எடுத்து சராசரி தரும் function எழுதலாம்.' },
        { title: 'வரவேற்பு', content: 'பயனர் பெயர் எடுத்து வரவேற்பு செய்தி தரும் greet function உருவாக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `function add(a, b) {
  return a + b;
}
console.log(add(5, 3)); // 8

// Arrow function
const square = (n) => n * n;
console.log(square(4)); // 16

function greet(name = "நண்பர்") {
  return "வணக்கம், " + name + "!";
}
console.log(greet("பார்த்தி"));`,
          output: '8\n16\nவணக்கம், பார்த்தி!',
        },
      ],
      practice: [
        'இரண்டு எண்கள் பெருக்கும் function எழுதவும்.',
        'arrow function மூலம் ஒரு எண் இரட்டையா என காண்பது எழுதவும்.',
      ],
      assignment: 'ஒரு function எழுதி, மாணவரின் மூன்று மதிப்பெண்கள் எடுத்து சராசரி மற்றும் "தேர்ச்சி/தோல்வி" இரண்டையும் return செய்யவும்.',
      interviewQuestions: [
        'function declaration மற்றும் function expression வேறுபாடு என்ன?',
        'arrow function மற்றும் regular function வேறுபாடு என்ன?',
        'parameter மற்றும் argument வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'return இல்லாமல் function எழுதலாமா?', a: 'ஆம், ஆனால் அது undefined தரும். side effect (console.log, DOM update) மட்டும் செய்யும் function-களுக்கு return தேவையில்லை.' },
        { q: 'default parameter பயன் என்ன?', a: 'argument கொடுக்கப்படாவிட்டால் default மதிப்பு பயன்படும்: `function f(x = 10)` — f() என அழைத்தால் x=10.' },
      ],
      summary:
        'Function மீண்டும் பயன்படுத்தக்கூடிய குறியீட்டு தொகுதி. parameters input, return output தருகிறது. Arrow function `(=>)` சுருக்க முறையாகும்.',
      keyPoints: [
        '`function name(params) { return ...; }`',
        'call: `name(args)`',
        'return இல்லை என்றால் undefined',
        'Arrow function: `(a, b) => a + b`',
        'Default parameter: `name = "default"`',
      ],
    },
    {
      number: 5,
      title: 'Arrays',
      titleEn: 'Arrays',
      introduction:
        'Array என்பது பல values-ஐ ஒரே variable-ல் வரிசையாக சேமிக்கும் data structure. ஒவ்வொரு உருப்படியும் index (0 இலிருந்து தொடங்கும்) மூலம் அணுகப்படுகிறது.',
      objectives: [
        'array உருவாக்கி index மூலம் access செய்ய',
        'push, pop, map, filter போன்ற methods கற்க',
        'array iteration (forEach, map) புரிந்துகொள்ள',
      ],
      notes:
        'Array உருவாக்க `let arr = [10, 20, 30];` என எழுதுகிறோம். முதல் உருப்படி `arr[0]`, இறுதி `arr[arr.length - 1]`. `arr.length` உருப்படி எண்ணிக்கை தருகிறது. முக்கிய methods: `push()` (இறுதியில் சேர்க்க), `pop()` (இறுதியை நீக்க), `unshift()` (முதலில் சேர்க்க), `shift()` (முதலை நீக்க). `map()` ஒவ்வொரு உருப்படியையும் மாற்றி new array தரும். `filter()` நிபந்தனை பூர்த்தியான உருப்படிகளை தரும். `forEach()` ஒவ்வொரு உருப்படியையும் loop செய்யும். Array-ல் வெவ்வேறு data types கலந்து இருக்கலாம்.',
      explanation: [
        '`let fruits = ["ஆப்பிள்", "மா", "வாழை"];` — array உருவாக்கம்.',
        '`fruits[0]` → "ஆப்பிள்", `fruits.length` → 3.',
        '`fruits.push("பலா");` — இறுதியில் சேர்க்கிறது.',
        '`let big = nums.filter(n => n > 10);` — 10-ஐ விட பெரிய எண்கள்.',
      ],
      examples: [
        { title: 'மாணவர் பட்டியல்', content: 'மாணவர்களின் பெயர்களை array-ல் சேமித்து forEach மூலம் ஒவ்வொருவராக காட்டலாம்.' },
        { title: 'மதிப்பெண் வடிகட்டல்', content: 'மதிப்பெண்கள் array-ல் வைத்து filter மூலம் தேர்ச்சி பெற்றவர்களை பிரிக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `let scores = [45, 78, 90, 33, 67];
console.log(scores[0]); // 45
scores.push(88);
console.log(scores.length); // 6

let passed = scores.filter(s => s >= 50);
console.log(passed); // [78, 90, 67, 88]

let doubled = scores.map(s => s * 2);
console.log(doubled);`,
          output: '45\n6\n[78, 90, 67, 88]\n[90, 156, 180, 66, 134, 176]',
        },
      ],
      practice: [
        'ஐந்து பழங்கள் array உருவாக்கி push/pop சோதிக்கவும்.',
        'எண் array எடுத்து filter மூலம் இரட்டை எண்களை பிரிக்கவும்.',
      ],
      assignment: 'பத்து மாணவர் மதிப்பெண்கள் array உருவாக்கி, filter மூலம் தேர்ச்சி பெற்றவர்கள், map மூலம் ஒவ்வொரு மதிப்பெண்ணும் 2 ஆல் பெருக்கிய புதிய array — இரண்டையும் காட்டவும்.',
      interviewQuestions: [
        'map மற்றும் filter வேறுபாடு என்ன?',
        'array length எப்படி காண்பது?',
        'push மற்றும் unshift வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'map original array-ஐ மாற்றுமா?', a: 'இல்லை, map புதிய array தரும். original array மாறாது. இது immutable method.' },
        { q: 'array-ல் வெவ்வேறு type values வைக்கலாமா?', a: 'ஆம், JS array heterogeneous — `[1, "ஆப்பிள்", true]` சாத்தியம். ஆனால் ஒரே type வைப்பது நல்ல practice.' },
      ],
      summary:
        'Array பல values-ஐ வரிசையாக சேமிக்கிறது. Index 0 இலிருந்து தொடங்கும். push, pop, map, filter, forEach முக்கிய methods. map புதிய array, filter நிபந்தனை உருப்படிகள் தரும்.',
      keyPoints: [
        '`let arr = [10, 20, 30];` — array உருவாக்கம்',
        'Index 0 இலிருந்து தொடங்கும்',
        '`push()` சேர்க்க, `pop()` நீக்க',
        '`map()` மாற்றி new array, `filter()` நிபந்தனை array',
        '`arr.length` — உருப்படி எண்ணிக்கை',
      ],
    },
    {
      number: 6,
      title: 'Objects',
      titleEn: 'Objects',
      introduction:
        'Object என்பது key-value pairs கொண்ட data structure. ஒரு பொருளின் பல பண்புகளை (properties) ஒன்றாக சேமிக்க object பயன்படுகிறது. உதாரணம்: மாணவர் பெயர், வயது, ஊர்.',
      objectives: [
        'object உருவாக்கி property access செய்ய',
        'dot மற்றும் bracket notation கற்க',
        'object methods மற்றும் nested objects புரிந்துகொள்ள',
      ],
      notes:
        'Object உருவாக்க `let obj = { key: value };` என எழுதுகிறோம். Property access: `obj.key` (dot notation) அல்லது `obj["key"]` (bracket notation). Bracket notation variable key-க்கு தேவை. Object-ல் function-ஐ method என சேமிக்கலாம்: `greet() { ... }`. Nested object: `let user = { name: "கணேஷ்", address: { city: "சென்னை" } }`. Property சேர்க்க: `obj.newKey = value`. Property நீக்க: `delete obj.key`. `Object.keys(obj)` அனைத்து keys-ஐ array ஆக தரும். Object literal முறை `{}` மிகவும் பொதுவானது.',
      explanation: [
        '`let student = { name: "பார்த்தி", age: 20, city: "மதுரை" };` — object உருவாக்கம்.',
        '`student.name` → "பார்த்தி", `student["age"]` → 20.',
        '`student.email = "p@x.com";` — புதிய property சேர்க்கிறது.',
        '`Object.keys(student)` → ["name", "age", "city", "email"].',
      ],
      examples: [
        { title: 'மாணவர் பதிவேடு', content: 'மாணவர் பெயர், வயது, ஊர், மதிப்பெண் ஆகியவற்றை ஒரு object-ல் சேமிக்கலாம்.' },
        { title: 'பொருள் விவரம்', content: 'கடை பொருள் பெயர், விலை, stock ஆகியவற்றை object-ல் வைத்து நிர்வாகம் செய்யலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `let student = {
  name: "கணேஷ்",
  age: 21,
  city: "சென்னை",
  subjects: ["JS", "HTML", "CSS"],
  greet() {
    return "வணக்கம், " + this.name;
  }
};
console.log(student.name); // கணேஷ்
console.log(student.greet()); // வணக்கம், கணேஷ்
console.log(Object.keys(student));`,
          output: 'கணேஷ்\nவணக்கம், கணேஷ்\n["name", "age", "city", "subjects", "greet"]',
        },
      ],
      practice: [
        'ஒரு மாணவர் object உருவாக்கி மூன்று properties காட்டவும்.',
        'object-ல் ஒரு method சேர்த்து அதை அழைக்கவும்.',
      ],
      assignment: 'மூன்று மாணவர்களின் object array உருவாக்கி, ஒவ்வொருவரின் பெயர் மற்றும் வயதை loop மூலம் காட்டும் program எழுதவும்.',
      interviewQuestions: [
        'dot notation மற்றும் bracket notation வேறுபாடு என்ன?',
        'Object.keys() பயன் என்ன?',
        'object method-ல் `this` என்ன குறிக்கிறது?',
      ],
      faqs: [
        { q: 'object property பெயர் space கொண்டிருந்தால்?', a: 'dot notation வேலை செய்யாது. bracket notation `obj["my property"]` பயன்படுத்த வேண்டும்.' },
        { q: 'object மற்றும் array வேறுபாடு?', a: 'Array வரிசை ordered list (index access). Object key-value pairs (named access). பண்புகளுக்கு object, வரிசைக்கு array.' },
      ],
      summary:
        'Object key-value pairs கொண்ட data structure. Property access `obj.key` அல்லது `obj["key"]`. Object-ல் method சேமிக்கலாம். `Object.keys()` அனைத்து keys-ஐ தரும்.',
      keyPoints: [
        '`{ key: value }` — object literal',
        'Dot: `obj.key`, Bracket: `obj["key"]`',
        'Property சேர்க்க: `obj.newKey = value`',
        'Object method: `this` object-ஐ குறிக்கும்',
        '`Object.keys(obj)` — keys array',
      ],
    },
    {
      number: 7,
      title: 'DOM Manipulation',
      titleEn: 'DOM Manipulation',
      introduction:
        'DOM (Document Object Model) என்பது HTML பக்கத்தின் tree அமைப்பு. JavaScript மூலம் DOM elements-ஐ தேடி, உள்ளடக்கம் மற்றும் style மாற்றலாம். இதுதான் dynamic பக்கங்களின் அடிப்படை.',
      objectives: [
        'getElementById, querySelector மூலம் element தேட',
        'innerHTML, textContent, style மாற்ற',
        'createElement, appendChild மூலம் element சேர்க்க',
      ],
      notes:
        'Element தேட: `document.getElementById("id")`, `document.querySelector(".class")`, `document.querySelectorAll("p")`. உள்ளடக்கம் மாற்ற: `element.textContent = "..."`, `element.innerHTML = "<b>...</b>"`. Style மாற்ற: `element.style.color = "red"`. Class மாற்ற: `element.classList.add("active")`, `classList.remove()`, `classList.toggle()`. புதிய element உருவாக்க: `document.createElement("div")`, பின் `parent.appendChild(child)`. Attribute: `element.setAttribute("src", "img.png")`. DOM manipulation எப்போதும் script tag HTML-ன் இறுதியில் இருக்க வேண்டும் — இல்லையென்றால் element கிடைக்காது.',
      explanation: [
        '`document.getElementById("title")` — id "title" கொண்ட element தேடுதல்.',
        '`element.textContent = "புதிய உரை";` — உரை மாற்றம்.',
        '`element.style.backgroundColor = "yellow";` — style மாற்றம்.',
        '`let btn = document.createElement("button"); document.body.appendChild(btn);` — புதிய element சேர்க்க.',
      ],
      examples: [
        { title: 'கவுண்டர்', content: 'பொத்தான் click செய்தால் எண் அதிகரிக்க — textContent மற்றும் event பயன்பாடு.' },
        { title: 'theme toggle', content: 'பக்கத்தின் background color மாற்ற classList.toggle மூலம் செய்யலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `// HTML: <h1 id="title">பழைய தலைப்பு</h1>
let title = document.getElementById("title");
title.textContent = "புதிய தலைப்பு";
title.style.color = "blue";

let para = document.createElement("p");
para.textContent = "JS மூலம் சேர்க்கப்பட்ட பத்தி";
document.body.appendChild(para);`,
          output: '[பக்கத்தில் h1 "புதிய தலைப்பு" (நீல) மாறி, புதிய <p> சேர்க்கப்படுகிறது]',
        },
      ],
      practice: [
        'ஒரு heading element textContent மாற்றி பார்க்கவும்.',
        'createElement மூலம் ஒரு <li> உருவாக்கி list-ல் சேர்க்கவும்.',
      ],
      assignment: 'ஒரு பக்கத்தில் பொத்தான் வைத்து, click செய்தால் ஒரு heading-ன் உரையையும் color-ஐயும் மாற்றும் program எழுதவும்.',
      interviewQuestions: [
        'getElementById மற்றும் querySelector வேறுபாடு என்ன?',
        'innerHTML மற்றும் textContent வேறுபாடு என்ன?',
        'classList.add மற்றும் classList.toggle வேறுபாடு?',
      ],
      faqs: [
        { q: 'querySelector null தந்தால் ஏன்?', a: 'அந்த selector கொண்ட element இல்லை அல்லது script HTML load ஆகும் முன் இயங்குகிறது. script-ஐ body இறுதியில் வைக்கவும்.' },
        { q: 'innerHTML XSS பிழை உண்டா?', a: 'ஆம், user input-ஐ innerHTML-ல் நேரடி சேர்த்தால் XSS risk. textContent பயன்படுத்துவது பாதுகாப்பானது.' },
      ],
      summary:
        'DOM HTML-ன் tree அமைப்பு. getElementById, querySelector மூலம் element தேடி, textContent, style, classList மூலம் மாற்றலாம். createElement + appendChild மூலம் புதிய element சேர்க்கலாம்.',
      keyPoints: [
        '`document.getElementById("id")` — element தேடுதல்',
        '`element.textContent` — உரை மாற்றம்',
        '`element.style.property` — style மாற்றம்',
        '`classList.add/remove/toggle` — class மாற்றம்',
        '`createElement` + `appendChild` — புதிய element',
      ],
    },
    {
      number: 8,
      title: 'Events',
      titleEn: 'Events',
      introduction:
        'Event என்பது பயனர் அல்லது உலாவி செய்யும் செயல் — click, keypress, mouseover, load போன்றவை. JavaScript event listener மூலம் இந்த செயல்களுக்கு பதிலளிக்கிறது.',
      objectives: [
        'addEventListener மூலம் event கையாள',
        'click, input, keydown போன்ற events கற்க',
        'event object மற்றும் preventDefault புரிந்துகொள்ள',
      ],
      notes:
        'Event listener சேர்க்க: `element.addEventListener("click", function)`. முக்கிய events: `click`, `dblclick`, `mouseover`, `mouseout`, `keydown`, `keyup`, `submit`, `change`, `input`, `load`. Event object (`e`) event பற்றிய தகவல் தரும் — `e.target` (செயல் நிகழ்ந்த element), `e.key` (அழுத்திய key). `e.preventDefault()` default செயலை தடுக்கிறது — உதாரணம் form submit தடுக்க. Inline event handler `onclick` attribute பழைய முறை — addEventListener பயன்படுத்துவது நல்லது. ஒரு element-ல் பல listeners சேர்க்கலாம்.',
      explanation: [
        '`btn.addEventListener("click", () => { ... });` — click event listener.',
        '`input.addEventListener("input", (e) => { console.log(e.target.value); });` — typing event.',
        '`e.preventDefault();` — form submit default refresh தடுக்க.',
        '`document.addEventListener("keydown", (e) => { ... });` — keyboard event.',
      ],
      examples: [
        { title: 'கவுண்டர் பொத்தான்', content: 'பொத்தான் click செய்தால் எண் அதிகரிக்க — click event + DOM update.' },
        { title: 'form validation', content: 'form submit event-ல் input சரிபார்த்து, பிழை இருந்தால் preventDefault செய்யலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `// HTML: <button id="btn">Click</button>
//       <p id="count">0</p>
let btn = document.getElementById("btn");
let count = document.getElementById("count");
let n = 0;
btn.addEventListener("click", () => {
  n++;
  count.textContent = n;
});

document.addEventListener("keydown", (e) => {
  console.log("அழுத்திய key: " + e.key);
});`,
          output: '[பொத்தான் click தவணை எண் அதிகரிக்கும்; key அழுத்தினால் console-ல் key பெயர்]',
        },
      ],
      practice: [
        'ஒரு பொத்தான் click event listener சேர்த்து alert காட்டவும்.',
        'input field-ல் typing செய்தால் console-ல் value காட்டவும்.',
      ],
      assignment: 'ஒரு form உருவாக்கி, submit event-ல் preventDefault செய்து, input values-ஐ console-ல் காட்டும் program எழுதவும்.',
      interviewQuestions: [
        'addEventListener மற்றும் onclick attribute வேறுபாடு?',
        'event.preventDefault() பயன் என்ன?',
        'e.target என்ன குறிக்கிறது?',
      ],
      faqs: [
        { q: 'ஒரு element-ல் பல click listeners சேர்க்கலாமா?', a: 'ஆம், addEventListener மூலம் பல listeners சேர்க்கலாம் — அனைத்தும் இயங்கும். onclick attribute ஒன்றே மட்டும்.' },
        { q: 'event bubbling என்றால் என்ன?', a: 'உள் element event வெளி element-க்கும் பரவும். e.stopPropagation() மூலம் தடுக்கலாம்.' },
      ],
      summary:
        'Event பயனர்/உலாவி செயல். addEventListener மூலம் event கையாளப்படுகிறது. Event object (`e`) தகவல் தருகிறது. preventDefault default செயலை தடுக்கிறது.',
      keyPoints: [
        '`addEventListener("event", handler)` — event listener',
        'Events: click, keydown, input, submit, mouseover',
        '`e.target` — செயல் நிகழ்ந்த element',
        '`e.preventDefault()` — default செயல் தடுப்பு',
        'ஒரு element-ல் பல listeners சாத்தியம்',
      ],
    },
    {
      number: 9,
      title: 'Async & Promises',
      titleEn: 'Async & Promises',
      introduction:
        'Asynchronous (async) programming என்பது நீண்ட நேரம் எடுக்கும் செயல்களை (API call, timer) மற்ற குறியீடு இயங்குவதை தடுக்காமல் செய்யும் முறை. Promise மற்றும் async/await இதற்கு பயன்படுகின்றன.',
      objectives: [
        'setTimeout, setInterval புரிந்துகொள்ள',
        'Promise (resolve, reject, then, catch) கற்க',
        'async/await அடிப்படை பயன்பாடு கற்க',
      ],
      notes:
        'setTimeout(fn, ms) ms மில்லிசெகண்ட் கழித்து fn-ஐ இயக்கும். setInterval(fn, ms) ஒவ்வொரு ms-உம் fn-ஐ repeat செய்யும். Promise மூன்று நிலை: pending (நிலுவை), fulfilled (வெற்றி), rejected (தோல்வி). Promise உருவாக்க: `new Promise((resolve, reject) => { ... })`. நுகர்வு: `promise.then(result).catch(error)`. async/await என்பது Promise-ஐ synchronous போல எழுதும் சுருக்க முறை: `async function fetchData() { let data = await fetch(url); }`. await Promise resolve ஆகும் வரை காத்திருக்கும். Fetch API: `fetch(url).then(r => r.json())` network request செய்ய பயன்படுகிறது.',
      explanation: [
        '`setTimeout(() => console.log("3 வினாடி"), 3000);` — 3 வினாடி கழித்து வெளியீடு.',
        '`new Promise((resolve, reject) => { ... })` — Promise உருவாக்கம்.',
        '`promise.then(data => ...).catch(err => ...)` — Promise நுகர்வு.',
        '`async function f() { let res = await fetch(url); }` — async/await முறை.',
      ],
      examples: [
        { title: 'API தரவு', content: 'வானிலை API-லிருந்து தரவு fetch மூலம் பெற்று async/await மூலம் காட்டலாம்.' },
        { title: 'timer', content: 'வினாடி கணக்கிடும் கடிகாரம் setInterval மூலம் உருவாக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `// Promise உதாரணம்
let checkPass = new Promise((resolve, reject) => {
  let score = 65;
  if (score >= 50) resolve("தேர்ச்சி");
  else reject("தோல்வி");
});
checkPass
  .then(msg => console.log(msg))
  .catch(err => console.log(err));

// async/await
async function getData() {
  try {
    let res = await fetch("https://api.example.com/data");
    let data = await res.json();
    console.log(data);
  } catch (e) {
    console.log("பிழை: " + e);
  }
}`,
          output: 'தேர்ச்சி',
        },
      ],
      practice: [
        'setTimeout மூலம் 2 வினாடி கழித்து console.log காட்டவும்.',
        'ஒரு Promise உருவாக்கி then/catch மூலம் நுகர்ந்து பார்க்கவும்.',
      ],
      assignment: 'async function ஒன்று எழுதி, JSONPlaceholder API-லிருந்து user தரவு fetch மூலம் பெற்று console-ல் காட்டவும் (try/catch பயன்படுத்தவும்).',
      interviewQuestions: [
        'Promise மூன்று நிலைகள் யாவை?',
        'callback hell என்றால் என்ன? அதை Promise எப்படி தவிர்க்கிறது?',
        'async/await மற்றும் Promise.then வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'await ஒருமுறை தோல்வி ஆனால்?', a: 'try/catch block-ல் await வைத்தால் reject ஆனால் catch-க்கு செல்லும். இல்லையென்றால் unhandled rejection error.' },
        { q: 'Promise.all பயன் என்ன?', a: 'பல Promises-ஐ ஒன்றாக இயக்கி அனைத்தும் resolve ஆனால் ஒரே result array தரும். ஒன்று reject ஆனால் உடன் reject.' },
      ],
      summary:
        'Async programming நீண்ட செயல்களை non-blocking ஆக செய்யும். Promise resolve/reject மூலம் result தருகிறது. async/await Promise-ஐ synchronous போல எழுத உதவுகிறது.',
      keyPoints: [
        '`setTimeout(fn, ms)` — தாமத இயக்கம்',
        'Promise நிலை: pending, fulfilled, rejected',
        '`.then()` resolve, `.catch()` reject கையாள்கிறது',
        '`async/await` — Promise சுருக்க முறை',
        '`fetch(url)` — network request',
      ],
    },
    {
      number: 10,
      title: 'ES6+ Features',
      titleEn: 'ES6+ Features',
      introduction:
        'ES6 (ECMAScript 2015) மற்றும் அதற்கு பிற்பட்ட பதிப்புகள் JavaScript-ல் பல modern features சேர்த்துள்ளன. let/const, arrow functions, template literals, destructuring, spread/rest, modules முக்கியமானவை.',
      objectives: [
        'template literals மற்றும் destructuring பயன்படுத்த',
        'spread/rest operator புரிந்துகொள்ள',
        'ES modules (import/export) அடிப்படை கற்க',
      ],
      notes:
        'Template literals: backtick `` ` `` கொண்டு string எழுத, `${variable}` மூலம் variable interpolation: `` `வணக்கம், ${name}` ``. Destructuring: array/object-லிருந்து values பிரித்தெடுக்க — `const {name, age} = user;` அல்லது `const [a, b] = arr;`. Spread operator `...`: array/object விரிவாக்க — `let merged = [...arr1, ...arr2];`. Rest operator `...`: மீதி args சேகரிக்க — `function sum(...nums) {}`. ES modules: `export const x = 1;` மற்றொரு கோப்பில் `import { x } from "./file.js";`. Default export: `export default function() {}`. Optional chaining `?.` மற்றும் nullish coalescing `??` புதிய features. இவை code-ஐ சுருக்கமாகவும் readable-ஆகவும் ஆக்குகின்றன.',
      explanation: [
        '`` `வயது: ${age}` `` — template literal interpolation.',
        '`const {name, age} = student;` — object destructuring.',
        '`let copy = [...arr];` — spread (array copy), `function f(...args)` — rest.',
        '`import { add } from "./math.js";` — ES module import.',
      ],
      examples: [
        { title: 'மாணவர் செய்தி', content: 'template literal மூலம் `${name} வயது ${age}` என சுருக்கமாக string உருவாக்கலாம்.' },
        { title: 'array merge', content: 'இரண்டு arrays-ஐ `[...a, ...b]` spread operator மூலம் ஒன்றாக இணைக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'javascript',
          code: `// Template literal
let name = "கணேஷ்", age = 20;
console.log(\`\${name} வயது \${age}\`);

// Destructuring
const student = { name: "பார்த்தி", city: "மதுரை" };
const { name: sName, city } = student;
console.log(sName, city);

// Spread & Rest
let a = [1, 2], b = [3, 4];
let merged = [...a, ...b];
console.log(merged);

function sum(...nums) {
  return nums.reduce((t, n) => t + n, 0);
}
console.log(sum(1, 2, 3, 4));`,
          output: 'கணேஷ் வயது 20\nபார்த்தி மதுரை\n[1, 2, 3, 4]\n10',
        },
      ],
      practice: [
        'template literal மூலம் உங்கள் விவர string உருவாக்கவும்.',
        'ஒரு object destructuring மூலம் properties பிரித்தெடுக்கவும்.',
      ],
      assignment: 'template literals, destructuring, மற்றும் spread operator மூன்றையும் பயன்படுத்தி இரண்டு மாணவர் objects-ஐ merge செய்து செய்தி காட்டும் program எழுதவும்.',
      interviewQuestions: [
        'template literals மற்றும் string concatenation வேறுபாடு?',
        'spread மற்றும் rest operator வேறுபாடு என்ன?',
        'default export மற்றும் named export வேறுபாடு?',
      ],
      faqs: [
        { q: 'optional chaining `?.` பயன் என்ன?', a: 'nested property access-ல் ஒன்று undefined என்றால் error இல்லாமல் undefined தரும்: `user?.address?.city`.' },
        { q: 'nullish coalescing `??` மற்றும் `||` வேறுபாடு?', a: '`||` எல்லா falsy values (0, "", null) க்கும் fallback தரும். `??` null/undefined மட்டும் fallback தரும் — 0 அல்லது "" valid value.' },
      ],
      summary:
        'ES6+ modern JavaScript features: template literals (string interpolation), destructuring (values பிரித்தெடுப்பு), spread/rest operator, ES modules (import/export). இவை code-ஐ சுருக்கமாகவும் readable-ஆகவும் ஆக்குகின்றன.',
      keyPoints: [
        'Template literals: backtick + `${var}`',
        'Destructuring: `const {a, b} = obj` / `const [x, y] = arr`',
        'Spread `...arr` = விரிவாக்கம், Rest `...args` = சேகரிப்பு',
        'ES modules: `import` / `export` / `export default`',
        'Optional chaining `?.` + nullish coalescing `??`',
      ],
    },
  ],
};
