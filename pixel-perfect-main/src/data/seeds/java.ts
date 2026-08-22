import type { CourseSeed } from '@/data/lessonTypes';

export const javaSeed: CourseSeed = {
  courseId: 'java',
  lessons: [
    {
      number: 1,
      title: 'Java அறிமுகம்',
      titleEn: 'Introduction to Java',
      introduction:
        'Java என்பது Sun Microsystems ஆல் 1995-ல் உருவாக்கப்பட்ட object-oriented programming language ஆகும். இது "Write Once, Run Anywhere" (WORA) கொள்கையை பின்பற்றுகிறது — ஒரு முறை எழுதிய குறியீடு எந்த platform-லும் இயங்கும். Java வங்கித் துறை, enterprise applications மற்றும் Android development-ல் பரவலாக பயன்படுத்தப்படுகிறது.',
      objectives: [
        'Java என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'JDK, JRE, JVM வேறுபாடுகளை அறிந்துகொள்ள',
        'முதல் Java program-ஐ எழுதி இயக்க',
      ],
      notes:
        'Java ஒரு platform-independent language ஆகும். Java குறியீடு `.java` கோப்பாக எழுதப்பட்டு, compiler மூலம் bytecode (`.class`) ஆக மாற்றப்படுகிறது. இந்த bytecode எந்த platform-லும் இயங்கும் JVM (Java Virtual Machine) மூலம். JDK (Java Development Kit) development-க்கு தேவை, JRE (Java Runtime Environment) இயக்கத்திற்கு தேவை. ஒவ்வொரு Java program-ம் குறைந்தது ஒரு class-ஐ கொண்டிருக்கும், மற்றும் execution `main()` method-ல் இருந்து தொடங்குகிறது.',
      explanation: [
        'JDK ஐ download செய்து install செய்யவும் — Oracle JDK அல்லது OpenJDK பயன்படுத்தலாம்.',
        'உரை எடிட்டரில் (VS Code, IntelliJ) `Hello.java` கோப்பை உருவாக்கவும்.',
        'class-க்குள் `public static void main(String[] args)` method-ஐ எழுதவும்.',
        '`javac Hello.java` கட்டளையால் compile செய்யவும்.',
        '`java Hello` கட்டளையால் program-ஐ இயக்கவும்.',
      ],
      examples: [
        {
          title: 'வங்கி மென்பொருள்',
          content: 'பெரும்பாலான வங்கி applications Java-ல் எழுதப்படுகின்றன — பாதுகாப்பு மற்றும் stability காரணமாக.',
        },
        {
          title: 'Android Apps',
          content: 'Android மொபைல் applications Java-ஐ அடிப்படையாகக் கொண்டே உருவாக்கப்படுகின்றன.',
        },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class Hello {
    public static void main(String[] args) {
        System.out.println("வணக்கம், Java!");
        System.out.println("தமிழ்மதிக்கு வரவேற்கிறோம்");
    }
}`,
          output: 'வணக்கம், Java!\nதமிழ்மதிக்கு வரவேற்கிறோம்',
        },
      ],
      practice: [
        'உங்கள் கணினியில் JDK install செய்து `java -version` கட்டளையால் சரிபார்க்கவும்.',
        'உங்கள் பெயரை print செய்யும் Java program ஒன்றை எழுதவும்.',
        '`System.out.println()` மற்றும் `System.out.print()` வேறுபாட்டை சோதிக்கவும்.',
      ],
      assignment:
        'உங்கள் ஊர் பெயர், வயது, மற்றும் பிடித்த பாடம் ஆகியவற்றை தனித்தனி lines-ல் print செய்யும் Java program உருவாக்கவும்.',
      interviewQuestions: [
        'Java ஏன் platform-independent எனக் கூறப்படுகிறது?',
        'JDK, JRE, JVM வேறுபாடு என்ன?',
        '`public static void main` — ஒவ்வொரு keyword-ன் பொருள் என்ன?',
      ],
      faqs: [
        { q: 'Java கற்க கடினமா?', a: 'ஆரம்பத்தில் சற்று கடினமாக தெரியும், ஆனால் object-oriented concepts புரிந்தால் எளிதாகிறது. தொடர் பயிற்சி முக்கியம்.' },
        { q: 'Java மற்றும் JavaScript ஒன்றா?', a: 'இல்லை, இரண்டும் முற்றிலும் வேறுபட்ட languages. Java enterprise software-க்கும், JavaScript web pages-க்கும் பயன்படுகிறது.' },
      ],
      summary:
        'Java ஒரு platform-independent, object-oriented programming language. குறியீடு compile ஆகி bytecode ஆகும், பின் JVM மூலம் எந்த platform-லும் இயங்கும். ஒவ்வொரு Java program-ம் `main()` method-ல் இருந்து execution தொடங்குகிறது.',
      keyPoints: [
        'Java = "Write Once, Run Anywhere" (WORA)',
        'JDK = development, JRE = runtime, JVM = bytecode execution',
        'குறியீடு `.java` → compile → bytecode `.class` → JVM',
        'Execution `public static void main(String[] args)`-ல் தொடங்கும்',
        '`System.out.println()` = console-ல் print செய்ய',
      ],
    },
    {
      number: 2,
      title: 'Variables & Types',
      titleEn: 'Variables & Types',
      introduction:
        'Java-ல் variables தரவை சேமிக்க பயன்படுகின்றன. ஒவ்வொரு variable-ம் ஒரு data type கொண்டிருக்கும் — அது என்ன வகை தரவை சேமிக்கும் என குறிப்பிடுகிறது. Java statically-typed language ஆகும், எனவே type compile-லேயே தீர்மானிக்கப்படுகிறது.',
      objectives: [
        'primitive data types (int, double, boolean, char) கற்க',
        'variable declaration மற்றும் assignment புரிந்துகொள்ள',
        'String type பயன்படுத்த',
        'type casting-ன் அடிப்படை அறிந்துகொள்ள',
      ],
      notes:
        'Java-ல் எட்டு primitive types உள்ளன: `byte`, `short`, `int`, `long` (முழு எண்கள்), `float`, `double` (தசை எண்கள்), `char` (எழுத்து), `boolean` (true/false). `int` முழு எண்களுக்கு பொதுவாக பயன்படுகிறது. `double` தசை எண்களுக்கு பயன்படுகிறது. `String` ஒரு reference type ஆகும் (primitive அல்ல) — உரை சேமிக்க பயன்படுகிறது. Variable declare செய்ய `type name = value;` என எழுதுகிறோம். உதாரணம்: `int age = 25;`. Variable பெயர் letters மற்றும் `_` கொண்டு தொடங்க வேண்டும், எண்கள் முதலில் வரக் கூடாது.',
      explanation: [
        '`int age = 25;` — முழு எண் variable declare செய்து value assign செய்ய.',
        '`double price = 99.50;` — தசை எண் (decimal) variable.',
        '`boolean isActive = true;` — true/false variable.',
        '`String name = "கணேஷ்";` — உரை variable (String reference type).',
        '`double result = (double) 10 / 3;` — type casting மூலம் துல்லியமான division.',
      ],
      examples: [
        { title: 'மாணவர் தகவல்', content: 'மாணவரின் பெயர் (String), வயது (int), மதிப்பெண் (double) ஆகியவற்றை variables-ல் சேமிக்கலாம்.' },
        { title: 'காலநிலை தரவு', content: 'வெப்பநிலை (double), மழை உண்டா (boolean) ஆகியவற்றை variables மூலம் குறிக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class VariablesDemo {
    public static void main(String[] args) {
        String name = "கணேஷ்";
        int age = 20;
        double score = 95.5;
        boolean isPassed = true;

        System.out.println("பெயர்: " + name);
        System.out.println("வயது: " + age);
        System.out.println("மதிப்பெண்: " + score);
        System.out.println("தேர்ச்சி: " + isPassed);
    }
}`,
          output: 'பெயர்: கணேஷ்\nவயது: 20\nமதிப்பெண்: 95.5\nதேர்ச்சி: true',
        },
      ],
      practice: [
        'வெவ்வேறு data types-ல் ஐந்து variables declare செய்து values print செய்யவும்.',
        'இரண்டு int variables-ஐ கூட்டி தொகை print செய்யவும்.',
        'String variable-ல் உங்கள் ஊர் பெயர் சேமித்து print செய்யவும்.',
      ],
      assignment:
        'ஒரு புத்தகத்தின் தலைப்பு (String), விலை (double), பக்க எண்ணிக்கை (int), மற்றும் கிடைக்கிறதா (boolean) ஆகியவற்றை variables-ல் சேமித்து print செய்யும் program உருவாக்கவும்.',
      interviewQuestions: [
        'Java-ல் எத்தனை primitive data types உள்ளன?',
        '`int` மற்றும் `double` வேறுபாடு என்ன?',
        'local variable-ஐ initialize செய்யாவிட்டால் என்ன நடக்கும்?',
      ],
      faqs: [
        { q: 'String primitive type ஆ?', a: 'இல்லை, String ஒரு reference type (class). ஆனால் அது special treatment பெறுகிறது — `+` operator மூலம் concatenate செய்யலாம்.' },
        { q: 'variable பெயர் எண்களோடு தொடங்கலாமா?', a: 'கூடாது. Variable பெயர் letter, `$`, அல்லது `_` கொண்டு தொடங்க வேண்டும். எண்கள் முதலில் வரக் கூடாது.' },
      ],
      summary:
        'Java-ல் 8 primitive types (int, double, boolean, char முதலியன) உள்ளன. Variables `type name = value;` என declare செய்யப்படுகின்றன. String ஒரு reference type ஆகும். Java statically-typed என்பதால் type compile-லேயே தீர்மானிக்கப்படுகிறது.',
      keyPoints: [
        '8 primitive types: byte, short, int, long, float, double, char, boolean',
        '`int` = முழு எண், `double` = தசை எண், `boolean` = true/false',
        'String = reference type (உரை சேமிக்க)',
        'Variable declare: `type name = value;`',
        'Type casting மூலம் ஒரு type-ஐ மற்றொன்றாக மாற்றலாம்',
      ],
    },
    {
      number: 3,
      title: 'Operators',
      titleEn: 'Operators',
      introduction:
        'Operators variables மற்றும் values மீது கணித, ஒப்பீடு, தர்க்க செயல்களை செய்ய உதவுகின்றன. Java-ல் arithmetic, relational, logical, assignment மற்றும் unary operators உள்ளன.',
      objectives: [
        'arithmetic operators (+, -, *, /, %) பயன்படுத்த',
        'relational operators (==, !=, <, >) புரிந்துகொள்ள',
        'logical operators (&&, ||, !) கற்க',
        'operator precedence அடிப்படை அறிந்துகொள்ள',
      ],
      notes:
        'Arithmetic operators: `+` (கூட்டல்), `-` (கழித்தல்), `*` (பெருக்கல்), `/` (வகுத்தல்), `%` (மீதி — modulus). Relational operators ஒப்பீடு செய்து `boolean` மதிப்பு தருகின்றன: `==` (சமம்), `!=` (சமம் இல்லை), `<`, `>`, `<=`, `>=`. Logical operators: `&&` (AND — இரண்டும் true என்றால்), `||` (OR — ஏதாவது ஒன்று true), `!` (NOT — மாற்று). Assignment operator `=` value-ஐ assign செய்கிறது. Compound operators: `+=`, `-=`, `*=`, `/=`. Operator precedence எந்த operator முதலில் செயல்படும் என தீர்மானிக்கிறது — `*` மற்றும் `/` `+` மற்றும் `-` க்கு முன் வரும்.',
      explanation: [
        '`int sum = 10 + 5;` — கூட்டல், மதிப்பு 15.',
        '`int remainder = 17 % 5;` — modulus (மீதி), மதிப்பு 2.',
        '`boolean result = (5 > 3) && (10 < 20);` — இரண்டும் true, எனவே true.',
        '`count += 1;` — `count = count + 1;` க்கு சுருக்கம்.',
        'operator precedence: `2 + 3 * 4` = 14 (முதல் 3*4, பின் +2).',
      ],
      examples: [
        { title: 'கடை கணக்கு', content: 'பொருட்களின் விலையை கூட்டி மொத்த தொகை கணக்கிட arithmetic operators பயன்படுகின்றன.' },
        { title: 'வயது சரிபார்ப்பு', content: 'வயது 18-க்கு மேல் உள்ளதா என relational operator (`>=`) மூலம் சரிபார்க்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class OperatorsDemo {
    public static void main(String[] args) {
        int a = 10, b = 3;

        System.out.println("கூட்டல்: " + (a + b));
        System.out.println("வகுத்தல்: " + (a / b));
        System.out.println("மீதி: " + (a % b));
        System.out.println("ஒப்பீடு: " + (a > b));

        boolean x = true, y = false;
        System.out.println("AND: " + (x && y));
        System.out.println("OR: " + (x || y));
    }
}`,
          output: 'கூட்டல்: 13\nவகுத்தல்: 3\nமீதி: 1\nஒப்பீடு: true\nAND: false\nOR: true',
        },
      ],
      practice: [
        'இரண்டு எண்களை எடுத்து நான்கு arithmetic operations செய்து முடிவு print செய்யவும்.',
        'ஒரு எண் ஜோடி அல்லது ஒற்றை என `%` operator மூலம் கண்டுபிடிக்கவும்.',
        'மூன்று relational comparisons செய்து boolean முடிவுகள் print செய்யவும்.',
      ],
      assignment:
        'ஒரு மாணவரின் மூன்று பாட மதிப்பெண்களை எடுத்து, மொத்தம், சராசரி, மற்றும் தேர்ச்சி (average >= 35) ஆகியவற்றை operators மூலம் கணக்கிடும் program எழுதவும்.',
      interviewQuestions: [
        '`==` மற்றும் `=` வேறுபாடு என்ன?',
        '`&&` மற்றும் `&` வேறுபாடு என்ன?',
        '`%` (modulus) operator-ன் பயன் என்ன?',
      ],
      faqs: [
        { q: 'integer division-ல் தசை எண் வருமா?', a: 'இல்லை. `10 / 3` என்றால் முடிவு 3 (தசை பகுதி நீக்கப்படும்). தசை வேண்டும் என்றால் `(double) 10 / 3` என cast செய்யவும்.' },
        { q: 'short-circuit evaluation என்றால் என்ன?', a: '`&&` மற்றும் `||` operators இரண்டாவது operand-ஐ தேவையில்லை என்றால் மதிப்பிட மாட்டார்கள். உதாரணம்: `false && x` — x மதிப்பிடப்படாது.' },
      ],
      summary:
        'Operators கணித, ஒப்பீடு, தர்க்க செயல்களை செய்கின்றன. Arithmetic (`+`, `-`, `*`, `/`, `%`), relational (`==`, `>`, `<`), logical (`&&`, `||`, `!`) முக்கிய வகைகள். Operator precedence செயல் வரிசையை தீர்மானிக்கிறது.',
      keyPoints: [
        'Arithmetic: +, -, *, /, % (மீதி)',
        'Relational: ==, !=, <, >, <=, >= → boolean மதிப்பு',
        'Logical: && (AND), || (OR), ! (NOT)',
        'Compound: +=, -=, *=, /= சுருக்க வடிவம்',
        'Precedence: * மற்றும் / ஆனது + மற்றும் - க்கு முன்',
      ],
    },
    {
      number: 4,
      title: 'Control Flow',
      titleEn: 'Control Flow',
      introduction:
        'Control flow statements program-ன் execution வரிசையை கட்டுப்படுத்துகின்றன. Java-ல் if-else, switch, for, while, do-while போன்ற statements நிபந்தனை மற்றும் மறுபயன்பாட்டு தர்க்கத்தை செயல்படுத்த உதவுகின்றன.',
      objectives: [
        'if-else மற்றும் switch statements பயன்படுத்த',
        'for, while, do-while loops புரிந்துகொள்ள',
        'break மற்றும் continue கற்க',
        'நிபந்தனை தர்க்கம் கட்டமைக்க',
      ],
      notes:
        '`if` statement ஒரு நிபந்தனை true என்றால் மட்டுமே குறியீட்டை இயக்குகிறது. `else` மாற்று பாதையை தருகிறது. `else if` பல நிபந்தனைகளை சரிபார்க்க உதவுகிறது. `switch` ஒரு variable-ன் மதிப்பை பல cases-உடன் ஒப்பிடுகிறது — ஒவ்வொரு case-ம் `break` கொண்டு முடிய வேண்டும். Loops மறுபயன்பாடு செய்ய: `for` குறிப்பிட்ட எண்ணிக்கை, `while` நிபந்தனை true ஆகும் வரை, `do-while` குறைந்தது ஒரு முறையாவது இயக்கும். `break` loop-ஐ நிறுத்துகிறது, `continue` தற்போதைய iteration-ஐ தவிர்த்து அடுத்ததற்கு செல்கிறது.',
      explanation: [
        '`if (score >= 35) { ... } else { ... }` — தேர்ச்சி/தோல்வி நிபந்தனை.',
        '`switch (day) { case 1: ...; break; }` — பல விருப்பங்கள்.',
        '`for (int i = 1; i <= 5; i++) { ... }` — 1 முதல் 5 வரை மறுபயன்பாடு.',
        '`while (count < 10) { count++; }` — count 10 ஆகும் வரை loop.',
        '`break` loop-ஐ முறித்து வெளியேற, `continue` அடுத்த iteration-க்கு தாவ.',
      ],
      examples: [
        { title: 'தேர்வு மதிப்பெண்', content: 'மதிப்பெண் 35-க்கு மேல் என்றால் "தேர்ச்சி", இல்லை என்றால் "தோல்வி" — if-else மூலம்.' },
        { title: 'வார நாட்கள்', content: 'நாள் எண் (1-7) கொடுக்கப்பட்டால் திங்கள் முதல் ஞாயிறு வரை switch-ல் காட்டலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class ControlFlowDemo {
    public static void main(String[] args) {
        int score = 75;

        if (score >= 35) {
            System.out.println("தேர்ச்சி");
        } else {
            System.out.println("தோல்வி");
        }

        for (int i = 1; i <= 3; i++) {
            System.out.println("முறை " + i);
        }
    }
}`,
          output: 'தேர்ச்சி\nமுறை 1\nமுறை 2\nமுறை 3',
        },
        {
          language: 'java',
          code: `public class SwitchDemo {
    public static void main(String[] args) {
        int day = 3;
        switch (day) {
            case 1: System.out.println("திங்கள்"); break;
            case 2: System.out.println("செவ்வாய்"); break;
            case 3: System.out.println("புதன்"); break;
            default: System.out.println("தவறான நாள்");
        }
    }
}`,
          output: 'புதன்',
        },
      ],
      practice: [
        'ஒரு எண் நேர்மறை, எதிர்மறை அல்லது பூஜ்யம் என if-else மூலம் கண்டுபிடிக்கவும்.',
        '1 முதல் 10 வரை for loop மூலம் print செய்யவும்.',
        'ஒரு எண்ணின் multiplication table (1-10) for loop மூலம் உருவாக்கவும்.',
      ],
      assignment:
        'ஒரு மாணவரின் மதிப்பெண்ணை எடுத்து, if-else if மூலம் grade (A/B/C/D/Fail) கண்டுபிடித்து print செய்யும் program எழுதவும். மதிப்பெண்: 90+ = A, 75+ = B, 60+ = C, 35+ = D, <35 = Fail.',
      interviewQuestions: [
        '`while` மற்றும் `do-while` வேறுபாடு என்ன?',
        '`switch` statement-ல் `break` இல்லை என்றால் என்ன நடக்கும்?',
        '`break` மற்றும் `continue` வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'switch-ல் String பயன்படுத்தலாமா?', a: 'ஆம், Java 7 முதல் switch-ல் String பயன்படுத்தலாம். ஆனால் case-sensitive ஆக ஒப்பிடப்படும்.' },
        { q: 'infinite loop எப்படி ஏற்படுகிறது?', a: 'loop-ன் நிபந்தனை ஒருபோதும் false ஆகாவிட்டால் (உதாரணம்: `while(true)`), infinite loop ஏற்படும் — `break` இல்லை என்றால்.' },
      ],
      summary:
        'Control flow statements execution வரிசையை கட்டுப்படுத்துகின்றன. if-else நிபந்தனை தர்க்கம், switch பல விருப்பங்கள், loops (for, while, do-while) மறுபயன்பாடு தருகின்றன. break மற்றும் continue loop கட்டுப்பாட்டிற்கு பயன்படுகின்றன.',
      keyPoints: [
        '`if-else` — நிபந்தனை தர்க்கம்',
        '`switch` — பல விருப்பங்கள் (break கட்டாயம்)',
        '`for` — குறிப்பிட்ட எண்ணிக்கை மறுபயன்பாடு',
        '`while` — நிபந்தனை true வரை, `do-while` — குறைந்தது ஒரு முறை',
        '`break` = loop நிறுத்து, `continue` = அடுத்த iteration',
      ],
    },
    {
      number: 5,
      title: 'Methods',
      titleEn: 'Methods',
      introduction:
        'Methods ஒரு குறிப்பிட்ட செயலை செய்யும் குறியீட்டு தொகுதி ஆகும். மறுபயன்பாடு (reusability) மற்றும் குறியீட்டை ஒழுங்கமைக்க methods பயன்படுகின்றன. ஒரு method-ஐ பல முறை call செய்யலாம், parameters மூலம் தரவு அனுப்பலாம்.',
      objectives: [
        'method declare மற்றும் call செய்ய',
        'parameters மற்றும் return values புரிந்துகொள்ள',
        'method overloading கற்க',
        'static மற்றும் non-static methods வேறுபாடு அறிந்துகொள்ள',
      ],
      notes:
        'Method அமைப்பு: `returnType name(parameters) { body; return value; }`. உதாரணம்: `int add(int a, int b) { return a + b; }`. void return type என்பது method ஒன்றும் return செய்யாது என்பதாகும். Parameters என்பவை method-க்கு அனுப்பப்படும் தரவு. Arguments என்பவை call செய்யும் போது அனுப்பும் உண்மை மதிப்புகள். Method overloading — ஒரே பெயர், வெவ்வேறு parameter list. `static` method class-ன் பெயரால் நேரடி call செய்யலாம் (object தேவையில்லை). Non-static method object மூலம் call செய்யப்படுகிறது.',
      explanation: [
        '`int add(int a, int b) { return a + b; }` — இரண்டு எண் கூட்டி return.',
        '`void greet(String name) { System.out.println("வணக்கம் " + name); }` — return இல்லை.',
        '`add(5, 3)` — method call, arguments 5 மற்றும் 3.',
        'Overloading: `add(int, int)` மற்றும் `add(double, double)` — ஒரே பெயர், வெவ்வேறு parameters.',
        '`static` method: `ClassName.methodName()` — object இல்லாமல் call.',
      ],
      examples: [
        { title: 'கணித செயல்கள்', content: 'கூட்டல், கழித்தல், பெருக்கல் ஒவ்வொன்றையும் தனி method-ஆக எழுதி பல இடங்களில் பயன்படுத்தலாம்.' },
        { title: 'சரிபார்ப்பு செயல்', content: 'வயது 18-க்கு மேல் உள்ளதா என சரிபார்க்கும் `boolean isAdult(int age)` method எழுதலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class MethodsDemo {
    static int add(int a, int b) {
        return a + b;
    }

    static int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {
        System.out.println("2 எண்: " + add(5, 3));
        System.out.println("3 எண்: " + add(5, 3, 2));
    }
}`,
          output: '2 எண்: 8\n3 எண்: 10',
        },
      ],
      practice: [
        'இரண்டு எண்களின் பெரியதை return செய்யும் method எழுதவும்.',
        'ஒரு எண்ணின் square (வர்க்கம்) return செய்யும் method எழுதவும்.',
        '`greet(String name)` method எழுதி பல பெயர்களுக்கு call செய்யவும்.',
      ],
      assignment:
        'ஒரு மாணவரின் மூன்று பாட மதிப்பெண்களை எடுத்து சராசரி return செய்யும் method மற்றும் சராசரி அடிப்படையில் grade return செய்யும் method — இவற்றை எழுதி main-ல் பயன்படுத்தவும்.',
      interviewQuestions: [
        'method overloading மற்றும் overriding வேறுபாடு என்ன?',
        '`static` method மற்றும் non-static method வேறுபாடு என்ன?',
        '`void` return type என்றால் என்ன?',
      ],
      faqs: [
        { q: 'method ஒரே பெயரில் பல return types வைத்தால் overloading ஆ?', a: 'இல்லை. Overloading parameter list (எண்/வகை/வரிசை) அடிப்படையில் மட்டுமே — return type மட்டும் மாறினால் overloading அல்ல.' },
        { q: 'method call செய்ய object தேவையா?', a: 'static method-க்கு object தேவையில்லை (`ClassName.method()`). non-static method-க்கு object தேவை (`obj.method()`).' },
      ],
      summary:
        'Methods குறிப்பிட்ட செயலை செய்யும் மறுபயன்படுத்தக்கூடிய குறியீட்டு தொகுதி. `returnType name(params) { ... }` என அமைக்கப்படுகிறது. Method overloading ஒரே பெயர், வெவ்வேறு parameters. static method object இல்லாமல் call செய்யலாம்.',
      keyPoints: [
        'Method அமைப்பு: `returnType name(parameters) { return value; }`',
        '`void` = return மதிப்பு இல்லை',
        'Parameters = உள்வரவு, Arguments = அனுப்பும் மதிப்பு',
        'Overloading = ஒரே பெயர், வெவ்வேறு parameter list',
        'static method = object இல்லாமல் call செய்யலாம்',
      ],
    },
    {
      number: 6,
      title: 'OOP: Classes',
      titleEn: 'OOP: Classes',
      introduction:
        'Object-Oriented Programming (OOP) Java-ன் அடிப்படை கருத்தாகும். Class என்பது ஒரு blueprint (வரைபடம்) — object-ன் அமைப்பு மற்றும் நடத்தையை வரையறுக்கிறது. Object என்பது class-ன் instance (நிகர் பொருள்).',
      objectives: [
        'class மற்றும் object வேறுபாடு புரிந்துகொள்ள',
        'fields, methods, constructors பயன்படுத்த',
        '`new` keyword மூலம் object உருவாக்க',
        'access modifiers (public, private) அறிந்துகொள்ள',
      ],
      notes:
        'Class அமைப்பு: `class ClassName { fields; methods; }`. Fields (attributes) object-ன் state-ஐ சேமிக்கின்றன. Methods object-ன் behavior-ஐ வரையறுக்கின்றன. Constructor என்பது object உருவாகும் போது தானாக call ஆகும் special method — class பெயரே constructor பெயர். `new` keyword object-ஐ create செய்கிறது: `Student s = new Student();`. Access modifiers: `public` (எங்கும் அணுகல்), `private` (class-ற்குள் மட்டும்), `protected` (package + subclass). Encapsulation — data-ஐ private ஆக வைத்து public methods (getters/setters) மூலம் அணுகுவது.',
      explanation: [
        '`class Student { String name; int age; }` — class blueprint வரையறு.',
        '`Student s = new Student();` — object create.',
        '`s.name = "கணேஷ்";` — field-க்கு value assign.',
        'Constructor: `Student(String n, int a) { name = n; age = a; }` — object உருவாகும் போது initialize.',
        '`private` fields + `getName()`/`setName()` = encapsulation.',
      ],
      examples: [
        { title: 'மாணவர் பதிவு', content: 'ஒவ்வொரு மாணவரும் ஒரு object — Student class-ன் instance. பெயர், வயது, மதிப்பெண் fields.' },
        { title: 'வங்கி கணக்கு', content: 'BankAccount class — account number, balance fields; deposit(), withdraw() methods. ஒவ்வொரு கணக்கும் ஒரு object.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println("பெயர்: " + name + ", வயது: " + age);
    }

    public static void main(String[] args) {
        Student s1 = new Student("கணேஷ்", 20);
        Student s2 = new Student("பார்த்தி", 21);
        s1.display();
        s2.display();
    }
}`,
          output: 'பெயர்: கணேஷ், வயது: 20\nபெயர்: பார்த்தி, வயது: 21',
        },
      ],
      practice: [
        'Book class (title, author, price fields) உருவாக்கி இரண்டு book objects create செய்யவும்.',
        'constructor மூலம் values initialize செய்து display method மூலம் print செய்யவும்.',
        'private field + getter/setter method மூலம் encapsulation சோதிக்கவும்.',
      ],
      assignment:
        'ஒரு BankAccount class உருவாக்கவும் — accountNumber (String), balance (double) fields, constructor, deposit(double amount) மற்றும் displayBalance() methods. இரண்டு accounts create செய்தி deposit செய்து balance காட்டவும்.',
      interviewQuestions: [
        'class மற்றும் object வேறுபாடு என்ன?',
        'constructor மற்றும் method வேறுபாடு என்ன?',
        'encapsulation என்றால் என்ன?',
      ],
      faqs: [
        { q: '`this` keyword பயன் என்ன?', a: '`this` தற்போதைய object-ஐ குறிக்கிறது. Constructor-ல் parameter மற்றும் field பெயர் ஒன்றாக இருந்தால் `this.name = name;` என வேறுபடுத்த பயன்படுகிறது.' },
        { q: 'class இல்லாமல் Java program எழுதலாமா?', a: 'இல்லை. Java முழுவதும் object-oriented — குறைந்தது ஒரு class கட்டாயம். ஒவ்வொரு குறியீடும் ஒரு class-ற்குள் இருக்க வேண்டும்.' },
      ],
      summary:
        'Class என்பது object-ன் blueprint; object என்பது class-ன் instance. Fields state-ஐயும் methods behavior-ஐயும் வரையறுக்கின்றன. Constructor object உருவாகும் போது initialize செய்கிறது. Encapsulation private fields + public getters/setters மூலம் data பாதுகாப்பு.',
      keyPoints: [
        'Class = blueprint, Object = instance',
        'Fields = state, Methods = behavior',
        'Constructor = object உருவாகும் போது initialize',
        '`new` keyword object create செய்ய',
        'Encapsulation = private fields + public getters/setters',
      ],
    },
    {
      number: 7,
      title: 'OOP: Inheritance',
      titleEn: 'OOP: Inheritance',
      introduction:
        'Inheritance என்பது ஒரு class மற்றொரு class-ன் properties மற்றும் methods-ஐ பெறுவது ஆகும். குறியீட்டை மறுபயன்பாடு செய்யவும், hierarchy உருவாக்கவும் inheritance உதவுகிறது. `extends` keyword மூலம் inheritance செய்யப்படுகிறது.',
      objectives: [
        'inheritance கருத்தை புரிந்துகொள்ள',
        '`extends` keyword பயன்படுத்த',
        'method overriding கற்க',
        '`super` keyword புரிந்துகொள்ள',
      ],
      notes:
        'Inheritance-ல் parent class (superclass) மற்றும் child class (subclass) உள்ளன. Child class `extends` keyword மூலம் parent-ஐ inherit செய்கிறது: `class Dog extends Animal`. Child class parent-ன் அனைத்து public/protected members-ஐயும் பெறுகிறது. Method overriding — child class parent-ன் method-ஐ மறுவரையறு செய்வது (அதே signature). `super` keyword parent class-ஐ குறிக்கிறது — `super.methodName()` மூலம் parent method-ஐ call செய்யலாம். Java-ல் single inheritance மட்டுமே — ஒரு class ஒரே ஒரு parent-ஐ மட்டுமே extend செய்யலாம். `final` class-ஐ inherit செய்ய முடியாது.',
      explanation: [
        '`class Animal { void eat() { ... } }` — parent class.',
        '`class Dog extends Animal { void bark() { ... } }` — child, eat() inherit.',
        '`@Override void eat() { ... }` — method overriding, parent method-ஐ மாற்ற.',
        '`super.eat()` — parent class-ன் eat() method-ஐ call செய்ய.',
        'Java single inheritance: ஒரு class ஒரே ஒரு parent-ஐ extend.',
      ],
      examples: [
        { title: 'விலங்கு வகைகள்', content: 'Animal parent class — eat(), sleep() methods. Dog, Cat child classes — ஒவ்வொன்றும் தனி sound() method கொண்டு parent-ன் methods-ஐ inherit.' },
        { title: 'ஊழியர் படிநிலை', content: 'Employee parent class — salary, name. Manager child class — department field + bonus method. inherit மூலம் மறுபயன்பாடு.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `class Animal {
    void eat() {
        System.out.println("உணவு உண்கிறது");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("குரைக்கிறது");
    }
}

public class InheritanceDemo {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}`,
          output: 'உணவு உண்கிறது\nகுரைக்கிறது',
        },
      ],
      practice: [
        'Vehicle parent class (start(), stop()) உருவாக்கி Car child class create செய்யவும்.',
        'parent method-ஐ child-ல் override செய்து வேறுபட்ட behavior காட்டவும்.',
        '`super` keyword மூலம் parent method-ஐ child-ல் இருந்து call செய்யவும்.',
      ],
      assignment:
        'Employee parent class (name, salary, displayDetails()) உருவாக்கவும். Manager child class (department field, override displayDetails()) create செய்யவும். Manager object create செய்தி details காட்டவும்.',
      interviewQuestions: [
        'method overloading மற்றும் overriding வேறுபாடு என்ன?',
        'Java-ல் multiple inheritance ஆதரவு உண்டா?',
        '`super` keyword பயன் என்ன?',
      ],
      faqs: [
        { q: '`final` class-ஐ extend செய்யலாமா?', a: 'இல்லை. `final` class-ஐ inherit செய்ய முடியாது. உதாரணம்: String class final.' },
        { q: 'private members inherit ஆகுமா?', a: 'Private members child class-ல் நேரடி அணுகல் இல்லை, ஆனால் parent-ன் public methods மூலம் அணுகலாம். நேரடி inherit ஆகாது.' },
      ],
      summary:
        'Inheritance மூலம் child class parent class-ன் properties மற்றும் methods-ஐ பெறுகிறது. `extends` keyword பயன்படுகிறது. Method overriding parent method-ஐ மறுவரையறு செய்கிறது. `super` keyword parent-ஐ குறிக்கிறது. Java-ல் single inheritance மட்டுமே.',
      keyPoints: [
        'Inheritance = child class parent-ன் members-ஐ பெறுதல்',
        '`extends` keyword inheritance-க்கு',
        'Method overriding = parent method-ஐ மறுவரையறு (அதே signature)',
        '`super` = parent class-ஐ குறிக்கும் keyword',
        'Java = single inheritance (ஒரு parent மட்டும்)',
      ],
    },
    {
      number: 8,
      title: 'Collections',
      titleEn: 'Collections',
      introduction:
        'Java Collections Framework தரவின் குழுக்களை சேமிக்கவும் நிர்வகிக்கவும் பயன்படும் ready-made data structures தருகிறது. ArrayList, HashMap, HashSet போன்றவை arrays-ஐ விட நெகிழ்வான தரவு நிர்வாகத்தை அனுமதிக்கின்றன.',
      objectives: [
        'ArrayList பயன்படுத்த',
        'HashMap மூலம் key-value pairs நிர்வகிக்க',
        'HashSet புரிந்துகொள்ள',
        'arrays மற்றும் collections வேறுபாடு அறிந்துகொள்ள',
      ],
      notes:
        'Arrays நிலையான அளவு (fixed size) கொண்டவை; Collections மாறும் அளவு (dynamic size) கொண்டவை. `ArrayList` ஒரு resizable array — `add()`, `get()`, `remove()`, `size()` methods. `HashMap` key-value pairs சேமிக்க — `put(key, value)`, `get(key)`, `containsKey()`. `HashSet` unique (நகல் இல்லாத) elements சேமிக்க — ஒரே மதிப்பு இரண்டு முறை சேர்க்கப்படாது. Generics (`<String>`, `<Integer>`) type safety தருகிறது — உதாரணம்: `ArrayList<String> names = new ArrayList<>();`. Collections `java.util` package-ல் உள்ளன.',
      explanation: [
        '`ArrayList<String> list = new ArrayList<>();` — String ArrayList create.',
        '`list.add("கணேஷ்");` — element சேர்க்க.',
        '`list.get(0)` — index 0-ல் உள்ள element எடுக்க.',
        '`HashMap<String, Integer> map = new HashMap<>();` — key-value map create.',
        '`map.put("கணேஷ்", 95);` — key "கணேஷ்", value 95.',
      ],
      examples: [
        { title: 'மாணவர் பட்டியல்', content: 'மாணவர் பெயர்களை ArrayList-ல் சேமித்து, புதியவர்களை add செய்து, அனைவரையும் display செய்யலாம்.' },
        { title: 'மதிப்பெண் பதிவேடு', content: 'மாணவர் பெயர் → மதிப்பெண் HashMap-ல் key-value ஆக சேமித்து, பெயர் கொடுத்து மதிப்பெண் எடுக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `import java.util.ArrayList;
import java.util.HashMap;

public class CollectionsDemo {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("கணேஷ்");
        names.add("பார்த்தி");
        names.add("மீனா");

        System.out.println("மாணவர்கள்: " + names);
        System.out.println("முதல்: " + names.get(0));

        HashMap<String, Integer> marks = new HashMap<>();
        marks.put("கணேஷ்", 95);
        marks.put("பார்த்தி", 88);
        System.out.println("கணேஷ் மதிப்பெண்: " + marks.get("கணேஷ்"));
    }
}`,
          output: 'மாணவர்கள்: [கணேஷ், பார்த்தி, மீனா]\nமுதல்: கணேஷ்\nகணேஷ் மதிப்பெண்: 95',
        },
      ],
      practice: [
        '5 நகர பெயர்களை ArrayList-ல் சேர்த்து for-each loop மூலம் print செய்யவும்.',
        'மாணவர் பெயர் → மதிப்பெண் HashMap உருவாக்கி மூன்று entries சேர்க்கவும்.',
        'HashSet-ல் எண்கள் சேர்த்து duplicate விளைவை சோதிக்கவும்.',
      ],
      assignment:
        'ஒரு contact book program எழுதவும் — HashMap<String, String> (பெயர் → தொலைபேசி எண்). ஐந்து contacts சேர்த்து, பெயர் கொடுத்து தொலைபேசி எண் தேடி print செய்யவும்.',
      interviewQuestions: [
        'ArrayList மற்றும் array வேறுபாடு என்ன?',
        'HashMap மற்றும் HashSet வேறுபாடு என்ன?',
        'Generics ஏன் பயன்படுகிறது?',
      ],
      faqs: [
        { q: 'ArrayList-ல் duplicate values இருக்கலாமா?', a: 'ஆம், ArrayList duplicate values அனுமதிக்கிறது. HashSet மட்டுமே duplicates அனுமதிக்காது.' },
        { q: 'HashMap-ல் null key வைக்கலாமா?', a: 'ஆம், HashMap ஒரு null key மற்றும் பல null values அனுமதிக்கிறது. ஆனால் TreeMap null key அனுமதிக்காது.' },
      ],
      summary:
        'Collections Framework dynamic data structures தருகிறது. ArrayList (resizable array), HashMap (key-value pairs), HashSet (unique elements) முக்கியவை. Generics type safety தருகிறது. Arrays fixed size; Collections dynamic size.',
      keyPoints: [
        'ArrayList = resizable array (add, get, remove, size)',
        'HashMap = key-value pairs (put, get, containsKey)',
        'HashSet = unique elements (duplicates இல்லை)',
        'Generics (`<String>`) type safety தரும்',
        'Collections `java.util` package-ல் உள்ளன',
      ],
    },
    {
      number: 9,
      title: 'Exceptions',
      titleEn: 'Exceptions',
      introduction:
        'Exceptions என்பவை program execution-ன் போது ஏற்படும் வழுக்கள் ஆகும் (உதாரணம்: வகுத்தல் பூஜ்யம், file இல்லை). Java exception handling மூலம் program crash ஆகாமல் வழுக்களை கையாளலாம். `try-catch` mechanism இதற்கு பயன்படுகிறது.',
      objectives: [
        'exception கருத்தை புரிந்துகொள்ள',
        'try-catch-finally block பயன்படுத்த',
        '`throw` மற்றும் `throws` keywords கற்க',
        'checked மற்றும் unchecked exceptions வேறுபாடு அறிந்துகொள்ள',
      ],
      notes:
        'Exception handling அமைப்பு: `try { risk code } catch (Exception e) { handle } finally { always run }`. `try` block-ல் வழு ஏற்படக்கூடிய குறியீடு இருக்கும். `catch` block exception-ஐ கையாளுகிறது. `finally` block exception நிகழ்ந்தா இல்லையா எப்போதும் இயங்கும் (resource cleanup). `throw` keyword புதிய exception உருவாக்க: `throw new ArithmeticException()`. `throws` keyword method signature-ல் exception declare: `void read() throws IOException`. Checked exceptions compile-ல் கட்டாயம் handle (IOException). Unchecked exceptions runtime-ல் (ArithmeticException, NullPointerException). Common exceptions: `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`, `NumberFormatException`.',
      explanation: [
        '`try { int r = 10/0; }` — வகுத்தல் பூஜ்யம், ArithmeticException.',
        '`catch (ArithmeticException e) { System.out.println(e.getMessage()); }` — வழு கையாள.',
        '`finally { ... }` — exception இருந்தா இல்லையா எப்போதும் இயங்கும்.',
        '`throw new IllegalArgumentException("தவறான மதிப்பு");` — புதிய exception உருவாக்க.',
        '`void readFile() throws IOException` — method exception declare.',
      ],
      examples: [
        { title: 'பயனர் உள்ளீடு', content: 'பயனர் எண்ணிற்கு பதிலாக எழுத்து உள்ளிட்டால் NumberFormatException — try-catch மூலம் கையாளலாம்.' },
        { title: 'கோப்பு வாசிப்பு', content: 'கோப்பு இல்லை என்றால் FileNotFoundException — catch block-ல் பயனருக்கு செய்தி காட்டலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println("முடிவு: " + result);
        } catch (ArithmeticException e) {
            System.out.println("வழு: பூஜ்யத்தால் வகுக்க முடியாது");
        } finally {
            System.out.println("finally block இயங்கியது");
        }
        System.out.println("program தொடர்கிறது");
    }
}`,
          output: 'வழு: பூஜ்யத்தால் வகுக்க முடியாது\nfinally block இயங்கியது\nprogram தொடர்கிறது',
        },
      ],
      practice: [
        'வகுத்தல் பூஜ்யம் exception-ஐ try-catch மூலம் கையாளும் program எழுதவும்.',
        'ArrayIndexOutOfBoundsException உருவாக்கி catch செய்யவும்.',
        'finally block-ஐ சேர்த்து அது எப்போதும் இயங்குவதை சோதிக்கவும்.',
      ],
      assignment:
        'பயனரிடம் இரண்டு எண்கள் கேட்டு வகுத்தல் செய்யும் program எழுதவும். இரண்டாவது எண் பூஜ்யம் என்றால் ArithmeticException catch செய்து "பூஜ்யத்தால் வகுக்க முடியாது" என காட்டவும். finally block-ல் "நன்றி" print செய்யவும்.',
      interviewQuestions: [
        'checked மற்றும் unchecked exceptions வேறுபாடு என்ன?',
        '`throw` மற்றும் `throws` வேறுபாடு என்ன?',
        '`finally` block எப்போது இயங்காது?',
      ],
      faqs: [
        { q: 'finally block எப்போதும் இயங்குமா?', a: 'பெரும்பாலும் ஆம். ஆனால் `System.exit()` call ஆனாலோ, JVM crash ஆனாலோ இயங்காது. இல்லையென்றால் exception நிகழ்ந்தா இல்லையா இயங்கும்.' },
        { q: 'NullPointerException எப்போது வரும்?', a: 'ஒரு object `null` ஆக இருக்கும் போது அதன் method/field-ஐ access செய்தால் வரும். உதாரணம்: `String s = null; s.length();`' },
      ],
      summary:
        'Exceptions program execution-ன் போது ஏற்படும் வழுக்கள். try-catch-finally mechanism மூலம் கையாளப்படுகின்றன. `throw` exception உருவாக்க, `throws` method-ல் declare. Checked exceptions compile-ல் கட்டாயம், unchecked runtime-ல்.',
      keyPoints: [
        '`try` = risk code, `catch` = handle, `finally` = always run',
        '`throw` = exception உருவாக்க, `throws` = method declare',
        'Checked = compile-ல் கட்டாயம் (IOException)',
        'Unchecked = runtime (ArithmeticException, NullPointerException)',
        'Common: ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException',
      ],
    },
    {
      number: 10,
      title: 'Java மேம்பட்ட அம்சங்கள்',
      titleEn: 'Java Advanced Features',
      introduction:
        'Java-ன் மேம்பட்ட அம்சங்கள் — abstract classes, interfaces, lambda expressions, streams, மற்றும் generics — modern Java development-ல் முக்கியம். இவை குறியீட்டை நெகிழ்வாகவும், concise ஆகவும், maintainable ஆகவும் மாற்றுகின்றன.',
      objectives: [
        'abstract classes மற்றும் interfaces வேறுபாடு புரிந்துகொள்ள',
        'lambda expressions அடிப்படை கற்க',
        'streams API அறிந்துகொள்ள',
        'generics-ன் மேம்பட்ட பயன்பாடு புரிந்துகொள்ள',
      ],
      notes:
        '`abstract class` — instance create செய்ய முடியாத class; abstract methods (body இல்லாத) கொண்டிருக்கலாம். `interface` — முழுவதும் abstract methods (Java 8 முதல் default methods கூட). Class `implements` keyword மூலம் interface-ஐ பயன்படுத்துகிறது. Lambda expressions (Java 8+) — concise anonymous functions: `(parameters) -> expression`. Streams API — collections மீது functional operations: `filter`, `map`, `forEach`, `reduce`. Generics — type-safe code: `List<String>`, `Pair<K, V>`. `var` keyword (Java 10+) — local variable type inference. Records (Java 16+) — concise data carriers. இந்த features ஒருங்கே modern Java-ஐ வலிமையாக்குகின்றன.',
      explanation: [
        '`interface Shape { double area(); }` — interface, abstract method.',
        '`class Circle implements Shape { public double area() { return ...; } }` — implement.',
        '`Runnable r = () -> System.out.println("இயங்குகிறது");` — lambda expression.',
        '`names.stream().filter(n -> n.length() > 3).forEach(System.out::println);` — stream filter.',
        '`record Point(int x, int y) {}` — concise data class (Java 16+).',
      ],
      examples: [
        { title: 'வடிவங்கள்', content: 'Shape interface — area() method. Circle, Rectangle classes ஒவ்வொன்றும் தனி area() implementation. Polymorphism மூலம் ஒரே Shape reference.' },
        { title: 'தரவு வடிகட்டல்', content: 'மாணவர் பட்டியலில் தேர்ச்சி பெற்றவர்களை stream filter மூலம் எளிதாக பிரிக்கலாம்.' },
      ],
      codeExamples: [
        {
          language: 'java',
          code: `import java.util.Arrays;
import java.util.List;

public class AdvancedDemo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("கணேஷ்", "பார்த்தி", "மீனா", "அருண்");

        names.stream()
             .filter(n -> n.length() > 4)
             .forEach(System.out::println);

        Runnable task = () -> System.out.println("Lambda இயங்குகிறது");
        task.run();
    }
}`,
          output: 'பார்த்தி\nLambda இயங்குகிறது',
        },
      ],
      practice: [
        'Shape interface (area() method) உருவாக்கி Circle class implement செய்யவும்.',
        'Lambda expression மூலம் ஒரு message print செய்யவும்.',
        'names list-ல் stream filter மூலம் குறிப்பிட்ட நீளம் உள்ள பெயர்கள் print செய்யவும்.',
      ],
      assignment:
        'ஒரு List<Integer> உருவாக்கி, streams API மூலம் ஜோடி எண்களை மட்டும் filter செய்து, அவற்றின் தொகை reduce மூலம் கண்டுபிடித்து print செய்யும் program எழுதவும்.',
      interviewQuestions: [
        'abstract class மற்றும் interface வேறுபாடு என்ன?',
        'lambda expression என்றால் என்ன?',
        'Java streams API-ன் பயன் என்ன?',
      ],
      faqs: [
        { q: 'interface-ல் method body இருக்கலாமா?', a: 'Java 8 முதல் `default` மற்றும் `static` methods body கொண்டிருக்கலாம். abstract methods body இல்லாதவை.' },
        { q: '`var` keyword எப்போது பயன்படுகிறது?', a: 'Java 10 முதல் local variables-ல் type-ஐ compiler infer செய்ய `var` பயன்படுகிறது. உதாரணம்: `var list = new ArrayList<String>();`' },
      ],
      summary:
        'Java-ன் மேம்பட்ட அம்சங்கள் — abstract classes, interfaces, lambda expressions, streams, generics, records — modern development-ல் முக்கியம். Interface ஒப்பந்தம், lambda concise functions, streams functional data processing தருகின்றன. இவை குறியீட்டை நெகிழ்வாகவும் maintainable ஆகவும் மாற்றுகின்றன.',
      keyPoints: [
        'Abstract class = instance create முடியாது, abstract methods கொண்டது',
        'Interface = ஒப்பந்தம், `implements` keyword',
        'Lambda = `(params) -> expression` (Java 8+)',
        'Streams = filter, map, forEach, reduce (functional operations)',
        'Generics = type-safe reusable code',
      ],
    },
  ],
};
