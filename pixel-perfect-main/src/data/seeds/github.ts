import type { CourseSeed } from '@/data/lessonTypes';

export const githubSeed: CourseSeed = {
  courseId: 'github',
  lessons: [
    {
      number: 1,
      title: 'GitHub அறிமுகம்',
      titleEn: 'Introduction to GitHub',
      introduction:
        'GitHub என்பது Git version control system-ஐ அடிப்படையாகக் கொண்ட ஒரு cloud-based hosting தளம். இது டெவலப்பர்கள் தங்கள் code-ஐ சேமித்து, மற்றவர்களுடன் இணைந்து வேலை செய்ய உதவுகிறது. உலகில் மில்லியன் கணக்கான open source திட்டங்கள் GitHub-ல் உள்ளன.',
      objectives: [
        'Git மற்றும் GitHub வேறுபாடு புரிந்துகொள்ள',
        'GitHub-ன் அடிப்படை அம்சங்களை கற்க',
        'repository, commit, push போன்ற சொற்களை அறிய',
        'GitHub account உருவாக்கி profile அமைக்க',
      ],
      notes:
        'Git என்பது Linus Torvalds ஆல் 2005-ல் உருவாக்கப்பட்ட ஒரு distributed version control system. இது உள்ளூர் கணினியில் code மாற்றங்களை track செய்கிறது. GitHub என்பது Git-ஐ அடிப்படையாகக் கொண்ட ஒரு web-based platform ஆகும். GitHub 2008-ல் தொடங்கப்பட்டது. Repository என்பது ஒரு திட்டத்தின் முழு code சேமிப்பு இடம். Commit என்பது code-ல் செய்யப்பட்ட மாற்றத்தின் சான்று. Push என்பது உள்ளூர் மாற்றங்களை GitHub-க்கு அனுப்பும் செயல். Pull என்பது GitHub-ல் உள்ள code-ஐ உள்ளூர் கணினிக்கு எடுக்கும் செயல்.',
      explanation: [
        'முதலில் GitHub.com தளத்தில் சென்று Sign up பொத்தானை கிளிக் செய்யவும்.',
        'மின்னஞ்சல், கடவுச்சொல், username உள்ளிட்டு account உருவாக்கவும்.',
        'profile-ல் உங்கள் புகைப்படம், bio மற்றும் திட்டங்களை அமைக்கவும்.',
        'Git-ஐ உள்ளூர் கணினியில் install செய்து, `git --version` கட்டளையால் சரிபார்க்கவும்.',
        '`git config` மூலம் உங்கள் பெயர் மற்றும் மின்னஞ்சலை அமைக்கவும்.',
      ],
      examples: [
        {
          title: 'Open Source திட்டம்',
          content: 'Linux, React, VS Code போன்ற பிரபலமான திட்டங்கள் அனைத்தும் GitHub-ல் hosted செய்யப்பட்டுள்ளன. யார் வேண்டுமானாலும் பங்களிக்கலாம்.',
        },
        {
          title: 'தனிப்பட்ட portfolio',
          content: 'டெவலப்பர்கள் தங்கள் code திட்டங்களை GitHub-ல் வைத்து, வேலை வாய்ப்பு நேர்காணல்களில் portfolio ஆக காட்டுகிறார்கள்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `git --version
git config --global user.name "Your Name"
git config --global user.email "your@email.com"`,
          output: 'git version 2.43.0\n(உள்ளூர் Git அமைப்பு முடிந்தது)',
        },
      ],
      practice: [
        'GitHub.com-ல் ஒரு புதிய account உருவாக்கவும்.',
        'உங்கள் profile-ல் bio மற்றும் profile picture சேர்க்கவும்.',
        'Git-ஐ உள்ளூர் கணினியில் install செய்து version சரிபார்க்கவும்.',
      ],
      assignment: 'GitHub account உருவாக்கி, உங்கள் profile-ல் bio, புகைப்படம் மற்றும் ஒரு repository link சேர்த்து screenshot எடுத்து submit செய்யவும்.',
      interviewQuestions: [
        'Git மற்றும் GitHub வேறுபாடு என்ன?',
        'GitHub-ன் முக்கிய அம்சங்கள் யாவை?',
        'Version control system ஏன் தேவை?',
      ],
      faqs: [
        { q: 'GitHub இலவசமா?', a: 'ஆம், public repositories முழுமையாக இலவசம். private repositories-உம் குறிப்பிட்ட எண்ணிக்கையில் இலவசம்.' },
        { q: 'Git இல்லாமல் GitHub பயன்படுத்தலாமா?', a: 'GitHub web interface மூலம் சில அம்சங்களை பயன்படுத்தலாம், ஆனால் முழு பயனுக்கு Git install செய்வது நல்லது.' },
      ],
      summary:
        'Git என்பது version control system, GitHub என்பது Git-ஐ அடிப்படையாகக் கொண்ட cloud platform. இவை இணைந்து code சேமிப்பு, மாற்ற tracking, மற்றும் team collaboration-ஐ எளிதாக்குகின்றன.',
      keyPoints: [
        'Git = local version control, GitHub = cloud hosting',
        'Repository = திட்டத்தின் code சேமிப்பு இடம்',
        'Commit = code மாற்றத்தின் சான்று',
        'Push = உள்ளூர் மாற்றங்களை GitHub-க்கு அனுப்புதல்',
        'GitHub 2008-ல் தொடங்கப்பட்டது',
      ],
    },
    {
      number: 2,
      title: 'Repository உருவாக்கம்',
      titleEn: 'Repository Creation',
      introduction:
        'Repository என்பது GitHub-ன் அடிப்படை அலகு. ஒவ்வொரு திட்டத்தின் code, ஆவணங்கள், மற்றும் வரலாறு அனைத்தும் ஒரு repository-ல் சேமிக்கப்படுகின்றன. இந்த பாடத்தில் repository உருவாக்கம், clone, மற்றும் அடிப்படை Git commands பற்றி கற்போம்.',
      objectives: [
        'GitHub-ல் புதிய repository உருவாக்க',
        'git clone மூலம் repository-ஐ உள்ளூர் கணினிக்கு எடுக்க',
        'git add, commit, push commands கற்க',
        'public மற்றும் private repository வேறுபாடு புரிந்துகொள்ள',
      ],
      notes:
        'Repository-ஐ repo என்றும் அழைப்பார்கள். GitHub-ல் repository உருவாக்க "New repository" பொத்தானை கிளிக் செய்ய வேண்டும். Public repository யார் வேண்டுமானாலும் பார்க்கலாம். Private repository என்பது அனுமதி பெற்றவர்களுக்கு மட்டுமே. `git clone <url>` கட்டளை repository-ஐ உள்ளூர் கணினிக்கு பதிவிறக்கும். `git add .` எல்லா மாற்றங்களையும் staging-க்கு சேர்க்கும். `git commit -m "message"` மாற்றங்களை record செய்யும். `git push` மாற்றங்களை GitHub-க்கு அனுப்பும்.',
      explanation: [
        'GitHub-ல் "New repository" கிளிக் செய்து பெயர், description உள்ளிடவும்.',
        'Public அல்லது Private என தேர்வு செய்து, "Add a README" option-ஐ தேர்ந்தெடுக்கவும்.',
        '`git clone https://github.com/user/repo.git` கட்டளையால் உள்ளூர் கணினிக்கு எடுக்கவும்.',
        'கோப்பை மாற்றிய பின் `git add .` உள்ளிடவும்.',
        '`git commit -m "மாற்றம்"` மற்றும் `git push` கட்டளைகளால் மாற்றங்களை GitHub-க்கு அனுப்பவும்.',
      ],
      examples: [
        {
          title: 'புதிய web திட்டம்',
          content: 'ஒரு புதிய website உருவாக்கும் போது, முதலில் ஒரு repository உருவாக்கி அதில் HTML, CSS, JavaScript கோப்புகளை சேர்க்கலாம்.',
        },
        {
          title: 'கல்வி திட்டம்',
          content: 'மாணவர்கள் தங்கள் assignment-ஐ private repository-ல் வைத்து, ஆசிரியருக்கு access கொடுத்து submit செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `git clone https://github.com/user/my-project.git
cd my-project
echo "# My Project" >> README.md
git add .
git commit -m "Initial commit"
git push origin main`,
          output: 'Cloning into my-project...\n[main 1a2b3c4] Initial commit\n 1 file changed, 1 insertion(+)\nTo github.com:user/my-project.git\n * [new branch]      main -> main',
        },
      ],
      practice: [
        'GitHub-ல் ஒரு புதிய public repository உருவாக்கவும்.',
        'அந்த repository-ஐ git clone மூலம் உள்ளூர் கணினிக்கு எடுக்கவும்.',
        'ஒரு கோப்பை மாற்றி, add, commit, push செய்யவும்.',
      ],
      assignment: 'ஒரு புதிய repository உருவாக்கி, README.md கோப்பு சேர்த்து, commit செய்து push செய்யவும். Repository URL submit செய்யவும்.',
      interviewQuestions: [
        'Repository என்றால் என்ன?',
        'public மற்றும் private repository வேறுபாடு என்ன?',
        'git add, commit, push வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'ஒரு repository-ஐ மறுபடியும் பெயர் மாற்றலாமா?', a: 'ஆம், repository Settings-ல் சென்று Repository name-ஐ மாற்றலாம். ஆனால் URL மாறும்.' },
        { q: 'git add . மற்றும் git add filename வேறுபாடு என்ன?', a: '`git add .` எல்லா மாற்றங்களையும் சேர்க்கும், `git add filename` குறிப்பிட்ட கோப்பை மட்டும் சேர்க்கும்.' },
      ],
      summary:
        'Repository என்பது GitHub-ன் அடிப்படை அலகு. git clone மூலம் உள்ளூர் கணினிக்கு எடுத்து, add, commit, push மூலம் மாற்றங்களை GitHub-க்கு அனுப்பலாம்.',
      keyPoints: [
        'Repository = திட்டத்தின் code சேமிப்பு இடம்',
        'Public = அனைவருக்கும் திறந்த, Private = அனுமதி பெற்றவர்களுக்கு மட்டும்',
        '`git clone` = repository-ஐ உள்ளூர் கணினிக்கு எடுத்தல்',
        '`git add .` → `git commit -m` → `git push` = மாற்றங்களை அனுப்பும் பணிப்பாடு',
        'README option-ஐ repository உருவாக்கும் போது சேர்ப்பது நல்லது',
      ],
    },
    {
      number: 3,
      title: 'README',
      titleEn: 'README',
      introduction:
        'README என்பது ஒரு repository-ன் முகப்பு ஆவணம். இது திட்டம் பற்றிய விளக்கம், installation steps, usage instructions போன்றவற்றை கொண்டிருக்கும். ஒரு நல்ல README திட்டத்தின் வெற்றிக்கு முக்கியம். GitHub README கோப்புகள் Markdown format-ல் எழுதப்படுகின்றன.',
      objectives: [
        'README-ன் முக்கியத்துவத்தை புரிந்துகொள்ள',
        'Markdown format-ல் README எழுத',
        'README-ல் badges, links, images சேர்க்க',
        'நல்ல documentation வழக்கத்தை கடைப்பிடிக்க',
      ],
      notes:
        'README.md என்பது repository-ன் root-ல் வைக்கப்படும் கோப்பு. GitHub இந்த கோப்பை தானாகவே repository-ன் முகப்பு பக்கத்தில் காட்டும். Markdown என்பது ஒரு lightweight markup language. `#` என்பது heading, `**text**` என்பது bold, `*text*` என்பது italic, `-` என்பது bullet list, `` `code` `` என்பது inline code. ``` மூன்று backticks கொண்டு code block உருவாக்கலாம். நல்ல README-ல் project title, description, installation, usage, license, contributing பகுதிகள் இருக்க வேண்டும்.',
      explanation: [
        'repository root-ல் `README.md` கோப்பு உருவாக்கவும்.',
        '`# Project Title` என தலைப்பு சேர்க்கவும் — இது h1 heading.',
        'திட்டத்தின் description, features, installation steps சேர்க்கவும்.',
        '`![image](path)` மூலம் images, `[link](url)` மூலம் links சேர்க்கவும்.',
        'commit செய்து push செய்தால் GitHub-ல் README காட்டப்படும்.',
      ],
      examples: [
        {
          title: 'Open source திட்ட README',
          content: 'React, Vue போன்ற திட்டங்களின் README-ல் installation, API docs, examples, badges அனைத்தும் விரிவாக உள்ளன.',
        },
        {
          title: 'தனிப்பட்ட portfolio README',
          content: 'ஒரு developer-ன் profile README-ல் திட்டங்களின் பட்டியல், skills, contact விவரங்கள் இருக்கும்.',
        },
      ],
      codeExamples: [
        {
          language: 'markdown',
          code: `# என் முதல் திட்டம்

இது ஒரு **தமிழ்** கல்வி திட்டம்.

## Features
- எளிய interface
- Tamil support
- Free to use

## Installation

\`\`\`bash
git clone https://github.com/user/project.git
cd project
npm install
\`\`\`

## Usage

பாடங்களை பார்க்க [இங்கே](https://example.com) கிளிக் செய்யவும்.

## License

MIT © 2024`,
          output: '# என் முதல் திட்டம்\nஇது ஒரு தமிழ் கல்வி திட்டம்.\n## Features\n• எளிய interface\n• Tamil support\n• Free to use\n## Installation\nbash code block காட்டப்படுகிறது\n## Usage\nlink காட்டப்படுகிறது\n## License\nMIT © 2024',
        },
      ],
      practice: [
        'உங்கள் repository-ல் README.md கோப்பு உருவாக்கவும்.',
        'Markdown headings, bold, italic, list formatting பயன்படுத்தி பார்க்கவும்.',
        'README-ல் ஒரு link மற்றும் image சேர்க்கவும்.',
      ],
      assignment: 'உங்கள் repository-க்கு ஒரு முழு README.md எழுதவும் — title, description, features, installation, usage, license பகுதிகளுடன். Markdown formatting பயன்படுத்தவும்.',
      interviewQuestions: [
        'README-ன் முக்கியத்துவம் என்ன?',
        'Markdown என்றால் என்ன?',
        'README-ல் எவை எவை இருக்க வேண்டும்?',
      ],
      faqs: [
        { q: 'README.md மற்றும் README.txt வேறுபாடு என்ன?', a: 'README.md Markdown format-ல் இருக்கும், GitHub இதை அழகாக render செய்யும். README.txt plain text.' },
        { q: 'README-ல் image எப்படி சேர்ப்பது?', a: '`![alt text](image-url)` என Markdown format-ல் எழுதவும். image-ஐ repository-லும் சேர்க்கலாம்.' },
      ],
      summary:
        'README என்பது repository-ன் முகப்பு ஆவணம். Markdown format-ல் எழுதப்படுகிறது. நல்ல README திட்டத்தின் description, installation, usage விவரங்களை தெளிவாக தருகிறது.',
      keyPoints: [
        'README.md = repository-ன் முகப்பு ஆவணம்',
        'Markdown = lightweight markup language',
        '`#` = heading, `**text**` = bold, `-` = bullet list',
        '``` ``` = code block, `[text](url)` = link',
        'நல்ல README = project title + description + installation + usage + license',
      ],
    },
    {
      number: 4,
      title: 'Issues',
      titleEn: 'Issues',
      introduction:
        'GitHub Issues என்பது திட்டத்தில் உள்ள bugs, feature requests, மற்றும் tasks-ஐ track செய்ய பயன்படும் tool. இது team collaboration-க்கு முக்கியமான அம்சம். ஒவ்வொரு issue-ம் ஒரு discussion thread போல செயல்படுகிறது.',
      objectives: [
        'GitHub Issues-ன் பயன்பாட்டை புரிந்துகொள்ள',
        'புதிய issue உருவாக்கி labels சேர்க்க',
        'issue assign, comment, close செய்ய',
        'issue templates பற்றி அறிய',
      ],
      notes:
        'Issue என்பது ஒரு திட்டத்தில் செய்ய வேண்டிய வேலை, bug, அல்லது enhancement-ஐ குறிக்கும். GitHub Issues tab-ல் புதிய issue உருவாக்கலாம். ஒவ்வொரு issue-க்கும் title, description, labels, assignees சேர்க்கலாம். Labels: bug, enhancement, documentation, good first issue போன்றவை. Assignees மூலம் ஒரு issue-ஐ குறிப்பிட்ட நபருக்கு ஒதுக்கலாம். Milestones மூலம் issues-ஐ குறிப்பிட்ட version அல்லது sprint-உடன் இணைக்கலாம். Issue close செய்ய commit message-ல் "Fixes #1" என எழுதினால் தானாக close ஆகும்.',
      explanation: [
        'repository-ல் "Issues" tab-ஐ கிளிக் செய்து "New issue" பொத்தானை அழுத்தவும்.',
        'title மற்றும் description உள்ளிடவும் — Markdown format ஆதரவு உண்டு.',
        'labels (bug, enhancement) மற்றும் assignees சேர்க்கவும்.',
        'comments மூலம் discussion நடத்தி, தீர்வு காணவும்.',
        'வேலை முடிந்ததும் "Close issue" கிளிக் செய்யவும்.',
      ],
      examples: [
        {
          title: 'Bug report',
          content: 'ஒரு பயனர் website-ல் login button வேலை செய்யவில்லை என issue உருவாக்கி, bug label சேர்த்து, developer-க்கு assign செய்யலாம்.',
        },
        {
          title: 'Feature request',
          content: 'பயனர் ஒரு புதிய dark mode feature வேண்டும் என enhancement label-உடன் issue உருவாக்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'markdown',
          code: `## Bug: Login button not working

**Describe the bug**
Login button கிளிக் செய்தால் எதுவும் நடைபெறவில்லை.

**Steps to reproduce**
1. Login page-க்கு செல்லவும்
2. credentials உள்ளிடவும்
3. Login button கிளிக் செய்யவும்

**Expected behavior**
Dashboard page-க்கு redirect ஆக வேண்டும்.

**Labels:** bug, high priority
**Assignee:** @developer1`,
          output: '(GitHub issue preview — title, description, labels, assignee காட்டப்படுகிறது)',
        },
      ],
      practice: [
        'உங்கள் repository-ல் ஒரு புதிய issue உருவாக்கவும்.',
        'issue-க்கு label மற்றும் assignee சேர்க்கவும்.',
        'issue-ல் comment சேர்த்து, பின் close செய்யவும்.',
      ],
      assignment: 'உங்கள் repository-ல் ஒரு bug report issue மற்றும் ஒரு feature request issue உருவாக்கவும். இரண்டிற்கும் பொருத்தமான labels சேர்க்கவும்.',
      interviewQuestions: [
        'GitHub Issues-ன் பயன் என்ன?',
        'labels மற்றும் milestones வேறுபாடு என்ன?',
        'commit message-ல் issue-ஐ எப்படி close செய்வது?',
      ],
      faqs: [
        { q: 'close செய்த issue-ஐ மறுபடியும் open செய்யலாமா?', a: 'ஆம், closed issue-ல் "Reopen issue" பொத்தானை கிளிக் செய்து மறுபடியும் open செய்யலாம்.' },
        { q: 'issue-ல் image சேர்க்கலாமா?', a: 'ஆம், issue description அல்லது comment-ல் drag-and-drop மூலம் image சேர்க்கலாம்.' },
      ],
      summary:
        'GitHub Issues திட்டத்தில் bugs, feature requests, tasks-ஐ track செய்ய உதவுகிறது. Labels, assignees, milestones மூலம் issues-ஐ organize செய்யலாம். Commit message-ல் "Fixes #N" எனில் issue தானாக close ஆகும்.',
      keyPoints: [
        'Issue = bug, feature request, அல்லது task tracker',
        'Labels: bug, enhancement, documentation, good first issue',
        'Assignees = issue-ஐ யாருக்கு ஒதுக்குகிறோம்',
        'Milestones = issues-ஐ version/sprint-உடன் இணைத்தல்',
        '"Fixes #N" commit message-ல் issue-ஐ auto-close செய்யும்',
      ],
    },
    {
      number: 5,
      title: 'Pull Requests',
      titleEn: 'Pull Requests',
      introduction:
        'Pull Request (PR) என்பது ஒரு branch-ல் செய்த மாற்றங்களை மற்றொரு branch-ல் (பொதுவாக main) இணைக்க கோரும் செயல். இது code review-க்கு முக்கியம். Team members PR-ஐ review செய்து approve செய்த பின் தான் merge ஆகும்.',
      objectives: [
        'Pull Request-ன் concept புரிந்துகொள்ள',
        'branch உருவாக்கி PR open செய்ய',
        'code review மற்றும் merge process கற்க',
        'conflict resolve செய்ய',
      ],
      notes:
        'Pull Request என்பது ஒரு branch-ன் மாற்றங்களை மற்றொரு branch-ல் merge செய்ய proposal. முதலில் ஒரு புதிய branch உருவாக்கி (`git checkout -b feature`), அதில் மாற்றங்கள் செய்து push செய்ய வேண்டும். பின் GitHub-ல் "Compare & pull request" பொத்தானை கிளிக் செய்ய வேண்டும். PR-ல் title, description, reviewers சேர்க்கலாம். Reviewers code-ஐ பார்த்து comments சேர்க்கலாம். Approve செய்த பின் "Merge pull request" கிளிக் செய்யலாம். Conflict ஏற்பட்டால் அதை resolve செய்த பின் தான் merge ஆகும்.',
      explanation: [
        '`git checkout -b feature-login` என புதிய branch உருவாக்கவும்.',
        'அந்த branch-ல் code மாற்றங்கள் செய்து commit, push செய்யவும்.',
        'GitHub-ல் "Compare & pull request" கிளிக் செய்து PR open செய்யவும்.',
        'Reviewers-ஐ சேர்த்து, அவர்கள் review செய்ய கோரவும்.',
        'Approve கிடைத்ததும் "Merge pull request" கிளிக் செய்யவும்.',
      ],
      examples: [
        {
          title: 'Open source contribution',
          content: 'ஒரு open source திட்டத்தில் bug fix செய்ய, fork செய்து branch உருவாக்கி, fix செய்து PR submit செய்கிறோம். Maintainers review செய்து merge செய்கிறார்கள்.',
        },
        {
          title: 'Team project',
          content: 'ஒரு team-ல் developer A feature branch-ல் வேலை செய்து PR open செய்கிறார். Developer B review செய்து approve செய்கிறார். பின் main-ல் merge ஆகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `git checkout -b feature-dark-mode
# code changes...
git add .
git commit -m "Add dark mode feature"
git push origin feature-dark-mode
# GitHub-ல் Pull Request open செய்யவும்`,
          output: "Switched to a new branch 'feature-dark-mode'\n[feature-dark-mode 5d6e7f8] Add dark mode feature\n 3 files changed, 45 insertions(+)\nTo github.com:user/repo.git\n * [new branch]      feature-dark-mode -> feature-dark-mode",
        },
      ],
      practice: [
        'ஒரு புதிய branch உருவாக்கி மாற்றம் செய்து push செய்யவும்.',
        'அந்த branch-க்கு pull request open செய்யவும்.',
        'PR-ல் description மற்றும் reviewer சேர்க்கவும்.',
      ],
      assignment: 'ஒரு feature branch உருவாக்கி, ஒரு புதிய feature சேர்த்து, pull request open செய்யவும். PR description-ல் மாற்றங்களை விளக்கவும்.',
      interviewQuestions: [
        'Pull Request என்றால் என்ன?',
        'code review ஏன் முக்கியம்?',
        'merge conflict எப்படி resolve செய்வது?',
      ],
      faqs: [
        { q: 'PR-ஐ reject செய்யலாமா?', a: 'ஆம், reviewer changes request செய்யலாம் அல்லது close செய்யலாம். தேவையான மாற்றங்கள் செய்து பின் மறுபடியும் submit செய்யலாம்.' },
        { q: 'ஒரு PR-ல் எத்தனை commits இருக்கலாம்?', a: 'எத்தனை வேண்டுமானாலும் இருக்கலாம். ஆனால் squash merge செய்தால் ஒரே commit ஆக இணைக்கப்படும்.' },
      ],
      summary:
        'Pull Request ஒரு branch-ன் மாற்றங்களை மற்றொன்றில் merge செய்ய proposal. Code review மூலம் code quality பாதுகாக்கப்படுகிறது. Approve செய்த பின் merge செய்யலாம்.',
      keyPoints: [
        'Pull Request = branch மாற்றங்களை merge செய்ய proposal',
        'முதலில் branch உருவாக்கி → changes → push → PR open',
        'Reviewers code review செய்து approve/reject செய்கிறார்கள்',
        'Merge conflict ஏற்பட்டால் resolve செய்த பின் merge',
        'Squash merge = பல commits ஒன்றாக இணைத்தல்',
      ],
    },
    {
      number: 6,
      title: 'Branches & Collaboration',
      titleEn: 'Branches & Collaboration',
      introduction:
        'Branches என்பது Git-ன் மிக சக்தி வாய்ந்த அம்சம். இது பல டெவலப்பர்கள் ஒரே திட்டத்தில் ஒரே நேரத்தில் வேலை செய்ய அனுமதிக்கிறது. ஒவ்வொரு branch-ம் ஒரு தனித்துவமான வேலை line. Collaboration என்பது team-உடன் இணைந்து வேலை செய்யும் கலை.',
      objectives: [
        'branch create, switch, merge செய்ய',
        'Git branching model புரிந்துகொள்ள',
        'team collaboration workflow கற்க',
        'fork, clone, upstream கருத்துகளை அறிய',
      ],
      notes:
        'Branch என்பது main code line-லிருந்து பிரிந்த ஒரு தனி வேலை line. `git branch feature` என branch உருவாக்கலாம். `git checkout feature` அல்லது `git switch feature` என branch-க்கு மாறலாம். `git checkout -b feature` என branch உருவாக்கி அதற்கு மாறலாம். `git merge feature` என branch-ஐ main-ல் இணைக்கலாம். பொதுவான branching strategy: main (production), develop (development), feature branches (புதிய features). Fork என்பது மற்றவர் repository-ஐ உங்கள் account-க்கு copy செய்வது. Upstream என்பது original repository-ஐ குறிக்கும் remote. `git remote add upstream <url>` என upstream சேர்க்கலாம்.',
      explanation: [
        '`git checkout -b feature-new` என புதிய branch உருவாக்கி மாறவும்.',
        'அந்த branch-ல் வேலை செய்து commit, push செய்யவும்.',
        '`git checkout main` என main-க்கு மாறி, `git merge feature-new` என இணைக்கவும்.',
        'Fork செய்த repository-ல் `git remote add upstream <original-url>` என upstream சேர்க்கவும்.',
        '`git fetch upstream` மற்றும் `git rebase upstream/main` மூலம் latest changes எடுக்கவும்.',
      ],
      examples: [
        {
          title: 'Feature branch workflow',
          content: 'ஒவ்வொரு புதிய feature-க்கும் ஒரு branch உருவாக்கி, வேலை முடிந்ததும் PR மூலம் main-ல் merge செய்வது feature branch workflow.',
        },
        {
          title: 'Open source fork',
          content: 'மற்றவர் repository-ஐ fork செய்து, உங்கள் copy-ல் மாற்றம் செய்து, original repository-க்கு PR submit செய்வது open source collaboration.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `git checkout -b feature-search
# work on feature...
git add .
git commit -m "Add search functionality"
git push origin feature-search

# main-ல் merge
git checkout main
git pull origin main
git merge feature-search
git push origin main

# branch delete
git branch -d feature-search`,
          output: "Switched to a new branch 'feature-search'\n[feature-search 9a0b1c2] Add search functionality\n 2 files changed, 30 insertions(+)\nUpdating 1a2b3c4..9a0b1c2\nFast-forward\n search.js | 30 +++++++++++++\nDeleted branch feature-search",
        },
      ],
      practice: [
        'ஒரு புதிய feature branch உருவாக்கி மாற்றம் செய்யவும்.',
        'main-க்கு மாறி feature branch-ஐ merge செய்யவும்.',
        'ஒரு open source repository-ஐ fork செய்து upstream remote சேர்க்கவும்.',
      ],
      assignment: 'ஒரு repository-ல் இரண்டு feature branches உருவாக்கி, இரண்டையும் main-ல் merge செய்யவும். Branches-ஐ delete செய்யவும்.',
      interviewQuestions: [
        'Branch என்றால் என்ன?',
        'fork மற்றும் clone வேறுபாடு என்ன?',
        'feature branch workflow என்றால் என்ன?',
      ],
      faqs: [
        { q: 'merge மற்றும் rebase வேறுபாடு என்ன?', a: 'Merge ஒரு merge commit உருவாக்கும். Rebase commit history-ஐ linear ஆக மாற்றும், ஆனால் history-ஐ rewrite செய்யும்.' },
        { q: 'branch-ஐ delete செய்தால் code இழக்கப்படுமா?', a: 'Merge செய்த பின் branch delete செய்தால் code இழக்காது. அனைத்தும் main-ல் உள்ளது.' },
      ],
      summary:
        'Branches பல டெவலப்பர்கள் ஒரே திட்டத்தில் ஒரே நேரத்தில் வேலை செய்ய அனுமதிக்கின்றன. Fork மற்றும் upstream மூலம் open source collaboration சாத்தியம். Feature branch workflow தரப்படுத்தப்பட்ட collaboration முறை.',
      keyPoints: [
        'Branch = main-லிருந்து பிரிந்த தனி வேலை line',
        '`git checkout -b name` = branch உருவாக்கி மாறுதல்',
        '`git merge branch` = branch-ஐ main-ல் இணைத்தல்',
        'Fork = மற்றவர் repo-ஐ உங்கள் account-க்கு copy',
        'Upstream = original repository remote',
      ],
    },
    {
      number: 7,
      title: 'GitHub Pages',
      titleEn: 'GitHub Pages',
      introduction:
        'GitHub Pages என்பது GitHub-ல் உள்ள repository-லிருந்து நேரடியாக static website publish செய்யும் இலவச சேவை. இது portfolio, documentation, blog போன்றவற்றை host செய்ய ஏற்றது. கூடுதல் server தேவையில்லை.',
      objectives: [
        'GitHub Pages-ன் பயன்பாட்டை புரிந்துகொள்ள',
        'repository-லிருந்து website publish செய்ய',
        'custom domain அமைக்க',
        'Jekyll மூலம் blog உருவாக்க',
      ],
      notes:
        'GitHub Pages என்பது static website-ஐ host செய்யும் இலவச சேவை. URL format: `https://username.github.io/repository-name/`. User site உருவாக்க `username.github.io` என repository பெயரிட வேண்டும். Project site உருவாக்க Settings → Pages-ல் source branch தேர்ந்தெடுக்க வேண்டும். GitHub Pages Jekyll என்ற static site generator-ஐ ஆதரிக்கிறது. Custom domain அமைக்க Settings → Pages → Custom domain-ல் சேர்க்கலாம். HTML, CSS, JavaScript files மட்டுமே support — server-side code (PHP, Python) ஆகாது.',
      explanation: [
        'repository Settings → Pages பகுதிக்கு செல்லவும்.',
        'Source-ல் branch (பொதுவாக main) மற்றும் /root folder தேர்ந்தெடுக்கவும்.',
        'Save செய்த பின் சில நிமிடங்களில் site live ஆகும்.',
        'URL: `https://username.github.io/repository-name/` என கிடைக்கும்.',
        'Custom domain தேவையெனில் Custom domain பகுதியில் சேர்க்கவும்.',
      ],
      examples: [
        {
          title: 'Personal portfolio',
          content: 'ஒரு developer தன் portfolio website-ஐ GitHub Pages-ல் host செய்கிறார். `username.github.io` repository-ல் HTML, CSS files வைத்தால் போதும்.',
        },
        {
          title: 'Project documentation',
          content: 'ஒரு open source திட்டத்தின் documentation site-ஐ GitHub Pages-ல் host செய்கிறார்கள். docs/ folder-ல் Markdown files வைத்து Jekyll மூலம் generate செய்கிறார்கள்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# username.github.io repository உருவாக்குதல்
git clone https://github.com/user/user.github.io.git
cd user.github.io
echo "<h1>வணக்கம்! என் portfolio</h1>" > index.html
git add .
git commit -m "Add index page"
git push origin main
# சில நிமிடங்களில் https://user.github.io/ live ஆகும்`,
          output: '[main 3e4f5a6] Add index page\n 1 file changed, 1 insertion(+)\nTo github.com:user/user.github.io.git\n (site published to https://user.github.io/)',
        },
      ],
      practice: [
        'ஒரு எளிய HTML page உருவாக்கி GitHub Pages-ல் publish செய்யவும்.',
        'உங்கள் portfolio site-ஐ `username.github.io` repository-ல் host செய்யவும்.',
      ],
      assignment: 'ஒரு முழு portfolio website (HTML + CSS) உருவாக்கி GitHub Pages-ல் publish செய்யவும். Live URL submit செய்யவும்.',
      interviewQuestions: [
        'GitHub Pages என்றால் என்ன?',
        'user site மற்றும் project site வேறுபாடு என்ன?',
        'GitHub Pages-ல் server-side code run ஆகுமா?',
      ],
      faqs: [
        { q: 'GitHub Pages-ல் React app deploy செய்யலாமா?', a: 'ஆம், build செய்த static files-ஐ deploy செய்யலாம். `gh-pages` npm package பயன்படுத்தலாம்.' },
        { q: 'GitHub Pages இலவசமா?', a: 'ஆம், public repositories-க்கு முழுமையாக இலவசம். Private repo-க்கு Pro account தேவை.' },
      ],
      summary:
        'GitHub Pages static website-ஐ இலவசமாக host செய்யும் சேவை. Settings → Pages-ல் source branch தேர்ந்தெடுத்தால் போதும். Jekyll support, custom domain ஆகியவை கிடைக்கின்றன.',
      keyPoints: [
        'GitHub Pages = இலவச static website hosting',
        'URL: `https://username.github.io/repository-name/`',
        'User site: `username.github.io` repository',
        'Settings → Pages → Source branch தேர்ந்தெடுக்கவும்',
        'Jekyll static site generator ஆதரவு உண்டு',
      ],
    },
    {
      number: 8,
      title: 'Actions (CI/CD)',
      titleEn: 'Actions (CI/CD)',
      introduction:
        'GitHub Actions என்பது GitHub-ல் built-in CI/CD (Continuous Integration / Continuous Deployment) tool. இது code push செய்தவுடன் தானாக tests run செய்து, build செய்து, deploy செய்ய உதவுகிறது. YAML workflow files மூலம் automation define செய்யப்படுகிறது.',
      objectives: [
        'CI/CD concept புரிந்துகொள்ள',
        'GitHub Actions workflow உருவாக்க',
        'YAML syntax கற்க',
        'automated testing மற்றும் deployment அமைக்க',
      ],
      notes:
        'CI (Continuous Integration) என்பது code changes-ஐ தானாக test செய்து integrate செய்வது. CD (Continuous Deployment) என்பது test pass ஆனதும் தானாக deploy செய்வது. GitHub Actions `.github/workflows/` folder-ல் YAML files மூலம் define செய்யப்படுகிறது. Workflow-ல் jobs, steps, runners இருக்கும். Triggers: push, pull_request, schedule, workflow_dispatch. Runners: ubuntu-latest, windows-latest, macos-latest. Marketplace-ல் ஆயிரக்கணக்கான pre-built actions உள்ளன. `actions/checkout` என்பது code-ஐ runner-க்கு எடுக்கும் மிக அடிப்படை action.',
      explanation: [
        'repository-ல் `.github/workflows/` folder உருவாக்கவும்.',
        'அதில் `ci.yml` என YAML workflow file உருவாக்கவும்.',
        'trigger (push, pull_request), jobs, steps define செய்யவும்.',
        'runner (ubuntu-latest) மற்றும் actions (checkout, setup-node) சேர்க்கவும்.',
        'commit, push செய்தால் Actions tab-ல் workflow run காணலாம்.',
      ],
      examples: [
        {
          title: 'Automated testing',
          content: 'ஒவ்வொரு pull request-லும் தானாக unit tests run ஆகி, அனைத்தும் pass ஆனால் தான் merge அனுமதிக்கப்படுகிறது.',
        },
        {
          title: 'Auto deployment',
          content: 'main branch-க்கு push செய்தவுடன், code build செய்து தானாக production-க்கு deploy ஆகிறது. GitHub Pages, Vercel, Netlify போன்ற இடங்களுக்கு.',
        },
      ],
      codeExamples: [
        {
          language: 'markdown',
          code: `# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install dependencies
        run: npm install
      - name: Run tests
        run: npm test`,
          output: '(GitHub Actions tab-ல் workflow run காட்டப்படுகிறது — checkout, setup-node, install, test steps ஒவ்வொன்றாக run ஆகின்றன)',
        },
      ],
      practice: [
        'ஒரு எளிய CI workflow உருவாக்கி push trigger அமைக்கவும்.',
        'Actions tab-ல் workflow run கவனிக்கவும்.',
      ],
      assignment: 'உங்கள் repository-க்கு ஒரு GitHub Actions CI workflow உருவாக்கவும் — push மற்றும் pull_request triggers உடன், code checkout, dependencies install, மற்றும் test run steps சேர்க்கவும்.',
      interviewQuestions: [
        'CI/CD என்றால் என்ன?',
        'GitHub Actions workflow எப்படி define செய்வது?',
        'runner என்றால் என்ன?',
      ],
      faqs: [
        { q: 'GitHub Actions இலவசமா?', a: 'Public repositories-க்கு முழுமையாக இலவசம். Private repositories-க்கு மாதத்திற்கு 2000 free minutes (Free plan).' },
        { q: 'GitHub Actions-ல் எந்த languages support?', a: 'Node.js, Python, Java, Go, Ruby, .NET — அனைத்தும் support. setup actions marketplace-ல் உள்ளன.' },
      ],
      summary:
        'GitHub Actions built-in CI/CD tool. YAML workflow files `.github/workflows/` folder-ல் define செய்யப்படுகின்றன. Triggers, jobs, steps, runners மூலம் automation அமைக்கலாம்.',
      keyPoints: [
        'CI = Continuous Integration, CD = Continuous Deployment',
        'Workflow files: `.github/workflows/*.yml`',
        'Triggers: push, pull_request, schedule',
        'Runners: ubuntu-latest, windows-latest, macos-latest',
        '`actions/checkout` = code-ஐ runner-க்கு எடுக்கும் அடிப்படை action',
      ],
    },
    {
      number: 9,
      title: 'GitHub Projects',
      titleEn: 'GitHub Projects',
      introduction:
        'GitHub Projects என்பது திட்ட மேலாண்மை (project management) tool. இது issues, pull requests, notes-ஐ ஒரே இடத்தில் organize செய்ய உதவுகிறது. Kanban board, table, roadmap views கிடைக்கின்றன. இது Trello, Jira போன்ற tools-க்கு மாற்றாக பயன்படுத்தலாம்.',
      objectives: [
        'GitHub Projects board உருவாக்க',
        'issues மற்றும் PRs-ஐ board-ல் organize செய்ய',
        'table, board, roadmap views பயன்படுத்த',
        'automation rules அமைக்க',
      ],
      notes:
        'GitHub Projects என்பது ஒரு project management tool. Board view: columns (Todo, In Progress, Done) கொண்ட Kanban board. Table view: spreadsheet போன்ற view. Roadmap view: timeline-ல் திட்டங்களை காட்டும். Items: issues, pull requests, draft issues (notes). Custom fields: status, priority, assignee, date போன்றவை. Insights: burndown charts, velocity charts. Automation: item added எனில் status Todo என தானாக அமைக்கலாம். Project repository-level அல்லது organization-level ஆக இருக்கலாம்.',
      explanation: [
        'repository அல்லது organization-ல் "Projects" → "New project" கிளிக் செய்யவும்.',
        'Board, Table, அல்லது Roadmap view தேர்ந்தெடுக்கவும்.',
        'issues, PRs, draft issues சேர்த்து columns-ல் arrange செய்யவும்.',
        'custom fields (priority, status, date) சேர்க்கவும்.',
        'automation rules அமைத்து தானாக status update செய்யவும்.',
      ],
      examples: [
        {
          title: 'Sprint planning',
          content: 'ஒரு team இரண்டு வார sprint-க்கு issues-ஐ Todo, In Progress, Review, Done columns-ல் arrange செய்து track செய்கிறது.',
        },
        {
          title: 'Feature roadmap',
          content: 'ஒரு product team அடுத்த ஆறு மாத திட்டங்களை roadmap view-ல் timeline-ல் காட்டுகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'markdown',
          code: `# GitHub Project Board Structure

## Columns (Board View)
| Todo        | In Progress  | Review      | Done        |
|-------------|--------------|-------------|-------------|
| #5 Dark mode| #3 Search    | #1 Login UI | #2 Bug fix  |
| #6 API docs |              |             | #4 Tests    |

## Custom Fields
- Status: Todo | In Progress | Review | Done
- Priority: Low | Medium | High | Critical
- Assignee: @user
- Due Date: 2024-12-31

## Automation Rules
- Item added → Status = "Todo"
- PR opened → Status = "Review"
- Issue closed → Status = "Done"`,
          output: '(GitHub Projects board — 4 columns, issues ஒவ்வொன்றில் arrange செய்யப்பட்டுள்ளன. Custom fields மற்றும் automation rules காட்டப்படுகின்றன)',
        },
      ],
      practice: [
        'ஒரு புதிய GitHub Project board உருவாக்கவும்.',
        'issues-ஐ board-ல் சேர்த்து columns-ல் arrange செய்யவும்.',
        'ஒரு custom field (priority) சேர்க்கவும்.',
      ],
      assignment: 'உங்கள் repository-க்கு ஒரு GitHub Project board உருவாக்கவும் — Todo, In Progress, Review, Done columns உடன். குறைந்தது 5 issues சேர்த்து organize செய்யவும். ஒரு automation rule அமைக்கவும்.',
      interviewQuestions: [
        'GitHub Projects என்றால் என்ன?',
        'Kanban board எப்படி வேலை செய்கிறது?',
        'GitHub Projects-ல் automation rules பயன் என்ன?',
      ],
      faqs: [
        { q: 'GitHub Projects Trello போன்றதா?', a: 'ஆம், board view Kanban style. ஆனால் GitHub issues, PRs-உடன் deep integration உள்ளது.' },
        { q: 'ஒரு project-ல் பல repositories-ஐ இணைக்கலாமா?', a: 'ஆம், organization-level project-ல் பல repositories-ல் இருந்து issues, PRs-ஐ சேர்க்கலாம்.' },
      ],
      summary:
        'GitHub Projects project management tool. Board, table, roadmap views கிடைக்கின்றன. Issues, PRs, notes-ஐ organize செய்யலாம். Custom fields மற்றும் automation rules மூலம் workflow தானியக்கம் செய்யலாம்.',
      keyPoints: [
        'GitHub Projects = project management tool',
        'Views: Board (Kanban), Table, Roadmap',
        'Items: issues, PRs, draft issues (notes)',
        'Custom fields: status, priority, assignee, date',
        'Automation: item added → status auto-update',
      ],
    },
    {
      number: 10,
      title: 'GitHub மேம்பட்ட அம்சங்கள்',
      titleEn: 'GitHub Advanced Features',
      introduction:
        'GitHub-ல் பல மேம்பட்ட அம்சங்கள் உள்ளன: GitHub Gists, GitHub CLI, security features, GitHub Discussions, webhooks, API. இவை developer productivity-ஐ அதிகரிக்கவும், security-ஐ மேம்படுத்தவும் உதவுகின்றன. இந்த பாடத்தில் முக்கியமான advanced features பற்றி கற்போம்.',
      objectives: [
        'GitHub Gists மற்றும் CLI பயன்படுத்த',
        'security features (Dependabot, Secret Scanning) அறிய',
        'GitHub Discussions மற்றும் API பற்றி கற்க',
        'webhooks மற்றும் integrations புரிந்துகொள்ள',
      ],
      notes:
        'GitHub Gists என்பது சிறிய code snippets share செய்யும் tool. Public மற்றும் secret gists உள்ளன. GitHub CLI (`gh`) என்பது command line மூலம் GitHub-ஐ control செய்யும் tool. `gh repo create`, `gh pr create`, `gh issue list` போன்ற commands. Dependabot என்பது dependencies-ல் உள்ள vulnerabilities-ஐ தானாக கண்டறியும் tool. Secret Scanning என்பது code-ல் accidentally committed secrets (API keys, passwords)-ஐ கண்டறியும் feature. GitHub Discussions என்பது community Q&A forum. GitHub REST/GraphQL API மூலம் programmatically GitHub-ஐ access செய்யலாம். Webhooks என்பது GitHub events-ஐ external services-க்கு notify செய்யும் mechanism.',
      explanation: [
        'GitHub Gists: gist.github.com-ல் சென்று code snippet share செய்யலாம்.',
        'GitHub CLI: `gh` install செய்து, `gh auth login` மூலம் authenticate செய்யவும்.',
        'Security: Settings → Security-ல் Dependabot, Secret Scanning enable செய்யவும்.',
        'Discussions: repository Settings-ல் Discussions enable செய்து community Q&A நடத்தவும்.',
        'API: Personal Access Token உருவாக்கி REST API endpoints-ஐ call செய்யவும்.',
      ],
      examples: [
        {
          title: 'Code snippet sharing',
          content: 'ஒரு developer useful utility function-ஐ gist ஆக share செய்கிறார். மற்றவர்கள் அதை copy செய்து பயன்படுத்தலாம்.',
        },
        {
          title: 'Dependabot alert',
          content: 'ஒரு project-ல் பழைய npm package-ல் vulnerability இருப்பதை Dependabot தானாக கண்டறிந்து PR உருவாக்குகிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# GitHub CLI commands
gh auth login
gh repo create my-project --public
gh pr create --title "Add feature" --body "Description"
gh issue list
gh pr list

# GitHub API (REST)
curl -H "Authorization: token YOUR_TOKEN" \\
  https://api.github.com/repos/user/repo/issues`,
          output: '✓ Authentication complete.\n✓ Created repository user/my-project\n✓ Created pull request #5\nShowing 3 of 10 issues\nShowing 2 of 5 pull requests\n[{ "id": 1, "title": "Bug fix", ... }]',
        },
      ],
      practice: [
        'ஒரு public gist உருவாக்கி code snippet share செய்யவும்.',
        'GitHub CLI install செய்து `gh auth login` செய்யவும்.',
        'repository-ல் Dependabot alerts enable செய்யவும்.',
      ],
      assignment: 'GitHub CLI install செய்து, `gh repo create` மூலம் repository உருவாக்கி, `gh pr create` மூலம் PR open செய்யவும். உங்கள் repository-ல் Discussions enable செய்யவும்.',
      interviewQuestions: [
        'GitHub Gists என்றால் என்ன?',
        'Dependabot-ன் பயன் என்ன?',
        'GitHub API எப்படி access செய்வது?',
      ],
      faqs: [
        { q: 'GitHub CLI மற்றும் Git ஒன்றா?', a: 'இல்லை. Git version control tool. GitHub CLI (`gh`) GitHub platform-ஐ command line மூலம் control செய்யும் tool — PR, issues, repos manage செய்ய.' },
        { q: 'Secret gist மற்றும் private gist வேறுபாடு?', a: 'GitHub-ல் public மற்றும் secret gists உள்ளன. Secret gist URL தெரிந்தால் யார் வேண்டுமானாலும் பார்க்கலாம், ஆனால் search-ல் வராது.' },
      ],
      summary:
        'GitHub-ல் Gists, CLI, Dependabot, Secret Scanning, Discussions, API, webhooks போன்ற மேம்பட்ட அம்சங்கள் உள்ளன. இவை developer productivity, security, மற்றும் community engagement-ஐ மேம்படுத்துகின்றன.',
      keyPoints: [
        'Gists = சிறிய code snippets share செய்யும் tool',
        'GitHub CLI (`gh`) = command line மூலம் GitHub control',
        'Dependabot = dependency vulnerabilities தானாக கண்டறிதல்',
        'Secret Scanning = code-ல் secrets கண்டறிதல்',
        'GitHub REST/GraphQL API = programmatic access',
      ],
    },
  ],
};
