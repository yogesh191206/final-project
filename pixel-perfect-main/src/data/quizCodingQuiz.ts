import type { QuizQuestion } from '@/types';

export const quizCodingQuizQuestions: QuizQuestion[] = [
  {
    "id": "qcd-l1-q1",
    "type": "mcq",
    "question": "HTML என்பதன் விரிவாக்கம் என்ன?",
    "options": [
      "HyperText Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Link",
      "Home Tool Markup Language"
    ],
    "correctAnswer": "HyperText Markup Language",
    "explanation": "HyperText Markup Language என்பதே சரி."
  },
  {
    "id": "qcd-l1-q2",
    "type": "mcq",
    "question": "வலைப்பக்கத்தின் தலைப்பை காட்டும் tag எது?",
    "options": [
      "<title>",
      "<head>",
      "<meta>",
      "<caption>"
    ],
    "correctAnswer": "<title>",
    "explanation": "<title> உலாவி தாவலில் தலைப்பை காட்டும்."
  },
  {
    "id": "qcd-l1-q3",
    "type": "mcq",
    "question": "மிகப்பெரிய தலைப்பு tag எது?",
    "options": [
      "<h1>",
      "<h6>",
      "<big>",
      "<header>"
    ],
    "correctAnswer": "<h1>",
    "explanation": "<h1> மிக முக்கிய தலைப்பு."
  },
  {
    "id": "qcd-l1-q4",
    "type": "mcq",
    "question": "இணைப்பு உருவாக்க பயன்படும் tag எது?",
    "options": [
      "<a>",
      "<link>",
      "<href>",
      "<url>"
    ],
    "correctAnswer": "<a>",
    "explanation": "<a href=...> இணைப்பை உருவாக்கும்."
  },
  {
    "id": "qcd-l1-q5",
    "type": "mcq",
    "question": "படம் சேர்க்க பயன்படும் tag எது?",
    "options": [
      "<img>",
      "<picture> மட்டும்",
      "<image>",
      "<src>"
    ],
    "correctAnswer": "<img>",
    "explanation": "<img src=... alt=...> படம் சேர்க்கும்."
  },
  {
    "id": "qcd-l1-q6",
    "type": "mcq",
    "question": "வரிசை எண் கொண்ட பட்டியல் tag எது?",
    "options": [
      "<ol>",
      "<ul>",
      "<li>",
      "<dl>"
    ],
    "correctAnswer": "<ol>",
    "explanation": "<ol> ordered list."
  },
  {
    "id": "qcd-l1-q7",
    "type": "mcq",
    "question": "HTML5 அறிவிப்பு எது?",
    "options": [
      "<!DOCTYPE html>",
      "<html5>",
      "<doctype5>",
      "<!HTML>"
    ],
    "correctAnswer": "<!DOCTYPE html>",
    "explanation": "<!DOCTYPE html> HTML5-ஐ குறிக்கும்."
  },
  {
    "id": "qcd-l1-q8",
    "type": "mcq",
    "question": "படத்திற்கு மாற்று உரை தரும் பண்பு எது?",
    "options": [
      "alt",
      "title",
      "src",
      "name"
    ],
    "correctAnswer": "alt",
    "explanation": "alt பண்பு மாற்று உரையை தரும்."
  },
  {
    "id": "qcd-l1-q9",
    "type": "mcq",
    "question": "படிவம் (form) உருவாக்கும் tag எது?",
    "options": [
      "<form>",
      "<input> மட்டும்",
      "<field>",
      "<submit>"
    ],
    "correctAnswer": "<form>",
    "explanation": "<form> படிவத்தை உருவாக்கும்."
  },
  {
    "id": "qcd-l1-q10",
    "type": "mcq",
    "question": "semantic tag எது?",
    "options": [
      "<article>",
      "<div>",
      "<span>",
      "<b>"
    ],
    "correctAnswer": "<article>",
    "explanation": "<article> பொருள் தரும் semantic tag."
  },
  {
    "id": "qcd-l2-q1",
    "type": "mcq",
    "question": "CSS என்பதன் விரிவாக்கம் என்ன?",
    "options": [
      "Cascading Style Sheets",
      "Computer Style System",
      "Creative Style Sheet",
      "Coded Style Syntax"
    ],
    "correctAnswer": "Cascading Style Sheets",
    "explanation": "Cascading Style Sheets."
  },
  {
    "id": "qcd-l2-q2",
    "type": "mcq",
    "question": "class selector-ஐ குறிக்கும் குறியீடு எது?",
    "options": [
      ".",
      "#",
      "*",
      "@"
    ],
    "correctAnswer": ".",
    "explanation": "புள்ளி (.) class-ஐ குறிக்கும்."
  },
  {
    "id": "qcd-l2-q3",
    "type": "mcq",
    "question": "id selector-ஐ குறிக்கும் குறியீடு எது?",
    "options": [
      "#",
      ".",
      "%",
      "&"
    ],
    "correctAnswer": "#",
    "explanation": "# id-ஐ குறிக்கும்."
  },
  {
    "id": "qcd-l2-q4",
    "type": "mcq",
    "question": "box model-இல் உள்ளடக்கத்திற்கும் border-க்கும் இடையே உள்ளது எது?",
    "options": [
      "padding",
      "margin",
      "outline",
      "gap"
    ],
    "correctAnswer": "padding",
    "explanation": "padding உள்ளே இருக்கும் இடைவெளி."
  },
  {
    "id": "qcd-l2-q5",
    "type": "mcq",
    "question": "உறுப்புக்கு வெளியே இடைவெளி தருவது எது?",
    "options": [
      "margin",
      "padding",
      "border",
      "align"
    ],
    "correctAnswer": "margin",
    "explanation": "margin வெளிப்புற இடைவெளி."
  },
  {
    "id": "qcd-l2-q6",
    "type": "mcq",
    "question": "flex container உருவாக்கும் பண்பு எது?",
    "options": [
      "display: flex",
      "position: flex",
      "flow: flex",
      "layout: flex"
    ],
    "correctAnswer": "display: flex",
    "explanation": "display:flex பயன்படுகிறது."
  },
  {
    "id": "qcd-l2-q7",
    "type": "mcq",
    "question": "responsive design-க்கு பயன்படுவது எது?",
    "options": [
      "media query",
      "hover",
      "z-index",
      "float"
    ],
    "correctAnswer": "media query",
    "explanation": "@media query திரை அளவுக்கேற்ப பாணி தரும்."
  },
  {
    "id": "qcd-l2-q8",
    "type": "mcq",
    "question": "எழுத்து அளவை மாற்றும் பண்பு எது?",
    "options": [
      "font-size",
      "text-size",
      "font-style",
      "size"
    ],
    "correctAnswer": "font-size",
    "explanation": "font-size எழுத்து அளவை மாற்றும்."
  },
  {
    "id": "qcd-l2-q9",
    "type": "mcq",
    "question": "பின்னணி நிறத்தை அமைக்கும் பண்பு எது?",
    "options": [
      "background-color",
      "color",
      "fill",
      "bgcolor"
    ],
    "correctAnswer": "background-color",
    "explanation": "background-color பின்னணி நிறம்."
  },
  {
    "id": "qcd-l2-q10",
    "type": "mcq",
    "question": "அதிக முன்னுரிமை (specificity) உள்ளது எது?",
    "options": [
      "id selector",
      "class selector",
      "element selector",
      "universal selector"
    ],
    "correctAnswer": "id selector",
    "explanation": "id selector அதிக specificity கொண்டது."
  },
  {
    "id": "qcd-l3-q1",
    "type": "mcq",
    "question": "JavaScript-இல் மாறியை அறிவிக்கும் சொல் எது?",
    "options": [
      "let",
      "dim",
      "define",
      "declare"
    ],
    "correctAnswer": "let",
    "explanation": "let, const, var மாறி அறிவிப்புகள்."
  },
  {
    "id": "qcd-l3-q2",
    "type": "mcq",
    "question": "மாறாத மதிப்புக்கு பயன்படுவது எது?",
    "options": [
      "const",
      "let",
      "var",
      "static"
    ],
    "correctAnswer": "const",
    "explanation": "const மறு ஒதுக்கீட்டை தடுக்கும்."
  },
  {
    "id": "qcd-l3-q3",
    "type": "mcq",
    "question": "தரவு வகையை அறிய பயன்படும் ஆபரேட்டர் எது?",
    "options": [
      "typeof",
      "instanceof மட்டும்",
      "datatype",
      "kindof"
    ],
    "correctAnswer": "typeof",
    "explanation": "typeof வகையை தரும்."
  },
  {
    "id": "qcd-l3-q4",
    "type": "mcq",
    "question": "array-இன் முதல் உறுப்பின் index என்ன?",
    "options": [
      "0",
      "1",
      "-1",
      "null"
    ],
    "correctAnswer": "0",
    "explanation": "index 0-லிருந்து தொடங்கும்."
  },
  {
    "id": "qcd-l3-q5",
    "type": "mcq",
    "question": "மதிப்பையும் வகையையும் ஒப்பிடும் ஆபரேட்டர் எது?",
    "options": [
      "===",
      "==",
      "=",
      "!="
    ],
    "correctAnswer": "===",
    "explanation": "=== strict equality."
  },
  {
    "id": "qcd-l3-q6",
    "type": "mcq",
    "question": "வெளியீட்டை console-இல் காட்டுவது எது?",
    "options": [
      "console.log()",
      "print()",
      "echo()",
      "write()"
    ],
    "correctAnswer": "console.log()",
    "explanation": "console.log() பயன்படுகிறது."
  },
  {
    "id": "qcd-l3-q7",
    "type": "mcq",
    "question": "array-இல் உறுப்பை இறுதியில் சேர்க்கும் முறை எது?",
    "options": [
      "push()",
      "pop()",
      "shift()",
      "slice()"
    ],
    "correctAnswer": "push()",
    "explanation": "push() இறுதியில் சேர்க்கும்."
  },
  {
    "id": "qcd-l3-q8",
    "type": "mcq",
    "question": "function-ஐ அறிவிக்கும் சொல் எது?",
    "options": [
      "function",
      "def",
      "fun",
      "method"
    ],
    "correctAnswer": "function",
    "explanation": "function சொல் பயன்படுகிறது."
  },
  {
    "id": "qcd-l3-q9",
    "type": "mcq",
    "question": "JSON என்பதன் விரிவாக்கம் என்ன?",
    "options": [
      "JavaScript Object Notation",
      "Java Source Object Name",
      "Joint Sorted Object Node",
      "JavaScript Ordered Number"
    ],
    "correctAnswer": "JavaScript Object Notation",
    "explanation": "JavaScript Object Notation."
  },
  {
    "id": "qcd-l3-q10",
    "type": "mcq",
    "question": "null மற்றும் undefined வேறுபாடு என்ன?",
    "options": [
      "null வேண்டுமென்றே காலி; undefined மதிப்பே இல்லை",
      "இரண்டும் ஒன்றே",
      "null எண்; undefined சரம்",
      "இரண்டும் பிழை"
    ],
    "correctAnswer": "null வேண்டுமென்றே காலி; undefined மதிப்பே இல்லை",
    "explanation": "null வேண்டுமென்றே அமைக்கப்பட்ட காலி மதிப்பு."
  },
  {
    "id": "qcd-l4-q1",
    "type": "mcq",
    "question": "புதிய array-ஐ திருப்பும் முறை எது?",
    "options": [
      "map()",
      "forEach()",
      "push()",
      "sort()"
    ],
    "correctAnswer": "map()",
    "explanation": "map() புதிய array-ஐ திருப்பும்."
  },
  {
    "id": "qcd-l4-q2",
    "type": "mcq",
    "question": "நிபந்தனைக்கு ஏற்ற உறுப்புகளை தேர்ந்தெடுப்பது எது?",
    "options": [
      "filter()",
      "map()",
      "reduce()",
      "find() மட்டும்"
    ],
    "correctAnswer": "filter()",
    "explanation": "filter() நிபந்தனையை பூர்த்திசெய்பவற்றை தரும்."
  },
  {
    "id": "qcd-l4-q3",
    "type": "mcq",
    "question": "array-ஐ ஒரே மதிப்பாக சுருக்குவது எது?",
    "options": [
      "reduce()",
      "map()",
      "filter()",
      "concat()"
    ],
    "correctAnswer": "reduce()",
    "explanation": "reduce() ஒற்றை மதிப்பை உருவாக்கும்."
  },
  {
    "id": "qcd-l4-q4",
    "type": "mcq",
    "question": "await எங்கு பயன்படுத்த வேண்டும்?",
    "options": [
      "async function-க்குள்",
      "எந்த function-லும்",
      "global-இல் மட்டும்",
      "class-இல் மட்டும்"
    ],
    "correctAnswer": "async function-க்குள்",
    "explanation": "await async function-க்குள் பயன்படும்."
  },
  {
    "id": "qcd-l4-q5",
    "type": "mcq",
    "question": "Promise-இன் நிலைகள் எத்தனை?",
    "options": [
      "மூன்று",
      "இரண்டு",
      "நான்கு",
      "ஐந்து"
    ],
    "correctAnswer": "மூன்று",
    "explanation": "pending, fulfilled, rejected — மூன்று."
  },
  {
    "id": "qcd-l4-q6",
    "type": "mcq",
    "question": "spread operator எது?",
    "options": [
      "...",
      "::",
      "=>",
      "&&"
    ],
    "correctAnswer": "...",
    "explanation": "மூன்று புள்ளிகள் (...) spread operator."
  },
  {
    "id": "qcd-l4-q7",
    "type": "mcq",
    "question": "arrow function எழுதும் குறியீடு எது?",
    "options": [
      "=>",
      "->",
      "::",
      "=>>"
    ],
    "correctAnswer": "=>",
    "explanation": "=> arrow function குறியீடு."
  },
  {
    "id": "qcd-l4-q8",
    "type": "mcq",
    "question": "closure என்றால் என்ன?",
    "options": [
      "வெளி மாறியை நினைவில் வைக்கும் உள் function",
      "ஒரு வகை loop",
      "ஒரு தரவு வகை",
      "HTML tag"
    ],
    "correctAnswer": "வெளி மாறியை நினைவில் வைக்கும் உள் function",
    "explanation": "உருவாக்கப்பட்ட சூழலை நினைவில் வைக்கும் function."
  },
  {
    "id": "qcd-l4-q9",
    "type": "mcq",
    "question": "பிழையை கையாளும் அமைப்பு எது?",
    "options": [
      "try/catch",
      "if/else",
      "for/in",
      "switch"
    ],
    "correctAnswer": "try/catch",
    "explanation": "try/catch பிழையை கையாளும்."
  },
  {
    "id": "qcd-l4-q10",
    "type": "mcq",
    "question": "module-ஐ ஏற்றுமதி செய்யும் சொல் எது?",
    "options": [
      "export",
      "import மட்டும்",
      "require மட்டும்",
      "module"
    ],
    "correctAnswer": "export",
    "explanation": "export மூலம் ஏற்றுமதி செய்யப்படும்."
  },
  {
    "id": "qcd-l5-q1",
    "type": "mcq",
    "question": "Java நிரல் இயங்கும் சூழல் எது?",
    "options": [
      "JVM",
      "CLR",
      "V8",
      "Node"
    ],
    "correctAnswer": "JVM",
    "explanation": "Java Virtual Machine-இல் இயங்கும்."
  },
  {
    "id": "qcd-l5-q2",
    "type": "mcq",
    "question": "Java நிரல் தொடங்கும் முறை எது?",
    "options": [
      "main()",
      "start()",
      "run()",
      "init()"
    ],
    "correctAnswer": "main()",
    "explanation": "public static void main() தொடக்கப் புள்ளி."
  },
  {
    "id": "qcd-l5-q3",
    "type": "mcq",
    "question": "OOP-இன் தூண்கள் எத்தனை?",
    "options": [
      "நான்கு",
      "மூன்று",
      "ஐந்து",
      "இரண்டு"
    ],
    "correctAnswer": "நான்கு",
    "explanation": "Encapsulation, Inheritance, Polymorphism, Abstraction."
  },
  {
    "id": "qcd-l5-q4",
    "type": "mcq",
    "question": "Java கம்பைல் செய்தால் உருவாகும் கோப்பு எது?",
    "options": [
      ".class",
      ".exe",
      ".jar மட்டும்",
      ".obj"
    ],
    "correctAnswer": ".class",
    "explanation": ".class bytecode கோப்பு உருவாகும்."
  },
  {
    "id": "qcd-l5-q5",
    "type": "mcq",
    "question": "ஒரு class-லிருந்து மற்றொன்று பண்புகளை பெறுவது எது?",
    "options": [
      "inheritance",
      "abstraction",
      "overloading",
      "casting"
    ],
    "correctAnswer": "inheritance",
    "explanation": "inheritance பண்புகளை பெறச் செய்யும்."
  },
  {
    "id": "qcd-l5-q6",
    "type": "mcq",
    "question": "Java-வில் நினைவகத்தை தானாக விடுவிப்பது எது?",
    "options": [
      "Garbage Collector",
      "Compiler",
      "Loader",
      "Linker"
    ],
    "correctAnswer": "Garbage Collector",
    "explanation": "Garbage Collector தானியங்கி நினைவக மேலாண்மை."
  },
  {
    "id": "qcd-l5-q7",
    "type": "mcq",
    "question": "Java-வில் மாறாத மதிப்புக்கு பயன்படும் சொல் எது?",
    "options": [
      "final",
      "const",
      "static",
      "fixed"
    ],
    "correctAnswer": "final",
    "explanation": "final மதிப்பை மாற்ற முடியாதபடி செய்யும்."
  },
  {
    "id": "qcd-l5-q8",
    "type": "mcq",
    "question": "Java-வில் string வகை எப்படி வரையறுக்கப்படுகிறது?",
    "options": [
      "class ஆக",
      "primitive ஆக",
      "pointer ஆக",
      "array ஆக மட்டும்"
    ],
    "correctAnswer": "class ஆக",
    "explanation": "String ஒரு class."
  },
  {
    "id": "qcd-l5-q9",
    "type": "mcq",
    "question": "பிழையை கையாளும் Java அமைப்பு எது?",
    "options": [
      "try-catch",
      "if-else",
      "for-each",
      "switch"
    ],
    "correctAnswer": "try-catch",
    "explanation": "try-catch exception-ஐ கையாளும்."
  },
  {
    "id": "qcd-l5-q10",
    "type": "mcq",
    "question": "‘Write Once, Run Anywhere’ எதைக் குறிக்கிறது?",
    "options": [
      "Java-வின் இயங்குதள சுதந்திரம்",
      "வேகம்",
      "நினைவக அளவு",
      "எழுத்துரு"
    ],
    "correctAnswer": "Java-வின் இயங்குதள சுதந்திரம்",
    "explanation": "எந்த இயங்குதளத்திலும் இயங்கும் தன்மை."
  },
  {
    "id": "qcd-l6-q1",
    "type": "mcq",
    "question": "Python-இல் function-ஐ அறிவிக்கும் சொல் எது?",
    "options": [
      "def",
      "function",
      "fun",
      "define"
    ],
    "correctAnswer": "def",
    "explanation": "def மூலம் function அறிவிக்கப்படும்."
  },
  {
    "id": "qcd-l6-q2",
    "type": "mcq",
    "question": "மாற்ற முடியாத தரவு அமைப்பு எது?",
    "options": [
      "tuple",
      "list",
      "dict",
      "set"
    ],
    "correctAnswer": "tuple",
    "explanation": "tuple immutable."
  },
  {
    "id": "qcd-l6-q3",
    "type": "mcq",
    "question": "key-value ஜோடிகளை சேமிப்பது எது?",
    "options": [
      "dictionary",
      "list",
      "tuple",
      "set"
    ],
    "correctAnswer": "dictionary",
    "explanation": "dictionary key-value சேமிக்கும்."
  },
  {
    "id": "qcd-l6-q4",
    "type": "mcq",
    "question": "Python தொகுப்பு நிர்வாகி எது?",
    "options": [
      "pip",
      "npm",
      "maven",
      "gem"
    ],
    "correctAnswer": "pip",
    "explanation": "pip Python தொகுப்புகளை நிறுவும்."
  },
  {
    "id": "qcd-l6-q5",
    "type": "mcq",
    "question": "நீளத்தை அறிய பயன்படும் function எது?",
    "options": [
      "len()",
      "size()",
      "count()",
      "length()"
    ],
    "correctAnswer": "len()",
    "explanation": "len() நீளத்தை தரும்."
  },
  {
    "id": "qcd-l6-q6",
    "type": "mcq",
    "question": "Python-இல் தொகுதிகளை எப்படி குறிக்கிறோம்?",
    "options": [
      "indentation",
      "curly braces",
      "begin/end",
      "semicolon"
    ],
    "correctAnswer": "indentation",
    "explanation": "இடைவெளி (indentation) மூலம்."
  },
  {
    "id": "qcd-l6-q7",
    "type": "mcq",
    "question": "வெளியீட்டை காட்டும் function எது?",
    "options": [
      "print()",
      "echo()",
      "console.log()",
      "write()"
    ],
    "correctAnswer": "print()",
    "explanation": "print() பயன்படுகிறது."
  },
  {
    "id": "qcd-l6-q8",
    "type": "mcq",
    "question": "Python-இல் கருத்துரை (comment) குறியீடு எது?",
    "options": [
      "#",
      "//",
      "/*",
      "--"
    ],
    "correctAnswer": "#",
    "explanation": "# கருத்துரையை குறிக்கும்."
  },
  {
    "id": "qcd-l6-q9",
    "type": "mcq",
    "question": "பிழையை கையாளும் Python அமைப்பு எது?",
    "options": [
      "try/except",
      "try/catch",
      "catch/throw",
      "rescue"
    ],
    "correctAnswer": "try/except",
    "explanation": "Python-இல் try/except பயன்படுகிறது."
  },
  {
    "id": "qcd-l6-q10",
    "type": "mcq",
    "question": "Python எந்தத் துறையில் அதிகம் பயன்படுகிறது?",
    "options": [
      "தரவு அறிவியல் மற்றும் AI",
      "அச்சுத்தொழில்",
      "கட்டிடக்கலை வரைபடம்",
      "இசை மட்டும்"
    ],
    "correctAnswer": "தரவு அறிவியல் மற்றும் AI",
    "explanation": "தரவு அறிவியல், AI-இல் மிகப் பரவலானது."
  },
  {
    "id": "qcd-l7-q1",
    "type": "mcq",
    "question": "SQL என்பதன் விரிவாக்கம் என்ன?",
    "options": [
      "Structured Query Language",
      "Simple Question Language",
      "System Query Link",
      "Sorted Query Logic"
    ],
    "correctAnswer": "Structured Query Language",
    "explanation": "Structured Query Language."
  },
  {
    "id": "qcd-l7-q2",
    "type": "mcq",
    "question": "தரவை எடுக்க பயன்படும் கட்டளை எது?",
    "options": [
      "SELECT",
      "GET",
      "FETCHALL",
      "READ"
    ],
    "correctAnswer": "SELECT",
    "explanation": "SELECT தரவை எடுக்கும்."
  },
  {
    "id": "qcd-l7-q3",
    "type": "mcq",
    "question": "புதிய வரிசையை சேர்க்கும் கட்டளை எது?",
    "options": [
      "INSERT",
      "ADD",
      "CREATE",
      "APPEND"
    ],
    "correctAnswer": "INSERT",
    "explanation": "INSERT INTO புதிய வரிசையை சேர்க்கும்."
  },
  {
    "id": "qcd-l7-q4",
    "type": "mcq",
    "question": "நிபந்தனையை வடிகட்டும் சொல் எது?",
    "options": [
      "WHERE",
      "IF",
      "FILTER",
      "WHEN"
    ],
    "correctAnswer": "WHERE",
    "explanation": "WHERE நிபந்தனையை வடிகட்டும்."
  },
  {
    "id": "qcd-l7-q5",
    "type": "mcq",
    "question": "அட்டவணைகளை இணைக்கும் சொல் எது?",
    "options": [
      "JOIN",
      "MERGE மட்டும்",
      "LINK",
      "BIND"
    ],
    "correctAnswer": "JOIN",
    "explanation": "JOIN அட்டவணைகளை இணைக்கும்."
  },
  {
    "id": "qcd-l7-q6",
    "type": "mcq",
    "question": "தனித்துவமான அடையாளத்தை தரும் key எது?",
    "options": [
      "PRIMARY KEY",
      "FOREIGN KEY",
      "INDEX",
      "CHECK"
    ],
    "correctAnswer": "PRIMARY KEY",
    "explanation": "PRIMARY KEY தனித்துவமானது, NULL இல்லை."
  },
  {
    "id": "qcd-l7-q7",
    "type": "mcq",
    "question": "வரிசைகளின் எண்ணிக்கையை தரும் function எது?",
    "options": [
      "COUNT()",
      "SUM()",
      "AVG()",
      "MAX()"
    ],
    "correctAnswer": "COUNT()",
    "explanation": "COUNT() எண்ணிக்கையை தரும்."
  },
  {
    "id": "qcd-l7-q8",
    "type": "mcq",
    "question": "அட்டவணையை முழுமையாக நீக்கும் கட்டளை எது?",
    "options": [
      "DROP TABLE",
      "DELETE TABLE",
      "REMOVE TABLE",
      "CLEAR TABLE"
    ],
    "correctAnswer": "DROP TABLE",
    "explanation": "DROP TABLE அமைப்புடன் நீக்கும்."
  },
  {
    "id": "qcd-l7-q9",
    "type": "mcq",
    "question": "குழுவாக்கிய பின் வடிகட்ட பயன்படுவது எது?",
    "options": [
      "HAVING",
      "WHERE",
      "ORDER BY",
      "LIMIT"
    ],
    "correctAnswer": "HAVING",
    "explanation": "GROUP BY-க்குப் பின் HAVING பயன்படும்."
  },
  {
    "id": "qcd-l7-q10",
    "type": "mcq",
    "question": "முடிவுகளை வரிசைப்படுத்தும் சொல் எது?",
    "options": [
      "ORDER BY",
      "SORT BY",
      "ARRANGE",
      "GROUP BY"
    ],
    "correctAnswer": "ORDER BY",
    "explanation": "ORDER BY வரிசைப்படுத்தும்."
  },
  {
    "id": "qcd-l8-q1",
    "type": "mcq",
    "question": "React எதற்காக பயன்படுகிறது?",
    "options": [
      "பயனர் இடைமுகம் உருவாக்க",
      "தரவுத்தள நிர்வாகம்",
      "இயக்க முறைமை",
      "வலை சேவையகம் மட்டும்"
    ],
    "correctAnswer": "பயனர் இடைமுகம் உருவாக்க",
    "explanation": "UI உருவாக்கும் நூலகம்."
  },
  {
    "id": "qcd-l8-q2",
    "type": "mcq",
    "question": "React-இன் அடிப்படை அலகு எது?",
    "options": [
      "Component",
      "Module",
      "Package",
      "Service"
    ],
    "correctAnswer": "Component",
    "explanation": "Component அடிப்படை அலகு."
  },
  {
    "id": "qcd-l8-q3",
    "type": "mcq",
    "question": "JSX என்றால் என்ன?",
    "options": [
      "JavaScript-இல் HTML போன்ற தொடரியல்",
      "ஒரு தரவுத்தளம்",
      "CSS கட்டமைப்பு",
      "சேவையக மொழி"
    ],
    "correctAnswer": "JavaScript-இல் HTML போன்ற தொடரியல்",
    "explanation": "JavaScript XML தொடரியல்."
  },
  {
    "id": "qcd-l8-q4",
    "type": "mcq",
    "question": "நிலையை உருவாக்கும் hook எது?",
    "options": [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    "correctAnswer": "useState",
    "explanation": "useState நிலையை உருவாக்கும்."
  },
  {
    "id": "qcd-l8-q5",
    "type": "mcq",
    "question": "பக்க விளைவுகளை கையாளும் hook எது?",
    "options": [
      "useEffect",
      "useState",
      "useContext",
      "useId"
    ],
    "correctAnswer": "useEffect",
    "explanation": "useEffect side effects-ஐ கையாளும்."
  },
  {
    "id": "qcd-l8-q6",
    "type": "mcq",
    "question": "பெற்றோரிடமிருந்து தரவு அனுப்பப்படுவது எது வழியாக?",
    "options": [
      "props",
      "state",
      "context மட்டும்",
      "ref"
    ],
    "correctAnswer": "props",
    "explanation": "props மூலம் தரவு அனுப்பப்படும்."
  },
  {
    "id": "qcd-l8-q7",
    "type": "mcq",
    "question": "list rendering-இல் அவசியமான பண்பு எது?",
    "options": [
      "key",
      "id மட்டும்",
      "index மட்டும்",
      "name"
    ],
    "correctAnswer": "key",
    "explanation": "key தனித்துவமாக இருக்க வேண்டும்."
  },
  {
    "id": "qcd-l8-q8",
    "type": "mcq",
    "question": "props பற்றி சரியான கூற்று எது?",
    "options": [
      "அவை மாற்ற முடியாதவை",
      "அவற்றை நேரடியாக மாற்றலாம்",
      "அவை state-க்கு சமம்",
      "அவை CSS மட்டும்"
    ],
    "correctAnswer": "அவை மாற்ற முடியாதவை",
    "explanation": "props read-only."
  },
  {
    "id": "qcd-l8-q9",
    "type": "mcq",
    "question": "React-இல் நிலையை மாற்றும் சரியான முறை எது?",
    "options": [
      "setState function பயன்படுத்துதல்",
      "மாறியை நேரடியாக மாற்றுதல்",
      "DOM-ஐ நேரடியாக மாற்றுதல்",
      "reload செய்தல்"
    ],
    "correctAnswer": "setState function பயன்படுத்துதல்",
    "explanation": "setter function மூலம் மட்டுமே."
  },
  {
    "id": "qcd-l8-q10",
    "type": "mcq",
    "question": "பல component-களுக்கு தரவு பகிர உதவும் அம்சம் எது?",
    "options": [
      "Context",
      "props drilling மட்டும்",
      "ref",
      "key"
    ],
    "correctAnswer": "Context",
    "explanation": "Context API தரவை பகிர உதவும்."
  },
  {
    "id": "qcd-l9-q1",
    "type": "mcq",
    "question": "Git எதற்காக பயன்படுகிறது?",
    "options": [
      "பதிப்பு கட்டுப்பாடு",
      "படம் திருத்தம்",
      "தரவுத்தள நிர்வாகம்",
      "வடிவமைப்பு"
    ],
    "correctAnswer": "பதிப்பு கட்டுப்பாடு",
    "explanation": "குறியீட்டின் பதிப்புகளை நிர்வகிக்க."
  },
  {
    "id": "qcd-l9-q2",
    "type": "mcq",
    "question": "புதிய களஞ்சியத்தை உருவாக்கும் கட்டளை எது?",
    "options": [
      "git init",
      "git start",
      "git new",
      "git create"
    ],
    "correctAnswer": "git init",
    "explanation": "git init களஞ்சியத்தை தொடங்கும்."
  },
  {
    "id": "qcd-l9-q3",
    "type": "mcq",
    "question": "மாற்றங்களை பதிவு செய்யும் கட்டளை எது?",
    "options": [
      "git commit",
      "git save",
      "git record",
      "git add மட்டும்"
    ],
    "correctAnswer": "git commit",
    "explanation": "git commit மாற்றங்களை பதிவு செய்யும்."
  },
  {
    "id": "qcd-l9-q4",
    "type": "mcq",
    "question": "தொலைநிலை களஞ்சியத்தை நகலெடுக்கும் கட்டளை எது?",
    "options": [
      "git clone",
      "git copy",
      "git fetchall",
      "git download"
    ],
    "correctAnswer": "git clone",
    "explanation": "git clone நகலெடுக்கும்."
  },
  {
    "id": "qcd-l9-q5",
    "type": "mcq",
    "question": "மாற்றங்களை தொலைநிலைக்கு அனுப்பும் கட்டளை எது?",
    "options": [
      "git push",
      "git pull",
      "git send",
      "git upload"
    ],
    "correctAnswer": "git push",
    "explanation": "git push அனுப்பும்."
  },
  {
    "id": "qcd-l9-q6",
    "type": "mcq",
    "question": "புதிய கிளையை உருவாக்கும் கட்டளை எது?",
    "options": [
      "git branch",
      "git tree",
      "git split",
      "git fork"
    ],
    "correctAnswer": "git branch",
    "explanation": "git branch கிளையை உருவாக்கும்."
  },
  {
    "id": "qcd-l9-q7",
    "type": "mcq",
    "question": "GitHub-இல் மாற்றங்களை மதிப்பாய்வு செய்யும் அம்சம் எது?",
    "options": [
      "Pull Request",
      "Issue",
      "Wiki",
      "Star"
    ],
    "correctAnswer": "Pull Request",
    "explanation": "Pull Request மதிப்பாய்வுக்கு உதவும்."
  },
  {
    "id": "qcd-l9-q8",
    "type": "mcq",
    "question": "staging area-க்கு கோப்புகளை சேர்க்கும் கட்டளை எது?",
    "options": [
      "git add",
      "git stage மட்டும்",
      "git put",
      "git move"
    ],
    "correctAnswer": "git add",
    "explanation": "git add கோப்புகளை stage செய்யும்."
  },
  {
    "id": "qcd-l9-q9",
    "type": "mcq",
    "question": "இரு கிளைகளை இணைக்கும் கட்டளை எது?",
    "options": [
      "git merge",
      "git join",
      "git link",
      "git mix"
    ],
    "correctAnswer": "git merge",
    "explanation": "git merge கிளைகளை இணைக்கும்."
  },
  {
    "id": "qcd-l9-q10",
    "type": "mcq",
    "question": "commit வரலாற்றை காட்டும் கட்டளை எது?",
    "options": [
      "git log",
      "git history",
      "git show all",
      "git list"
    ],
    "correctAnswer": "git log",
    "explanation": "git log வரலாற்றை காட்டும்."
  },
  {
    "id": "qcd-l10-q1",
    "type": "mcq",
    "question": "அல்காரிதம் என்றால் என்ன?",
    "options": [
      "படிப்படியான தீர்வு முறை",
      "ஒரு நிரலாக்க மொழி",
      "ஒரு கணினி",
      "ஒரு கோப்பு வகை"
    ],
    "correctAnswer": "படிப்படியான தீர்வு முறை",
    "explanation": "பிரச்சினையை தீர்க்கும் படிநிலை முறை."
  },
  {
    "id": "qcd-l10-q2",
    "type": "mcq",
    "question": "stack எந்த முறையில் இயங்கும்?",
    "options": [
      "LIFO",
      "FIFO",
      "Random",
      "Sorted"
    ],
    "correctAnswer": "LIFO",
    "explanation": "Last In First Out."
  },
  {
    "id": "qcd-l10-q3",
    "type": "mcq",
    "question": "queue எந்த முறையில் இயங்கும்?",
    "options": [
      "FIFO",
      "LIFO",
      "LILO",
      "Random"
    ],
    "correctAnswer": "FIFO",
    "explanation": "First In First Out."
  },
  {
    "id": "qcd-l10-q4",
    "type": "mcq",
    "question": "binary search-க்கு தேவையான நிபந்தனை என்ன?",
    "options": [
      "தரவு வரிசைப்படுத்தப்பட்டிருக்க வேண்டும்",
      "தரவு பெரியதாக இருக்க வேண்டும்",
      "தரவு எழுத்தாக இருக்க வேண்டும்",
      "எதுவும் தேவையில்லை"
    ],
    "correctAnswer": "தரவு வரிசைப்படுத்தப்பட்டிருக்க வேண்டும்",
    "explanation": "வரிசைப்படுத்தப்பட்ட தரவில் மட்டுமே."
  },
  {
    "id": "qcd-l10-q5",
    "type": "mcq",
    "question": "Big O எதை அளக்கிறது?",
    "options": [
      "அல்காரிதத்தின் செயல்திறன்",
      "கோப்பு அளவு",
      "திரை அளவு",
      "நிற எண்ணிக்கை"
    ],
    "correctAnswer": "அல்காரிதத்தின் செயல்திறன்",
    "explanation": "நேர/இட சிக்கலை குறிக்கும்."
  },
  {
    "id": "qcd-l10-q6",
    "type": "mcq",
    "question": "மீண்டும் மீண்டும் செய்யும் அமைப்பு எது?",
    "options": [
      "loop",
      "condition",
      "function",
      "variable"
    ],
    "correctAnswer": "loop",
    "explanation": "loop மறுசெயலுக்கு பயன்படும்."
  },
  {
    "id": "qcd-l10-q7",
    "type": "mcq",
    "question": "flowchart எதற்காக பயன்படுகிறது?",
    "options": [
      "தர்க்கத்தை படமாக காட்ட",
      "நிறம் தேர்வு செய்ய",
      "தரவை சேமிக்க",
      "இணையம் இணைக்க"
    ],
    "correctAnswer": "தர்க்கத்தை படமாக காட்ட",
    "explanation": "தர்க்க ஓட்டத்தை படமாகக் காட்டும்."
  },
  {
    "id": "qcd-l10-q8",
    "type": "mcq",
    "question": "‘bug’ என்பது என்ன?",
    "options": [
      "நிரலில் உள்ள பிழை",
      "ஒரு தரவு வகை",
      "ஒரு loop",
      "ஒரு கோப்பு"
    ],
    "correctAnswer": "நிரலில் உள்ள பிழை",
    "explanation": "நிரலில் ஏற்படும் பிழை."
  },
  {
    "id": "qcd-l10-q9",
    "type": "mcq",
    "question": "linear search-இன் மோசமான நிலை சிக்கல் என்ன?",
    "options": [
      "O(n)",
      "O(1)",
      "O(log n)",
      "O(n²)"
    ],
    "correctAnswer": "O(n)",
    "explanation": "ஒவ்வொரு உறுப்பையும் பார்க்க வேண்டும்."
  },
  {
    "id": "qcd-l10-q10",
    "type": "mcq",
    "question": "நல்ல மாறி பெயர் எப்படி இருக்க வேண்டும்?",
    "options": [
      "பொருள் தரும் தெளிவான பெயர்",
      "ஒரு எழுத்து மட்டும்",
      "எண் மட்டும்",
      "சீரற்ற எழுத்துக்கள்"
    ],
    "correctAnswer": "பொருள் தரும் தெளிவான பெயர்",
    "explanation": "படிக்கும்போது பொருள் விளங்க வேண்டும்."
  }
];
