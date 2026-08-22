import type { CourseSeed } from '@/data/lessonTypes';

export const gitSeed: CourseSeed = {
  courseId: 'git',
  lessons: [
    {
      number: 1,
      title: 'Git அறிமுகம்',
      titleEn: 'Introduction to Git',
      introduction:
        'Git என்பது ஒரு distributed version control system (VCS) ஆகும். இது மென்பொருள் திட்டங்களின் source code-ல் ஏற்படும் மாற்றங்களை tracking செய்யவும், ஒரே நேரத்தில் பல டெவலப்பர்கள் ஒன்றாக வேலை செய்யவும் உதவுகிறது. Linus Torvalds ஆல் 2005-ல் உருவாக்கப்பட்ட இந்த tool, இன்று உலகளவில் மிகவும் பிரபலமாக பயன்படுத்தப்படுகிறது.',
      objectives: [
        'Version control system என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Git-ன் வரலாறு மற்றும் பயன்களை அறிந்துகொள்ள',
        'Git-ஐ install செய்து அடிப்படை configuration செய்ய',
        'Local repository மற்றும் staging area concepts கற்க',
      ],
      notes:
        'Version control system என்பது கோப்புகளின் மாற்றங்களை காலப்போக்கில் track செய்யும் கணினி ஆகும். Git ஒரு distributed version control system — ஒவ்வொரு developer-ம் project-ன் முழு history-யும் தன் கணினியில் (local) வைத்திருப்பார், எனவே offline-லும் வேலை செய்ய முடியும். Git-ல் மூன்று முக்கிய நிலைகள் உள்ளன: working directory (நீங்கள் edit செய்யும் கோப்புகள்), staging area (commit செய்ய தயாரான மாற்றங்கள்), மற்றும் repository (commit செய்யப்பட்ட history). Git-ஐ install செய்த பிறகு, உங்கள் பெயர் மற்றும் மின்னஞ்சலை configure செய்வது கட்டாயம் — ஒவ்வொரு commit-லும் இந்த தகவல் சேர்க்கப்படும். இது யார் எந்த மாற்றத்தை செய்தார் என அடையாளம் காண உதவுகிறது. Git-ன் snapshot-based approach ஒவ்வொரு commit-ஐயும் ஒரு முழு snapshot ஆக store செய்கிறது, delta-based approach-க்கு பதிலாக.',
      explanation: [
        'முதலில் Git-ஐ உங்கள் கணினியில் install செய்யவும் — git-scm.com website-லிருந்து download செய்யலாம்.',
        'Terminal-ஐ திறந்து `git --version` என தட்டி install ஆகியுள்ளதா சரிபார்க்கவும்.',
        '`git config --global user.name "உங்கள் பெயர்"` என உங்கள் பெயரை configure செய்யவும்.',
        '`git config --global user.email "email@example.com"` என மின்னஞ்சலை configure செய்யவும்.',
        '`git config --list` என உள்ளமைக்கப்பட்ட அனைத்து configuration-ஐ பார்க்கவும்.',
      ],
      examples: [
        {
          title: 'குழு வேலை',
          content: 'ஐந்து டெவலப்பர்கள் ஒரே project-ல் வேலை செய்கிறார்கள். Git ஒவ்வொருவரின் மாற்றத்தையும் track செய்து, பின்னர் அனைத்தையும் ஒன்றிணைக்கிறது.',
        },
        {
          title: 'பழைய version',
          content: 'ஒரு website-ல் bug ஏற்பட்டால், Git மூலம் பழைய stable version-க்கு எளிதில் திரும்ப முடியும் — இதுதான் version control-ன் சக்தி.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# Git install சரிபார்க்க
git --version

# பெயர் மற்றும் மின்னஞ்சல் configure
git config --global user.name "Arjun Kumar"
git config --global user.email "arjun@example.com"

# configuration பார்க்க
git config --list`,
          output: `git version 2.43.0
user.name=Arjun Kumar
user.email=arjun@example.com
core.repositoryformatversion=0`,
        },
      ],
      practice: [
        'Git-ஐ உங்கள் கணினியில் install செய்து version சரிபார்க்கவும்.',
        'உங்கள் பெயர் மற்றும் மின்னஞ்சலை global configuration-ல் சேர்க்கவும்.',
        '`git config --list` கொண்டு அனைத்து configuration-ஐ பார்க்கவும்.',
      ],
      assignment: 'Git-ஐ install செய்து, உங்கள் பெயர் மற்றும் மின்னஞ்சலை configure செய்யுங்கள். பின் `git --version` மற்றும் `git config --list` கட்டளைகளின் output-ஐ screenshot எடுத்து submit செய்யுங்கள்.',
      interviewQuestions: [
        'Git என்றால் என்ன? அதன் பயன் என்ன?',
        'Centralized மற்றும் Distributed version control system வேறுபாடு என்ன?',
        'Git-ன் மூன்று முக்கிய நிலைகள் யாவை?',
      ],
      faqs: [
        { q: 'Git மற்றும் GitHub ஒன்றா?', a: 'இல்லை. Git ஒரு version control tool ஆகும். GitHub என்பது Git repositories-ஐ host செய்யும் ஒரு cloud platform. Git-ஐ GitHub இல்லாமலும் பயன்படுத்தலாம்.' },
        { q: 'Git கற்க நிரலாளர் அனுபவம் தேவையா?', a: 'இல்லை. Git-ன் அடிப்படைகளை எவரும் கற்கலாம். ஆனால் command line அறிவு இருந்தால் எளிதாக இருக்கும்.' },
      ],
      summary:
        'Git என்பது ஒரு distributed version control system ஆகும். இது source code மாற்றங்களை track செய்து, குழுவாக ஒன்றாக வேலை செய்ய உதவுகிறது. Working directory, staging area, மற்றும் repository என மூன்று நிலைகள் உள்ளன.',
      keyPoints: [
        'Git = Distributed Version Control System',
        'Linus Torvalds ஆல் 2005-ல் உருவாக்கப்பட்டது',
        'மூன்று நிலைகள்: Working directory, Staging area, Repository',
        'Snapshot-based approach பயன்படுத்துகிறது',
        'Offline-லும் வேலை செய்ய முடியும்',
      ],
    },
    {
      number: 2,
      title: 'Repository',
      titleEn: 'Repository',
      introduction:
        'Repository (சுருக்கமாக "repo") என்பது Git-ல் ஒரு project-ன் அனைத்து கோப்புகளையும் மாற்றங்களின் முழு history-யையும் சேமிக்கும் இடம் ஆகும். புதிய repository-ஐ `git init` கொண்டு உருவாக்கலாம் அல்லது `git clone` கொண்டு இருக்கும் repository-ஐ பதிவிறக்கலாம்.',
      objectives: [
        'Repository என்பது என்ன என்பதை புரிந்துகொள்ள',
        'git init கொண்டு புதிய repository உருவாக்க',
        'git clone கொண்டு existing repository-ஐ download செய்ய',
        '.git directory-ன் பங்கை அறிந்துகொள்ள',
      ],
      notes:
        'Repository என்பது Git-ன் மையம் ஆகும். ஒவ்வொரு Git repository-ன் வேரிலும் `.git` என்ற hidden directory உள்ளது — இதுதான் அந்த project-ன் முழு history, branches, மற்றும் configuration-ஐ store செய்கிறது. `git init` கட்டளை ஒரு காலி folder-ஐ Git repository ஆக மாற்றுகிறது — இது `.git` directory-ஐ உருவாக்குகிறது. `git clone <url>` கட்டளை ஒரு remote repository-ஐ உங்கள் local machine-க்கு download செய்கிறது, முழு history உடன். Local repository உங்கள் கணினியில் இருக்கும், remote repository ஒரு server-ல் (உதாரணம்: GitHub) இருக்கும். Bare repository-ல் working directory இருக்காது — இது பொதுவாக server-ல் பயன்படுத்தப்படுகிறது.',
      explanation: [
        'ஒரு புதிய folder உருவாக்கி அதில் நுழையவும் — `mkdir my-project && cd my-project`.',
        '`git init` என தட்டி அந்த folder-ஐ Git repository ஆக மாற்றவும்.',
        '`git status` என தட்டி repository-ன் நிலையை பார்க்கவும்.',
        'இருக்கும் repository-ஐ download செய்ய `git clone https://github.com/user/repo.git` பயன்படுத்தவும்.',
        '`.git` directory-ஐ பார்க்க `ls -a` பயன்படுத்தவும் — இது Git-ன் இதயம்.',
      ],
      examples: [
        {
          title: 'புதிய project',
          content: 'ஒரு புதிய website project தொடங்கும்போது, அந்த folder-ல் `git init` செய்வது முதல் படி — இது அந்த project-ஐ version-controlled ஆக்குகிறது.',
        },
        {
          title: 'Open source contribution',
          content: 'ஒரு open source project-ல் contribute செய்ய, முதலில் `git clone` கொண்டு அந்த repository-ஐ உங்கள் கணினியில் download செய்ய வேண்டும்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# புதிய repository உருவாக்க
mkdir my-website
cd my-website
git init

# நிலை பார்க்க
git status

# இருக்கும் repository clone
git clone https://github.com/user/project.git

# hidden .git directory பார்க்க
ls -a`,
          output: `Initialized empty Git repository in /home/user/my-website/.git/
On branch main
No commits yet
nothing to commit
Cloning into 'project'...
remote: Enumerating objects: 15, done.
.  ..  .git  README.md`,
        },
      ],
      practice: [
        'ஒரு புதிய folder உருவாக்கி `git init` செய்யவும்.',
        '`git status` கொண்டு repository நிலையை பார்க்கவும்.',
        'GitHub-ல் உள்ள ஒரு public repository-ஐ `git clone` செய்யவும்.',
      ],
      assignment: 'ஒரு புதிய folder உருவாக்கி `git init` செய்யுங்கள். அதில் ஒரு `README.md` கோப்பு உருவாக்கி, `git status` output-ஐ பதிவு செய்யுங்கள்.',
      interviewQuestions: [
        'Repository என்றால் என்ன? Local மற்றும் Remote repository வேறுபாடு என்ன?',
        '`.git` directory-ல் என்ன இருக்கும்?',
        'git init மற்றும் git clone வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'ஒரு folder-ஐ repository ஆக மாற்றிய பின் திரும்ப மாற்ற முடியுமா?', a: 'ஆம். `.git` directory-ஐ நீக்கினால் அது சாதாரண folder ஆக மாறும். ஆனால் முழு history இழக்கப்படும்.' },
        { q: 'Bare repository என்றால் என்ன?', a: 'Bare repository-ல் working directory இருக்காது — வெறும் `.git` contents மட்டுமே இருக்கும். இது பொதுவாக server-ல் push/pull-க்கு பயன்படுகிறது.' },
      ],
      summary:
        'Repository என்பது Git-ல் ஒரு project-ன் கோப்புகள் மற்றும் history-யை store செய்யும் இடம். `git init` புதிய repository உருவாக்க, `git clone` இருக்கும் repository-ஐ download செய்ய உதவுகிறது.',
      keyPoints: [
        'Repository = project-ன் files + முழு history',
        '`.git` directory = repository-ன் இதயம்',
        '`git init` = புதிய repository உருவாக்கும் கட்டளை',
        '`git clone` = remote repository-ஐ download செய்யும் கட்டளை',
        'Bare repository-ல் working directory இருக்காது',
      ],
    },
    {
      number: 3,
      title: 'Add & Commit',
      titleEn: 'Add & Commit',
      introduction:
        'Git-ல் மாற்றங்களை repository-ல் சேமிக்க இரண்டு படிகள் உள்ளன: முதலில் மாற்றங்களை staging area-க்கு `git add` மூலம் சேர்க்க வேண்டும், பின் `git commit` மூலம் அவற்றை repository-ல் நிரந்தரமாக சேமிக்க வேண்டும். ஒவ்வொரு commit-ம் ஒரு snapshot ஆகும்.',
      objectives: [
        'git add கொண்டு files-ஐ staging area-க்கு சேர்க்க',
        'git commit கொண்டு மாற்றங்களை repository-ல் சேமிக்க',
        'சரியான commit message எழுத',
        'git log கொண்டு commit history பார்க்க',
      ],
      notes:
        'Git-ல் working directory-ல் செய்யும் மாற்றங்கள் தானாகவே repository-ல் சேமிக்கப்பட மாட்டாது. முதலில் `git add <file>` கொண்டு அந்த மாற்றங்களை staging area-க்கு நகர்த்த வேண்டும். பின் `git commit -m "message"` கொண்டு அவற்றை repository-ல் நிரந்தரமாக சேமிக்க வேண்டும். `git add .` என்றால் அனைத்து மாற்றங்களையும் staging-க்கு சேர்க்கும். ஒவ்வொரு commit-க்கும் ஒரு தெளிவான message எழுதுவது நல்ல practice — என்ன மாற்றம் செய்யப்பட்டது என்பதை அந்த message கூற வேண்டும். `git log` கட்டளை commit history-யை பார்க்க உதவுகிறது — ஒவ்வொரு commit-ன் hash, author, date, மற்றும் message-ஐ காட்டும். Commit message-ஐ present tense-ல் எழுதுவது convention (உதாரணம்: "Add login page").',
      explanation: [
        'ஒரு கோப்பை உருவாக்கி அல்லது edit செய்யவும் — உதாரணம்: `echo "Hello" > index.html`.',
        '`git add index.html` என அந்த கோப்பை staging area-க்கு சேர்க்கவும்.',
        '`git commit -m "Add index.html file"` என commit செய்யவும்.',
        '`git log --oneline` என commit history-யை சுருக்கமாக பார்க்கவும்.',
        'அனைத்து மாற்றங்களையும் சேர்க்க `git add .` பயன்படுத்தலாம்.',
      ],
      examples: [
        {
          title: 'Website update',
          content: 'Website-ல் புதிய page சேர்த்த பின், அந்த கோப்பை `git add` செய்து, "Add about page" என commit செய்வது தெளிவான practice.',
        },
        {
          title: 'Bug fix',
          content: 'ஒரு bug-ஐ fix செய்த பின், "Fix login validation error" என commit செய்வது என்ன மாற்றம் நிகழ்ந்தது என தெளிவாக காட்டும்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# கோப்பு உருவாக்கு
echo "# My Project" > README.md

# Staging area-க்கு சேர்க்க
git add README.md

# அனைத்தையும் சேர்க்க
git add .

# Commit செய்
git commit -m "Add README file"

# History பார்க்க
git log --oneline`,
          output: `[main (root-commit) a1b2c3d] Add README file
 1 file changed, 1 insertion(+)
 create mode 100644 README.md
a1b2c3d (HEAD -> main) Add README file`,
        },
      ],
      practice: [
        'ஒரு கோப்பை உருவாக்கி `git add` செய்து commit செய்யவும்.',
        'மூன்று கோப்புகள் உருவாக்கி `git add .` பயன்படுத்தி ஒரே commit-ல் சேர்க்கவும்.',
        '`git log --oneline` கொண்டு history பார்க்கவும்.',
      ],
      assignment: 'ஒரு repository-ல் மூன்று கோப்புகள் உருவாக்கி, ஒவ்வொன்றையும் தனிதனியாக commit செய்யுங்கள். ஒவ்வொரு commit message-ம் தெளிவாக இருக்க வேண்டும். `git log` output-ஐ submit செய்யுங்கள்.',
      interviewQuestions: [
        'git add மற்றும் git commit வேறுபாடு என்ன?',
        'Staging area ஏன் தேவை?',
        'நல்ல commit message எப்படி இருக்க வேண்டும்?',
      ],
      faqs: [
        { q: 'git add . மற்றும் git add -A வேறுபாடு என்ன?', a: 'பழைய Git versions-ல் வேறுபாடு இருந்தது. தற்போது இரண்டும் ஒரே பயனைத் தருகின்றன — அனைத்து மாற்றங்களையும் staging-க்கு சேர்க்கின்றன.' },
        { q: 'ஒரு commit-ன் message-ஐ மாற்ற முடியுமா?', a: 'ஆம். கடைசி commit-ன் message-ஐ மாற்ற `git commit --amend -m "new message"` பயன்படுத்தலாம். ஆனால் push செய்த commit-ஐ amend செய்ய வேண்டாம்.' },
      ],
      summary:
        'Git-ல் மாற்றங்களை சேமிக்க `git add` மூலம் staging area-க்கு சேர்த்து, `git commit` மூலம் repository-ல் நிரந்தரமாக சேமிக்க வேண்டும். ஒவ்வொரு commit-க்கும் தெளிவான message எழுத வேண்டும்.',
      keyPoints: [
        '`git add` = working directory → staging area',
        '`git commit` = staging area → repository',
        'ஒவ்வொரு commit-ம் ஒரு unique hash பெறும்',
        'Commit message தெளிவாக இருக்க வேண்டும்',
        '`git log` = commit history பார்க்கும் கட்டளை',
      ],
    },
    {
      number: 4,
      title: 'Branches',
      titleEn: 'Branches',
      introduction:
        'Branch என்பது Git-ல் ஒரு independent line of development ஆகும். Branches பயன்படுத்தி, main code-ஐ பாதிக்காமல் புதிய features அல்லது bug fixes-ஐ தனித்தனியாக develop செய்ய முடியும். இது குழு வேலைக்கு மிகவும் அவசியம்.',
      objectives: [
        'Branch என்பது என்ன என்பதை புரிந்துகொள்ள',
        'git branch மற்றும் git checkout பயன்படுத்த',
        'புதிய branch உருவாக்கி branch-களுக்கு மாற',
        'git switch கட்டளை கற்க',
      ],
      notes:
        'Branch என்பது ஒரு repository-ன் மாற்றங்களின் independent line ஆகும். முதலில் ஒரு repository-ல் `main` (அல்லது `master`) என்ற default branch இருக்கும். `git branch <name>` கொண்டு புதிய branch உருவாக்கலாம். `git checkout <name>` அல்லது `git switch <name>` கொண்டு அந்த branch-க்கு மாறலாம். `git checkout -b <name>` என்றால் branch உருவாக்கி அதற்கு மாறும் ஒரே படியில். Branch-ஐ பயன்படுத்தி, புதிய feature-ஐ develop செய்யும்போது main code பாதிக்கப்பட மாட்டாது. வேலை முடிந்ததும் அந்த branch-ஐ main-ல் merge செய்யலாம். `git branch` என மட்டும் தட்டினால் உள்ள அனைத்து branches-ஐ காட்டும். Git-ல் branch உருவாக்குவது மிகவும் வேகமானது — ஏனெனில் கோப்புகளை copy செய்யாமல் வெறும் pointer மட்டுமே உருவாக்கப்படுகிறது.',
      explanation: [
        'உள்ள branches பார்க்க `git branch` அல்லது `git branch --list` தட்டவும்.',
        'புதிய branch உருவாக்க `git branch feature-login` தட்டவும்.',
        'அந்த branch-க்கு மாற `git checkout feature-login` அல்லது `git switch feature-login` தட்டவும்.',
        'ஒரே படியில் branch உருவாக்கி மாற `git checkout -b feature-login` தட்டவும்.',
        'Branch-ஐ நீக்க `git branch -d feature-login` தட்டவும் (merge செய்த பின்).',
      ],
      examples: [
        {
          title: 'Feature development',
          content: 'ஒரு e-commerce website-ல் புதிய payment feature சேர்க்க, "feature-payment" என்ற branch உருவாக்கி அதில் develop செய்யலாம் — main branch பாதிக்காது.',
        },
        {
          title: 'Bug fix',
          content: 'ஒரு urgent bug ஏற்பட்டால், "bugfix-login" என்ற branch உருவாக்கி fix செய்த பின் main-ல் merge செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# Branches பார்க்க
git branch

# புதிய branch உருவாக்க
git branch feature-login

# Branch-க்கு மாறு
git checkout feature-login

# ஒரே படியில் உருவாக்கி மாறு
git checkout -b feature-signup

# Branch நீக்க
git branch -d feature-login`,
          output: `  main
* feature-login
Switched to branch 'feature-login'
Switched to a new branch 'feature-signup'
Deleted branch feature-login (was a1b2c3d)`,
        },
      ],
      practice: [
        'ஒரு repository-ல் இரண்டு புதிய branches உருவாக்கவும்.',
        '`git checkout` கொண்டு branch-களுக்கு மாறவும்.',
        'ஒரு branch-ஐ `-d` flag கொண்டு நீக்கவும்.',
      ],
      assignment: 'ஒரு repository-ல் "feature-dark-mode" என்ற branch உருவாக்கி, அதில் ஒரு கோப்பை சேர்த்து commit செய்யுங்கள். பின் main branch-க்கு திரும்பி இரண்டு branches-ஐயும் `git branch` கொண்டு பார்க்கவும்.',
      interviewQuestions: [
        'Branch என்றால் என்ன? அது ஏன் பயனுள்ளது?',
        'git checkout மற்றும் git switch வேறுபாடு என்ன?',
        'Git-ல் branch உருவாக்குவது ஏன் வேகமானது?',
      ],
      faqs: [
        { q: 'main மற்றும் master branch வேறுபாடு என்ன?', a: 'பழைய Git versions-ல் default branch "master" என அழைக்கப்பட்டது. 2020-ல் இருந்து "main" என்ற பெயர் default ஆக மாறியது. இரண்டும் ஒரே function தான்.' },
        { q: 'எத்தனை branches உருவாக்கலாம்?', a: 'எந்த limit-ம் இல்லை. ஆனால் அதிகப்படியான branches manage செய்வது கடினம். தேவையான branches மட்டும் வைத்திருப்பது நல்லது.' },
      ],
      summary:
        'Branch என்பது Git-ல் ஒரு independent development line ஆகும். `git branch` உருவாக்க, `git checkout` அல்லது `git switch` branch-க்கு மாற பயன்படுகிறது. Branches பயன்படுத்தி main code-ஐ பாதிக்காமல் புதிய features develop செய்ய முடியும்.',
      keyPoints: [
        'Branch = independent line of development',
        '`git branch <name>` = புதிய branch உருவாக்கும்',
        '`git checkout <name>` = branch-க்கு மாறும்',
        '`git checkout -b <name>` = உருவாக்கி மாறும் (ஒரே படி)',
        'Default branch: main (பழையது: master)',
      ],
    },
    {
      number: 5,
      title: 'Merge',
      titleEn: 'Merge',
      introduction:
        'Merge என்பது Git-ல் ஒன்று அல்லது அதற்கு மேற்பட்ட branches-ஐ ஒன்றிணைக்கும் process ஆகும். ஒரு feature branch-ல் வேலை முடிந்ததும், அதை main branch-ல் merge செய்வது வழக்கம். `git merge` கட்டளை இதற்கு பயன்படுகிறது.',
      objectives: [
        'git merge கொண்டு branches-ஐ ஒன்றிணைக்க',
        'Fast-forward merge மற்றும் three-way merge வேறுபாடு புரிந்துகொள்ள',
        'Merge conflict என்பது என்ன என அறிந்துகொள்ள',
        'merge --no-ff flag-ன் பயனை புரிந்துகொள்ள',
      ],
      notes:
        'Merge என்பது ஒரு branch-ன் மாற்றங்களை மற்றொரு branch-ல் இணைக்கும் process ஆகும். முதலில் நீங்கள் merge செய்ய வேண்டிய target branch-க்கு (உதாரணம்: main) checkout செய்ய வேண்டும், பின் `git merge <source-branch>` தட்ட வேண்டும். Fast-forward merge: target branch-ல் எந்த புதிய commit-ம் இல்லையென்றால், Git source branch-ன் pointer-ஐ மட்டும் முன்னகர்த்தும் — இது fast-forward merge. Three-way merge: இரண்டு branches-லும் புதிய commits இருந்தால், Git ஒரு merge commit உருவாக்கி இரண்டையும் இணைக்கும். `--no-ff` flag fast-forward-ஐ தடுத்து merge commit உருவாக்கச் செய்யும் — இது feature branch history-ஐ தக்கவைக்கும். Merge conflict ஏற்பட்டால், Git அந்த கோப்புகளில் conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) சேர்க்கும் — கைமுறையாக resolve செய்த பின் commit செய்ய வேண்டும்.',
      explanation: [
        'முதலில் target branch-க்கு checkout செய்யவும் — `git checkout main`.',
        'Merge செய்ய `git merge feature-login` தட்டவும்.',
        'Fast-forward merge-ல் Git pointer-ஐ மட்டும் முன்னகர்த்தும்.',
        'Three-way merge-ல் Git ஒரு புதிய merge commit உருவாக்கும்.',
        '`git merge --no-ff feature-login` என்றால் merge commit கட்டாயமாக உருவாகும்.',
      ],
      examples: [
        {
          title: 'Feature merge',
          content: '"feature-search" branch-ல் search feature develop செய்து முடித்த பின், main branch-க்கு checkout செய்து `git merge feature-search` தட்டி இணைக்கலாம்.',
        },
        {
          title: 'Hotfix merge',
          content: 'ஒரு critical bug-ஐ "hotfix-101" branch-ல் fix செய்த பின், main-ல் merge செய்தால் அந்த fix உடனே production-க்கு செல்லும்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# main branch-க்கு checkout
git checkout main

# feature branch-ஐ merge
git merge feature-login

# merge commit உருவாக்கி merge
git merge --no-ff feature-login

# merge பிறகு branch நீக்க
git branch -d feature-login`,
          output: `Switched to branch 'main'
Updating a1b2c3d..e4f5g6h
Fast-forward
 login.html | 10 ++++++++++
 1 file changed, 10 insertions(+)
Merge made by the 'ort' strategy.
 login.html | 10 ++++++++++
Deleted branch feature-login (was e4f5g6h)`,
        },
      ],
      practice: [
        'ஒரு feature branch உருவாக்கி மாற்றம் செய்து, main-ல் merge செய்யவும்.',
        '`--no-ff` flag பயன்படுத்தி merge செய்து வித்தியாசத்தை கவனிக்கவும்.',
        'Merge பிறகு source branch-ஐ நீக்கவும்.',
      ],
      assignment: 'ஒரு repository-ல் "feature-about-page" என்ற branch உருவாக்கி, அதில் about.html கோப்பு சேர்த்து commit செய்யுங்கள். பின் main branch-க்கு திரும்பி `git merge --no-ff feature-about-page` தட்டி merge செய்யுங்கள். `git log --oneline --graph` output-ஐ submit செய்யுங்கள்.',
      interviewQuestions: [
        'Fast-forward merge மற்றும் three-way merge வேறுபாடு என்ன?',
        'git merge --no-ff flag-ன் பயன் என்ன?',
        'Merge conflict எப்போது ஏற்படும்?',
      ],
      faqs: [
        { q: 'Merge செய்த பின் source branch-ஐ நீக்கலாமா?', a: 'ஆம். Merge வெற்றிகரமாக முடிந்ததும் source branch-ஐ `git branch -d` கொண்டு நீக்கலாம் — history merge commit-ல் தக்கவைக்கப்படும்.' },
        { q: 'Merge-ஐ undo செய்ய முடியுமா?', a: 'ஆம். Merge செய்த உடனே `git reset --hard HEAD~1` தட்டி undo செய்யலாம். ஆனால் push செய்த பின் கவனமாக இருக்க வேண்டும்.' },
      ],
      summary:
        'Merge என்பது branches-ஐ ஒன்றிணைக்கும் process ஆகும். Fast-forward merge pointer-ஐ மட்டும் முன்னகர்த்தும், three-way merge ஒரு merge commit உருவாக்கும். `--no-ff` flag merge commit-ஐ கட்டாயமாக்கும்.',
      keyPoints: [
        '`git merge <branch>` = branch-ஐ ஒன்றிணைக்கும்',
        'Fast-forward merge = pointer மட்டும் முன்னகர்த்தும்',
        'Three-way merge = புதிய merge commit உருவாக்கும்',
        '`--no-ff` flag = merge commit கட்டாயம்',
        'Merge conflict = கைமுறையாக resolve செய்ய வேண்டும்',
      ],
    },
    {
      number: 6,
      title: 'Remote Repositories',
      titleEn: 'Remote Repositories',
      introduction:
        'Remote repository என்பது உங்கள் கணினிக்கு வெளியே, ஒரு server-ல் (உதாரணம்: GitHub, GitLab, Bitbucket) இருக்கும் repository ஆகும். இது குழுவினருடன் code share செய்யவும், backup வைக்கவும் உதவுகிறது. `git remote` கட்டளை remote repositories-ஐ manage செய்ய பயன்படுகிறது.',
      objectives: [
        'Remote repository என்பது என்ன என்பதை புரிந்துகொள்ள',
        'git remote add கொண்டு remote repository சேர்க்க',
        'origin என்ற remote name-ன் பொருளை அறிந்துகொள்ள',
        'git remote -v கொண்டு remote repositories பார்க்க',
      ],
      notes:
        'Remote repository என்பது இணையத்தில் ஒரு server-ல் hosted செய்யப்பட்ட Git repository ஆகும். GitHub, GitLab, Bitbucket போன்ற platforms remote repositories host செய்கின்றன. `git remote add origin <url>` கட்டளை ஒரு remote repository-ஐ உங்கள் local repository-ல் link செய்கிறது — "origin" என்பது remote repository-ன் default name. `git remote -v` கட்டளை உள்ள அனைத்து remote repositories-ஐ அவற்றின் URLs உடன் காட்டும். ஒரு repository-ல் பல remote repositories இருக்கலாம் — உதாரணம்: "origin" (முதன்மை) மற்றும் "upstream" (forked repository). Remote repository-ஐ நீக்க `git remote remove <name>` பயன்படுத்தலாம். Remote repository-ன் URL-ஐ மாற்ற `git remote set-url <name> <new-url>` பயன்படுத்தலாம். SSH அல்லது HTTPS protocol மூலம் remote repository-உடன் connect செய்யலாம் — SSH பாதுகாப்பானது மற்றும் ஒவ்வொரு முறையும் password தேவையில்லை.',
      explanation: [
        'ஒரு remote repository-ஐ சேர்க்க `git remote add origin https://github.com/user/repo.git` தட்டவும்.',
        'உள்ள remote repositories பார்க்க `git remote -v` தட்டவும்.',
        'Remote repository-ன் details பார்க்க `git remote show origin` தட்டவும்.',
        'Remote repository-ஐ நீக்க `git remote remove origin` தட்டவும்.',
        'Remote URL மாற்ற `git remote set-url origin https://github.com/user/new-repo.git` தட்டவும்.',
      ],
      examples: [
        {
          title: 'GitHub project',
          content: 'GitHub-ல் ஒரு புதிய repository உருவாக்கி, உங்கள் local repository-ஐ `git remote add origin <url>` கொண்டு link செய்தால், local மற்றும் remote இணைக்கப்படும்.',
        },
        {
          title: 'Fork and upstream',
          content: 'ஒரு open source project-ஐ fork செய்தால், "origin" என்பது உங்கள் fork, "upstream" என்பது மூல project — இரண்டையும் remote-ல் சேர்க்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# Remote repository சேர்க்க
git remote add origin https://github.com/user/my-project.git

# Remote repositories பார்க்க
git remote -v

# Remote details பார்க்க
git remote show origin

# Remote URL மாற்ற
git remote set-url origin https://github.com/user/new-url.git

# Remote நீக்க
git remote remove origin`,
          output: `origin  https://github.com/user/my-project.git (fetch)
origin  https://github.com/user/my-project.git (push)
* remote origin
  Fetch URL: https://github.com/user/my-project.git
  Push  URL: https://github.com/user/my-project.git
  HEAD branch: main`,
        },
      ],
      practice: [
        'GitHub-ல் ஒரு புதிய repository உருவாக்கி, local repo-ஐ `git remote add` கொண்டு link செய்யவும்.',
        '`git remote -v` கொண்டு remote repositories பார்க்கவும்.',
        'Remote URL-ஐ `git remote set-url` கொண்டு மாற்றவும்.',
      ],
      assignment: 'GitHub-ல் ஒரு புதிய repository உருவாக்கவும். உங்கள் local repository-ஐ அதனுடன் `git remote add origin` கொண்டு link செய்யவும். `git remote -v` மற்றும் `git remote show origin` output-ஐ submit செய்யவும்.',
      interviewQuestions: [
        'Remote repository என்றால் என்ன?',
        'origin என்ற remote name ஏன் பயன்படுத்தப்படுகிறது?',
        'HTTPS மற்றும் SSH remote URL வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'ஒரு repository-ல் எத்தனை remote repositories இருக்கலாம்?', a: 'எந்த limit-ம் இல்லை. பொதுவாக "origin" (உங்கள் fork) மற்றும் "upstream" (மூல repo) என இரண்டு remotes வைப்பது வழக்கம்.' },
        { q: 'Remote repository-ஐ மாற்ற முடியுமா?', a: 'ஆம். `git remote set-url origin <new-url>` கொண்டு remote URL-ஐ மாற்றலாம். அல்லது remove செய்து புதியது சேர்க்கலாம்.' },
      ],
      summary:
        'Remote repository என்பது server-ல் hosted செய்யப்பட்ட Git repository ஆகும். `git remote add` கொண்டு remote-ஐ link செய்ய, `git remote -v` கொண்டு பார்க்கலாம். origin என்பது default remote name ஆகும்.',
      keyPoints: [
        'Remote repository = server-ல் உள்ள repository',
        '`git remote add origin <url>` = remote சேர்க்கும்',
        '`git remote -v` = remote list பார்க்கும்',
        'origin = default remote name',
        'GitHub, GitLab, Bitbucket = popular hosting platforms',
      ],
    },
    {
      number: 7,
      title: 'Pull & Push',
      titleEn: 'Pull & Push',
      introduction:
        'Push மற்றும் Pull என்பவை local மற்றும் remote repository-க்களுக்கு இடையே மாற்றங்களை sync செய்யும் கட்டளைகள் ஆகும். `git push` local மாற்றங்களை remote-க்கு அனுப்ப, `git pull` remote மாற்றங்களை local-க்கு பெற உதவுகிறது. இவை குழு வேலைக்கு மிகவும் அவசியம்.',
      objectives: [
        'git push கொண்டு local மாற்றங்களை remote-க்கு அனுப்ப',
        'git pull கொண்டு remote மாற்றங்களை local-க்கு பெற',
        'git fetch மற்றும் git pull வேறுபாடு புரிந்துகொள்ள',
        'upstream tracking branch concept கற்க',
      ],
      notes:
        '`git push` கட்டளை உங்கள் local repository-ன் commits-ஐ remote repository-க்கு அனுப்புகிறது. முதல் முறை push செய்யும்போது `git push -u origin main` தட்ட வேண்டும் — `-u` flag local branch-ஐ remote branch-உடன் link செய்கிறது (upstream tracking). பின்னர் `git push` மட்டும் போதும். `git pull` கட்டளை remote repository-ல் உள்ள புதிய மாற்றங்களை local-க்கு download செய்து உடனே merge செய்கிறது. `git fetch` என்பது `git pull` போலவே remote-ல் இருந்து download செய்யும், ஆனால் merge செய்யாது — நீங்கள் தானாக merge செய்ய வேண்டும். குழுவில் வேலை செய்யும்போது, புதிய வேலை தொடங்கும் முன் `git pull` தட்டி latest changes பெறுவது நல்ல practice. Push செய்யும் முன் pull செய்வது conflict-களை தவிர்க்க உதவும்.',
      explanation: [
        'முதல் முறை push: `git push -u origin main` — upstream tracking set செய்யப்படும்.',
        'பின்னர் `git push` மட்டும் போதும் — local commits remote-க்கு அனுப்பப்படும்.',
        'Remote-ல் உள்ள புதிய மாற்றங்கள் பெற `git pull` தட்டவும்.',
        '`git fetch` remote-ல் இருந்து download செய்து merge செய்யாது — `git merge` தனியாக செய்ய வேண்டும்.',
        'Push செய்யும் முன் `git pull` தட்டி latest changes பெறுவது நல்ல practice.',
      ],
      examples: [
        {
          title: 'குழு sync',
          content: 'ஒரு குழுவில் காலையில் வேலை தொடங்கும் முன் `git pull` தட்டி மற்றவர்கள் செய்த மாற்றங்கள் பெற்று, மாலையில் வேலை முடிந்ததும் `git push` தட்டி உங்கள் மாற்றங்களை அனுப்பலாம்.',
        },
        {
          title: 'வீடு மற்றும் அலுவலகம்',
          content: 'அலுவலகத்தில் செய்த வேலையை push செய்து, வீட்டில் pull செய்து தொடர்ந்து வேலை செய்யலாம் — இது Git-ன் distributed nature-ன் பலம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# முதல் முறை push (upstream set)
git push -u origin main

# பின்னர் push
git push

# Remote changes pull
git pull

# fetch (merge செய்யாது)
git fetch origin

# fetch பின் merge
git merge origin/main`,
          output: `Branch 'main' set up to track 'origin/main'.
Everything up-to-date
Updating a1b2c3d..e4f5g6h
Fast-forward
 styles.css | 5 +++++
 1 file changed, 5 insertions(+)`,
        },
      ],
      practice: [
        'ஒரு remote repository-க்கு `git push -u origin main` தட்டி push செய்யவும்.',
        'Remote-ல் ஒரு மாற்றம் செய்து (GitHub-ல்), `git pull` தட்டி local-க்கு பெறவும்.',
        '`git fetch` தட்டி அது merge செய்யாது என்பதை சரிபார்க்கவும்.',
      ],
      assignment: 'உங்கள் local repository-ல் இரண்டு commits செய்து, `git push -u origin main` தட்டி remote-க்கு அனுப்பவும். பின் GitHub-ல் ஒரு கோப்பை edit செய்து, `git pull` தட்டி local-க்கு பெறவும். `git log --oneline` output-ஐ submit செய்யவும்.',
      interviewQuestions: [
        'git push மற்றும் git pull வேறுபாடு என்ன?',
        'git fetch மற்றும் git pull வேறுபாடு என்ன?',
        'git push -u flag-ன் பயன் என்ன?',
      ],
      faqs: [
        { q: 'Push செய்யும் போது "rejected" error வந்தால்?', a: 'Remote-ல் புதிய commits இருக்கின்றன. முதலில் `git pull` தட்டி latest changes பெற்று, பின் push செய்யவும்.' },
        { q: 'upstream tracking என்றால் என்ன?', a: 'Local branch-ஐ remote branch-உடன் link செய்வது. `-u` flag set செய்த பின், `git push` / `git pull` மட்டும் போதும் — branch name சொல்ல வேண்டாம்.' },
      ],
      summary:
        '`git push` local மாற்றங்களை remote-க்கு அனுப்ப, `git pull` remote மாற்றங்களை local-க்கு பெற்று merge செய்ய உதவுகிறது. `git fetch` download செய்து merge செய்யாது. `-u` flag upstream tracking set செய்கிறது.',
      keyPoints: [
        '`git push` = local → remote',
        '`git pull` = remote → local (fetch + merge)',
        '`git fetch` = remote → local (merge செய்யாது)',
        '`-u` flag = upstream tracking set செய்யும்',
        'Push செய்யும் முன் pull செய்வது நல்ல practice',
      ],
    },
    {
      number: 8,
      title: 'Conflicts',
      titleEn: 'Conflicts',
      introduction:
        'Merge conflict என்பது Git-ல் இரண்டு branches-ல் ஒரே கோப்பின் ஒரே பகுதியை வெவ்வேறு விதமாக மாற்றியபோது ஏற்படும் conflict ஆகும். Git தானாகவே இதை resolve செய்ய முடியாது, எனவே கைமுறையாக resolve செய்ய வேண்டும். Conflict resolution ஒரு முக்கிய skill ஆகும்.',
      objectives: [
        'Merge conflict என்பது என்ன என்பதை புரிந்துகொள்ள',
        'Conflict markers (<<<<<<<, =======, >>>>>>>) அடையாளம் காண',
        'Conflict-ஐ கைமுறையாக resolve செய்ய',
        'git mergetool மற்றும் abort கற்க',
      ],
      notes:
        'Merge conflict ஏற்படுவது: இரண்டு branches-ல் ஒரே கோப்பின் ஒரே வரியை வெவ்வேறு விதமாக edit செய்திருந்தால், merge அல்லது pull செய்யும்போது Git conflict ஏற்படுத்தும். Conflict ஏற்பட்ட கோப்பில் Git மூன்று markers சேர்க்கும்: `<<<<<<< HEAD` (உங்கள் தற்போதைய branch மாற்றம்), `=======` (பிரிப்பு கோடு), `>>>>>>> branch-name` (incoming branch மாற்றம்). Conflict resolve செய்ய: முதலில் கோப்பை text editor-ல் திறந்து, இரண்டு மாற்றங்களையும் பார்த்து, சரியான மாற்றத்தை தேர்ந்தெடுத்து (அல்லது இரண்டையும் இணைத்து), conflict markers-ஐ நீக்கவும். பின் `git add <file>` தட்டி resolve செய்ததை mark செய்து, `git commit` தட்டி merge முடிக்கவும். `git merge --abort` தட்டி merge-ஐ cancel செய்து பழைய நிலைக்கு திரும்பலாம். `git mergetool` கட்டளை visual merge tool (உதாரணம்: VS Code, Meld) திறக்க conflict-ஐ எளிதாக resolve செய்ய உதவுகிறது.',
      explanation: [
        'Merge அல்லது pull செய்யும்போது conflict ஏற்பட்டால், Git "CONFLICT" message காட்டும்.',
        'பாதிக்கப்பட்ட கோப்பை text editor-ல் திறந்து conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) காணவும்.',
        'இரண்டு மாற்றங்களையும் பார்த்து, சரியான மாற்றத்தை தேர்ந்தெடுத்து conflict markers-ஐ நீக்கவும்.',
        '`git add <file>` தட்டி resolve செய்ததை mark செய்யவும்.',
        '`git commit` தட்டி merge முடிக்கவும் — அல்லது `git merge --abort` தட்டி cancel செய்யவும்.',
      ],
      examples: [
        {
          title: 'ஒரே வரி edit',
          content: 'இரண்டு developers, styles.css-ன் ஒரே வரியை வெவ்வேறு color-க்கு மாற்றினால், merge செய்யும்போது conflict ஏற்படும் — ஒரு color தேர்ந்தெடுத்து resolve செய்ய வேண்டும்.',
        },
        {
          title: 'Pull conflict',
          content: 'நீங்கள் local-ல் ஒரு கோப்பை edit செய்து commit செய்யாமல் இருந்தீர்கள். அப்போது `git pull` தட்டினால் remote-ல் உள்ள மாற்றம் conflict ஏற்படுத்தலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# merge செய் — conflict ஏற்படும்
git merge feature-theme

# conflict உள்ள கோப்புகள் பார்க்க
git status

# கோப்பை edit செய்து conflict resolve செய்
# (markers நீக்கி சரியான code வை)

# resolve செய்த பின் add
git add styles.css

# merge commit
git commit -m "Resolve merge conflict in styles.css"

# merge cancel செய்ய
git merge --abort`,
          output: `Auto-merging styles.css
CONFLICT (content): Merge conflict in styles.css
Automatic merge failed; fix conflicts and then commit the result.

Unmerged paths:
  both modified:   styles.css

[main e4f5g6h] Resolve merge conflict in styles.css`,
        },
      ],
      practice: [
        'இரண்டு branches-ல் ஒரே வரியை மாற்றி merge செய்து conflict ஏற்படுத்தவும்.',
        'Conflict markers கண்டுபிடித்து கைமுறையாக resolve செய்யவும்.',
        '`git merge --abort` கொண்டு merge-ஐ cancel செய்யவும்.',
      ],
      assignment: 'ஒரு repository-ல் இரண்டு branches உருவாக்கி, ஒரே கோப்பின் ஒரே வரியை வெவ்வேறு விதமாக மாற்றி commit செய்யுங்கள். பின் ஒரு branch-ஐ merge செய்து conflict ஏற்படுத்தி, கைமுறையாக resolve செய்து commit செய்யுங்கள். Conflict-ஐ resolve செய்த கோப்பின் final content-ஐ submit செய்யவும்.',
      interviewQuestions: [
        'Merge conflict எப்போது ஏற்படும்?',
        'Conflict markers (<<<<<<<, =======, >>>>>>>) என்ன குறிக்கின்றன?',
        'Merge conflict-ஐ resolve செய்யும் படிகள் யாவை?',
      ],
      faqs: [
        { q: 'Conflict-ஐ தவிர்க்க எப்படி?', a: 'தொடர்ந்து `git pull` தட்டி latest changes வைத்திருங்கள். சிறிய commits செய்யுங்கள். குழுவினருடன் யார் எந்த கோப்பில் வேலை செய்கிறார்கள் என coordinate செய்யுங்கள்.' },
        { q: 'git mergetool என்றால் என்ன?', a: 'ஒரு visual tool (உதாரணம்: VS Code, Meld, KDiff3) conflict-ஐ side-by-side காட்டி resolve செய்ய உதவுகிறது. `git mergetool` தட்டி பயன்படுத்தலாம்.' },
      ],
      summary:
        'Merge conflict இரண்டு branches-ல் ஒரே பகுதியை வெவ்வேறு விதமாக மாற்றியபோது ஏற்படுகிறது. Conflict markers கண்டுபிடித்து, சரியான மாற்றத்தை தேர்ந்தெடுத்து, markers நீக்கி, add + commit செய்ய வேண்டும்.',
      keyPoints: [
        'Conflict = ஒரே பகுதி வெவ்வேறு மாற்றம்',
        'Markers: `<<<<<<<`, `=======`, `>>>>>>>`',
        'Resolve: edit → `git add` → `git commit`',
        '`git merge --abort` = merge cancel',
        '`git mergetool` = visual resolve tool',
      ],
    },
    {
      number: 9,
      title: 'Git Flow',
      titleEn: 'Git Flow',
      introduction:
        'Git Flow என்பது Git-ல் branches-ஐ organize செய்யும் ஒரு branching model ஆகும். Vincent Driessen ஆல் அறிமுகப்படுத்தப்பட்ட இந்த model, main, develop, feature, release, மற்றும் hotfix என பல branch types பயன்படுத்துகிறது. இது large projects-ல் குழு வேலையை systematic ஆக்க உதவுகிறது.',
      objectives: [
        'Git Flow branching model-ஐ புரிந்துகொள்ள',
        'main, develop, feature, release, hotfix branches-ன் பங்கை அறிந்துகொள்ள',
        'Git Flow workflow-ஐ apply செய்ய',
        'GitHub Flow மற்றும் Git Flow வேறுபாடு புரிந்துகொள்ள',
      ],
      notes:
        'Git Flow ஒரு structured branching model ஆகும். இதில் ஐந்து branch types உள்ளன: (1) `main` — production-ready code, ஒவ்வொரு merge-யும் release ஆகும்; (2) `develop` — latest development changes, feature branches இங்கிருந்து உருவாகின்றன; (3) `feature/*` — புதிய features develop செய்ய, develop-ல் இருந்து உருவாகி develop-ல் merge ஆகும்; (4) `release/*` — release prepare செய்ய, develop-ல் இருந்து உருவாகி main-லும் develop-லும் merge ஆகும்; (5) `hotfix/*` — production bug-ஐ fix செய்ய, main-ல் இருந்து உருவாகி main-லும் develop-லும் merge ஆகும். Git Flow large teams-க்கும், scheduled releases-க்கும் ஏற்றது. GitHub Flow என்பது எளிமையான alternative — main branch மற்றும் feature branches மட்டும், எந்த release branch-ம் இல்லை. சிறிய teams மற்றும் continuous deployment-க்கு GitHub Flow ஏற்றது. Git Flow-க்கு `git-flow` என்ற extension tool உள்ளது — இது branch உருவாக்குதல், finish, release commands-ஐ எளிதாக்குகிறது.',
      explanation: [
        '`main` branch-ல் production code இருக்கும் — இது எப்போதும் stable.',
        '`develop` branch-ல் latest development changes இருக்கும் — feature branches இங்கிருந்து உருவாகும்.',
        '`feature/login` — develop-ல் இருந்து உருவாகி, develop-ல் merge ஆகும்.',
        '`release/v1.0` — develop-ல் இருந்து உருவாகி, main-லும் develop-லும் merge ஆகும்.',
        '`hotfix/critical-bug` — main-ல் இருந்து உருவாகி, main-லும் develop-லும் merge ஆகும்.',
      ],
      examples: [
        {
          title: 'Version release',
          content: 'ஒரு e-commerce app-ல் v2.0 release prepare செய்ய, `release/v2.0` branch உருவாக்கி testing செய்து, பின் main-ல் merge செய்து production-க்கு அனுப்பலாம்.',
        },
        {
          title: 'Critical hotfix',
          content: 'Production-ல் payment page உடைந்தால், `hotfix/payment-error` branch உருவாக்கி main-ல் இருந்து fix செய்து, உடனே main-லும் develop-லும் merge செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# develop branch உருவாக்க
git checkout -b develop main

# feature branch உருவாக்க
git checkout -b feature/login develop

# feature finish — develop-ல் merge
git checkout develop
git merge --no-ff feature/login
git branch -d feature/login

# release branch உருவாக்க
git checkout -b release/v1.0 develop

# release finish — main & develop merge
git checkout main
git merge --no-ff release/v1.0
git checkout develop
git merge --no-ff release/v1.0`,
          output: `Switched to a new branch 'develop'
Switched to a new branch 'feature/login'
Switched to branch 'develop'
Merge made by the 'ort' strategy.
Deleted branch feature/login
Switched to a new branch 'release/v1.0'
Switched to branch 'main'
Merge made by the 'ort' strategy.`,
        },
      ],
      practice: [
        'ஒரு repository-ல் develop branch உருவாக்கி, அதில் இருந்து feature branch உருவாக்கி merge செய்யவும்.',
        'release branch உருவாக்கி main மற்றும் develop-ல் merge செய்யவும்.',
        'hotfix branch உருவாக்கி main மற்றும் develop-ல் merge செய்யவும்.',
      ],
      assignment: 'ஒரு repository-ல் Git Flow model apply செய்யுங்கள்: develop branch உருவாக்கி, ஒரு feature branch develop செய்து merge செய்யுங்கள். பின் release branch உருவாக்கி main-லும் develop-லும் merge செய்யுங்கள். `git log --oneline --graph --all` output-ஐ submit செய்யவும்.',
      interviewQuestions: [
        'Git Flow model-ல் எத்தனை branch types உள்ளன?',
        'Git Flow மற்றும் GitHub Flow வேறுபாடு என்ன?',
        'Hotfix branch எப்போது பயன்படுத்தப்படுகிறது?',
      ],
      faqs: [
        { q: 'சிறிய project-க்கு Git Flow தேவையா?', a: 'இல்லை. சிறிய projects-க்கு GitHub Flow (main + feature branches) போதுமானது. Git Flow large teams மற்றும் scheduled releases-க்கு ஏற்றது.' },
        { q: 'git-flow extension tool என்றால் என்ன?', a: '`git-flow` என்ற extension Git Flow commands-ஐ எளிதாக்குகிறது — `git flow feature start`, `git flow release finish` போன்ற commands. ஆனால் plain Git commands-உம் பயன்படுத்தலாம்.' },
      ],
      summary:
        'Git Flow ஒரு structured branching model ஆகும் — main, develop, feature, release, hotfix என ஐந்து branch types. Large projects-ல் குழு வேலையை systematic ஆக்க உதவுகிறது. GitHub Flow எளிமையான alternative ஆகும்.',
      keyPoints: [
        'Git Flow = structured branching model',
        '5 branch types: main, develop, feature, release, hotfix',
        'main = production, develop = latest development',
        'feature → develop, release → main + develop, hotfix → main + develop',
        'Vincent Driessen ஆல் அறிமுகப்படுத்தப்பட்டது',
      ],
    },
    {
      number: 10,
      title: 'Git மேம்பட்ட அம்சங்கள்',
      titleEn: 'Git Advanced Features',
      introduction:
        'Git-ல் பல மேம்பட்ட features உள்ளன: stash, rebase, revert, reset, cherry-pick, tag, bisect போன்றவை. இவை complex situations-ஐ handle செய்யவும், history-ஐ clean ஆக்கவும், குறிப்பிட்ட மாற்றங்களை manage செய்யவும் உதவுகின்றன. இந்த features Git-ஐ ஒரு powerful tool ஆக்குகின்றன.',
      objectives: [
        'git stash கொண்டு temporary மாற்றங்களை save செய்ய',
        'git rebase மற்றும் git revert பயன்படுத்த',
        'git reset ம௱்றும் git cherry-pick கற்க',
        'git tag கொண்டு versions mark செய்ய',
      ],
      notes:
        'Git stash: நீங்கள் ஒரு branch-ல் வேலை செய்து கொண்டிருக்கும்போது, வேறு branch-க்கு மாற வேண்டியிருந்தால், commit செய்யாமல் மாற்றங்களை `git stash` தட்டி temporary save செய்யலாம். பின் `git stash pop` தட்டி திரும்ப பெறலாம். Git rebase: ஒரு branch-ன் commits-ஐ மற்றொரு branch-ன் மேல் re-apply செய்கிறது — இது linear history தருகிறது. `git rebase main` என்றால் current branch-ன் commits-ஐ main-ன் latest commit-ன் மேல் re-apply செய்யும். ஆனால் push செய்த commits-ஐ rebase செய்ய வேண்டாம். Git revert: ஒரு commit-ன் விளைவை நீக்கும் புதிய commit உருவாக்குகிறது — history safe-ஆக இருக்கும். `git revert <hash>` தட்டி பயன்படுத்தலாம். Git reset: branch pointer-ஐ பழைய commit-க்கு நகர்த்துகிறது. `--soft` (changes staging-ல்), `--mixed` (changes working directory-ல்), `--hard` (changes நீக்கப்படும்) என மூன்று modes. Git cherry-pick: ஒரு branch-ல் உள்ள குறிப்பிட்ட commit-ஐ மற்றொரு branch-க்கு apply செய்கிறது. `git cherry-pick <hash>` தட்டி பயன்படுத்தலாம். Git tag: குறிப்பிட்ட commit-க்கு ஒரு label (உதாரணம்: v1.0.0) சேர்க்கிறது — releases mark செய்ய பயன்படுகிறது.',
      explanation: [
        '`git stash` — commit செய்யாத மாற்றங்களை temporary save செய்ய, `git stash pop` — திரும்ப பெற.',
        '`git rebase main` — current branch-ன் commits-ஐ main-ன் மேல் re-apply செய்து linear history தரும்.',
        '`git revert <hash>` — ஒரு commit-ன் விளைவை நீக்கும் புதிய commit உருவாக்கும்.',
        '`git reset --hard <hash>` — branch pointer-ஐ பழைய commit-க்கு நகர்த்தி மாற்றங்களை நீக்கும்.',
        '`git tag v1.0.0` — குறிப்பிட்ட commit-க்கு version label சேர்க்கும்.',
      ],
      examples: [
        {
          title: 'Stash and switch',
          content: 'ஒரு feature-ல் வேலை செய்து கொண்டிருக்கும்போது urgent bug fix வந்தால், `git stash` தட்டி மாற்றங்களை save செய்து, bug fix branch-க்கு மாறலாம். பின் `git stash pop` தட்டி feature வேலை தொடரலாம்.',
        },
        {
          title: 'Release tag',
          content: 'ஒரு app-ன் v1.0.0 release stable ஆன பின், `git tag v1.0.0` தட்டி அந்த commit-ஐ mark செய்யலாம். பின் `git tag` தட்டி அனைத்து tags-ஐ பார்க்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'bash',
          code: `# Stash — temporary save
git stash
git stash pop

# Rebase — linear history
git checkout feature-x
git rebase main

# Revert — undo commit safely
git revert a1b2c3d

# Reset — move pointer
git reset --soft HEAD~1
git reset --hard HEAD~1

# Cherry-pick — apply specific commit
git cherry-pick e4f5g6h

# Tag — mark version
git tag v1.0.0
git tag
git push origin v1.0.0`,
          output: `Saved working directory and index state WIP on main
On branch main, Changes not staged for commit:
HEAD is now at e4f5g6h feature-x commit
[main f7g8h9i] Revert "Bad commit"
HEAD is now at a1b2c3d previous commit
[main i0j1k2l] Apply specific fix
v1.0.0`,
        },
      ],
      practice: [
        '`git stash` தட்டி மாற்றங்களை save செய்து, `git stash pop` தட்டி பெறவும்.',
        'ஒரு commit-ஐ `git revert` தட்டி undo செய்யவும்.',
        '`git tag v1.0.0` தட்டி ஒரு version mark செய்யவும்.',
      ],
      assignment: 'ஒரு repository-ல்: (1) `git stash` தட்டி மாற்றங்களை save செய்து pop செய்யவும். (2) ஒரு commit-ஐ `git revert` தட்டி undo செய்யவும். (3) `git tag v1.0.0` தட்டி version mark செய்து push செய்யவும். ஒவ்வொரு படியின் output-ஐயும் submit செய்யவும்.',
      interviewQuestions: [
        'git rebase மற்றும் git merge வேறுபாடு என்ன?',
        'git revert மற்றும் git reset வேறுபாடு என்ன?',
        'git stash எப்போது பயன்படுத்துவது?',
      ],
      faqs: [
        { q: 'Push செய்த commit-ஐ rebase செய்யலாமா?', a: 'கூடாது. Push செய்த commits-ஐ rebase செய்தால், மற்றவர்களுக்கு conflict ஏற்படும். Local-only commits-ஐ மட்டும் rebase செய்யவும்.' },
        { q: 'git reset --hard-ஐ எச்சரிக்கையுடன் பயன்படுத்த வேண்டுமா?', a: 'ஆம். `--hard` commit செய்யாத மாற்றங்களை நிரந்தரமாக நீக்கிவிடும். உறுதியாக தெரிந்தால் மட்டுமே பயன்படுத்தவும்.' },
      ],
      summary:
        'Git-ன் மேம்பட்ட features — stash, rebase, revert, reset, cherry-pick, tag — complex situations-ஐ handle செய்ய உதவுகின்றன. Stash temporary save, rebase linear history, revert safe undo, tag version marking ஆகியவற்றிற்கு பயன்படுகின்றன.',
      keyPoints: [
        '`git stash` = temporary save / restore',
        '`git rebase` = linear history (local commits only)',
        '`git revert` = safe undo (new commit)',
        '`git reset --hard` = pointer நகர்த்தி மாற்றங்கள் நீக்க',
        '`git tag` = version label (v1.0.0)',
      ],
    },
  ],
};
