import type { CourseSeed } from '@/data/lessonTypes';

export const typescriptSeed: CourseSeed = {
  courseId: 'typescript',
  lessons: [
    {
      number: 1,
      title: 'TS அறிமுகம்',
      titleEn: 'Introduction to TypeScript',
      introduction:
        'TypeScript (TS) என்பது JavaScript-ன் superset ஆகும். இது JavaScript-க்கு static typing சேர்ப்பதன் மூலம், compile time-லேயே பிழைகளை கண்டறிய உதவுகிறது. Microsoft உருவாக்கிய இம்மொழி பெரிய applications உருவாக்க மிகவும் பயனுள்ளது.',
      objectives: [
        'TypeScript என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'JavaScript-உடன் TypeScript-ன் வேறுபாடு அறிய',
        'TypeScript சுற்றுச்சூழலை (environment) அமைக்க',
        'முதல் TypeScript நிரலை எழுதி இயக்க',
      ],
      notes:
        'TypeScript என்பது JavaScript-ன் typed superset ஆகும்; அதாவது ஒவ்வொரு valid JavaScript நிரலும் valid TypeScript நிரலாகும். TypeScript compiler (tsc) நமது .ts கோப்புகளை .js கோப்புகளாக மாற்றுகிறது. முக்கிய நன்மை: compile time-ல் type பிழைகள் கண்டறியப்படுவதால் runtime errors குறைகின்றன. TypeScript-ல் type annotations (`: string`, `: number`) மூலம் மாறிலிகளின் (variables) வகை குறிப்பிடப்படுகிறது. `npm install -g typescript` மூலம் நிறுவி `tsc` கட்டளையால் compile செய்யலாம். உலாவி TypeScript-ஐ நேரடியாக புரிந்துகொள்ளாது; அதனால் JavaScript-ஆக மாற்றிய பிறகே இயக்க முடியும்.',
      explanation: [
        'முதலில் Node.js நிறுவி, பின்னர் `npm install -g typescript` கட்டளையால் TypeScript compiler-ஐ நிறுவவும்.',
        '`.ts` நீட்சியுடன் ஒரு கோப்பை உருவாக்கி, மாறிலிகளுக்கு type annotations சேர்க்கவும் (உதாரணம்: `let name: string`).',
        '`tsc filename.ts` கட்டளையால் கோப்பை JavaScript-ஆக compile செய்யவும்.',
        'உருவாக்கப்பட்ட `.js` கோப்பை `node filename.js` கட்டளையால் இயக்கவும்.',
        'Type பிழை இருந்தால் compile செய்யும்போதே compiler அதை சுட்டிக்காட்டும்.',
      ],
      examples: [
        {
          title: 'பயனர் தகவல்',
          content: 'ஒரு பயனரின் பெயர் மற்றும் வயதை சேமிக்க type annotations பயன்படுத்தலாம் — இது தவறான தகவல் சேர்ப்பதை தடுக்கிறது.',
        },
        {
          title: 'API பதில்',
          content: 'API-லிருந்து வரும் தரவின் அமைப்பை interface மூலம் வரையறுத்து, பதில் சரியான அமைப்பில் உள்ளதா என சரிபார்க்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `let studentName: string = "கணேஷ்";
let age: number = 20;
let isActive: boolean = true;

console.log(\`\${studentName} வயது \${age}\`);`,
          output: 'கணேஷ் வயது 20',
        },
      ],
      practice: [
        'ஒரு TypeScript கோப்பை உருவாக்கி string, number, boolean மாறிலிகளை அறிவித்து இயக்கவும்.',
        'தவறான type value சேர்த்து compile செய்து பிழை செய்தியை கவனிக்கவும்.',
        'உங்கள் பெயர் மற்றும் ஊரை கொண்ட ஒரு TS நிரல் எழுதவும்.',
      ],
      assignment: 'ஒரு மாணவரின் பெயர், வயது, மதிப்பெண் ஆகியவற்றை type annotations கொண்டு அறிவித்து console-ல் காட்டும் ஒரு TypeScript நிரல் எழுதவும்.',
      interviewQuestions: [
        'TypeScript மற்றும் JavaScript வேறுபாடு என்ன?',
        'TypeScript பயன்படுத்துவதால் கிடைக்கும் நன்மைகள் யாவை?',
        'TypeScript உலாவியில் நேரடியாக இயங்குமா?',
      ],
      faqs: [
        { q: 'TypeScript கற்க JavaScript அறிவு தேவையா?', a: 'ஆம், TypeScript JavaScript-ன் superset என்பதால் JavaScript அடிப்படை அறிவு இருப்பது நல்லது.' },
        { q: 'TypeScript கோப்புகளின் நீட்சி என்ன?', a: 'TypeScript கோப்புகள் `.ts` நீட்சியை கொண்டிருக்கும்; JSX பயன்படுத்தினால் `.tsx` ஆகும்.' },
      ],
      summary:
        'TypeScript என்பது JavaScript-ன் typed superset ஆகும். இது static typing மூலம் compile time-ல் பிழைகளை கண்டறிந்து, பெரிய applications உருவாக்க உதவுகிறது. tsc compiler மூலம் .ts கோப்புகள் .js ஆக மாற்றப்படுகின்றன.',
      keyPoints: [
        'TypeScript = JavaScript + static typing',
        '`.ts` நீட்சி; `tsc` கட்டளையால் compile',
        'Compile time-ல் type பிழைகள் கண்டறியப்படுகின்றன',
        'Microsoft உருவாக்கிய open-source மொழி',
        'ஒவ்வொரு valid JS நிரலும் valid TS நிரலாகும்',
      ],
    },
    {
      number: 2,
      title: 'Basic Types',
      titleEn: 'Basic Types',
      introduction:
        'TypeScript-ல் ஒவ்வொரு மாறிலிக்கும் ஒரு type உண்டு. அடிப்படை types-ஐ புரிந்துகொள்வது TypeScript கற்பதற்கான முதல் படி. முக்கிய types: string, number, boolean, array, tuple, enum, any, unknown, void.',
      objectives: [
        'string, number, boolean types பயன்படுத்த',
        'array மற்றும் tuple types வேறுபாடு புரிந்துகொள்ள',
        'any, unknown, void types பற்றி கற்க',
        'enum மற்றும் union types அறிந்துகொள்ள',
      ],
      notes:
        'TypeScript-ல் `string` உரைக்கு, `number` எண்ணிற்கு, `boolean` உண்மை/பொய் மதிப்பிற்கு பயன்படுகிறது. Array வரையறுக்க `type[]` (உதாரணம்: `number[]`) அல்லது `Array<type>` என எழுதலாம். Tuple என்பது fixed length array — ஒவ்வொரு position-லும் குறிப்பிட்ட type. `any` எந்த type-ம் ஏற்கும் ஆனால் type safety-ஐ நீக்குவதால் தவிர்க்கவும். `unknown` `any`-போல ஆனால் அதை பயன்படுத்தும்முன் type check செய்ய வேண்டும் — இது பாதுகாப்பானது. `void` எதையும் return செய்யாத function-க்கு. `enum` நிலையான பெயர்களின் தொகுப்பு. Union type (`string | number`) ஒரு மாறிலி பல type ஏற்க அனுமதிக்கிறது.',
      explanation: [
        '`let name: string`, `let age: number`, `let isReady: boolean` — அடிப்படை type declarations.',
        '`let marks: number[] = [80, 90, 75];` — number array.',
        '`let pair: [string, number] = ["கணேஷ்", 20];` — tuple; முதல் string, இரண்டாம் number.',
        '`let value: string | number` — union type; string அல்லது number ஏற்கும்.',
        '`enum Color { Red, Green, Blue }` — named constants தொகுப்பு.',
      ],
      examples: [
        { title: 'மதிப்பெண் பட்டியல்', content: 'ஒரு மாணவரின் ஐந்து பாட மதிப்பெண்களை number array-ல் சேமிக்கலாம்.' },
        { title: 'நிற தேர்வு', content: 'பயனர் தேர்ந்தெடுக்கும் நிறத்தை enum மூலம் வரையறுத்து பாதுகாப்பாக கையாளலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `let courseName: string = "TypeScript";
let price: number = 499;
let isPublished: boolean = true;
let tags: string[] = ["ts", "web", "course"];
let pair: [string, number] = ["பாடம்", 1];
let id: string | number = 101;

enum Role { Student, Teacher, Admin }
let myRole: Role = Role.Student;

console.log(courseName, price, isPublished);
console.log(tags);
console.log(Role[myRole]);`,
          output: 'TypeScript 499 true\n[ "ts", "web", "course" ]\nStudent',
        },
      ],
      practice: [
        'ஐந்து வெவ்வேறு basic types கொண்ட மாறிலிகளை அறிவித்து console-ல் காட்டவும்.',
        'ஒரு tuple array உருவாக்கி அதன் values-ஐ அணுகவும்.',
        'ஒரு enum உருவாக்கி அதன் உறுப்புகளை காட்டவும்.',
      ],
      assignment: 'ஒரு புத்தகத்தின் தலைப்பு (string), விலை (number), கிடைக்கும் நிலை (boolean), tags (string array), மற்றும் category (enum) ஆகியவற்றை கொண்ட ஒரு TypeScript நிரல் எழுதவும்.',
      interviewQuestions: [
        'any மற்றும் unknown வேறுபாடு என்ன?',
        'tuple மற்றும் array வேறுபாடு என்ன?',
        'union type என்றால் என்ன? உதாரணம் தரவும்.',
      ],
      faqs: [
        { q: 'any type பயன்படுத்துவது நல்லதா?', a: 'தவிர்க்கவும்; any type safety-ஐ நீக்குகிறது. unknown பயன்படுத்துவது பாதுகாப்பானது.' },
        { q: 'number-ல் integer, float வேறுாபாடு உண்டா?', a: 'இல்லை, TypeScript-ல் அனைத்து எண்களும் number type. JavaScript போலவே.' },
      ],
      summary:
        'TypeScript-ன் அடிப்படை types: string, number, boolean, array, tuple, enum, union, any, unknown, void. ஒவ்வொரு type-ம் குறிப்பிட்ட நோக்கத்திற்கு பயன்படுகிறது. any-ஐ தவிர்த்து unknown பயன்படுத்துவது நல்ல பழக்கம்.',
      keyPoints: [
        'string, number, boolean = அடிப்படை types',
        'array: `type[]`, tuple: fixed length array',
        'union: `A | B` — பல type ஏற்கும்',
        'enum = named constants தொகுப்பு',
        'any தவிர்த்து unknown பயன்படுத்தவும்',
      ],
    },
    {
      number: 3,
      title: 'Interfaces',
      titleEn: 'Interfaces',
      introduction:
        'Interface என்பது ஒரு object-ன் அமைப்பை (shape) வரையறுக்கும் ஒப்பந்தம். இது object-ன் பெயர்கள் மற்றும் அவற்றின் types-ஐ குறிப்பிடுகிறது, இதனால் தரவு ஒரே அமைப்பில் இருப்பதை உறுதி செய்யலாம்.',
      objectives: [
        'interface keyword பயன்படுத்த object அமைப்பு வரையறுக்க',
        'optional மற்றும் readonly properties புரிந்துகொள்ள',
        'interface extension (inheritance) கற்க',
        'type alias மற்றும் interface வேறுபாடு அறிய',
      ],
      notes:
        'Interface ஒரு object-ன் அமைப்பை வரையறுக்கிறது. உதாரணம்: `interface User { name: string; age: number; }`. Optional property க்கு `?` பயன்படுத்தவும் — `email?: string`. Readonly property மாற்ற முடியாது — `readonly id: number`. ஒரு interface மற்றொன்றை extend செய்ய `extends` keyword பயன்படுகிறது. Interface-ஐ type alias (`type`) க்கு மாற்றலாம் ஆனால் interface declaration merging-ஐ ஆதரிக்கிறது (ஒரே பெயர் interface பல முறை அறிவிக்கலாம்). Function signature-க்கும் interface பயன்படுத்தலாம்.',
      explanation: [
        '`interface User { name: string; age: number; }` — அடிப்படை interface.',
        '`email?: string` — optional property; `readonly id: number` — மாற்ற முடியாத property.',
        '`interface Admin extends User { permissions: string[]; }` — interface inheritance.',
        'ஒரு function object எதிர்பார்த்தால், அதன் type-ஆக interface பயன்படுத்தலாம்.',
        'ஒரே பெயரில் interface இரண்டு முறை அறிவித்தால், அவை merge ஆகும்.',
      ],
      examples: [
        { title: 'பயனர் சேவை', content: 'பயனர் தகவல் ஒரே அமைப்பில் இருப்பதை User interface உறுதி செய்கிறது.' },
        { title: 'API பதில்', content: 'API-லிருந்து வரும் product object-ன் அமைப்பை Product interface மூலம் வரையறுக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `interface User {
  readonly id: number;
  name: string;
  age: number;
  email?: string;
}

interface Teacher extends User {
  subject: string;
}

const user: User = { id: 1, name: "கணேஷ்", age: 25 };
const teacher: Teacher = { id: 2, name: "பார்த்தி", age: 30, subject: "தமிழ்" };

console.log(user.name);
console.log(teacher.subject);`,
          output: 'கணேஷ்\nதமிழ்',
        },
      ],
      practice: [
        'ஒரு Book interface உருவாக்கி title, author, price, மற்றும் optional publishedYear சேர்க்கவும்.',
        'Book interface-ஐ extend செய்து EBook interface உருவாக்கி fileSize சேர்க்கவும்.',
        'readonly id கொண்ட object உருவாக்கி id-ஐ மாற்ற முயற்சித்து பிழையை காணவும்.',
      ],
      assignment: 'ஒரு Library நிரல் எழுதவும்: Book interface (title, author, price, available), EBook interface (Book-ஐ extend செய்து fileSize, format), மற்றும் ஒரு EBook object உருவாக்கி அதன் தகவல்களை console-ல் காட்டவும்.',
      interviewQuestions: [
        'interface மற்றும் type alias வேறுபாடு என்ன?',
        'optional மற்றும் readonly properties எவ்வாறு வரையறுப்பது?',
        'interface declaration merging என்றால் என்ன?',
      ],
      faqs: [
        { q: 'interface மற்றும் type ஒன்றா?', a: 'பெரும்பாலான நேரங்களில் ஒன்று, ஆனால் interface declaration merging ஆதரிக்கிறது; type ஆதரிக்காது.' },
        { q: 'interface-ல் method வரையறுக்கலாமா?', a: 'ஆம், function signature வரையறுக்கலாம் — `greet(): void;`.' },
      ],
      summary:
        'Interface object-ன் அமைப்பை வரையறுக்கும் ஒப்பந்தம். Optional (`?`), readonly, extends மூலம் flexible அமைப்பு உருவாக்கலாம். Interface declaration merging ஆதரிக்கிறது.',
      keyPoints: [
        'interface = object அமைப்பு ஒப்பந்தம்',
        '`?` = optional property',
        '`readonly` = மாற்ற முடியாத property',
        '`extends` = interface inheritance',
        'Declaration merging interface-ல் மட்டும்',
      ],
    },
    {
      number: 4,
      title: 'Functions & Types',
      titleEn: 'Functions & Types',
      introduction:
        'TypeScript-ல் functions-க்கு parameter மற்றும் return type குறிப்பிடலாம். இது function-ன் சரியான பயன்பாட்டை உறுதி செய்கிறது. Optional, default, rest parameters மூலம் flexible functions உருவாக்கலாம்.',
      objectives: [
        'function parameter மற்றும் return type வரையறுக்க',
        'optional, default, rest parameters பயன்படுத்த',
        'function type signature எழுத',
        'overloading அடிப்படை புரிந்துகொள்ள',
      ],
      notes:
        'Function-ல் ஒவ்வொரு parameter-க்கும் type குறிப்பிடலாம்: `function add(a: number, b: number): number`. Return type `:` பிறகு குறிப்பிடப்படுகிறது. Optional parameter க்கு `?` — `function greet(name: string, title?: string)`. Default value `=` மூலம் — `function greet(name: string = "நண்பா")`. Rest parameter `...` மூலம் பல values-ஐ array-ஆக பெறலாம் — `function sum(...nums: number[])`. Function type signature: `type MathFn = (a: number, b: number) => number;`. Function overloading ஒரே பெயர் function வெவ்வேறு parameter types-க்கு வேறுவேறாக செயல்பட உதவுகிறது.',
      explanation: [
        '`function add(a: number, b: number): number { return a + b; }` — parameter மற்றும் return type கொண்ட function.',
        '`function greet(name: string, greeting?: string)` — greeting optional.',
        '`function greet(name: string = "விருந்தாளி")` — default parameter.',
        '`function sum(...nums: number[])` — rest parameter; பல numbers-ஐ array-ஆக பெறும்.',
        '`type Op = (x: number, y: number) => number;` — function type alias.',
      ],
      examples: [
        { title: 'கால்குலேட்டர்', content: 'கூட்டல், கழித்தல் function-கள் parameter மற்றும் return type கொண்டு type-safe ஆக எழுதலாம்.' },
        { title: 'வாழ்த்து செய்தி', content: 'greet function optional title parameter கொண்டு, பயனர் title தந்தால் அதையும் சேர்த்து வாழ்த்தலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string, title?: string): string {
  return title ? \`வணக்கம் \${title} \${name}\` : \`வணக்கம் \${name}\`;
}

function sum(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log(add(5, 3));
console.log(greet("கணேஷ்", "திரு"));
console.log(sum(1, 2, 3, 4, 5));`,
          output: '8\nவணக்கம் திரு கணேஷ்\n15',
        },
      ],
      practice: [
        'இரண்டு number-ஐ பெற்று பெரியதை return செய்யும் function எழுதவும்.',
        'optional parameter கொண்ட greet function எழுதவும்.',
        'rest parameter பயன்படுத்தி எத்தனை numbers வேண்டுமானாலும் பெற்று average return செய்யும் function எழுதவும்.',
      ],
      assignment: 'ஒரு கால்குலேட்டர் நிரல் எழுதவும்: add, subtract, multiply, divide function-கள், ஒவ்வொன்றும் parameter மற்றும் return type கொண்டிருக்கட்டும். divide-ல் பூஜ்யம் வந்தால் error message return செய்யவும்.',
      interviewQuestions: [
        'optional மற்றும் default parameter வேறுபாடு என்ன?',
        'rest parameter என்றால் என்ன?',
        'function overloading TypeScript-ல் எவ்வாறு செய்யப்படுகிறது?',
      ],
      faqs: [
        { q: 'return type குறிப்பிடாவிட்டால் என்ன?', a: 'TypeScript தானாக return type-ஐ inference செய்யும், ஆனால் குறிப்பிடுவது நல்ல பழக்கம்.' },
        { q: 'optional parameter எப்போது பயன்படுகிறது?', a: 'ஒரு function-க்கு சில parameter தேவையில்லாதபோது `?` பயன்படுத்தி optional ஆக்கலாம்.' },
      ],
      summary:
        'TypeScript functions parameter மற்றும் return type கொண்டு type-safe ஆக எழுதப்படுகின்றன. Optional (`?`), default (`=`), rest (`...`) parameters flexible function உருவாக்க உதவுகின்றன. Function type signature மற்றும் overloading மேம்பட்ட features.',
      keyPoints: [
        'Parameter மற்றும் return type குறிப்பிடலாம்',
        '`?` = optional, `=` = default, `...` = rest',
        'Function type: `(a: T) => U`',
        'Overloading = ஒரே பெயர், வெவ்வேறு signatures',
        'Return type inference சாத்தியம் ஆனால் குறிப்பிடுவது நல்லது',
      ],
    },
    {
      number: 5,
      title: 'Classes',
      titleEn: 'Classes',
      introduction:
        'TypeScript classes object-oriented programming-ஐ ஆதரிக்கின்றன. Class என்பது object உருவாக்கும் blueprint. properties, methods, constructors, access modifiers (public, private, protected) மூலம் பாதுகாப்பான மற்றும் மறுபயன்பாட்டு code எழுதலாம்.',
      objectives: [
        'class உருவாக்கி object அமைக்க',
        'constructor மற்றும் properties பயன்படுத்த',
        'public, private, protected access modifiers புரிந்துகொள்ள',
        'inheritance மற்றும் abstract classes அறிந்துகொள்ள',
      ],
      notes:
        'Class என்பது object உருவாக்கும் template. `class Person { name: string; }` என வரையறுத்து `new Person()` என object உருவாக்கலாம். Constructor ஒரு special method — object உருவாகும்போது தானாக அழைக்கப்படுகிறது. Access modifiers: `public` (எங்கும் அணுகலாம், default), `private` (class-ற்குள் மட்டும்), `protected` (class மற்றும் subclasses). TypeScript-ல் `readonly` property மாற்ராது. `extends` keyword மூலம் inheritance. `abstract class` object உருவாக்க முடியாது; subclass-கள் அதை extend செய்ய வேண்டும். `implements` keyword மூலம் interface-ஐ class-ல் செயல்படுத்தலாம்.',
      explanation: [
        '`class Person { constructor(public name: string) {} }` — class with constructor parameter property.',
        '`private salary: number` — class-ற்குள் மட்டும் அணுகலாம்.',
        '`class Student extends Person { rollNo: number; }` — inheritance.',
        '`abstract class Shape { abstract area(): number; }` — abstract class; subclass implement செய்ய வேண்டும்.',
        '`class User implements IUser {}` — interface-ஐ class-ல் implement.',
      ],
      examples: [
        { title: 'மாணவர் மேலாண்மை', content: 'Student class name, rollNo, marks கொண்டு மாணவர் object உருவாக்கி தகவல் காட்டலாம்.' },
        { title: 'வங்கி கணக்கு', content: 'BankAccount class-ல் balance private வைத்து, deposit மற்றும் withdraw methods மூலம் பாதுகாப்பாக பணம் கையாளலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `class Person {
  constructor(public name: string, private age: number) {}

  greet(): string {
    return \`வணக்கம், நான் \${this.name}\`;
  }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number) {
    super(name, age);
  }

  info(): string {
    return \`\${this.greet()} — Roll No: \${this.rollNo}\`;
  }
}

const s = new Student("கணேஷ்", 20, 101);
console.log(s.info());`,
          output: 'வணக்கம், நான் கணேஷ் — Roll No: 101',
        },
      ],
      practice: [
        'ஒரு Car class உருவாக்கி brand, model, year properties மற்றும் display method சேர்க்கவும்.',
        'Car class-ஐ extend செய்து ElectricCar class உருவாக்கி batteryLife property சேர்க்கவும்.',
        'ஒரு abstract Shape class உருவாக்கி Circle, Rectangle subclasses அதை implement செய்யவும்.',
      ],
      assignment: 'ஒரு வங்கி கணக்கு நிரல் எழுதவும்: BankAccount class (accountNumber, private balance, deposit, withdraw, getBalance). SavingsAccount class BankAccount-ஐ extend செய்து interest rate கணக்கிட சேர்க்கவும்.',
      interviewQuestions: [
        'public, private, protected வேறுபாடு என்ன?',
        'abstract class மற்றும் interface வேறுபாடு என்ன?',
        'implements மற்றும் extends வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'TypeScript class-ல் default access modifier என்ன?', a: 'public. குறிப்பிடாவிட்டால் property அல்லது method public ஆகும்.' },
        { q: 'abstract class object உருவாக்கலாமா?', a: 'இல்லை, abstract class object உருவாக்க முடியாது; subclass மூலம் மட்டும் பயன்படுத்தலாம்.' },
      ],
      summary:
        'TypeScript classes OOP-ஐ ஆதரிக்கின்றன. Constructor, access modifiers (public, private, protected), inheritance (extends), abstract classes, மற்றும் interface implementation (implements) மூலம் கட்டமைக்கப்பட்ட மற்றும் பாதுகாப்பான code எழுதலாம்.',
      keyPoints: [
        'Class = object blueprint',
        'Constructor = object உருவாக்கும்போது அழைக்கப்படும்',
        'public (default), private, protected access modifiers',
        'extends = inheritance, implements = interface',
        'abstract class = object உருவாக்க முடியாது',
      ],
    },
    {
      number: 6,
      title: 'Generics',
      titleEn: 'Generics',
      introduction:
        'Generics என்பது reusable, type-safe code எழுதும் ஒரு சக்திவாய்ந்த feature. இது ஒரு function அல்லது class எந்த type-ஆக வேண்டுமானாலும் வேலை செய்ய அனுமதிக்கிறது, ஆனால் type safety-ஐ இழக்காது.',
      objectives: [
        'generic function எழுத',
        'generic classes உருவாக்க',
        'generic constraints (extends) புரிந்துகொள்ள',
        'பல type parameters பயன்படுத்த',
      ],
      notes:
        'Generic என்பது type-ஐ parameter போல கடத்துவது. `<T>` என type parameter குறிக்கப்படுகிறது — `function identity<T>(value: T): T`. இது எந்த type-ஆக வேண்டுமானாலும் வேலை செய்யும், ஆனால் அதே type-ஐ return செய்யும். Generic class: `class Box<T> { item: T; }`. Constraints மூலம் type-ஐ கட்டுப்படுத்தலாம் — `<T extends SomeType>`. பல type parameters: `<T, U>`. Generic-ன் நன்மை: type safety மற்றும் code reuse இரண்டும் கிடைக்கின்றன. Arrays, Promises போன்ற built-in types-லும் generics பயன்படுகின்றன — `Array<T>`, `Promise<T>`.',
      explanation: [
        '`function identity<T>(value: T): T { return value; }` — அடிப்படை generic function.',
        '`identity<string>("வணக்கம்")` — type குறிப்பிட்டு அழைக்கலாம்; அல்லது `identity("வணக்கம்")` — auto inference.',
        '`class Box<T> { constructor(public item: T) {} }` — generic class.',
        '`function getLength<T extends { length: number }>(item: T)` — constraint; length property கொண்ட type மட்டும்.',
        '`function pair<K, V>(key: K, value: V)` — பல type parameters.',
      ],
      examples: [
        { title: 'Storage Box', content: 'எந்த type தரவையும் சேமிக்கும் generic Box class உருவாக்கலாம் — string, number, object எது வேண்டுமானாலும்.' },
        { title: 'API கோரிக்கை', content: 'generic `fetchData<T>` function எந்த type API பதிலையும் type-safe ஆக பெற உதவுகிறது.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `function identity<T>(value: T): T {
  return value;
}

class Box<T> {
  constructor(public item: T) {}
  getItem(): T {
    return this.item;
  }
}

function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

console.log(identity<string>("தமிழ்"));
const numBox = new Box<number>(42);
console.log(numBox.getItem());
console.log(getLength("தமிழ்மதி"));
console.log(getLength([1, 2, 3]));`,
          output: 'தமிழ்\n42\n9\n3',
        },
      ],
      practice: [
        'ஒரு generic `reverse<T>(arr: T[]): T[]` function எழுதி array-ஐ தலைகீழாக மாற்றவும்.',
        'ஒரு generic Stack class உருவாக்கி push, pop methods சேர்க்கவும்.',
        '`<T extends number>` constraint கொண்ட generic function எழுதவும்.',
      ],
      assignment: 'ஒரு generic KeyValuePair<K, V> class உருவாக்கவும்: key மற்றும் value வெவ்வேறு type இருக்கட்டும். display method அதனை console-ல் காட்டட்டும். மூன்று வெவ்வேறு type pair-கள் உருவாக்கி சோதிக்கவும்.',
      interviewQuestions: [
        'Generics பயன்படுத்துவதால் என்ன நன்மை?',
        'generic constraint (extends) என்றால் என்ன?',
        'any க்கு பதிலாக generics ஏன் பயன்படுத்த வேண்டும்?',
      ],
      faqs: [
        { q: 'Generics மற்றும் any வேறுபாடு?', a: 'any type safety-ஐ இழக்கிறது; generics type-safe ஆக எந்த type-ஆகவும் வேலை செய்கிறது.' },
        { q: 'ஒரு generic-ல் எத்தனை type parameters இருக்கலாம்?', a: 'எத்தனை வேண்டுமானாலும் — `<T, U, V>` போல. ஆனால் பெரும்பாலும் 1-3 பயன்படுத்தப்படுகிறது.' },
      ],
      summary:
        'Generics type-ஐ parameter போல கடத்தி reusable, type-safe code எழுத உதவுகிறது. `<T>` type parameter, constraints (`<T extends X>`), பல type parameters மூலம் flexible ஆன functions மற்றும் classes உருவாக்கலாம்.',
      keyPoints: [
        '`<T>` = type parameter',
        'Generic function = எந்த type-ஆகவும் வேலை',
        '`<T extends X>` = constraint',
        'பல type parameters: `<K, V>`',
        'Type safety + code reuse',
      ],
    },
    {
      number: 7,
      title: 'Type Assertions',
      titleEn: 'Type Assertions',
      introduction:
        'Type assertion என்பது compiler-க்கு ஒரு மாறிலியின் type-ஐ நாம் நன்கு அறிவதாக கூறுவது. இது type-ஐ மாற்ற உதவுகிறது, ஆனால் runtime check செய்யாததால் கவனமாக பயன்படுத்த வேண்டும்.',
      objectives: [
        'type assertion இரண்டு syntax கற்க (`as`, `<>`)',
        'Type narrowing புரிந்துகொள்ள',
        'type guard (typeof, instanceof) பயன்படுத்த',
        'non-null assertion (`!`) அறிந்துகொள்ள',
      ],
      notes:
        'Type assertion இரண்டு வழிகளில் எழுதலாம்: `value as string` அல்லது `<string>value` (JSX-ல் `as` மட்டும்). இது compiler-க்கு type-ஐ கூறுகிறது, ஆனால் runtime-ல் எந்த மாற்றமும் செய்யாது. Type guard `typeof`, `instanceof`, `in` operator மூலம் type-ஐ runtime-ல் சரிபார்க்கலாம். `typeof x === "string"` string type என நிரூபிக்கும். `instanceof` class instance check. `in` operator property இருப்பதை check. Non-null assertion `!` ஒரு value null/undefined இல்லை என கூறுகிறது — `element!.value`. Type assertion தவறான type கூறினால் runtime error வரலாம், எனவே type guard பயன்படுத்துவது பாதுகாப்பானது.',
      explanation: [
        '`let len = (value as string).length;` — as syntax type assertion.',
        '`let len = (<string>value).length;` — angle bracket syntax (JSX-ல் தவிர்க்கவும்).',
        '`if (typeof x === "number") { ... }` — typeof type guard.',
        '`if (pet instanceof Dog) { ... }` — instanceof type guard.',
        '`element!.textContent` — non-null assertion; element null இல்லை என கூறுகிறது.',
      ],
      examples: [
        { title: 'DOM அணுகல்', content: 'DOM element-ஐ குறிப்பிட்ட HTMLElement type-ஆக assert செய்து அதன் properties அணுகலாம்.' },
        { title: 'Union narrowing', content: 'union type மாறிலி type guard மூலம் குறிப்பிட்ட type-ஆக narrow செய்து அதன் methods பயன்படுத்தலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `let value: unknown = "தமிழ்மதி";
let len: number = (value as string).length;
console.log(len);

function format(input: string | number): string {
  if (typeof input === "string") {
    return input.toUpperCase();
  }
  return input.toFixed(2);
}

console.log(format("ts"));
console.log(format(42));

class Cat { meow() {} }
class Dog { bark() {} }

function speak(pet: Cat | Dog) {
  if (pet instanceof Cat) {
    pet.meow();
    return "மியாவ்";
  }
  pet.bark();
  return "வொஃப்";
}`,
          output: '9\nTS\n42.00',
        },
      ],
      practice: [
        '`unknown` type மாறிலி ஒன்றை string-ஆக assert செய்து length காணவும்.',
        'union type கொண்ட function ஒன்று type guard பயன்படுத்தி எழுதவும்.',
        'இரண்டு classes உருவாக்கி instanceof type guard பயன்படுத்தவும்.',
      ],
      assignment: 'ஒரு function எழுதவும்: `processInput(input: string | number | boolean)` — typeof type guard பயன்படுத்தி ஒவ்வொரு type-க்கும் வெவ்வேறு message return செய்யவும். மூன்று type values-ஐ அனுப்பி சோதிக்கவும்.',
      interviewQuestions: [
        'type assertion மற்றும் type casting வேறுபாடு என்ன?',
        'type guard என்றால் என்ன? உதாரணம் தரவும்.',
        'non-null assertion (!) எப்போது பயன்படுகிறது?',
      ],
      faqs: [
        { q: 'type assertion பாதுகாப்பானதா?', a: 'Runtime check செய்யாததால் கவனம் தேவை. type guard பயன்படுத்துவது பாதுகாப்பானது.' },
        { q: 'as மற்றும் <> syntax வேறுபாடு?', a: 'இரண்டும் ஒன்றே, ஆனால் JSX-ல் `<>` confusion ஏற்படுவதால் `as` பயன்படுத்தவும்.' },
      ],
      summary:
        'Type assertion compiler-க்கு type-ஐ கூறுகிறது (`as` அல்லது `<>`). Type guards (typeof, instanceof, in) runtime-ல் type-ஐ பாதுகாப்பாக narrow செய்கின்றன. Non-null assertion (`!`) null இல்லை என கூறுகிறது.',
      keyPoints: [
        '`as` மற்றும் `<>` = type assertion syntax',
        'Type guard = runtime type check (typeof, instanceof)',
        '`!` = non-null assertion',
        'Assertion runtime-ல் மாற்றம் செய்யாது',
        'Type guard assertion-ஐ விட பாதுகாப்பானது',
      ],
    },
    {
      number: 8,
      title: 'Modules',
      titleEn: 'Modules',
      introduction:
        'TypeScript modules பெரிய நிரல்களை சிறிய கோப்புகளாக பிரித்து நிர்வாகிக்க உதவுகின்றன. export மற்றும் import statements மூலம் code-ஐ கோப்புகளுக்கு இடையே பகிரலாம்.',
      objectives: [
        'export மற்றும் import பயன்படுத்த',
        'named மற்றும் default exports வேறுபாடு புரிந்துகொள்ள',
        're-export மற்றும் namespace அறிந்துகொள்ள',
        'type-only imports கற்க',
      ],
      notes:
        'Module என்பது ஒரு .ts கோப்பு. `export` keyword மூலம் function, class, interface, type பகிரலாம். `import` keyword மூலம் மற்ற கோப்பிலிருந்து பெறலாம். Named export: `export function add()`; import: `import { add } from "./math"`. Default export: `export default function()`; ஒரு கோப்பிற்கு ஒன்று மட்டும்; import: `import add from "./math"`. Re-export: `export { add } from "./math"`. Namespace: `namespace Utils { }` ஒரே கோப்பில் பெயர் conflict தவிர்க்க. Type-only import: `import type { User } from "./types"` — compile-ல் மட்டும், JavaScript-ல் நீக்கப்படும்.',
      explanation: [
        '`export function greet(name: string) { ... }` — named export.',
        '`import { greet } from "./utils";` — named import.',
        '`export default class User { }` — default export; ஒரு கோப்பிற்கு ஒன்று.',
        '`import User from "./User";` — default import (curly braces இல்லை).',
        '`import type { User } from "./types";` — type-only import; runtime-ல் நீக்கப்படும்.',
      ],
      examples: [
        { title: 'கணித நூலகம்', content: 'math.ts கோப்பில் add, subtract, multiply functions export செய்து, மற்ற கோப்புகளில் import செய்து பயன்படுத்தலாம்.' },
        { title: 'தரவு மாதிரிகள்', content: 'types.ts கோப்பில் User, Product interface-ஐ export செய்து, பல கோப்புகளில் type import செய்து பயன்படுத்தலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `// math.ts
export function add(a: number, b: number): number {
  return a + b;
}
export function multiply(a: number, b: number): number {
  return a * b;
}
export default function subtract(a: number, b: number): number {
  return a - b;
}

// main.ts
import subtract, { add, multiply } from "./math";
import type { User } from "./types";

console.log(add(5, 3));
console.log(multiply(4, 2));
console.log(subtract(10, 4));`,
          output: '8\n8\n6',
        },
      ],
      practice: [
        'ஒரு utils.ts கோப்பில் இரண்டு functions export செய்து, மற்றொரு கோப்பில் import செய்யவும்.',
        'ஒரு default export கொண்ட class உருவாக்கி import செய்யவும்.',
        'ஒரு types.ts கோப்பில் interface export செய்து type-only import செய்யவும்.',
      ],
      assignment: 'ஒரு சிறிய நூலகம் உருவாக்கவும்: shapes.ts (Circle, Rectangle classes with area method), calculator.ts (area calculator using shapes), மற்றும் main.ts (shapes மற்றும் calculator import செய்து பயன்படுத்தும்). ஒவ்வொரு கோப்பும் தனியாக export/import கொண்டிருக்கட்டும்.',
      interviewQuestions: [
        'named export மற்றும் default export வேறுபாடு என்ன?',
        'type-only import ஏன் பயன்படுகிறது?',
        'namespace மற்றும் module வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'ஒரு கோப்பில் எத்தனை default export இருக்கலாம்?', a: 'ஒன்று மட்டும். named export எத்தனை வேண்டுமானாலும் இருக்கலாம்.' },
        { q: 'import type மற்றும் import வேறுபாடு?', a: '`import type` compile-ல் மட்டும்; JavaScript-ஆக மாற்றும்போது நீக்கப்படும். value import runtime-ல் தேவை.' },
      ],
      summary:
        'Modules .ts கோப்புகளை தனித்தனியாக நிர்வாகிக்க உதவுகின்றன. named export, default export, import, re-export, namespace, மற்றும் type-only import மூலம் code பகிரப்படுகிறது.',
      keyPoints: [
        'Module = ஒரு .ts கோப்பு',
        'Named export: `export { x }`; Default: `export default`',
        'Import: `import { x }` / `import x`',
        '`import type` = compile-ல் மட்டும்',
        'Namespace = பெயர் conflict தவிர்க்க',
      ],
    },
    {
      number: 9,
      title: 'Utility Types',
      titleEn: 'Utility Types',
      introduction:
        'TypeScript built-in utility types மூலம் ஏற்கனவே உள்ள types-ஐ எளிதாக மாற்றலாம். Partial, Required, Readonly, Pick, Omit, Record, ReturnType போன்ற utility types common type transformations-ஐ எளிமையாக்குகின்றன.',
      objectives: [
        'Partial, Required, Readonly பயன்படுத்த',
        'Pick, Omit மூலம் type பகுதிகளை எடுக்க',
        'Record, ReturnType, Parameters கற்க',
        'Exclude, Extract, NonNullable அறிந்துகொள்ள',
      ],
      notes:
        'Utility types generic types ஆகும்; ஏற்கனவே உள்ள type-ஐ transform செய்கின்றன. `Partial<T>` அனைத்து properties-ஐ optional ஆக்கும். `Required<T>` அனைத்தையும் required. `Readonly<T>` அனைத்தையும் readonly. `Pick<T, Keys>` குறிப்பிட்ட properties மட்டும் எடுக்கும். `Omit<T, Keys>` குறிப்பிட்ட properties நீக்கும். `Record<K, V>` key-value pair type. `ReturnType<F>` function-ன் return type. `Parameters<F>` function-ன் parameter types tuple. `Exclude<T, U>` T-லிருந்து U-ஐ நீக்கும். `Extract<T, U>` T-லிருந்து U-ஐ எடுக்கும். `NonNullable<T>` null மற்றும் undefined நீக்கும்.',
      explanation: [
        '`Partial<User>` — User-ன் அனைத்து properties optional ஆகும்.',
        '`Pick<User, "name" | "age">` — name மற்றும் age மட்டும் கொண்ட type.',
        '`Omit<User, "email">` — email நீக்கப்பட்ட User type.',
        '`Record<string, number>` — string key, number value object.',
        '`ReturnType<typeof add>` — add function-ன் return type (number).',
      ],
      examples: [
        { title: 'புதுப்பித்தல் படிவம்', content: 'Partial<User> பயன்படுத்தி பயனர் சில properties மட்டும் புதுப்பிக்கும் update function எழுதலாம்.' },
        { title: 'பார்வை பட்டியல்', content: 'Pick<Product, "name" | "price"> பயன்படுத்தி product list-ல் காட்ட வேண்டிய பகுதிகள் மட்டும் எடுக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

type UserPreview = Pick<User, "name" | "age">;
type UserUpdate = Partial<User>;
type UserWithoutId = Omit<User, "id">;
type UserMap = Record<string, User>;

const preview: UserPreview = { name: "கணேஷ்", age: 25 };
const update: UserUpdate = { age: 26 };

function getReturnType<T>(fn: (x: number) => T): T {
  return fn(0);
}

const result = getReturnType((n) => \`Value: \${n}\`);
console.log(preview);
console.log(update);
console.log(typeof result);`,
          output: '{ name: "கணேஷ்", age: 25 }\n{ age: 26 }\nstring',
        },
      ],
      practice: [
        'ஒரு interface உருவாக்கி Partial, Readonly பயன்படுத்தி வெவ்வேறு type உருவாக்கவும்.',
        'Pick மற்றும் Omit பயன்படுத்தி ஒரு type-ன் பகுதிகளை எடுக்கவும்.',
        'Record<string, number> பயன்படுத்தி மாணவர் மதிப்பெண் map உருவாக்கவும்.',
      ],
      assignment: 'ஒரு Product interface உருவாக்கவும் (id, name, price, stock, category). பின்னர்: ProductPreview (Pick: name, price), ProductUpdate (Partial), ProductCatalog (Record<string, Product>), மற்றும் ProductWithoutId (Omit) types உருவாக்கி ஒவ்வொன்றையும் உதாரணம் கொண்டு நிரூபிக்கவும்.',
      interviewQuestions: [
        'Partial மற்றும் Required வேறுபாடு என்ன?',
        'Pick மற்றும் Omit எப்போது பயன்படுகின்றன?',
        'ReturnType மற்றும் Parameters வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'Utility types ஏன் பயன்படுகின்றன?', a: 'ஏற்கனவே உள்ள type-ஐ transform செய்ய, புதிய type மீண்டும் எழுதாமல் DRY code எழுத.' },
        { q: 'Record மற்றும் Map வேறுபாடு?', a: 'Record ஒரு type-level utility; Map ஒரு runtime data structure. Record type check மட்டும்.' },
      ],
      summary:
        'Utility types ஏற்கனவே உள்ள types-ஐ transform செய்கின்றன. Partial, Required, Readonly, Pick, Omit, Record, ReturnType, Parameters, Exclude, Extract, NonNullable போன்றவை common type operations-ஐ எளிமையாக்குகின்றன.',
      keyPoints: [
        '`Partial<T>` = அனைத்து properties optional',
        '`Pick<T, K>` / `Omit<T, K>` = பகுதி type',
        '`Record<K, V>` = key-value type',
        '`ReturnType<F>` = function return type',
        '`NonNullable<T>` = null/undefined நீக்கு',
      ],
    },
    {
      number: 10,
      title: 'TS மேம்பட்ட அம்சங்கள்',
      titleEn: 'TypeScript Advanced Features',
      introduction:
        'TypeScript-ன் மேம்பட்ட features — decorators, conditional types, mapped types, template literal types, மற்றும் strict mode — சிக்கலான applications உருவாக்க பயன்படுகின்றன. இவை type system-ஐ இன்னும் சக்திவாய்ந்ததாக்குகின்றன.',
      objectives: [
        'conditional types புரிந்துகொள்ள',
        'mapped types மற்றும் template literal types கற்க',
        'decorators அடிப்படை அறிந்துகொள்ள',
        'strict mode மற்றும் tsconfig பற்றி கற்க',
      ],
      notes:
        'Conditional type: `T extends U ? X : Y` — T, U-ன் subset ஆனால் X, இல்லையெனில் Y. Mapped type: `{ [K in keyof T]: ... }` — ஒரு type-ன் ஒவ்வொரு property-ஐ transform செய்யும். Template literal type: `` `prefix-${T}` `` — string literal type-ஐ combine செய்யும். Decorators: `@decorator` syntax class, method, property-க்கு meta-programming. Decorators செயல்பட `experimentalDecorators` tsconfig-ல் enable செய்ய வேண்டும். Strict mode (`"strict": true`) tsconfig-ல் அனைத்து strict type checks இயக்கும் — noImplicitAny, strictNullChecks போன்றவை. tsconfig.json file compiler options கொண்டிருக்கும் — target, module, strict, outDir போன்றவை.',
      explanation: [
        '`type IsString<T> = T extends string ? true : false;` — conditional type.',
        '`type Readonly<T> = { readonly [K in keyof T]: T[K]; };` — mapped type.',
        '`type Greeting = \`hello-\${string}\`;` — template literal type.',
        '`@Log class MyClass { }` — class decorator (experimentalDecorators தேவை).',
        '`"strict": true` tsconfig-ல் strict type checking இயக்கும்.',
      ],
      examples: [
        { title: 'API response types', content: 'conditional type பயன்படுத்தி success response, error response வெவ்வேறாக type வரையறுக்கலாம்.' },
        { title: 'Form validation', content: 'mapped type பயன்படுத்தி form field-களின் validation status type தானாக உருவாக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'typescript',
          code: `type IsString<T> = T extends string ? true : false;
type A = IsString<"தமிழ்">;  // true
type B = IsString<42>;         // false

type ReadonlyUser<T> = {
  readonly [K in keyof T]: T[K];
};

interface User {
  name: string;
  age: number;
}

type LockedUser = ReadonlyUser<User>;

type EventName = \`on\${string}\`;
type Click = "onClick";
type Change = "onChange";

const a: A = true;
const locked: LockedUser = { name: "கணேஷ்", age: 25 };
const event: EventName = "onClick";

console.log(a);
console.log(locked.name);
console.log(event);`,
          output: 'true\nகணேஷ்\nonClick',
        },
      ],
      practice: [
        'ஒரு conditional type உருவாக்கி number மற்றும் string-ஐ வேறுபடுத்தவும்.',
        'ஒரு mapped type பயன்படுத்தி ஒரு interface-ன் அனைத்து properties-ஐ optional ஆக்கவும்.',
        'ஒரு template literal type உருவாக்கி event name pattern வரையறுக்கவும்.',
      ],
      assignment: 'ஒரு utility type `FormErrors<T>` உருவாக்கவும்: mapped type பயன்படுத்தி T-ன் ஒவ்வொரு property-க்கும் string (error message) type தரும். ஒரு User interface கொண்டு FormErrors<User> type உருவாக்கி error messages நிரப்பி காட்டவும். tsconfig.json-ல் strict mode enable செய்து சோதிக்கவும்.',
      interviewQuestions: [
        'conditional type என்றால் என்ன? உதாரணம் தரவும்.',
        'mapped type மற்றும் utility type தொடர்பு என்ன?',
        'strict mode இயக்குவதால் என்ன நன்மை?',
      ],
      faqs: [
        { q: 'decorators production-ல் பயன்படுத்தலாமா?', a: 'ஆம், ஆனால் experimentalDecorators enable செய்ய வேண்டும். NestJS போன்ற frameworks பயன்படுத்துகின்றன.' },
        { q: 'strict mode பழைய code-ல் enable செய்யலாமா?', a: 'பல type errors வரலாம்; படிப்படியாக enable செய்வது நல்லது (strictNullChecks முதலில்).' },
      ],
      summary:
        'TypeScript-ன் மேம்பட்ட features: conditional types, mapped types, template literal types, decorators, மற்றும் strict mode. இவை type system-ஐ சக்திவாய்ந்ததாக்கி, சிக்கலான applications-ஐ type-safe ஆக உருவாக்க உதவுகின்றன.',
      keyPoints: [
        'Conditional type: `T extends U ? X : Y`',
        'Mapped type: `{ [K in keyof T]: ... }`',
        'Template literal type: `` `prefix-${T}` ``',
        'Decorators: `@decorator` (experimentalDecorators தேவை)',
        '`"strict": true` tsconfig-ல் strict type checking',
      ],
    },
  ],
};
