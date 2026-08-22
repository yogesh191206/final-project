import type { CourseSeed } from '@/data/lessonTypes';

export const sqlSeed: CourseSeed = {
  courseId: 'sql',
  lessons: [
    {
      number: 1,
      title: 'SQL அறிமுகம்',
      titleEn: 'Introduction to SQL',
      introduction:
        'SQL (Structured Query Language) என்பது database-ல் உள்ள தரவை நிர்வாகம் செய்யவும் வினவவும் பயன்படும் தரநிலை மொழி. இது relational database-களில் தரவை சேமிக்க, திருத்த, எடுக்க உதவுகிறது. நவீன தரவு பயன்பாடுகளின் அடிப்படை இதுவே.',
      objectives: [
        'SQL என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Relational database-ன் அடிப்படை கருத்துக்களை அறிய',
        'SQL-ன் முக்கிய sub-categories (DDL, DML, DQL) பற்றி கற்க',
      ],
      notes:
        'SQL என்பது Structured Query Language ஆகும். இது 1970-களில் IBM-ல் உருவாக்கப்பட்டது; இன்று ANSI/ISO தரநிலை மொழி. Relational database என்பது தரவை tables (அட்டவணை) வடிவில் சேமிக்கிறது — ஒவ்வொரு table-ம் rows (வரிசை) மற்றும் columns (நெடுவரிசை) கொண்டது. SQL நான்கு முக்கிய பிரிவுகளாக அமைகிறது: DDL (Data Definition — CREATE, ALTER, DROP), DML (Data Manipulation — INSERT, UPDATE, DELETE), DQL (Data Query — SELECT), மற்றும் DCL (Data Control — GRANT, REVOKE). MySQL, PostgreSQL, SQLite, Oracle, SQL Server ஆகியவை பிரபலமான SQL database-கள்.',
      explanation: [
        'SQL என்பது database-உடன் பேச பயன்படும் மொழி — நாம் எழுதும் query-ஐ database செயல்படுத்தி விடை தரும்.',
        'Relational database தரவை tables-ல் ஒழுங்காக சேமிக்கிறது; ஒவ்வொரு table-ம் rows மற்றும் columns கொண்டது.',
        'DDL (CREATE/ALTER/DROP) database அமைப்பை உருவாக்கும்; DML (INSERT/UPDATE/DELETE) தரவை மாற்றும்.',
        'DQL (SELECT) தரவை படித்து எடுக்கும் — இதுவே மிக அதிகம் பயன்படும் கட்டளை.',
        'SQL case-insensitive ஆகும் — `SELECT` மற்றும் `select` இரண்டும் ஒன்றே; ஆனால் keywords-ஐ பெரிய எழுத்தில் எழுதுவது நல்ல பழக்கம்.',
      ],
      examples: [
        {
          title: 'மின் வணிக கடை',
          content:
            'Amazon போன்ற தளத்தில் பயனர்கள், பொருட்கள், ஆர்டர்கள் அனைத்தும் database tables-ல் SQL மூலம் நிர்வகிக்கப்படுகின்றன.',
        },
        {
          title: 'வங்கி கணக்கு',
          content:
            'வங்கியில் ஒவ்வொரு பரிவர்த்தனையும் database-ல் பதிவாகிறது; balance காட்ட SQL query தான் அதை எடுத்து தருகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- ஒரு எளிய SQL query
SELECT 'வணக்கம், SQL!' AS greeting;

-- தற்போதைய தேதியை காட்டுதல்
SELECT CURRENT_DATE AS today;`,
          output: 'greeting\nவணக்கம், SQL!\n\ntoday\n2025-01-15',
        },
      ],
      practice: [
        'SQL என்பதன் விரிவாக்கம் (expansion) என்ன என எழுதி மனப்பாடம் செய்யவும்.',
        'DDL, DML, DQL, DCL ஆகிய நான்கு பிரிவுகளையும் உதாரண கட்டளைகளுடன் பட்டியலிடவும்.',
        'மூன்று பிரபலமான SQL database-களின் பெயர்களை குறிப்பிடவும்.',
      ],
      assignment:
        'SQL-ன் வரலாறு, பயன்பாடு, மற்றும் நான்கு sub-categories பற்றி ஒரு பக்க குறிப்பு தயாரிக்கவும். ஒவ்வொரு பிரிவுக்கும் ஒரு உதாரண கட்டளை சேர்க்கவும்.',
      interviewQuestions: [
        'SQL என்றால் என்ன? அதன் முழு வடிவம் யாது?',
        'DDL மற்றும் DML வேறுபாடு என்ன?',
        'Relational database என்றால் என்ன?',
      ],
      faqs: [
        {
          q: 'SQL ஒரு programming language ஆ?',
          a: 'SQL ஒரு query language ஆகும் — இது பொதுவான programming language அல்ல. இது database-உடன் தொடர்பு கொள்ள மட்டுமே பயன்படுகிறது.',
        },
        {
          q: 'SQL மற்றும் NoSQL வேறுபாடு என்ன?',
          a: 'SQL database தரவை tables-ல் கட்டமைக்கிறது; NoSQL database தரவை flexible (document, key-value) வடிவில் சேமிக்கிறது.',
        },
      ],
      summary:
        'SQL என்பது relational database-களை நிர்வகிக்க பயன்படும் தரநிலை query language. இது DDL, DML, DQL, DCL என நான்கு பிரிவுகளாக அமைகிறது. தரவை tables-ல் ஒழுங்காக சேமித்து நிர்வகிக்க SQL அடிப்படையாகும்.',
      keyPoints: [
        'SQL = Structured Query Language',
        'Relational database = tables (rows + columns)',
        'நான்கு பிரிவுகள்: DDL, DML, DQL, DCL',
        'SQL case-insensitive (ஆனால் keywords-ஐ பெரிய எழுத்தில் எழுதவும்)',
        'பிரபலமான database-கள்: MySQL, PostgreSQL, SQLite, Oracle',
      ],
    },
    {
      number: 2,
      title: 'Database & Tables',
      titleEn: 'Database & Tables',
      introduction:
        'Database தரவை ஒழுங்காக சேமிக்கும் கொள்கலன்; table என்பது அதன் உட்பிரிவு. CREATE கட்டளை மூலம் database மற்றும் table-ஐ உருவாக்கலாம். ஒவ்வொரு column-ம் ஒரு குறிப்பிட்ட data type கொண்டிருக்கும்.',
      objectives: [
        'Database மற்றும் table உருவாக்க CREATE கட்டளை பயன்படுத்த',
        'Primary key மற்றும் data types பற்றி புரிந்துகொள்ள',
        'CREATE, USE, DROP கட்டளைகளை கற்க',
      ],
      notes:
        'Database உருவாக்க `CREATE DATABASE database_name;` என எழுதுகிறோம். Table உருவாக்க `CREATE TABLE table_name (column1 datatype, column2 datatype, ...);` என எழுதுகிறோம். ஒவ்வொரு column-க்கும் data type கட்டாயம் — INT (முழு எண்), VARCHAR(n) (உரை), TEXT (நீண்ட உரை), DATE (தேதி), DECIMAL (தசம எண்) போன்றவை. Primary key என்பது ஒவ்வொரு row-ஐ தனித்துவமாக அடையாளம் காணும் column. `NOT NULL` constraint ஒரு column-ஐ காலியாக இருக்க அனுமதிக்காது. `AUTO_INCREMENT` (MySQL) அல்லது `SERIAL` (PostgreSQL) ஒவ்வொரு row-க்கும் தானாக எண் சேர்க்கும்.',
      explanation: [
        '`CREATE DATABASE school;` — புதிய database உருவாக்கும்.',
        '`USE school;` — அந்த database-ஐ தேர்ந்தெடுத்து பயன்படுத்தும்.',
        '`CREATE TABLE students (...)` — column பெயர்கள் மற்றும் data types கொண்ட table உருவாக்கும்.',
        '`PRIMARY KEY` ஒவ்வொரு row-ஐ தனித்துவமாக அடையாளம் காணும் — ஒரே table-ல் ஒரே மதிப்பு மீண்டும் வராது.',
        '`DROP TABLE students;` — table-ஐ முழுவதுமாக நீக்கும் (கவனமாக பயன்படுத்தவும்).',
      ],
      examples: [
        {
          title: 'பள்ளி தரவு',
          content:
            'பள்ளி database-ல் students, teachers, classes என தனித்தனி tables உருவாக்கி ஒவ்வொன்றிலும் பொருத்தமான columns அமைக்கலாம்.',
        },
        {
          title: 'நூலகம்',
          content:
            'நூலகத்தில் books table-ல் book_id (primary key), title, author, published_year என columns அமைக்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- Database உருவாக்குதல்
CREATE DATABASE school;

-- Database தேர்ந்தெடுத்தல்
USE school;

-- students table உருவாக்குதல்
CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  age INT,
  grade VARCHAR(10),
  joined_date DATE
);`,
          output: 'Query OK, 1 row affected (database created)\nQuery OK, 0 rows affected (database selected)\nQuery OK, 0 rows affected (table created)',
        },
      ],
      practice: [
        '`shop` என்ற database உருவாக்கி அதை USE செய்யவும்.',
        '`products` table உருவாக்கி id, name, price, stock columns சேர்க்கவும்.',
        'ஒரு column-க்கு NOT NULL constraint சேர்த்து பார்க்கவும்.',
      ],
      assignment:
        'ஒரு library database உருவாக்கி books மற்றும் members என இரண்டு tables அமைக்கவும். ஒவ்வொன்றிலும் குறைந்தது நான்கு columns, primary key, மற்றும் பொருத்தமான data types சேர்க்கவும்.',
      interviewQuestions: [
        'Primary key என்றால் என்ன?',
        'VARCHAR மற்றும் TEXT வேறுபாடு என்ன?',
        'NOT NULL constraint பயன் என்ன?',
      ],
      faqs: [
        {
          q: 'ஒரு table-ல் எத்தனை primary key இருக்கலாம்?',
          a: 'ஒரு table-ல் ஒரே ஒரு primary key மட்டுமே இருக்க முடியும்; ஆனால் அது பல columns-ஐ இணைத்து (composite key) அமைக்கப்படலாம்.',
        },
        {
          q: 'DROP DATABASE என்ன செய்கிறது?',
          a: 'அந்த database-ல் உள்ள அனைத்து tables மற்றும் தரவையும் நிரந்தரமாக நீக்கிவிடும் — மீட்க முடியாது.',
        },
      ],
      summary:
        'Database மற்றும் table உருவாக்க CREATE கட்டளை பயன்படுகிறது. ஒவ்வொரு column-க்கும் data type தேவை. Primary key ஒவ்வொரு row-ஐ தனித்துவமாக அடையாளம் காணும். DROP கட்டளை database அல்லது table-ஐ நீக்கும்.',
      keyPoints: [
        '`CREATE DATABASE name;` — database உருவாக்கும்',
        '`CREATE TABLE name (columns);` — table உருவாக்கும்',
        'Data types: INT, VARCHAR, TEXT, DATE, DECIMAL',
        'PRIMARY KEY = தனித்துவ row அடையாளம்',
        '`DROP TABLE` — table-ஐ நிரந்தரமாக நீக்கும்',
      ],
    },
    {
      number: 3,
      title: 'SELECT',
      titleEn: 'SELECT',
      introduction:
        'SELECT கட்டளை database-ல் இருந்து தரவை எடுக்க பயன்படுகிறது. இது SQL-ன் மிக அதிகம் பயன்படும் கட்டளை. குறிப்பிட்ட columns அல்லது அனைத்து columns-ஐயும் எடுக்கலாம்.',
      objectives: [
        'SELECT கட்டளை மூலம் தரவை எடுக்க',
        'குறிப்பிட்ட columns மற்றும் `*` (அனைத்தும்) பயன்படுத்த',
        'DISTINCT மூலம் நகல்களை நீக்க',
      ],
      notes:
        'SELECT கட்டளையின் அடிப்படை வடிவம்: `SELECT column1, column2 FROM table_name;`. அனைத்து columns-ஐயும் எடுக்க `SELECT * FROM table_name;` என எழுதுகிறோம் — நட்சத்திர குறி (*) அனைத்தையும் குறிக்கிறது. நகல் (duplicate) rows-ஐ நீக்க `DISTINCT` keyword பயன்படுகிறது: `SELECT DISTINCT column FROM table;`. Column பெயருக்கு தற்காலிக பெயர் தர `AS` keyword பயன்படுகிறது — இது alias எனப்படும். SELECT கட்டளை தரவை மாற்றாது; வெறும் படித்து காட்டும் மட்டுமே.',
      explanation: [
        '`SELECT name, age FROM students;` — name மற்றும் age columns மட்டும் எடுக்கும்.',
        '`SELECT * FROM students;` — அனைத்து columns-ஐயும் எடுக்கும்.',
        '`SELECT DISTINCT grade FROM students;` — நகல் grade-ஐ நீக்கி தனித்த மதிப்புகளை மட்டும் காட்டும்.',
        '`SELECT name AS பெயர் FROM students;` — column-க்கு தமிழ் alias தரும்.',
        'SELECT தரவை மாற்றாது — வெறும் படித்து காட்டும்.',
      ],
      examples: [
        {
          title: 'மாணவர் பட்டியல்',
          content:
            'பள்ளியில் அனைத்து மாணவர்களின் பெயர் மற்றும் வயதை மட்டும் பார்க்க SELECT name, age FROM students; பயன்படுகிறது.',
        },
        {
          title: 'தனித்த ஊர்கள்',
          content:
            'மாணவர்கள் எந்தெந்த ஊர்களைச் சேர்ந்தவர்கள் என நகல் இன்றி பார்க்க SELECT DISTINCT city FROM students; பயன்படுகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- குறிப்பிட்ட columns
SELECT name, grade FROM students;

-- அனைத்து columns
SELECT * FROM students;

-- நகல்களை நீக்கி
SELECT DISTINCT grade FROM students;

-- alias பயன்படுத்தி
SELECT name AS பெயர், grade AS வகுப்பு FROM students;`,
          output: 'name     | grade\n---------|------\nகணேஷ்   | 10\nபார்த்தி | 9\nமீரா    | 10\n\n(அனைத்து columns காட்டப்படும்)\n\ngrade\n-----\n9\n10\n\nபெயர்   | வகுப்பு\n--------|-------\nகணேஷ்  | 10',
        },
      ],
      practice: [
        'ஒரு table-ல் இருந்து அனைத்து columns-ஐயும் எடுக்கும் query எழுதவும்.',
        'இரண்டு குறிப்பிட்ட columns மட்டும் எடுக்கும் query எழுதவும்.',
        'ஒரு column-ல் உள்ள நகல் மதிப்புகளை DISTINCT மூலம் நீக்கி பார்க்கவும்.',
      ],
      assignment:
        'employees table-ல் இருந்து employee பெயர் மற்றும் சம்பளத்தை alias பயன்படுத்தி எடுக்கும் query எழுதவும். மேலும் தனித்த துறைகளை (departments) DISTINCT மூலம் எடுக்கவும்.',
      interviewQuestions: [
        'SELECT * பயன்படுத்துவது நல்லதா?',
        'DISTINCT என்ன செய்கிறது?',
        'AS keyword பயன் என்ன?',
      ],
      faqs: [
        {
          q: 'SELECT தரவை மாற்றுமா?',
          a: 'இல்லை, SELECT வெறும் படித்து காட்டும். தரவை மாற்ற INSERT, UPDATE, DELETE பயன்படுகிறது.',
        },
        {
          q: '`SELECT *` எப்போது தவிர்க்க வேண்டும்?',
          a: 'பெரிய table-ல் அனைத்தையும் எடுத்தால் வேகம் குறையும்; தேவையான columns மட்டும் குறிப்பிடுவது நல்லது.',
        },
      ],
      summary:
        'SELECT கட்டளை database-ல் இருந்து தரவை எடுக்க பயன்படுகிறது. `*` அனைத்து columns-ஐயும் குறிக்கும். DISTINCT நகல்களை நீக்கும். AS மூலம் column-க்கு alias தரலாம். SELECT தரவை மாற்ராது.',
      keyPoints: [
        '`SELECT cols FROM table;` — தரவை எடுக்கும்',
        '`*` = அனைத்து columns',
        '`DISTINCT` = நகல்களை நீக்கும்',
        '`AS` = column-க்கு alias (தற்காலிக பெயர்)',
        'SELECT தரவை மாற்ராது — வெறும் படித்து காட்டும்',
      ],
    },
    {
      number: 4,
      title: 'WHERE & Filtering',
      titleEn: 'WHERE & Filtering',
      introduction:
        'WHERE clause மூலம் SELECT கட்டளையில் குறிப்பிட்ட நிபந்தனைக்கு உட்பட்ட rows-ஐ மட்டும் எடுக்கலாம். இது தரவை filter செய்ய உதவுகிறது. ஒப்பீட்டு operators மற்றும் logical operators இங்கு முக்கிய பங்கு வகிக்கின்றன.',
      objectives: [
        'WHERE clause மூலம் தரவை filter செய்ய',
        'ஒப்பீட்டு operators (=, !=, <, >, <=, >=) பயன்படுத்த',
        'AND, OR, NOT, BETWEEN, IN, LIKE logical operators கற்க',
      ],
      notes:
        'WHERE clause SELECT, UPDATE, DELETE கட்டளைகளுடன் பயன்படுகிறது. அடிப்படை ஒப்பீட்டு operators: `=` (சமம்), `!=` அல்லது `<>` (சமம் இல்லை), `<` (சிறியது), `>` (பெரியது), `<=`, `>=`. Logical operators: `AND` (இரண்டும் உண்மை), `OR` (ஏதாவது ஒன்று உண்மை), `NOT` (மறுதலை). `BETWEEN x AND y` இரண்டு மதிப்புகளுக்கு இடையே காட்டும். `IN (a, b, c)` குறிப்பிட்ட பட்டியலில் உள்ள மதிப்புகளை காட்டும். `LIKE` pattern matching-க்கு பயன்படுகிறது — `%` எந்த எண்ணிக்கை எழுத்துக்களையும், `_` ஒரு எழுத்தையும் குறிக்கும்.',
      explanation: [
        '`SELECT * FROM students WHERE age = 15;` — age 15 உள்ள rows மட்டும்.',
        '`WHERE age > 15 AND grade = "10";` — இரண்டு நிபந்தனைகளும் உண்மை என்றால் மட்டும்.',
        '`WHERE city IN ("சென்னை", "மதுரை");` — இந்த ஊர்களில் உள்ளவர்கள் மட்டும்.',
        '`WHERE age BETWEEN 13 AND 18;` — 13 முதல் 18 வரை வயது உள்ளவர்கள்.',
        '`WHERE name LIKE "க%";` — க எழுத்தில் தொடங்கும் பெயர்கள் மட்டும்.',
      ],
      examples: [
        {
          title: 'வயது வாரியான தேடல்',
          content:
            '18 வயது மேல் உள்ள மாணவர்களை மட்டும் பார்க்க WHERE age > 18 பயன்படுகிறது.',
        },
        {
          title: 'பெயர் தேடல்',
          content:
            'பெயர் க எழுத்தில் தொடங்கும் மாணவர்களை தேட WHERE name LIKE "க%" பயன்படுகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- age 15 உள்ள மாணவர்கள்
SELECT name, age FROM students WHERE age = 15;

-- பல நிபந்தனை
SELECT name FROM students
WHERE age > 14 AND grade = '10';

-- BETWEEN
SELECT name FROM students
WHERE age BETWEEN 13 AND 16;

-- LIKE pattern
SELECT name FROM students
WHERE name LIKE 'க%';`,
          output: 'name    | age\n--------|----\nகணேஷ்  | 15\nகார்த்தி| 15\n\nname\n----\nகணேஷ்\nகார்த்தி\n\nname\n----\n(13-16 வயது மாணவர்கள்)\n\nname\n----\nகணேஷ்\nகார்த்தி',
        },
      ],
      practice: [
        'price 100-க்கு மேல் உள்ள products-ஐ எடுக்கும் query எழுதவும்.',
        'இரண்டு நிபந்தனைகளை AND மூலம் இணைத்து query எழுதவும்.',
        'LIKE மூலம் ஒரு எழுத்தில் தொடங்கும் பெயர்களை தேடவும்.',
      ],
      assignment:
        'employees table-ல் இருந்து சம்பளம் 50000-க்கு மேல் உள்ளவர்கள், மற்றும் துறை IT அல்லது Finance உள்ளவர்களை எடுக்கும் query எழுதவும்.',
      interviewQuestions: [
        'WHERE மற்றும் HAVING வேறுபாடு என்ன?',
        'LIKE-ல் % மற்றும் _ பயன் என்ன?',
        'IN மற்றும் BETWEEN வேறுபாடு என்ன?',
      ],
      faqs: [
        {
          q: 'AND மற்றும் OR ஒன்றாக பயன்படுத்தும்போது முன்னுரிமை என்ன?',
          a: 'AND-க்கு OR-விட அதிக முன்னுரிமை. குழப்பம் தவிர்க்க parentheses () பயன்படுத்துவது நல்லது.',
        },
        {
          q: 'LIKE மற்றும் = வேறுபாடு?',
          a: '= சரியான பொருத்தத்தை தேடும்; LIKE pattern matching-க்கு பயன்படுகிறது (% மற்றும் _ உடன்).',
        },
      ],
      summary:
        'WHERE clause மூலம் குறிப்பிட்ட நிபந்தனைக்கு உட்பட்ட rows-ஐ மட்டும் எடுக்கலாம். ஒப்பீட்டு operators (=, <, >) மற்றும் logical operators (AND, OR, NOT) பயன்படுகின்றன. BETWEEN, IN, LIKE மேலும் நுட்பமான filtering-க்கு உதவுகின்றன.',
      keyPoints: [
        '`WHERE` = நிபந்தனை filter',
        'Operators: =, !=, <, >, <=, >=',
        'Logical: AND, OR, NOT',
        '`BETWEEN x AND y` = இடைப்பட்ட மதிப்புகள்',
        '`LIKE "க%"` = pattern matching (% = பல எழுத்துக்கள், _ = ஒரு எழுத்து)',
      ],
    },
    {
      number: 5,
      title: 'ORDER BY & LIMIT',
      titleEn: 'ORDER BY & LIMIT',
      introduction:
        'ORDER BY clause தரவை ஒரு column அடிப்படையில் ஏறுவரிசை அல்லது இறக்கவரிசையில் அமைக்க உதவுகிறது. LIMIT clause எடுக்க வேண்டிய rows-ன் எண்ணிக்கையை கட்டுப்படுத்துகிறது. இவை இணைந்து தரவை ஒழுங்காக காட்ட உதவுகின்றன.',
      objectives: [
        'ORDER BY மூலம் தரவை வரிசைப்படுத்த',
        'ASC மற்றும் DESC keywords பயன்படுத்த',
        'LIMIT மூலம் rows-ன் எண்ணிக்கையை கட்டுப்படுத்த',
      ],
      notes:
        'ORDER BY clause SELECT கட்டளையின் இறுதியில் வரும். `ORDER BY column ASC` ஏறுவரிசை (A→Z, 1→10), `ORDER BY column DESC` இறக்கவரிசை (Z→A, 10→1). இயல்பாக ASC தான் — குறிப்பிடாவிட்டால் ஏறுவரிசையில் வரும். பல columns-ஐ அடிப்படையாகக் கொள்ளலாம்: `ORDER BY grade DESC, name ASC` — முதலில் grade இறக்கவரிசை, பின்னர் name ஏறுவரிசை. LIMIT clause எடுக்கும் rows-ன் எண்ணிக்கையை கட்டுப்படுத்தும்: `LIMIT 5` முதல் 5 rows மட்டும். OFFSET மூலம் சில rows-ஐ தவிர்த்து எடுக்கலாம்: `LIMIT 5 OFFSET 10` — 10 rows தவிர்த்து அடுத்த 5 rows.',
      explanation: [
        '`ORDER BY name ASC` — பெயர் ஏறுவரிசை (A→Z).',
        '`ORDER BY age DESC` — வயது இறக்கவரிசை (பெரியது முதல்).',
        '`ORDER BY grade DESC, name ASC` — முதலில் grade, பின்னர் name.',
        '`LIMIT 5` — முதல் 5 rows மட்டும் எடுக்கும்.',
        '`LIMIT 5 OFFSET 10` — 10 rows தவிர்த்து அடுத்த 5 rows எடுக்கும் (pagination-க்கு பயனுள்ளது).',
      ],
      examples: [
        {
          title: 'மதிப்பெண் வரிசை',
          content:
            'மாணவர்களை மதிப்பெண் அடிப்படையில் அதிகம் முதல் குறைவு வரிசையில் காட்ட ORDER BY score DESC பயன்படுகிறது.',
        },
        {
          title: 'பக்க எண் பகிர்வு',
          content:
            'ஒரு பக்கத்திற்கு 10 rows மட்டும் காட்ட LIMIT 10 OFFSET 20 பயன்படுகிறது — இது pagination எனப்படும்.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- பெயர் ஏறுவரிசை
SELECT name, age FROM students
ORDER BY name ASC;

-- வயது இறக்கவரிசை + முதல் 3
SELECT name, age FROM students
ORDER BY age DESC
LIMIT 3;

-- பல columns
SELECT name, grade, score FROM students
ORDER BY grade ASC, score DESC;`,
          output: 'name    | age\n--------|----\nகணேஷ்  | 15\nமீரா   | 14\nபார்த்தி| 16\n\nname    | age\n--------|----\nபார்த்தி| 16\nகணேஷ்  | 15\nமீரா   | 14\n\n(grade ஏறுவரிசை, score இறக்கவரிசை)',
        },
      ],
      practice: [
        'மாணவர்களை பெயர் ஏறுவரிசையில் காட்டும் query எழுதவும்.',
        'சம்பளம் அதிகம் முதல் குறைவு வரிசையில் முதல் 5 ஊழியர்களை எடுக்கவும்.',
        'LIMIT மற்றும் OFFSET பயன்படுத்தி இரண்டாம் பக்கத்தை எடுக்கவும்.',
      ],
      assignment:
        'products table-ல் இருந்து விலை அதிகம் முதல் குறைவு வரிசையில் முதல் 10 products-ஐ எடுக்கும் query எழுதவும். மேலும் ஒவ்வொரு பக்கத்திற்கும் 10 products என pagination query எழுதவும்.',
      interviewQuestions: [
        'ORDER BY-ன் இயல்பான வரிசை எது?',
        'LIMIT மற்றும் OFFSET பயன் என்ன?',
        'பல columns-ஐ ORDER BY செய்வது எப்படி?',
      ],
      faqs: [
        {
          q: 'ORDER BY NULL மதிப்புகளை எப்படி கையாளும்?',
          a: 'இயல்பாக NULL மதிப்புகள் ASC-ல் முதலிலும் DESC-ல் கடைசியிலும் வரும்; database-ஐ பொறுத்து மாறுபடலாம்.',
        },
        {
          q: 'ORDER BY மற்றும் LIMIT வரிசை முக்கியமா?',
          a: 'ஆம் — ORDER BY முதலில், பின்னர் LIMIT வர வேண்டும். தவறான வரிசை syntax error தரும்.',
        },
      ],
      summary:
        'ORDER BY தரவை ஒரு column அடிப்படையில் வரிசைப்படுத்துகிறது — ASC (ஏறுவரிசை), DESC (இறக்கவரிசை). LIMIT எடுக்கும் rows-ன் எண்ணிக்கையை கட்டுப்படுத்துகிறது. OFFSET தவிர்க்க வேண்டிய rows-ஐ குறிக்கிறது — pagination-க்கு பயனுள்ளது.',
      keyPoints: [
        '`ORDER BY col ASC` = ஏறுவரிசை (A→Z, 1→10)',
        '`ORDER BY col DESC` = இறக்கவரிசை (Z→A, 10→1)',
        'இயல்பான வரிசை ASC',
        '`LIMIT n` = முதல் n rows மட்டும்',
        '`LIMIT n OFFSET m` = m rows தவிர்த்து அடுத்த n rows (pagination)',
      ],
    },
    {
      number: 6,
      title: 'INSERT & UPDATE',
      titleEn: 'INSERT & UPDATE',
      introduction:
        'INSERT கட்டளை table-ல் புதிய rows சேர்க்க பயன்படுகிறது. UPDATE கட்டளை ஏற்கனவே உள்ள தரவை மாற்ற உதவுகிறது. இவை DML (Data Manipulation Language)-ன் முக்கிய பகுதி. WHERE clause இல்லாமல் UPDATE பயன்படுத்தினால் அனைத்து rows-ம் மாறும் — கவனமாக இருக்க வேண்டும்.',
      objectives: [
        'INSERT INTO மூலம் புதிய தரவு சேர்க்க',
        'UPDATE மூலம் ஏற்கனவே உள்ள தரவை மாற்ற',
        'SET மற்றும் WHERE மூலம் குறிப்பிட்ட rows-ஐ மட்டும் மாற்ற',
      ],
      notes:
        'INSERT அடிப்படை வடிவம்: `INSERT INTO table (col1, col2) VALUES (val1, val2);`. அனைத்து columns-க்கும் மதிப்பு தருவதால் column பெயர்கள் தவிர்க்கலாம்: `INSERT INTO table VALUES (val1, val2, ...);`. ஒரே நேரத்தில் பல rows சேர்க்க: `INSERT INTO table (col) VALUES (v1), (v2), (v3);`. UPDATE வடிவம்: `UPDATE table SET col = new_value WHERE condition;`. SET clause எந்த column-ஐ என்ன மதிப்புக்கு மாற்ற வேண்டும் என குறிப்பிடும். WHERE clause இல்லாமல் UPDATE பயன்படுத்தினால் அனைத்து rows-ம் மாறிவிடும் — இது ஆபத்தானது. பல columns-ஐ ஒரே UPDATE-ல் மாற்ற: `SET col1 = v1, col2 = v2`.',
      explanation: [
        '`INSERT INTO students (name, age) VALUES ("அருண்", 14);` — புதிய row சேர்க்கும்.',
        '`INSERT INTO students (name, age) VALUES ("அருண்", 14), ("திவ்யா", 15);` — பல rows ஒரே நேரத்தில்.',
        '`UPDATE students SET age = 16 WHERE name = "கணேஷ்";` — கணேஷ்-ன் வயது 16 ஆக மாறும்.',
        '`UPDATE students SET grade = "12", age = 17 WHERE id = 5;` — பல columns மாற்றம்.',
        'WHERE இல்லாமல் `UPDATE students SET grade = "10";` — அனைத்து rows-ம் மாறிவிடும் — கவனம்!',
      ],
      examples: [
        {
          title: 'புதிய மாணவர் சேர்ப்பு',
          content:
            'புதிய மாணவர் சேரும்போது INSERT INTO students (name, age, grade) VALUES ("காவ்யா", 13, "8"); என தரவு சேர்க்கப்படுகிறது.',
        },
        {
          title: 'மதிப்பெண் திருத்தம்',
          content:
            'ஒரு மாணவரின் மதிப்பெண் தவறாக உள்ளது எனில் UPDATE students SET score = 95 WHERE id = 12; என திருத்தலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- புதிய மாணவர் சேர்க்க
INSERT INTO students (name, age, grade)
VALUES ('அருண்', 14, '9');

-- பல rows ஒரே நேரத்தில்
INSERT INTO students (name, age, grade)
VALUES ('திவ்யா', 15, '10'),
       ('விக்ரம்', 14, '9');

-- குறிப்பிட்ட row மாற்ற
UPDATE students SET age = 16
WHERE name = 'கணேஷ்';

-- பல columns மாற்ற
UPDATE students SET grade = '11', age = 16
WHERE id = 3;`,
          output: 'Query OK, 1 row affected (1 row inserted)\nQuery OK, 2 rows affected (2 rows inserted)\nQuery OK, 1 row affected (1 row updated)\nQuery OK, 1 row affected (1 row updated)',
        },
      ],
      practice: [
        'students table-ல் ஒரு புதிய மாணவர் தரவு INSERT செய்யவும்.',
        'ஒரே INSERT-ல் மூன்று rows சேர்க்கவும்.',
        'ஒரு மாணவரின் grade-ஐ UPDATE மூலம் மாற்றவும்.',
      ],
      assignment:
        'employees table-ல் மூன்று புதிய ஊழியர்களை INSERT செய்யவும். பின்னர் ஒரு ஊழியரின் சம்பளத்தையும் துறையையும் UPDATE மூலம் மாற்றவும். WHERE clause சரியாக பயன்படுத்தியதை உறுதி செய்யவும்.',
      interviewQuestions: [
        'INSERT மற்றும் UPDATE வேறுபாடு என்ன?',
        'UPDATE-ல் WHERE இல்லாவிட்டால் என்ன நடக்கும்?',
        'ஒரே INSERT-ல் பல rows சேர்க்க முடியுமா?',
      ],
      faqs: [
        {
          q: 'INSERT-ல் column பெயர்கள் தவிர்க்கலாமா?',
          a: 'ஆம், அனைத்து columns-க்கும் மதிப்பு தருவதால் column பெயர்கள் தவிர்க்கலாம் — ஆனால் வரிசை table அமைப்பிற்கு சரியாக இருக்க வேண்டும்.',
        },
        {
          q: 'UPDATE பாதுகாப்பாக பயன்படுத்துவது எப்படி?',
          a: 'முதலில் SELECT மூலம் WHERE condition சரியாக உள்ளதா சரிபார்த்த பின்னர் UPDATE பயன்படுத்துவது நல்ல பழக்கம்.',
        },
      ],
      summary:
        'INSERT INTO புதிய rows சேர்க்க பயன்படுகிறது — பல rows ஒரே நேரத்தில் சேர்க்கலாம். UPDATE SET மூலம் ஏற்கனவே உள்ள தரவை மாற்றலாம். WHERE clause இல்லாமல் UPDATE பயன்படுத்தினால் அனைத்து rows-ம் மாறிவிடும் — கவனமாக இருக்க வேண்டும்.',
      keyPoints: [
        '`INSERT INTO table (cols) VALUES (vals);` — புதிய row',
        'பல rows: `VALUES (v1), (v2), (v3)`',
        '`UPDATE table SET col = val WHERE condition;` — தரவு மாற்றம்',
        'WHERE இல்லாமல் UPDATE = அனைத்து rows மாறும் (ஆபத்து!)',
        'பல columns மாற்ற: `SET col1 = v1, col2 = v2`',
      ],
    },
    {
      number: 7,
      title: 'DELETE & TRUNCATE',
      titleEn: 'DELETE & TRUNCATE',
      introduction:
        'DELETE கட்டளை table-ல் இருந்து rows-ஐ நீக்க பயன்படுகிறது. TRUNCATE கட்டளை table-ல் உள்ள அனைத்து rows-ஐ ஒரே நேரத்தில் நீக்குகிறது. இவை DML மற்றும் DDL பிரிவுகளில் வருகின்றன. DELETE-ல் WHERE clause கட்டாயம் பயன்படுத்த வேண்டும் — இல்லாவிட்டால் அனைத்தும் நீக்கப்படும்.',
      objectives: [
        'DELETE மூலம் குறிப்பிட்ட rows-ஐ நீக்க',
        'TRUNCATE மூலம் அனைத்து rows-ஐ ஒரே நேரத்தில் நீக்க',
        'DELETE மற்றும் TRUNCATE வேறுபாடு புரிந்துகொள்ள',
      ],
      notes:
        'DELETE வடிவம்: `DELETE FROM table WHERE condition;`. WHERE clause மூலம் குறிப்பிட்ட rows-ஐ மட்டும் நீக்கலாம். WHERE இல்லாமல் `DELETE FROM table;` அனைத்து rows-ஐயும் நீக்கிவிடும் — ஆனால் table அமைப்பு நீடிக்கும். TRUNCATE வடிவம்: `TRUNCATE TABLE table;`. இது அனைத்து rows-ஐ விரைவாக நீக்கும் — DELETE-விட வேகமானது. DELETE ஒவ்வொரு row-ஐயும் தனித்தனியாக நீக்கும் (log செய்யும்); TRUNCATE அனைத்தையும் ஒரே நேரத்தில் நீக்கும் (log செய்யாது). DELETE-ஐ rollback செய்யலாம்; TRUNCATE-ஐ பொதுவாக rollback செய்ய முடியாது. TRUNCATE auto-increment counter-ஐ 1-க்கு மீட்டமைக்கும்; DELETE மீட்டமைக்காது.',
      explanation: [
        '`DELETE FROM students WHERE id = 5;` — id 5 உள்ள row மட்டும் நீக்கப்படும்.',
        '`DELETE FROM students WHERE age < 13;` — age 13-க்கு குறைவான rows நீக்கப்படும்.',
        '`TRUNCATE TABLE students;` — அனைத்து rows-ஐயும் விரைவாக நீக்கும்; table அமைப்பு நீடிக்கும்.',
        'DELETE ஒவ்வொரு row-ஐயும் log செய்து நீக்கும் — rollback சாத்தியம்.',
        'TRUNCATE log செய்யாது — வேகமானது ஆனால் rollback பொதுவாக இல்லை.',
      ],
      examples: [
        {
          title: 'பழைய பதிவு நீக்கம்',
          content:
            'பள்ளியை விட்டு சென்ற மாணவர்களின் தரவை நீக்க DELETE FROM students WHERE status = "left"; பயன்படுகிறது.',
        },
        {
          title: 'அனைத்தையும் நீக்குதல்',
          content:
            'ஒரு table-ல் உள்ள அனைத்து தரவையும் நீக்கி காலி செய்ய TRUNCATE TABLE logs; பயன்படுகிறது — வேகமான முறை.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- குறிப்பிட்ட row நீக்க
DELETE FROM students WHERE id = 5;

-- நிபந்தனை அடிப்படையில்
DELETE FROM students WHERE age < 13;

-- அனைத்து rows நீக்க (வேகமான)
TRUNCATE TABLE students;

-- DELETE vs TRUNCATE:
-- DELETE: row-by-row, rollback சாத்தியம்
-- TRUNCATE: அனைத்தும் ஒரே நேரத்தில், வேகம்`,
          output: 'Query OK, 1 row affected (1 row deleted)\nQuery OK, 3 rows affected (3 rows deleted)\nQuery OK, 0 rows affected (table truncated)',
        },
      ],
      practice: [
        'ஒரு table-ல் இருந்து குறிப்பிட்ட ஒரு row-ஐ DELETE செய்யவும்.',
        'நிபந்தனை அடிப்படையில் பல rows-ஐ DELETE செய்யவும்.',
        'ஒரு table-ஐ TRUNCATE செய்து வேறுபாட்டை கவனிக்கவும்.',
      ],
      assignment:
        'products table-ல் stock 0 உள்ள products-ஐ DELETE செய்யும் query எழுதவும். பின்னர் TRUNCATE மற்றும் DELETE-ன் வேறுபாடுகளை ஒரு அட்டவணையில் எழுதவும்.',
      interviewQuestions: [
        'DELETE மற்றும் TRUNCATE வேறுபாடு என்ன?',
        'DELETE-ல் WHERE இல்லாவிட்டால் என்ன நடக்கும்?',
        'TRUNCATE மற்றும் DROP வேறுபாடு என்ன?',
      ],
      faqs: [
        {
          q: 'DELETE-ஐ rollback செய்ய முடியுமா?',
          a: 'ஆம், transaction-ல் இருந்தால் DELETE-ஐ rollback செய்யலாம். TRUNCATE பொதுவாக rollback செய்ய முடியாது.',
        },
        {
          q: 'TRUNCATE ஏன் DELETE-விட வேகமானது?',
          a: 'TRUNCATE row-by-row log செய்யாமல் அனைத்தையும் ஒரே நேரத்தில் நீக்குகிறது; DELETE ஒவ்வொரு row-ஐயும் log செய்து நீக்குகிறது.',
        },
      ],
      summary:
        'DELETE குறிப்பிட்ட rows-ஐ WHERE clause மூலம் நீக்குகிறது; rollback சாத்தியம். TRUNCATE அனைத்து rows-ஐ ஒரே நேரத்தில் வேகமாக நீக்குகிறது; table அமைப்பு நீடிக்கும். DELETE row-by-row வேலை செய்கிறது; TRUNCATE அனைத்தையும் ஒரு முறையில் நீக்குகிறது.',
      keyPoints: [
        '`DELETE FROM table WHERE condition;` — குறிப்பிட்ட rows நீக்க',
        'WHERE இல்லாமல் DELETE = அனைத்தும் நீக்கும்',
        '`TRUNCATE TABLE table;` — அனைத்தும் வேகமாக நீக்க',
        'DELETE: rollback சாத்தியம்; TRUNCATE: பொதுவாக இல்லை',
        'TRUNCATE auto-increment-ஐ மீட்டமைக்கும்',
      ],
    },
    {
      number: 8,
      title: 'JOINs',
      titleEn: 'JOINs',
      introduction:
        'JOIN மூலம் இரண்டு அல்லது அதற்கு மேற்பட்ட tables-ஐ ஒரு பொதுவான column அடிப்படையில் இணைத்து தரவை எடுக்கலாம். இது relational database-ன் மிக சக்தி வாய்ந்த அம்சம். INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN ஆகியவை முக்கிய வகைகள்.',
      objectives: [
        'JOIN மூலம் பல tables-ஐ இணைக்க',
        'INNER, LEFT, RIGHT, FULL JOIN வேறுபாடு புரிந்துகொள்ள',
        'ON clause மூலம் இணைப்பு நிபந்தனை அமைக்க',
      ],
      notes:
        'JOIN இரண்டு tables-ஐ ஒரு பொதுவான column அடிப்படையில் இணைக்கிறது. INNER JOIN இரண்டு tables-லும் பொருந்தும் rows-ஐ மட்டும் தரும். LEFT (OUTER) JOIN இடது table-ன் அனைத்து rows-ஐயும் தரும்; வலது table-ல் பொருந்தாவிட்டால் NULL தரும். RIGHT JOIN வலது table-ன் அனைத்து rows-ஐயும் தரும். FULL JOIN இரண்டு tables-லும் உள்ள அனைத்து rows-ஐயும் தரும். இணைப்பு நிபந்தனை `ON` clause மூலம் குறிப்பிடப்படும்: `ON table1.id = table2.foreign_id`. Foreign key என்பது ஒரு table-ல் உள்ள column மற்றொரு table-ன் primary key-ஐ குறிப்பது. JOIN-ல் table பெயருக்கு alias தரலாம்: `students s JOIN marks m ON s.id = m.student_id`.',
      explanation: [
        '`INNER JOIN` — இரண்டு tables-லும் பொருந்தும் rows மட்டும்.',
        '`LEFT JOIN` — இடது table-ன் அனைத்து rows; வலது table-ல் பொருந்தாவிட்டால் NULL.',
        '`RIGHT JOIN` — வலது table-ன் அனைத்து rows; இடது table-ல் பொருந்தாவிட்டால் NULL.',
        '`ON table1.col = table2.col` — இணைப்பு நிபந்தனை குறிப்பிடும்.',
        'Table alias (s, m) பயன்படுத்தி query-ஐ சுருக்கலாம் — `students s JOIN marks m`.',
      ],
      examples: [
        {
          title: 'மாணவர் மதிப்பெண்',
          content:
            'students மற்றும் marks tables-ஐ student_id அடிப்படையில் INNER JOIN செய்து ஒவ்வொரு மாணவரின் மதிப்பெண்ணை எடுக்கலாம்.',
        },
        {
          title: 'ஆர்டர் விவரம்',
          content:
            'customers மற்றும் orders tables-ஐ LEFT JOIN செய்தால் ஆர்டர் இல்லாத customers-ஐயும் (NULL உடன்) காணலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- INNER JOIN: பொருந்தும் rows மட்டும்
SELECT s.name, m.score
FROM students s
INNER JOIN marks m ON s.id = m.student_id;

-- LEFT JOIN: இடது table அனைத்தும்
SELECT s.name, m.score
FROM students s
LEFT JOIN marks m ON s.id = m.student_id;

-- மூன்று tables இணைப்பு
SELECT s.name, c.course_name, m.score
FROM students s
JOIN marks m ON s.id = m.student_id
JOIN courses c ON m.course_id = c.id;`,
          output: 'name    | score\n--------|------\nகணேஷ்  | 95\nபார்த்தி| 88\n\nname    | score\n--------|------\nகணேஷ்  | 95\nபார்த்தி| 88\nமீரா   | NULL\n\n(மூன்று tables இணைப்பு விடை)',
        },
      ],
      practice: [
        'இரண்டு tables-ஐ INNER JOIN செய்து தரவு எடுக்கவும்.',
        'LEFT JOIN பயன்படுத்தி ஒரு table-ன் அனைத்து rows-ஐயும் எடுக்கவும்.',
        'மூன்று tables-ஐ இணைத்து ஒரு query எழுதவும்.',
      ],
      assignment:
        'customers, orders, மற்றும் products என மூன்று tables இணைத்து ஒவ்வொரு customer-ன் ஆர்டர் விவரம் (பொருள் பெயர், விலை, தேதி) எடுக்கும் query எழுதவும். ஆர்டர் இல்லாத customers-ஐயும் காட்ட LEFT JOIN பயன்படுத்தவும்.',
      interviewQuestions: [
        'INNER JOIN மற்றும் LEFT JOIN வேறுபாடு என்ன?',
        'Foreign key என்றால் என்ன?',
        'SELF JOIN எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        {
          q: 'JOIN மற்றும் INNER JOIN ஒன்றா?',
          a: 'ஆம், JOIN என்பது இயல்பாக INNER JOIN தான் — குறிப்பிடாவிட்டால் INNER JOIN என கொள்ளப்படும்.',
        },
        {
          q: 'ஒரே query-ல் எத்தனை JOIN பயன்படுத்தலாம்?',
          a: 'தேவையான அளவு JOIN பயன்படுத்தலாம்; ஆனால் அதிக JOIN வேகத்தை குறைக்கும் — index பயன்படுத்தி வேகம் பெருக்கலாம்.',
        },
      ],
      summary:
        'JOIN மூலம் பல tables-ஐ ஒரு பொதுவான column அடிப்படையில் இணைத்து தரவு எடுக்கலாம். INNER JOIN பொருந்தும் rows மட்டும்; LEFT JOIN இடது table அனைத்தும்; RIGHT JOIN வலது table அனைத்தும்; FULL JOIN இரண்டும். ON clause இணைப்பு நிபந்தனை தரும்.',
      keyPoints: [
        '`INNER JOIN` = இரண்டிலும் பொருந்தும் rows',
        '`LEFT JOIN` = இடது table அனைத்தும் (பொருந்தாவிட்டால் NULL)',
        '`RIGHT JOIN` = வலது table அனைத்தும்',
        '`FULL JOIN` = இரண்டு tables அனைத்தும்',
        '`ON table1.col = table2.col` = இணைப்பு நிபந்தனை',
      ],
    },
    {
      number: 9,
      title: 'Aggregations',
      titleEn: 'Aggregations',
      introduction:
        'Aggregate functions தரவை சுருக்கி ஒரு மதிப்பாக தருகின்றன — COUNT, SUM, AVG, MIN, MAX. GROUP BY clause தரவை குழுக்களாக பிரித்து ஒவ்வொரு குழுவிற்கும் aggregate மதிப்பு தருகிறது. HAVING clause GROUP BY-க்கு நிபந்தனை தருகிறது.',
      objectives: [
        'COUNT, SUM, AVG, MIN, MAX functions பயன்படுத்த',
        'GROUP BY மூலம் தரவை குழுக்களாக பிரிக்க',
        'HAVING clause மூலம் குழு நிபந்தனை அமைக்க',
      ],
      notes:
        'Aggregate functions பல rows-ஐ சுருக்கி ஒரு மதிப்பு தருகின்றன. `COUNT(*)` rows-ன் எண்ணிக்கை தரும்; `COUNT(column)` NULL அல்லாத மதிப்புகளை மட்டும் எண்ணும். `SUM(column)` கூட்டுத்தொகை தரும். `AVG(column)` சராசரி தரும். `MIN(column)` மற்றும் `MAX(column)` முறையே குறைந்த மற்றும் அதிக மதிப்பு தரும். GROUP BY clause தரவை ஒரு column அடிப்படையில் குழுக்களாக பிரிக்கிறது: `GROUP BY grade` ஒவ்வொரு grade-க்கும் தனித்தனியாக aggregate தரும். HAVING clause GROUP BY-க்கு நிபந்தனை தருகிறது — WHERE rows-க்கு, HAVING groups-க்கு. ஒரு query-ல் WHERE, GROUP BY, HAVING, ORDER BY வரிசை முக்கியம்.',
      explanation: [
        '`SELECT COUNT(*) FROM students;` — மாணவர்களின் மொத்த எண்ணிக்கை.',
        '`SELECT AVG(score) FROM marks;` — சராசரி மதிப்பெண்.',
        '`SELECT grade, COUNT(*) FROM students GROUP BY grade;` — ஒவ்வொரு grade-லும் எத்தனை மாணவர்கள்.',
        '`SELECT grade, AVG(score) FROM marks GROUP BY grade HAVING AVG(score) > 80;` — சராசரி 80-க்கு மேல் உள்ள grades மட்டும்.',
        'Query வரிசை: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT.',
      ],
      examples: [
        {
          title: 'வகுப்பு சராசரி',
          content:
            'ஒவ்வொரு வகுப்பின் சராசரி மதிப்பெண் காண SELECT grade, AVG(score) FROM marks GROUP BY grade; பயன்படுகிறது.',
        },
        {
          title: 'விற்பனை தொகை',
          content:
            'ஒவ்வொரு துறையின் மொத்த விற்பனை காண SELECT department, SUM(sales) FROM orders GROUP BY department; பயன்படுகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- மொத்த மாணவர்கள்
SELECT COUNT(*) AS total FROM students;

-- சராசரி மதிப்பெண்
SELECT AVG(score) AS avg_score FROM marks;

-- ஒவ்வொரு grade-லும் எத்தனை மாணவர்கள்
SELECT grade, COUNT(*) AS count
FROM students
GROUP BY grade;

-- சராசரி 80-க்கு மேல் உள்ள grades
SELECT grade, AVG(score) AS avg
FROM marks
GROUP BY grade
HAVING AVG(score) > 80;`,
          output: 'total\n-----\n45\n\navg_score\n---------\n82.5\n\ngrade | count\n------|------\n9     | 20\n10    | 25\n\ngrade | avg\n------|----\n10    | 85.3',
        },
      ],
      practice: [
        'மாணவர்களின் மொத்த எண்ணிக்கை COUNT மூலம் எடுக்கவும்.',
        'ஒவ்வொரு ஊரிலும் எத்தனை மாணவர்கள் என GROUP BY மூலம் எடுக்கவும்.',
        'சராசரி 70-க்கு மேல் உள்ள வகுப்புகளை HAVING மூலம் எடுக்கவும்.',
      ],
      assignment:
        'employees table-ல் ஒவ்வொரு துறையின் (department) ஊழியர் எண்ணிக்கை, சராசரி சம்பளம், மற்றும் அதிகபட்ச சம்பளம் காணும் query எழுதவும். சராசரி சம்பளம் 50000-க்கு மேல் உள்ள துறைகளை மட்டும் HAVING மூலம் காட்டவும்.',
      interviewQuestions: [
        'WHERE மற்றும் HAVING வேறுபாடு என்ன?',
        'COUNT(*) மற்றும் COUNT(column) வேறுபாடு என்ன?',
        'GROUP BY இல்லாமல் aggregate function பயன்படுத்தலாமா?',
      ],
      faqs: [
        {
          q: 'GROUP BY மற்றும் DISTINCT ஒன்றா?',
          a: 'இல்லை. DISTINCT நகல்களை நீக்கும்; GROUP BY தரவை குழுக்களாக பிரித்து aggregate மதிப்பு தரும்.',
        },
        {
          q: 'HAVING-ல் WHERE போன்ற நிபந்தனை எழுதலாமா?',
          a: 'ஆம், ஆனால் HAVING குழு நிபந்தனைக்கு (aggregate உடன்) பயன்படுகிறது; WHERE ஒற்றை row நிபந்தனைக்கு.',
        },
      ],
      summary:
        'Aggregate functions (COUNT, SUM, AVG, MIN, MAX) தரவை சுருக்கி ஒரு மதிப்பு தருகின்றன. GROUP BY தரவை குழுக்களாக பிரித்து ஒவ்வொரு குழுவிற்கும் aggregate தருகிறது. HAVING GROUP BY-க்கு நிபந்தனை தருகிறது. Query வரிசை: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.',
      keyPoints: [
        '`COUNT(*)` = rows எண்ணிக்கை',
        '`SUM`, `AVG`, `MIN`, `MAX` = aggregate functions',
        '`GROUP BY col` = தரவை குழுக்களாக பிரிக்கும்',
        '`HAVING` = GROUP BY-க்கு நிபந்தனை (WHERE groups-க்கு)',
        'Query வரிசை: SELECT → WHERE → GROUP BY → HAVING → ORDER BY',
      ],
    },
    {
      number: 10,
      title: 'SQL மேம்பட்ட அம்சங்கள்',
      titleEn: 'SQL Advanced Features',
      introduction:
        'SQL-ன் மேம்பட்ட அம்சங்களில் subqueries, indexes, views, transactions, மற்றும் constraints அடங்குகின்றன. இவை database-ன் செயல்திறன், பாதுகாப்பு, மற்றும் தரவு முழுமையை மேம்படுத்துகின்றன. நவீன தரவு பயன்பாடுகளில் இவை இன்றியமையாதவை.',
      objectives: [
        'Subquery என்றால் என்ன புரிந்துகொள்ள',
        'Index மற்றும் View-ன் பயன் அறிய',
        'Transactions மற்றும் ACID properties கற்க',
      ],
      notes:
        'Subquery என்பது ஒரு query-க்குள் இன்னொரு query — இது nested query எனவும் அழைக்கப்படுகிறது. `SELECT * FROM students WHERE id IN (SELECT student_id FROM honors);` Index என்பது table-ல் தரவை வேகமாக தேட உதவும் அமைப்பு — புத்தகத்தின் index போன்றது. `CREATE INDEX idx_name ON students(name);` ஆனால் அதிக index எழுதும் வேகத்தை குறைக்கும். View என்பது ஒரு virtual table — உண்மையில் தரவு சேமிக்காமல் query-ன் விடையை table போல காட்டும். `CREATE VIEW honor_students AS SELECT * FROM students WHERE score > 90;` Transaction என்பது ஒன்றாக செயல்படும் கட்டளைகளின் தொகுப்பு — அனைத்தும் வெற்றி அல்லது எதுவும் இல்லை (all-or-nothing). ACID: Atomicity, Consistency, Isolation, Durability. CONSTRAINTS: UNIQUE (நகல் இல்லை), CHECK (நிபந்தனை), FOREIGN KEY (இணைப்பு முழுமை).',
      explanation: [
        'Subquery: `SELECT name FROM students WHERE id IN (SELECT student_id FROM honors);` — உள் query முதலில் இயங்கி வெளிப்புற query-க்கு மதிப்பு தரும்.',
        'Index: `CREATE INDEX idx_name ON students(name);` — name column-ல் தேடல் வேகம் பெருகும்; ஆனால் INSERT/UPDATE வேகம் குறையும்.',
        'View: `CREATE VIEW top_students AS SELECT name, score FROM students WHERE score > 90;` — virtual table; பாதுகாப்பான தரவு பகிர்வு.',
        'Transaction: `BEGIN; UPDATE...; INSERT...; COMMIT;` — அனைத்தும் வெற்றி அல்லது ROLLBACK மூலம் எதுவும் இல்லை.',
        'ACID properties: Atomicity (அனைத்தும் அல்லது எதுவும்), Consistency (விதி முழுமை), Isolation (தனிமை), Durability (நிரந்தரம்).',
      ],
      examples: [
        {
          title: 'பட்டியல் தேடல்',
          content:
            'honor roll-ல் உள்ள மாணவர்களின் விவரம் எடுக்க subquery பயன்படுகிறது: `SELECT * FROM students WHERE id IN (SELECT student_id FROM honors);`',
        },
        {
          title: 'வங்கி பரிவர்த்தனை',
          content:
            'பணம் பரிவர்த்தனை transaction-ல் இரண்டு UPDATE கட்டளைகள் ஒன்றாக இயங்கும் — ஒன்று தோல்வியானால் ROLLBACK செய்து இரண்டும் ரத்தாகும்.',
        },
      ],
      codeExamples: [
        {
          language: 'sql',
          code: `-- Subquery: honor students
SELECT name, score FROM students
WHERE id IN (SELECT student_id FROM honors);

-- Index உருவாக்க
CREATE INDEX idx_name ON students(name);

-- View உருவாக்க
CREATE VIEW top_students AS
SELECT name, score FROM students
WHERE score > 90;

-- Transaction
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;`,
          output: 'name    | score\n--------|------\nகணேஷ்  | 95\nபார்த்தி| 92\n\nQuery OK, 0 rows affected (index created)\nQuery OK, 0 rows affected (view created)\nQuery OK, 2 rows affected (transaction committed)',
        },
      ],
      practice: [
        'ஒரு subquery எழுதி குறிப்பிட்ட நிபந்தனைக்கு உட்பட்ட rows-ஐ எடுக்கவும்.',
        'ஒரு column-க்கு index உருவாக்கவும்.',
        'BEGIN, COMMIT பயன்படுத்தி ஒரு transaction எழுதவும்.',
      ],
      assignment:
        'students மற்றும் marks tables பயன்படுத்தி: (1) சராசரிக்கு மேல் மதிப்பெண் உள்ள மாணவர்களை subquery மூலம் எடுக்கவும். (2) top_students என்ற view உருவாக்கவும். (3) இரண்டு accounts-க்கு இடையே பணம் மாற்றும் transaction எழுதவும்.',
      interviewQuestions: [
        'Subquery என்றால் என்ன?',
        'Index பயன்படுத்துவதன் நன்மை தீமை என்ன?',
        'ACID properties யாவை?',
      ],
      faqs: [
        {
          q: 'View மற்றும் Table வேறுபாடு என்ன?',
          a: 'Table தரவை நிரந்தரமாக சேமிக்கும்; View தரவை சேமிக்காமல் query-ன் விடையை virtual table போல காட்டும்.',
        },
        {
          q: 'Transaction ஏன் தேவை?',
          a: 'பல கட்டளைகள் ஒன்றாக செயல்பட வேண்டும் என்றால் transaction தேவை — ஒன்று தோல்வியானால் அனைத்தும் ரத்தாகும் (rollback), தரவு முழுமை பாதுகாக்கப்படும்.',
        },
      ],
      summary:
        'SQL-ன் மேம்பட்ட அம்சங்கள்: subquery (nested query), index (தேடல் வேகம்), view (virtual table), transaction (all-or-nothing கட்டளை தொகுப்பு), மற்றும் constraints (UNIQUE, CHECK, FOREIGN KEY). ACID properties — Atomicity, Consistency, Isolation, Durability — transaction-ன் நம்பகத்தன்மையை உறுதி செய்கின்றன.',
      keyPoints: [
        'Subquery = query-க்குள் query (nested query)',
        'Index = தேடல் வேகம் பெருக்கும் (ஆனால் எழுதும் வேகம் குறையும்)',
        'View = virtual table (தரவு சேமிக்காது)',
        'Transaction = BEGIN/COMMIT/ROLLBACK (all-or-nothing)',
        'ACID = Atomicity, Consistency, Isolation, Durability',
      ],
    },
  ],
};
