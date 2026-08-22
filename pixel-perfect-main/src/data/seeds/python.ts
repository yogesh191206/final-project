import type { CourseSeed } from '@/data/lessonTypes';

export const pythonSeed: CourseSeed = {
  courseId: 'python',
  lessons: [
    {
      number: 1,
      title: 'Python அறிமுகம்',
      titleEn: 'Introduction to Python',
      introduction:
        'Python என்பது எளிதாகக் கற்கக்கூடிய, வலிமையான மற்றும் பரவலாகப் பயன்படுத்தப்படும் ஒரு high-level programming language ஆகும். இது web development, data science, artificial intelligence, automation உள்ளிட்ட பல துறைகளில் பயன்படுகிறது. Guido van Rossum என்பவரால் 1991-ல் உருவாக்கப்பட்ட இம்மொழி, தெளிவான syntax காரணமாக ஆரம்ப நிலை நிரலாளர்களுக்கு மிகவும் ஏற்றது.',
      objectives: [
        'Python என்றால் என்ன என்பதைப் புரிந்துகொள்ள',
        'Python-ஐ நிறுவி (install) முதல் நிரலை இயக்க',
        'print() function மூலம் வெளியீடு உருவாக்க',
        'Python interpreter மற்றும் script இயக்க முறையை அறிய',
      ],
      notes:
        'Python ஒரு interpreted, high-level, general-purpose programming language ஆகும். இதன் syntax ஆங்கிலத்தை ஒத்திருப்பதால் படிப்பதும் எழுதுவதும் எளிது. Python-ல் indentation (இடைவெளி) மிகவும் முக்கியம் — மற்ற மொழிகளில் curly braces `{ }` பயன்படுத்தும் இடங்களில் Python இடைவெளியைப் பயன்படுத்துகிறது. Python ஒரு dynamically typed language ஆகும், அதாவது variable-ன் type-ஐ முன்கூட்டியே அறிவிக்கத் தேவையில்லை. `print()` function திரையில் வெளியீடு காட்டப் பயன்படுகிறது. கருத்துக்கள் (comments) `#` குறியீட்டால் எழுதப்படுகின்றன. Python.org தளத்திலிருந்து Python-ஐ இலவசமாகப் பதிவிறக்கலாம்.',
      explanation: [
        'முதலில் python.org தளத்திலிருந்து Python-ஐ உங்கள் கணினியில் நிறுவவும் (Python 3 பதிப்பு பரிந்துரைக்கப்படுகிறது).',
        'நிறுவலுக்குப் பிறகு, terminal அல்லது command prompt-ஐ திறந்து `python --version` எனத் தட்டச்சு செய்து நிறுவலைச் சரிபார்க்கவும்.',
        'முதல் நிரலை எழுத `print("வணக்கம், தமிழ்மதி!")` என்று ஒரு `.py` கோப்பில் சேமிக்கவும்.',
        'கோப்பை இயக்க `python filename.py` என terminal-ல் தட்டச்சு செய்யவும்.',
        'வெளியீடு திரையில் காட்டப்படும் — இதுதான் உங்கள் முதல் Python நிரல்!',
      ],
      examples: [
        {
          title: 'வணக்கச் செய்தி',
          content: 'ஒரு புதிய பயனர் தளத்தில் நுழைந்ததும் "வணக்கம்!" எனக் காட்ட print() function பயன்படுகிறது.',
        },
        {
          title: 'கணக்கீட்டு கருவி',
          content: 'எளிய கணக்கீடுகளை (கூட்டல், பெருக்கல்) Python-ஐ வைத்து விரைவாகச் செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# என் முதல் Python நிரல்
print("வணக்கம், தமிழ்மதி!")
print("Python கற்க வரவேற்கிறோம்")`,
          output: 'வணக்கம், தமிழ்மதி!\nPython கற்க வரவேற்கிறோம்',
        },
        {
          language: 'python',
          code: `# எளிய கணக்கீடு
print(5 + 3)
print("பெருக்கல்:", 4 * 6)`,
          output: '8\nபெருக்கல்: 24',
        },
      ],
      practice: [
        'Python-ஐ உங்கள் கணினியில் நிறுவி version-ஐச் சரிபார்க்கவும்.',
        'print() function மூலம் உங்கள் பெயரைத் திரையில் காட்டவும்.',
        'இரண்டு எண்களைக் கூட்டி விடையை print செய்யவும்.',
      ],
      assignment: 'உங்கள் பெயர், ஊர் மற்றும் விருப்பப் பொருளை print() function மூலம் மூன்று வரிகளில் காட்டும் ஒரு Python நிரல் எழுதவும்.',
      interviewQuestions: [
        'Python என்றால் என்ன? இதன் முக்கிய பயன்பாடுகள் யாவை?',
        'Python interpreted language என்றால் என்ன பொருள்?',
        'Python-ல் indentation ஏன் முக்கியம்?',
      ],
      faqs: [
        { q: 'Python கற்க நிரலாக்க அனுபவம் தேவையா?', a: 'இல்லை, Python ஆரம்ப நிலை நிரலாளர்களுக்கு மிகவும் ஏற்றது. எளிய syntax காரணமாக முதன்முதலாக நிரலாக்கம் கற்பவர்களும் எளிதில் கற்கலாம்.' },
        { q: 'Python 2 மற்றும் Python 3 வேறுபாடு என்ன?', a: 'Python 3 தற்போதைய நவீன பதிப்பு ஆகும். Python 2 பழையது மற்றும் இனி ஆதரிக்கப்படாது. புதிய திட்டங்களுக்கு Python 3-ஐயே பயன்படுத்த வேண்டும்.' },
      ],
      summary:
        'Python என்பது எளிதான, high-level, interpreted programming language ஆகும். இது தெளிவான syntax மற்றும் indentation அடிப்படையில் இயங்குகிறது. print() function மூலம் வெளியீடு உருவாக்கலாம்.',
      keyPoints: [
        'Python = high-level, interpreted, dynamically typed language',
        'Guido van Rossum என்பவரால் 1991-ல் உருவாக்கப்பட்டது',
        'Indentation (இடைவெளி) Python-ல் முக்கியம்',
        '`print()` function திரை வெளியீட்டிற்குப் பயன்படுகிறது',
        '`#` குறியீடு comment (கருத்து) எழுதப் பயன்படுகிறது',
      ],
    },
    {
      number: 2,
      title: 'Variables & Types',
      titleEn: 'Variables & Types',
      introduction:
        'Variables என்பவை தரவினை (data) சேமித்து வைக்கும் பெயரிடப்பட்ட கொள்கலன்கள் ஆகும். Python-ல் பல வகையான data types உள்ளன: int, float, str, bool போன்றவை. ஒவ்வொரு data type-ம் வெவ்வேறு வகைத் தரவினைக் கையாள்கிறது.',
      objectives: [
        'Variables உருவாக்கி மதிப்புகள் ஒதுக்க',
        'int, float, str, bool data types புரிந்துகொள்ள',
        'type() function மூலம் data type காண',
        'type conversion (casting) செய்ய',
      ],
      notes:
        'Python-ல் variable உருவாக்க `variable_name = value` என எழுதுகிறோம். Variable பெயர் எழுத்து அல்லது underscore `_` உடன் தொடங்க வேண்டும்; இடைவெளி கூடாது. முக்கிய data types: `int` (முழு எண்), `float` (தசை எண்), `str` (உரை), `bool` (True/False). `type()` function ஒரு variable-ன் data type-ஐக் காட்டும். Type conversion மூலம் ஒரு data type-ஐ மற்றொன்றாக மாற்றலாம்: `int("10")` உரையை முழு எண்ணாக மாற்றும். ஒரே நேரத்தில் பல variable-களுக்கு மதிப்பு ஒதுக்கலாம்: `a, b = 5, 10`.',
      explanation: [
        '`age = 25` — int (முழு எண்) variable உருவாக்குகிறது.',
        '`price = 99.5` — float (தசை எண்) variable ஆகும்.',
        '`name = "கணேஷ்"` — str (உரை) variable ஆகும்.',
        '`is_active = True` — bool (உண்மை/பொய்) variable ஆகும்.',
        '`type(age)` என எழுதினால் `<class \'int\'>` எனக் காட்டும்.',
      ],
      examples: [
        {
          title: 'மாணவர் தகவல்',
          content: 'மாணவரின் பெயர், வயது, மதிப்பெண் ஆகியவற்றை variables-ல் சேமித்து பின்னர் பயன்படுத்தலாம்.',
        },
        {
          title: 'கடை விலை கணக்கு',
          content: 'பொருளின் விலை (float) மற்றும் எண்ணிக்கை (int) கொண்டு மொத்தத் தொகையைக் கணக்கிடலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Variables உருவாக்கம்
name = "கணேஷ்"
age = 25
height = 5.9
is_student = True

print("பெயர்:", name)
print("வயது:", age)
print("உயரம்:", height)
print("மாணவரா?:", is_student)
print("Type:", type(age))`,
          output: 'பெயர்: கணேஷ்\nவயது: 25\nஉயரம்: 5.9\nமாணவரா?: True\nType: <class \'int\'>',
        },
        {
          language: 'python',
          code: `# Type conversion
num_str = "100"
num_int = int(num_str)
print(num_int + 50)

# ஒரே நேரத்தில் பல variables
x, y, z = 1, 2, 3
print(x, y, z)`,
          output: '150\n1 2 3',
        },
      ],
      practice: [
        'உங்கள் பெயர், வயது, ஊர் ஆகியவற்றை variables-ல் சேமித்து print செய்யவும்.',
        'ஒரு உரை எண்ணை int() மூலம் மாற்றி கணக்கீடு செய்யவும்.',
        'type() function மூலம் ஒவ்வொரு variable-ன் type-ஐயும் காண்க.',
      ],
      assignment: 'ஒரு பொருளின் விலை (float) மற்றும் அளவு (int) கொண்டு மொத்தத் தொகையைக் கணக்கிடும் Python நிரல் எழுதவும். type() function மூலம் ஒவ்வொரு variable-ன் type-ஐயும் காட்டவும்.',
      interviewQuestions: [
        'Python-ல் dynamically typed என்பதன் பொருள் என்ன?',
        'int மற்றும் float வேறுபாடு என்ன?',
        'type() function-ன் பயன் என்ன?',
      ],
      faqs: [
        { q: 'Variable பெயரில் இடைவெளி வைக்கலாமா?', a: 'இல்லை, variable பெயரில் இடைவெளி கூடாது. இடைவெளிக்குப் பதிலாக underscore `_` பயன்படுத்தவும் (உதாரணம்: first_name).' },
        { q: 'ஒரு variable-ன் type-ஐ மாற்றலாமா?', a: 'ஆம், type conversion (casting) மூலம் மாற்றலாம். உதாரணம்: int("50"), str(25), float(10).' },
      ],
      summary:
        'Variables தரவினைச் சேமிக்கும் பெயரிடப்பட்ட கொள்கலன்கள் ஆகும். Python-ல் int, float, str, bool எனப் பல data types உள்ளன. type() function மூலம் data type அறியலாம் மற்றும் casting மூலம் type மாற்றலாம்.',
      keyPoints: [
        '`variable = value` மூலம் variable உருவாக்கப்படுகிறது',
        'int = முழு எண், float = தசை எண், str = உரை, bool = True/False',
        '`type()` function data type காட்டும்',
        'Type conversion: int(), float(), str(), bool() மூலம் செய்யலாம்',
        'Variable பெயர் எழுத்து அல்லது `_` உடன் தொடங்க வேண்டும்',
      ],
    },
    {
      number: 3,
      title: 'Operators',
      titleEn: 'Operators',
      introduction:
        'Operators என்பவை மதிப்புகள் மீது கணக்கீடு மற்றும் ஒப்பீடு செய்யப் பயன்படும் குறியீடுகள் ஆகும். Python-ல் arithmetic, comparison, logical, assignment operators உள்ளிட்ட பல வகை operators உள்ளன. இவை நிரலின் தர்க்கத்தை (logic) உருவாக்க உதவுகின்றன.',
      objectives: [
        'Arithmetic operators (+, -, *, /, %, **) பயன்படுத்த',
        'Comparison operators (==, !=, <, >, <=, >=) புரிந்துகொள்ள',
        'Logical operators (and, or, not) கற்க',
        'Assignment operators (=, +=, -=) பயன்படுத்த',
      ],
      notes:
        'Arithmetic operators: `+` (கூட்டல்), `-` (கழித்தல்), `*` (பெருக்கல்), `/` (வகுத்தல்), `%` (மீதி), `**` (அடுக்கு), `//` (முழு எண் வகுத்தல்). Comparison operators இரண்டு மதிப்புகளை ஒப்பிட்டு True அல்லது False தருகின்றன: `==` (சமம்), `!=` (சமம் இல்லை), `<` (சிறியது), `>` (பெரியது). Logical operators: `and` (இரண்டும் True என்றால் True), `or` (ஏதாவது ஒன்று True என்றால் True), `not` (எதிர் மதிப்பு). Assignment operators: `=`, `+=`, `-=`, `*=`, `/=`. `+=` என்பது variable-ன் மதிப்பில் கூட்டி மீண்டும் ஒதுக்கும்.',
      explanation: [
        '`10 + 5` என்றால் 15 (கூட்டல்). `10 % 3` என்றால் 1 (வகுத்தல் மீதி).',
        '`2 ** 3` என்றால் 8 (2-ன் 3-வது அடுக்கு). `17 // 5` என்றால் 3 (முழு எண் வகுத்தல்).',
        '`5 == 5` என்றால் True. `5 != 3` என்றால் True (ஒப்பீடு).',
        '`True and False` என்றால் False. `True or False` என்றால் True (logical).',
        '`count += 1` என்பது `count = count + 1`-க்குச் சமம் (assignment).',
      ],
      examples: [
        {
          title: 'மார்க் கணக்கீடு',
          content: 'மாணவரின் மூன்று பாட மதிப்பெண்களைக் கூட்டி சராசரி கணக்கிட arithmetic operators பயன்படுகின்றன.',
        },
        {
          title: 'வயது சரிபார்ப்பு',
          content: 'வாக்காளரின் வயது 18-ஐ விட அதிகமா எனச் சரிபார்க்க comparison operator (>=) பயன்படுகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Arithmetic operators
a = 15
b = 4
print("கூட்டல்:", a + b)
print("வகுத்தல்:", a / b)
print("முழு வகு:", a // b)
print("மீதி:", a % b)
print("அடுக்கு:", a ** 2)`,
          output: 'கூட்டல்: 19\nவகுத்தல்: 3.75\nமுழு வகு: 3\nமீதி: 3\nஅடுக்கு: 225',
        },
        {
          language: 'python',
          code: `# Comparison & Logical operators
x = 10
y = 20
print(x > y)        # False
print(x < y)        # True
print(x == 10)      # True

# Logical operators
print(x > 5 and y > 25)   # False
print(x > 5 or y > 25)    # True
print(not True)           # False`,
          output: 'False\nTrue\nTrue\nFalse\nTrue\nFalse',
        },
      ],
      practice: [
        'இரண்டு எண்களை எடுத்துக்கொண்டு அனைத்து arithmetic operators-ஐயும் சோதிக்கவும்.',
        'ஒரு எண் இரட்டை எண்ணா இல்லையா என `%` operator மூலம் காண்க.',
        'மூன்று comparison மற்றும் மூன்று logical operator உதாரணங்கள் எழுதவும்.',
      ],
      assignment: 'ஒரு மாணவரின் மூன்று பாட மதிப்பெண்களைக் கொண்டு மொத்தம் மற்றும் சராசரி கணக்கிடும் நிரல் எழுதவும். சராசரி 50-ஐ விட அதிகமா எனக் காட்ட comparison operator பயன்படுத்தவும்.',
      interviewQuestions: [
        '`/` மற்றும் `//` operator-ன் வேறுபாடு என்ன?',
        '`and` மற்றும் `or` logical operator எவ்வாறு வேலை செய்கின்றன?',
        '`%` (modulo) operator-ன் பயன் என்ன?',
      ],
      faqs: [
        { q: '`**` operator என்ன செய்கிறது?', a: '`**` அடுக்கு (exponent) operator ஆகும். `2 ** 3` என்றால் 2-ன் 3-வது அடுக்கு = 8.' },
        { q: '`==` மற்றும் `=` வேறுபாடு என்ன?', a: '`=` என்பது assignment operator (மதிப்பு ஒதுக்க), `==` என்பது comparison operator (சமமா எனச் சரிபார்க்க).' },
      ],
      summary:
        'Operators மதிப்புகள் மீது கணக்கீடு மற்றும் ஒப்பீடு செய்யப் பயன்படுகின்றன. Arithmetic, comparison, logical, assignment operators முக்கிய வகைகள் ஆகும். ஒவ்வொரு operator-ம் குறிப்பிட்ட கணக்கீட்டைச் செய்கிறது.',
      keyPoints: [
        'Arithmetic: +, -, *, /, % (மீதி), ** (அடுக்கு), // (முழு வகு)',
        'Comparison: ==, !=, <, >, <=, >= — True/False தரும்',
        'Logical: and, or, not — தர்க்க செயல்பாடு',
        'Assignment: =, +=, -=, *=, /= — மதிப்பு ஒதுக்கல்',
        '`%` operator வகுத்தல் மீதியைத் தரும்',
      ],
    },
    {
      number: 4,
      title: 'Control Flow',
      titleEn: 'Control Flow',
      introduction:
        'Control flow statements என்பவை நிரலின் இயக்க வரிசையைக் கட்டுப்படுத்துகின்றன. if, elif, else statements குறிப்பிட்ட நிபந்தனைகளின் அடிப்படையில் குறியீடுகளை இயக்குகின்றன. for மற்றும் while loops குறியீடுகளைத் திரும்பத் திரும்ப இயக்குகின்றன. இவை எந்த நிரலின் முதுகெலும்பு ஆகும்.',
      objectives: [
        'if, elif, else conditional statements பயன்படுத்த',
        'for loop மூலம் iteration செய்ய',
        'while loop மூலம் நிபந்தனை அடிப்படையில் சுழற்சி செய்ய',
        'break மற்றும் continue statements புரிந்துகொள்ள',
      ],
      notes:
        'Python-ல் if statement `if condition:` என எழுதப்படுகிறது, அதற்குக் கீழ் வரும் குறியீடு indentation (4 இடைவெளி) கொண்டு எழுதப்பட வேண்டும். `elif` கூடுதல் நிபந்தனைகளுக்கும், `else` இறுதி நிபந்தனைக்கும் பயன்படுகிறது. `for` loop ஒரு sequence (list, string, range) மீது iteration செய்கிறது: `for i in range(5):`. `while` loop நிபந்தனை True ஆக இருக்கும் வரை இயங்குகிறது. `break` loop-ஐ நிறுத்தும், `continue` தற்போதைய iteration-ஐத் தவிர்த்து அடுத்ததற்குச் செல்லும். `range(start, stop, step)` எண் வரிசை உருவாக்கப் பயன்படுகிறது.',
      explanation: [
        '`if age >= 18:` — age 18-ஐ விட அதிகமானால் அதற்குள்ள குறியீடு இயங்கும்.',
        '`elif age >= 13:` — முதல் if False என்றால் இந்த நிபந்தனை சரிபார்க்கப்படும்.',
        '`for i in range(5):` — 0 முதல் 4 வரை ஐந்து முறை loop இயங்கும்.',
        '`while count < 10:` — count 10-ஐ விடக் குறைவாக இருக்கும் வரை loop தொடரும்.',
        '`break` loop-ஐ முற்றிலும் நிறுத்தும்; `continue` அடுத்த iteration-க்குத் தாவும்.',
      ],
      examples: [
        {
          title: 'தேர்வு தகுதி',
          content: 'மாணவரின் மதிப்பெண் 90-ஐ விட அதிகமானால் "A grade", 75-ஐ விட அதிகமானால் "B grade" என if-elif-else மூலம் காட்டலாம்.',
        },
        {
          title: 'எண்ணும் சுழற்சி',
          content: '1 முதல் 10 வரை எண்களை for loop மூலம் திரையில் காட்டலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# if-elif-else
score = 85
if score >= 90:
    print("A grade")
elif score >= 75:
    print("B grade")
elif score >= 50:
    print("C grade")
else:
    print("Fail")`,
          output: 'B grade',
        },
        {
          language: 'python',
          code: `# for loop & break/continue
for i in range(1, 11):
    if i == 5:
        continue  # 5-ஐத் தவிர்க்கிறது
    if i == 9:
        break     # 9-ல் நிறுத்துகிறது
    print(i)

# while loop
count = 1
while count <= 3:
    print("எண்:", count)
    count += 1`,
          output: '1\n2\n3\n4\n6\n7\n8\nஎண்: 1\nஎண்: 2\nஎண்: 3',
        },
      ],
      practice: [
        'ஒரு எண் நேர்மறை, எதிர்மறை அல்லது சுழியா என if-elif-else மூலம் காண்க.',
        '1 முதல் 20 வரை இரட்டை எண்களை for loop மூலம் காட்டவும்.',
        'while loop மூலம் 1 முதல் 5 வரை எண்களின் வர்க்கத்தைக் காட்டவும்.',
      ],
      assignment: 'ஒரு மாணவரின் மதிப்பெண்ணை எடுத்துக்கொண்டு A, B, C, D, F grade காட்டும் நிரல் if-elif-else கொண்டு எழுதவும். for loop மூலம் 1 முதல் 10 வரை எண்களைக் காட்டி, break மற்றும் continue-ஐயும் சேர்க்கவும்.',
      interviewQuestions: [
        '`break` மற்றும் `continue` வேறுபாடு என்ன?',
        'for loop மற்றும் while loop எப்போது பயன்படுத்த வேண்டும்?',
        '`range(1, 10, 2)` என்ன தரும்?',
      ],
      faqs: [
        { q: 'if-க்குப் பிறகு colon (:) ஏன் வேண்டும்?', a: 'Python-ல் colon ஒரு code block-ன் தொடக்கத்தைக் குறிக்கிறது. அதற்குப் பிறகு வரும் குறியீடு indentation கொண்டு எழுதப்பட வேண்டும்.' },
        { q: 'while loop infinite ஆகுமா?', a: 'ஆம், நிபந்தனை எப்போதும் True ஆக இருந்தால் while loop நிறுத்தப்படாமல் இயங்கும். எனவே loop-க்குள் நிபந்தனையை மாற்றும் குறியீடு இருக்க வேண்டும்.' },
      ],
      summary:
        'Control flow statements நிரலின் இயக்கத்தைக் கட்டுப்படுத்துகின்றன. if-elif-else நிபந்தனை அடிப்படையில் குறியீடுகளை இயக்குகின்றன. for மற்றும் while loops சுழற்சி செய்கின்றன. break மற்றும் continue loop கட்டுப்பாட்டிற்குப் பயன்படுகின்றன.',
      keyPoints: [
        '`if`, `elif`, `else` — நிபந்தனை statements',
        '`for` loop — sequence மீது iteration',
        '`while` loop — நிபந்தனை True ஆக இருக்கும் வரை',
        '`break` = loop நிறுத்தம், `continue` = அடுத்த iteration-க்குத் தாவல்',
        '`range(start, stop, step)` எண் வரிசை உருவாக்கம்',
      ],
    },
    {
      number: 5,
      title: 'Functions',
      titleEn: 'Functions',
      introduction:
        'Functions என்பவை குறிப்பிட்ட பணியைச் செய்யும் மீளப் பயன்படுத்தக்கூடிய குறியீட்டுத் தொகுதிகள் ஆகும். ஒரு முறை எழுதிப் பல முறை பயன்படுத்தலாம். இவை நிரலை ஒழுங்கமைக்கவும், குறியீடு மீண்டும் எழுதுவதைத் தவிர்க்கவும் உதவுகின்றன.',
      objectives: [
        '`def` keyword மூலம் function உருவாக்க',
        'Parameters மற்றும் arguments புரிந்துகொள்ள',
        '`return` statement மூலம் மதிப்பு திரும்ப',
        'Default மற்றும் keyword arguments பயன்படுத்த',
      ],
      notes:
        'Function உருவாக்க `def function_name(parameters):` என எழுதுகிறோம். Function-ன் பெயர் எழுத்து அல்லது underscore உடன் தொடங்க வேண்டும். Parameters என்பவை function-க்கு அனுப்பப்படும் உள்ளீடுகள் ஆகும். `return` statement function-ன் வெளியீட்டைத் திரும்பத் தருகிறது; return இல்லையென்றால் `None` திரும்பும். Default argument `def greet(name="Guest"):` என அமைக்கலாம் — argument அனுப்பப்படாவிட்டால் "Guest" பயன்படுத்தப்படும். Keyword arguments மூலம் argument-ஐ வரிசை பொருட்படுத்தாமல் அனுப்பலாம்: `greet(name="கணேஷ்")`.',
      explanation: [
        '`def greet(name):` — greet என்ற function-ஐ name parameter உடன் உருவாக்குகிறது.',
        'Function-ஐ அழைக்க `greet("கணேஷ்")` என எழுதவும்.',
        '`return result` — function-ன் மதிப்பைத் திரும்பத் தருகிறது.',
        'Default argument: `def greet(name="Guest")` — மதிப்பு அனுப்பப்படாவிட்டால் "Guest" பயன்படும்.',
        'பல parameters: `def add(a, b):` — இரண்டு argument-களை ஏற்கும்.',
      ],
      examples: [
        {
          title: 'வட்டி கணக்கீடு',
          content: 'அசல் மற்றும் வட்டி விகிதம் கொடுக்கப்பட்டால் வட்டியைக் கணக்கிடும் function எழுதலாம்.',
        },
        {
          title: 'வணக்கச் செய்தி',
          content: 'பயனர் பெயரை எடுத்துக்கொண்டு "வணக்கம், [பெயர்]" எனக் காட்டும் function மீண்டும் மீண்டும் பயன்படுத்தலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Function உருவாக்கம்
def greet(name):
    return f"வணக்கம், {name}!"

# Function அழைப்பு
print(greet("கணேஷ்"))
print(greet("பார்த்தி"))

# Default argument
def greet_default(name="Guest"):
    return f"வணக்கம், {name}!"

print(greet_default())`,
          output: 'வணக்கம், கணேஷ்!\nவணக்கம், பார்த்தி!\nவணக்கம், Guest!',
        },
        {
          language: 'python',
          code: `# return மற்றும் பல parameters
def add(a, b):
    return a + b

def is_even(n):
    return n % 2 == 0

print("கூட்டல்:", add(10, 20))
print("இரட்டையா?:", is_even(8))`,
          output: 'கூட்டல்: 30\nஇரட்டையா?: True',
        },
      ],
      practice: [
        'ஒரு எண்ணின் வர்க்கத்தைக் கணக்கிடும் function எழுதவும்.',
        'இரண்டு எண்களில் பெரியதைக் காணும் function உருவாக்கவும்.',
        'Default argument கொண்ட greet function எழுதி சோதிக்கவும்.',
      ],
      assignment: 'மூன்று எண்களை எடுத்துக்கொண்டு அவற்றின் சராசரியைக் கணக்கிடும் function எழுதவும். சராசரியை return செய்து, அதை print செய்யவும். Default argument-ஐயும் சேர்த்துப் பயன்படுத்தவும்.',
      interviewQuestions: [
        'Function-ல் parameter மற்றும் argument வேறுபாடு என்ன?',
        '`return` statement இல்லாவிட்டால் என்ன நடக்கும்?',
        'Default argument எவ்வாறு வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'ஒரு function-ல் எத்தனை parameters வைக்கலாம்?', a: 'தேவையான அளவு parameters வைக்கலாம். ஆனால் பல parameters தேவைப்பட்டால் *args அல்லது **kwargs பயன்படுத்தலாம்.' },
        { q: 'Function மற்றும் method வேறுபாடு என்ன?', a: 'Function தனித்து வரையறுக்கப்படுகிறது. Method என்பது ஒரு object-உடன் இணைந்த function ஆகும் (உதாரணம்: list.append()).' },
      ],
      summary:
        'Functions மீளப் பயன்படுத்தக்கூடிய குறியீட்டுத் தொகுதிகள் ஆகும். `def` keyword மூலம் உருவாக்கப்படுகின்றன. Parameters உள்ளீடு, return வெளியீடு தருகிறது. Default மற்றும் keyword arguments கூடுதல் நெகிழ்வைத் தருகின்றன.',
      keyPoints: [
        '`def name(params):` — function வரையறை',
        'Parameters = function-ன் உள்ளீடுகள்',
        '`return` — function-ன் வெளியீட்டைத் திரும்பத் தரும்',
        'Default argument: `def f(name="Guest")`',
        'return இல்லையென்றால் `None` திரும்பும்',
      ],
    },
    {
      number: 6,
      title: 'Lists & Tuples',
      titleEn: 'Lists & Tuples',
      introduction:
        'Lists மற்றும் Tuples என்பவை பல மதிப்புகளை ஒரே இடத்தில் சேமிக்கும் data structures ஆகும். List mutable (மாற்றக்கூடியது) ஆகும், tuple immutable (மாற்ற முடியாதது) ஆகும். இவை தொடர்ச்சியான தரவினைக் கையாளப் பயன்படுகின்றன.',
      objectives: [
        'List உருவாக்கி உறுப்புகளை அணுக',
        'List methods (append, remove, sort) பயன்படுத்த',
        'Tuple உருவாக்கி அதன் immutable தன்மை புரிந்துகொள்ள',
        'List slicing மூலம் பகுதிகளை எடுக்க',
      ],
      notes:
        'List உருவாக்க square brackets பயன்படுத்துகிறோம்: `fruits = ["apple", "banana", "cherry"]`. உறுப்புகளை index மூலம் அணுகலாம்: `fruits[0]` முதல் உறுப்பு. Index 0-ல் தொடங்குகிறது; எதிர்மறை index `fruits[-1]` கடைசி உறுப்பைத் தரும். List methods: `append()` (இறுதியில் சேர்க்க), `remove()` (நீக்க), `sort()` (வரிசைப்படுத்த), `len()` (நீளம்). Slicing: `list[start:stop]` பகுதியை எடுக்கிறது. Tuple உருவாக்க parentheses பயன்படுத்துகிறோம்: `point = (10, 20)`. Tuple-ஐ உருவாக்கிய பிறகு மாற்ற முடியாது — இதுதான் list-ன் முக்கிய வேறுபாடு. Tuple unpacking: `x, y = point` என எழுதலாம்.',
      explanation: [
        '`numbers = [1, 2, 3, 4, 5]` — list உருவாக்கம். `numbers[0]` = 1 (முதல் உறுப்பு).',
        '`numbers.append(6)` — list-ன் இறுதியில் 6-ஐச் சேர்க்கிறது.',
        '`numbers[1:3]` — index 1 முதல் 2 வரை (3 சேர்க்கப்படாது) உறுப்புகளை எடுக்கிறது.',
        '`point = (10, 20)` — tuple உருவாக்கம். `point[0]` = 10.',
        'Tuple-ஐ உருவாக்கிய பிறகு `point[0] = 5` என மாற்ற முடியாது — immutable.',
      ],
      examples: [
        {
          title: 'மாணவர் பட்டியல்',
          content: 'வகுப்பில் உள்ள அனைத்து மாணவர் பெயர்களை list-ல் சேமித்து, append() மூலம் புதியவர்களைச் சேர்க்கலாம்.',
        },
        {
          title: 'GPS ஆயத்தொலைவு',
          content: 'ஒரு இடத்தின் latitude மற்றும் longitude மாறாத மதிப்புகளாக tuple-ல் சேமிக்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# List operations
fruits = ["apple", "banana", "cherry"]
print(fruits[0])       # apple
fruits.append("orange")
print(fruits)
print(len(fruits))
print(fruits[1:3])     # slicing
fruits.sort()
print(fruits)`,
          output: "apple\n['apple', 'banana', 'cherry', 'orange']\n4\n['banana', 'cherry']\n['apple', 'banana', 'cherry', 'orange']",
        },
        {
          language: 'python',
          code: `# Tuple operations
point = (10, 20, 30)
print(point[0])
print(point[-1])       # கடைசி உறுப்பு
x, y, z = point        # unpacking
print(x, y, z)
# point[0] = 5  # Error! tuple immutable
print("நீளம்:", len(point))`,
          output: '10\n30\n10 20 30\nநீளம்: 3',
        },
      ],
      practice: [
        'ஐந்து பழங்களின் list உருவாக்கி append() மூலம் இரண்டு சேர்க்கவும்.',
        'எண்களின் list எடுத்து slicing மூலம் முதல் மூன்றை எடுக்கவும்.',
        'ஒரு tuple உருவாக்கி unpacking மூலம் மதிப்புகளைப் பிரித்தெடுக்கவும்.',
      ],
      assignment: '10 மாணவர்களின் மதிப்பெண்களை list-ல் சேமித்து, sort() மூலம் வரிசைப்படுத்தி, அதிகபட்ச மற்றும் குறைந்தபட்ச மதிப்பெண்ணைக் காணும் நிரல் எழுதவும். ஒரு tuple-ல் மாணவர் பெயர் மற்றும் மதிப்பெண்ணைச் சேமித்துக் காட்டவும்.',
      interviewQuestions: [
        'List மற்றும் Tuple முக்கிய வேறுபாடு என்ன?',
        'List slicing எவ்வாறு வேலை செய்கிறது?',
        '`append()` மற்றும் `insert()` வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'Tuple-ல் உறுப்புகளை மாற்ற முடியுமா?', a: 'இல்லை, tuple immutable ஆகும். உருவாக்கிய பிறகு உறுப்புகளைச் சேர்க்கவோ நீக்கவோ மாற்றவோ முடியாது.' },
        { q: 'Negative index என்றால் என்ன?', a: 'Negative index list-ன் இறுதியிலிருந்து எண்ணுகிறது. `list[-1]` கடைசி உறுப்பு, `list[-2]` கடைசிக்கு முந்தைய உறுப்பு.' },
      ],
      summary:
        'Lists மற்றும் Tuples பல மதிப்புகளைச் சேமிக்கும் data structures ஆகும். List mutable, tuple immutable ஆகும். List methods (append, remove, sort) மற்றும் slicing மூலம் தரவினைக் கையாளலாம்.',
      keyPoints: [
        'List = `[...]`, mutable (மாற்றக்கூடியது)',
        'Tuple = `(...)`, immutable (மாற்ற முடியாதது)',
        'Index 0-ல் தொடங்கும்; negative index கடைசியிலிருந்து',
        'List methods: append, remove, sort, len',
        'Slicing: `list[start:stop]` பகுதியை எடுக்கிறது',
      ],
    },
    {
      number: 7,
      title: 'Dictionaries',
      titleEn: 'Dictionaries',
      introduction:
        'Dictionaries என்பவை key-value pairs ஆகத் தரவினைச் சேமிக்கும் data structure ஆகும். ஒவ்வொரு மதிப்பும் ஒரு unique key-உடன் இணைக்கப்படுகிறது. இது வேகமான தேடல் மற்றும் அணுகலை அனுமதிக்கிறது. நிஜ வாழ்வில் அகராதியைப் போல — ஒரு சொல் (key) ஒரு பொருளை (value) குறிக்கிறது.',
      objectives: [
        'Dictionary உருவாக்கி key-value pairs சேர்க்க',
        'Key மூலம் value அணுக',
        'Dictionary methods (keys, values, items) பயன்படுத்த',
        'for loop மூலம் dictionary iteration செய்ய',
      ],
      notes:
        'Dictionary உருவாக்க curly braces `{}` பயன்படுத்துகிறோம்: `student = {"name": "கணேஷ்", "age": 25}`. Key-உம் value-யும் colon `:` மூலம் பிரிக்கப்படுகின்றன. Value அணுக `student["name"]` என எழுதுகிறோம். புதிய key-value சேர்க்க `student["grade"] = "A"` என எழுதலாம். Key-கள் unique ஆக இருக்க வேண்டும் — ஒரே key இரண்டு முறை இருக்கக் கூடாது. Dictionary methods: `keys()` (அனைத்து key-கள்), `values()` (அனைத்து value-கள்), `items()` (key-value pairs). `get("key")` method key இல்லையென்றால் None தரும் — error வராது. `del` keyword மூலம் key-value நீக்கலாம்.',
      explanation: [
        '`student = {"name": "கணேஷ்", "age": 25}` — dictionary உருவாக்கம்.',
        '`student["name"]` — "name" key-ன் value "கணேஷ்"-ஐத் தரும்.',
        '`student["grade"] = "A"` — புதிய key-value pair சேர்க்கிறது.',
        '`student.keys()` — அனைத்து key-களையும் தரும். `student.values()` — அனைத்து value-களையும் தரும்.',
        '`for key, value in student.items():` — ஒவ்வொரு key-value pair-ஐயும் loop செய்யலாம்.',
      ],
      examples: [
        {
          title: 'மாணவர் பதிவேடு',
          content: 'மாணவரின் பெயர், வயது, ஊர், மதிப்பெண் ஆகியவற்றை dictionary-ல் key-value pairs ஆகச் சேமிக்கலாம்.',
        },
        {
          title: 'தொலைபேசி புத்தகம்',
          content: 'பெயர் (key) மற்றும் தொலைபேசி எண் (value) ஆக dictionary-ல் சேமித்து வேகமாகத் தேடலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Dictionary உருவாக்கம்
student = {
    "name": "கணேஷ்",
    "age": 25,
    "city": "சென்னை"
}
print(student["name"])
print(student.get("age"))

# புதிய key-value சேர்க்க
student["grade"] = "A"
print(student)

# keys, values, items
print(list(student.keys()))
print(list(student.values()))`,
          output: "கணேஷ்\n25\n{'name': 'கணேஷ்', 'age': 25, 'city': 'சென்னை', 'grade': 'A'}\n['name', 'age', 'city', 'grade']\n['கணேஷ்', 25, 'சென்னை', 'A']",
        },
        {
          language: 'python',
          code: `# Dictionary iteration
phonebook = {
    "கணேஷ்": "9876543210",
    "பார்த்தி": "9123456789"
}
for name, number in phonebook.items():
    print(f"{name}: {number}")

# உறுப்பு நீக்கம்
del phonebook["கணேஷ்"]
print(phonebook)`,
          output: "கணேஷ்: 9876543210\nபார்த்தி: 9123456789\n{'பார்த்தி': '9123456789'}",
        },
      ],
      practice: [
        'உங்கள் விருப்பப் படங்கள் மற்றும் அவற்றின் வருடங்களை dictionary-ல் சேமிக்கவும்.',
        'ஒரு dictionary-ல் உள்ள அனைத்து key-களையும் for loop மூலம் காட்டவும்.',
        '`get()` method மூலம் இல்லாத key-ஐத் தேடி None வருவதைச் சோதிக்கவும்.',
      ],
      assignment: 'ஒரு தொலைபேசி புத்தகம் (phonebook) dictionary உருவாக்கவும். ஐந்து பெயர் மற்றும் தொலைபேசி எண்களைச் சேர்க்கவும். for loop மூலம் அனைத்தையும் காட்டவும். ஒரு பெயரை நீக்கி மீண்டும் காட்டவும்.',
      interviewQuestions: [
        'Dictionary-ல் key என்ன முக்கியத்துவம் பெறுகிறது?',
        '`get()` மற்றும் `[]` மூலம் value அணுகல் வேறுபாடு என்ன?',
        'Dictionary-ல் key-கள் unique ஆக இருக்க வேண்டுமா?',
      ],
      faqs: [
        { q: 'Dictionary-ல் ஒரே key இரண்டு முறை வைக்கலாமா?', a: 'இல்லை, key-கள் unique ஆக இருக்க வேண்டும். ஒரே key மீண்டும் வைத்தால் பிந்தைய மதிப்பு முந்தையதை மேலெழுதும் (overwrite).' },
        { q: 'Dictionary-ல் value-கள் எந்த data type-ஆக இருக்கலாம்?', a: 'எந்த data type-ஆக வேண்டுமானாலும் இருக்கலாம் — int, str, list, கூட மற்றொரு dictionary-ஆகக் கூட இருக்கலாம்.' },
      ],
      summary:
        'Dictionaries key-value pairs ஆகத் தரவினைச் சேமிக்கின்றன. Key மூலம் value வேகமாக அணுகலாம். keys(), values(), items() methods மற்றும் for loop மூலம் iteration செய்யலாம். Key-கள் unique ஆக இருக்க வேண்டும்.',
      keyPoints: [
        'Dictionary = `{key: value}` — key-value pairs',
        'Key-கள் unique, immutable ஆக இருக்க வேண்டும்',
        '`dict["key"]` — value அணுகல்; `get()` — safe அணுகல்',
        'Methods: `keys()`, `values()`, `items()`',
        '`for key, value in dict.items():` — iteration',
      ],
    },
    {
      number: 8,
      title: 'File Handling',
      titleEn: 'File Handling',
      introduction:
        'File handling என்பது கோப்புகளைப் படித்தல் மற்றும் எழுதுதல் ஆகும். Python `open()` function மூலம் கோப்புகளைக் கையாளுகிறது. தரவினை நிரந்தரமாகச் சேமிக்கவும், பின்னர் படிக்கவும் file handling அவசியம். பயன்பாடுகளின் தரவு நிரந்தரச் சேமிப்பிற்கு இது அடிப்படை.',
      objectives: [
        '`open()` function மூலம் கோப்பு திறக்க',
        'Read, write, append modes புரிந்துகொள்ள',
        '`with` statement மூலம் safe file handling செய்ய',
        'கோப்பிலிருந்து வரிகளைப் படித்து கையாள',
      ],
      notes:
        'கோப்பு திறக்க `open("filename", "mode")` பயன்படுகிறது. Modes: `"r"` (read — படித்தல்), `"w"` (write — எழுதுதல், கோப்பு இல்லையென்றால் உருவாக்கும், இருந்தால் மேலெழுதும்), `"a"` (append — இறுதியில் சேர்க்க), `"r+"` (read + write). `read()` முழு உள்ளடக்கத்தையும் தரும். `readline()` ஒரு வரி தரும். `readlines()` அனைத்து வரிகளையும் list ஆகத் தரும். `write()` உரையை கோப்பில் எழுதும். `with` statement கோப்பைத் தானாக மூடும் — `close()` தேவையில்லை. `with open("file.txt", "r") as f:` என எழுதுவது best practice ஆகும்.',
      explanation: [
        '`open("data.txt", "w")` — data.txt கோப்பை write mode-ல் திறக்கிறது.',
        '`f.write("வணக்கம்")` — கோப்பில் "வணக்கம்" என எழுதுகிறது.',
        '`open("data.txt", "r")` — கோப்பைப் படிக்கத் திறக்கிறது.',
        '`f.read()` — முழு உள்ளடக்கத்தையும் உரையாகத் தரும்.',
        '`with open(...) as f:` — கோப்பைத் தானாக மூடும்; close() தேவையில்லை.',
      ],
      examples: [
        {
          title: 'டைரி பதிவு',
          content: 'தினசரி டைரி பதிவுகளை ஒரு கோப்பில் write/append mode மூலம் சேமிக்கலாம்.',
        },
        {
          title: 'மாணவர் தரவு',
          content: 'மாணவர்களின் மதிப்பெண்களை ஒரு கோப்பில் சேமித்து, பின்னர் read mode மூலம் படித்து சராசரி கணக்கிடலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# கோப்பில் எழுதுதல்
with open("notes.txt", "w") as f:
    f.write("தமிழ்மதி பைத்தான் பாடம்\\n")
    f.write("File Handling பாடம்\\n")

# கோப்பிலிருந்து படித்தல்
with open("notes.txt", "r") as f:
    content = f.read()
    print(content)`,
          output: 'தமிழ்மதி பைத்தான் பாடம்\nFile Handling பாடம்',
        },
        {
          language: 'python',
          code: `# Append mode & readline
with open("notes.txt", "a") as f:
    f.write("புதிய வரி\\n")

with open("notes.txt", "r") as f:
    for line in f:
        print(line.strip())`,
          output: 'தமிழ்மதி பைத்தான் பாடம்\nFile Handling பாடம்\nபுதிய வரி',
        },
      ],
      practice: [
        'ஒரு கோப்பில் உங்கள் பெயர் மற்றும் ஊரை write mode-ல் எழுதவும்.',
        'அதே கோப்பை read mode-ல் திறந்து உள்ளடக்கத்தைப் படிக்கவும்.',
        'append mode-ல் மேலும் ஒரு வரி சேர்த்து மீண்டும் படிக்கவும்.',
      ],
      assignment: 'ஒரு மாணவர் தரவு கோப்பு உருவாக்கவும். ஐந்து மாணவர்களின் பெயர் மற்றும் மதிப்பெண்ணை write mode-ல் எழுதவும். பின்னர் read mode-ல் படித்து ஒவ்வொரு வரியாக for loop மூலம் காட்டவும். with statement பயன்படுத்தவும்.',
      interviewQuestions: [
        '`"w"` மற்றும் `"a"` mode வேறுபாடு என்ன?',
        '`with` statement பயன்படுத்துவது ஏன் best practice?',
        '`read()`, `readline()`, `readlines()` வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'கோப்பு இல்லாமல் read mode-ல் திறந்தால் என்ன ஆகும்?', a: 'FileNotFoundError வரும். கோப்பு இருக்கிறதா எனச் சரிபார்த்த பிறகே read mode-ல் திறக்க வேண்டும்.' },
        { q: 'கோப்பை மூடாமல் விட்டால் என்ன நடக்கும்?', a: 'கோப்பு lock ஆகியிருக்கலாம் அல்லது தரவு முழுமையாக சேமிக்கப்படாமல் போகலாம். `with` statement தானாக மூடிவிடும்.' },
      ],
      summary:
        'File handling கோப்புகளைப் படிக்கவும் எழுதவும் உதவுகிறது. `open()` function modes: r (read), w (write), a (append). `with` statement கோப்பைத் தானாக மூடுகிறது. read(), write() methods தரவு கையாள்கின்றன.',
      keyPoints: [
        '`open("file", mode)` — கோப்பு திறத்தல்',
        'Modes: `"r"` (read), `"w"` (write), `"a"` (append)',
        '`read()` — முழு உள்ளடக்கம், `readline()` — ஒரு வரி',
        '`with open(...) as f:` — தானாக மூடும் (best practice)',
        '`write()` — கோப்பில் உரை எழுதுதல்',
      ],
    },
    {
      number: 9,
      title: 'Modules & Packages',
      titleEn: 'Modules & Packages',
      introduction:
        'Modules என்பவை மீளப் பயன்படுத்தக்கூடிய Python கோப்புகள் ஆகும். Packages என்பவை பல modules-ஐ ஒரு கோப்புறையில் ஒன்றாகத் தொகுத்தவை ஆகும். `import` keyword மூலம் நிரலில் module-களைச் சேர்க்கலாம். இது குறியீட்டை ஒழுங்கமைக்கவும், Python-ன் வலிமையான standard library-ஐப் பயன்படுத்தவும் உதவுகிறது.',
      objectives: [
        '`import` keyword மூலம் module சேர்க்க',
        'Python standard library modules பயன்படுத்த',
        'சொந்த module உருவாக்கி import செய்ய',
        '`from...import` மற்றும் `as` keywords புரிந்துகொள்ள',
      ],
      notes:
        'Module ஒரு `.py` கோப்பு ஆகும் — அதில் functions, variables, classes இருக்கலாம். `import math` — math module-ஐ இணைக்கிறது. `math.sqrt(16)` — math module-ன் sqrt function-ஐப் பயன்படுத்துகிறது. `from math import sqrt` — sqrt-ஐ மட்டும் நேரடியாக import செய்கிறது; `sqrt(16)` எனப் பயன்படுத்தலாம். `import math as m` — math-ஐ m என alias செய்கிறது; `m.sqrt(16)` எனப் பயன்படுத்தலாம். முக்கிய standard modules: `math` (கணிதம்), `random` (சீரற்ற எண்), `datetime` (தேதி நேரம்), `os` (இயக்க முறைமை). Package என்பது `__init__.py` கோப்பைக் கொண்ட கோப்புறை ஆகும். சொந்த module உருவாக்க ஒரு `.py` கோப்பில் functions எழுதி, வேறொரு கோப்பில் import செய்யலாம்.',
      explanation: [
        '`import math` — math module-ஐ இணைத்து `math.pi`, `math.sqrt()` பயன்படுத்தலாம்.',
        '`from random import randint` — randint function-ஐ மட்டும் import செய்கிறது.',
        '`import datetime as dt` — datetime-ஐ dt என alias செய்கிறது.',
        'சொந்த module: `mymath.py` கோப்பில் function எழுதி, வேறோர் கோப்பில் `import mymath` செய்யலாம்.',
        'Package = `__init__.py` கொண்ட கோப்புறை; பல modules-ஐத் தொகுக்கிறது.',
      ],
      examples: [
        {
          title: 'கணித கணக்கீடு',
          content: 'math module-ன் sqrt, pi, sin, cos போன்ற functions மூலம் கணிதக் கணக்கீடுகளை எளிதாகச் செய்யலாம்.',
        },
        {
          title: 'சீரற்ற எண் விளையாட்டு',
          content: 'random module-ன் randint() function மூலம் 1 முதல் 100 வரை சீரற்ற எண் உருவாக்கும் விளையாட்டு செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# math module
import math
print("π மதிப்பு:", math.pi)
print("வர்க்க மூலம்:", math.sqrt(16))
print("அடுக்கு:", math.pow(2, 3))

# from...import
from random import randint
print("சீரற்ற எண்:", randint(1, 100))`,
          output: 'π மதிப்பு: 3.141592653589793\nவர்க்க மூலம்: 4.0\nஅடுக்கு: 8.0\nசீரற்ற எண்: 42',
        },
        {
          language: 'python',
          code: `# datetime module with alias
import datetime as dt
now = dt.datetime.now()
print("இன்றைய தேதி:", now.strftime("%d-%m-%Y"))

# os module
import os
print("தற்போதைய கோப்புறை:", os.getcwd())`,
          output: 'இன்றைய தேதி: 15-01-2025\nதற்போதைய கோப்புறை: /home/user/projects',
        },
      ],
      practice: [
        'math module-ஐ import செய்து sqrt() மற்றும் pi பயன்படுத்தவும்.',
        'random module-லிருந்து randint() மூலம் 1-10 சீரற்ற எண் உருவாக்கவும்.',
        'datetime module மூலம் இன்றைய தேதியைக் காட்டவும்.',
      ],
      assignment: 'random module பயன்படுத்தி ஒரு "எண்ணைக் கணி" விளையாட்டு எழுதவும். 1 முதல் 100 வரை சீரற்ற எண் உருவாக்கி, பயனர் அதைக் கணிக்க வேண்டும். math மற்றும் datetime module-ஐயும் பயன்படுத்தவும்.',
      interviewQuestions: [
        'Module மற்றும் Package வேறுபாடு என்ன?',
        '`import module` மற்றும் `from module import func` வேறுபாடு என்ன?',
        'Python standard library-ல் சில அறிந்த modules யாவை?',
      ],
      faqs: [
        { q: 'சொந்த module எப்படி உருவாக்குவது?', a: 'ஒரு `.py` கோப்பில் functions எழுதவும். வேறோர் கோப்பில் `import filename` என அதை இணைத்துப் பயன்படுத்தலாம். கோப்பு பெயரே module பெயர் ஆகும்.' },
        { q: '`as` keyword ஏன் பயன்படுத்துகிறோம்?', a: 'Module பெயருக்கு சுருக்கமான alias தர `as` பயன்படுகிறது. `import numpy as np` — numpy-ஐ np என அழைக்கலாம்.' },
      ],
      summary:
        'Modules மீளப் பயன்படுத்தக்கூடிய Python கோப்புகள் ஆகும். `import` keyword மூலம் இணைக்கப்படுகின்றன. from...import, as keywords கூடுதல் நெகிழ்வைத் தருகின்றன. math, random, datetime முக்கிய standard modules ஆகும்.',
      keyPoints: [
        'Module = `.py` கோப்பு (functions, variables கொண்டது)',
        '`import module` — முழு module-ஐ இணைத்தல்',
        '`from module import func` — குறிப்பிட்ட function மட்டும்',
        '`import module as alias` — சுருக்கப் பெயர்',
        'Package = `__init__.py` கொண்ட கோப்புறை',
      ],
    },
    {
      number: 10,
      title: 'Python மேம்பட்ட அம்சங்கள்',
      titleEn: 'Python Advanced Features',
      introduction:
        'Python-ன் மேம்பட்ட அம்சங்கள் list comprehensions, lambda functions, error handling (try-except), classes & objects ஆகியவற்றை உள்ளடக்கும். இவை நிரலை வலிமையாகவும் திறமையாகவும் ஆக்க உதவுகின்றன. இந்தப் பாடம் ஆரம்ப நிலையிலிருந்து நடுநிலைக்குத் தாவுவதற்கு உதவுகிறது.',
      objectives: [
        'List comprehensions மூலம் சுருக்கமான list உருவாக்க',
        'Lambda functions புரிந்துகொள்ள',
        'try-except மூலம் error handling செய்ய',
        'Class மற்றும் object அடிப்படை கற்க',
      ],
      notes:
        'List comprehension என்பது ஒரு வரியில் list உருவாக்கும் சுருக்க முறை ஆகும்: `[x**2 for x in range(5)]` — [0, 1, 4, 9, 16]. Lambda function என்பது பெயரற்ற, ஒரு வரி function ஆகும்: `lambda x: x * 2`. இது map(), filter(), sorted() போன்ற functions-உடன் அடிக்கடி பயன்படுத்தப்படுகிறது. Error handling: `try` block-ல் குறியீடு வைத்து, `except` block-ல் error கையாளப்படுகிறது. `finally` block error வந்தா வராவிட்டாலும் இயங்கும். Class என்பது object-உக்கான blueprint ஆகும். `class Dog:` என வரையறுத்து, `dog1 = Dog()` என object உருவாக்கலாம். `__init__` method constructor ஆகும் — object உருவாக்கும்போது தானாக இயங்கும். `self` keyword object-ஐக் குறிக்கிறது.',
      explanation: [
        '`[x*2 for x in range(5)]` — list comprehension மூலம் [0, 2, 4, 6, 8] உருவாக்குகிறது.',
        '`square = lambda x: x**2` — lambda function; `square(5)` = 25.',
        '`try: ... except ZeroDivisionError:` — வகுத்தல் பூஜ்யம் error-ஐக் கையாள்கிறது.',
        '`class Dog:` — Dog என்ற class வரையறுக்கிறது; `__init__` constructor ஆகும்.',
        '`dog1 = Dog("ராக்கி")` — Dog class-ன் object உருவாக்குகிறது.',
      ],
      examples: [
        {
          title: 'மதிப்பெண் வடிகட்டல்',
          content: 'list comprehension மூலம் ஒரு பட்டியலில் உள்ள தேர்ச்சி மதிப்பெண்களை (>= 50) மட்டும் வடிகட்டிக் காட்டலாம்.',
        },
        {
          title: 'வங்கி கணக்கு class',
          content: 'BankAccount class உருவாக்கி deposit, withdraw methods மூலம் பணம் பரிவர்த்தை கையாளலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# List comprehension
numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers]
print(squares)

# Condition உடைய comprehension
evens = [x for x in numbers if x % 2 == 0]
print(evens)

# Lambda function
double = lambda x: x * 2
print(double(7))

# map with lambda
result = list(map(lambda x: x**2, numbers))
print(result)`,
          output: '[1, 4, 9, 16, 25]\n[2, 4]\n14\n[1, 4, 9, 16, 25]',
        },
        {
          language: 'python',
          code: `# Error handling
try:
    result = 10 / 0
except ZeroDivisionError:
    print("பிழை: பூஜ்யத்தால் வகுக்க முடியாது")
finally:
    print("இது எப்போதும் இயங்கும்")

# Class & Object
class Dog:
    def __init__(self, name):
        self.name = name
    def bark(self):
        return f"{self.name} says வுஃப்!"

dog1 = Dog("ராக்கி")
print(dog1.bark())`,
          output: 'பிழை: பூஜ்யத்தால் வகுக்க முடியாது\nஇது எப்போதும் இயங்கும்\nராக்கி says வுஃப்!',
        },
      ],
      practice: [
        'list comprehension மூலம் 1-10 எண்களின் கனசதுரங்களை (x**3) உருவாக்கவும்.',
        'lambda function மூலம் இரண்டு எண்களைப் பெருக்கும் function எழுதவும்.',
        'try-except மூலம் ஒரு எண் பூஜ்யத்தால் வகுக்கப்படும்போது வரும் error-ஐக் கையாளவும்.',
      ],
      assignment: 'ஒரு BankAccount class உருவாக்கவும். `__init__` method-ல் account holder பெயர் மற்றும் balance அமைக்கவும். deposit() மற்றும் withdraw() methods எழுதவும். withdraw() மூலம் போதுமான பணம் இல்லையென்றால் try-except மூலம் error காட்டவும். list comprehension மூலம் transaction history-ஐயும் காட்டவும்.',
      interviewQuestions: [
        'List comprehension என்றால் என்ன? அதன் நன்மை என்ன?',
        'Lambda function மற்றும் normal function வேறுபாடு என்ன?',
        'try-except-finally எவ்வாறு வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'Class மற்றும் object வேறுபாடு என்ன?', a: 'Class என்பது blueprint (வடிவமைப்பு) ஆகும். Object என்பது அந்த class-ன் ஒரு குறிப்பிட்ட instance (நிகழ்வு) ஆகும். ஒரே class-லிருந்து பல objects உருவாக்கலாம்.' },
        { q: '`self` keyword என்ன பொருள்?', a: '`self` என்பது தற்போதைய object-ஐக் குறிக்கிறது. Class-ன் method-களில் முதல் parameter ஆக `self` இருக்க வேண்டும்.' },
      ],
      summary:
        'Python-ன் மேம்பட்ட அம்சங்கள் list comprehensions, lambda functions, error handling, classes & objects ஆகியவற்றை உள்ளடக்கும். List comprehension சுருக்கமான list உருவாக்கம், lambda பெயரற்ற function, try-except error handling, class-object OOP அடிப்படை ஆகியவை முக்கியம்.',
      keyPoints: [
        'List comprehension: `[x for x in range(n) if condition]`',
        'Lambda: `lambda params: expression` — பெயரற்ற function',
        'try-except-finally — error handling',
        'Class = blueprint, Object = instance',
        '`__init__` = constructor, `self` = தற்போதைய object',
      ],
    },
  ],
};
