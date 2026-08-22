import type { CourseSeed } from '@/data/lessonTypes';

export const reactSeed: CourseSeed = {
  courseId: 'react',
  lessons: [
    {
      number: 1,
      title: 'React அறிமுகம்',
      titleEn: 'Introduction to React',
      introduction:
        'React என்பது Facebook (Meta) உருவாக்கிய JavaScript library ஆகும். இது user interface (UI) உருவாக்க பயன்படுகிறது. Single Page Applications (SPA) உருவாக்க React மிகவும் பிரபலமானது.',
      objectives: [
        'React என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Virtual DOM மற்றும் component-based architecture அறிந்துகொள்ள',
        'React application ஒன்றை create செய்ய',
      ],
      notes:
        'React என்பது ஒரு declarative, component-based JavaScript library. இது UI உருவாக்க reusable components பயன்படுத்துகிறது. Virtual DOM மூலம் efficient updates வழங்குகிறது — actual DOM-ஐ நேரடியாக மாற்றாமல் memory-ல் ஒரு copy வைத்து compare செய்து தேவையான இடங்களை மட்டும் update செய்கிறது. React applications ஒரு root component-ல் இருந்து தொடங்கி tree structure-ல் அமைகின்றன. JSX syntax மூலம் JavaScript-க்குள் HTML போன்ற code எழுதலாம். React என்பது framework அல்ல — இது ஒரு library மட்டுமே, routing மற்றும் state management போன்றவை தனி libraries மூலம் சேர்க்கப்படுகின்றன.',
      explanation: [
        'Node.js நிறுவி உங்கள் கணினியை தயார் செய்யவும்.',
        '`npx create-react-app my-app` கட்டளை மூலம் புதிய React project உருவாக்கவும்.',
        '`cd my-app && npm start` மூலம் development server தொடங்கவும்.',
        '`src/App.js` கோப்பில் root component உள்ளது — இதை திருத்தி UI மாற்றலாம்.',
        'Vite பயன்படுத்த `npm create vite@latest my-app -- --template react` எனவும் உருவாக்கலாம்.',
      ],
      examples: [
        {
          title: 'சமூக ஊடக தளம்',
          content: 'Facebook, Instagram போன்ற தளங்கள் React கொண்டு UI உருவாக்கப்பட்டுள்ளன. ஒவ்வொரு post, comment, like button-ம் ஒரு component ஆகும்.',
        },
        {
          title: 'கல்வி தளம்',
          content: 'தமிழ்மதி போன்ற கல்வி தளங்களில் lessons, quizzes, progress tracker எல்லாம் React components மூலம் அமைக்கலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import React from 'react';

function App() {
  return (
    <div>
      <h1>வணக்கம், React!</h1>
      <p>இது என் முதல் React component.</p>
    </div>
  );
}

export default App;`,
          output: 'வணக்கம், React!\nஇது என் முதல் React component.',
        },
      ],
      practice: [
        'create-react-app அல்லது Vite மூலம் ஒரு React project உருவாக்கவும்.',
        'App.js-ல் உள்ள உரையை மாற்றி உலாவியில் பார்க்கவும்.',
        'இரண்டு heading மற்றும் ஒரு paragraph சேர்த்து பார்க்கவும்.',
      ],
      assignment: 'உங்கள் பெயர், பற்றி ஒரு சிறு அறிமுகம் காட்டும் React component ஒன்றை உருவாக்கவும்.',
      interviewQuestions: [
        'React என்றால் என்ன? library ஆ அல்லது framework ஆ?',
        'Virtual DOM என்றால் என்ன? அதன் நன்மை என்ன?',
        'React-ன் component-based architecture நன்மை என்ன?',
      ],
      faqs: [
        { q: 'React கற்க JavaScript அறிவு தேவையா?', a: 'ஆம், ES6 features (arrow functions, destructuring, modules) அறிவு கட்டாயம் தேவை.' },
        { q: 'React மற்றும் Angular வேறுபாடு என்ன?', a: 'React ஒரு library (UI மட்டும்), Angular ஒரு complete framework (routing, forms, state அனைத்தும் உள்ளடங்கியது).' },
      ],
      summary:
        'React என்பது Meta உருவாக்கிய JavaScript library ஆகும். இது components மற்றும் Virtual DOM மூலம் efficient UI உருவாக்க உதவுகிறது. நவீன வலை தளங்களில் React மிகவும் பிரபலம்.',
      keyPoints: [
        'React = Meta உருவாக்கிய JavaScript library',
        'Component-based, reusable UI building blocks',
        'Virtual DOM = efficient updates',
        'JSX = JavaScript-க்குள் HTML போன்ற syntax',
        'Library, framework அல்ல',
      ],
    },
    {
      number: 2,
      title: 'JSX',
      titleEn: 'JSX',
      introduction:
        'JSX என்பது JavaScript XML ஆகும். இது JavaScript கோப்புகளுக்குள் HTML போன்ற code எழுத உதவுகிறது. React-ல் UI உருவாக்க JSX அடிப்படையான syntax ஆகும்.',
      objectives: [
        'JSX syntax புரிந்துகொள்ள',
        'JSX-ல் expressions embed செய்ய',
        'JSX-ல் className, attributes பயன்படுத்த',
      ],
      notes:
        'JSX என்பது JavaScript-ன் syntax extension ஆகும். இது HTML போல் தோன்றினாலும் உண்மையில் JavaScript ஆக compile ஆகும். JSX-ல் expressions `{}` curly braces மூலம் embed செய்யப்படுகின்றன — உதாரணம் `{2 + 3}`. HTML class attribute-க்கு பதில் `className` பயன்படுத்த வேண்டும், ஏனெனில் class என்பது JavaScript-ல் reserved word. JSX-ல் ஒரே ஒரு parent element மட்டுமே return செய்ய வேண்டும் — பல elements ஒன்றாக return செய்ய Fragment (`<>...</>`) பயன்படுத்தலாம். JSX-ல் tags self-closing ஆக இருந்தால் `/` மூலம் மூட வேண்டும் — உதாரணம் `<img src="..." />`. Babel அல்லது Vite JSX-ஐ `React.createElement()` கூற்றுகளாக transform செய்கிறது.',
      explanation: [
        'JSX என்பது HTML போன்ற syntax ஆனால் JavaScript-க்குள் எழுதப்படுகிறது.',
        'JavaScript expressions `{}` curly braces மூலம் embed செய்யவும் — `{name}`.',
        'CSS class-க்கு `class` அல்ல, `className` பயன்படுத்தவும்.',
        'பல elements return செய்ய Fragment `<>...</>` அல்லது `<div>` wrapper பயன்படுத்தவும்.',
        'Self-closing tags `/` மூலம் மூடவும் — `<input />`, `<img />`.',
      ],
      examples: [
        {
          title: 'பயனர் அட்டை',
          content: 'பயனர் பெயர், வயது காட்டும் card ஒன்றை JSX-ல் variables `{name}` மூலம் embed செய்து உருவாக்கலாம்.',
        },
        {
          title: 'விலை பட்டியல்',
          content: 'பொருட்களின் விலை காட்ட `{price * quantity}` போன்ற expression JSX-ல் நேரடியாக compute செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `function Greeting() {
  const name = 'கணேஷ்';
  const age = 25;
  return (
    <div className="card">
      <h1>வணக்கம், {name}!</h1>
      <p>வயது: {age}</p>
      <p>அடுத்த வருடம்: {age + 1}</p>
    </div>
  );
}`,
          output: 'வணக்கம், கணேஷ்!\nவயது: 25\nஅடுத்த வருடம்: 26',
        },
        {
          language: 'jsx',
          code: `function List() {
  return (
    <>
      <h2>பழங்கள்</h2>
      <ul>
        <li>ஆப்பிள்</li>
        <li>மாம்பழம்</li>
        <li>வாழைப்பழம்</li>
      </ul>
    </>
  );
}`,
          output: 'பழங்கள்\n• ஆப்பிள்\n• மாம்பழம்\n• வாழைப்பழம்',
        },
      ],
      practice: [
        'ஒரு JSX component எழுதி உங்கள் பெயர் மற்றும் ஊர் காட்டவும்.',
        'இரண்டு variables `{}` மூலம் embed செய்து பார்க்கவும்.',
        'Fragment `<>...</>` பயன்படுத்தி பல elements return செய்யவும்.',
      ],
      assignment: 'ஒரு பொருளின் பெயர், விலை, அளவு காட்டும் product card JSX component உருவாக்கவும்.',
      interviewQuestions: [
        'JSX என்றால் என்ன? இது HTML ஆ?',
        'JSX-ல் class க்கு பதில் className ஏன் பயன்படுத்துகிறோம்?',
        'Fragment-ன் பயன் என்ன?',
      ],
      faqs: [
        { q: 'JSX HTML போலவே உள்ளதே, வேறுபாடு என்ன?', a: 'JSX JavaScript-க்குள் compile ஆகும்; HTML நேரடியாக browser-ல் render ஆகும். JSX-ல் expressions `{}` மூலம் embed செய்யலாம்.' },
        { q: 'JSX இல்லாமல் React எழுத முடியுமா?', a: 'முடியும், `React.createElement()` பயன்படுத்தலாம் — ஆனால் JSX பயன்படுத்துவது எளிது மற்றும் readable.' },
      ],
      summary:
        'JSX என்பது JavaScript-ன் syntax extension ஆகும். இது HTML போன்ற code JavaScript-க்குள் எழுத உதவுகிறது. Expressions `{}` மூலம் embed செய்யப்படுகின்றன, class-க்கு className பயன்படுத்த வேண்டும்.',
      keyPoints: [
        'JSX = JavaScript XML syntax extension',
        'Expressions `{}` curly braces மூலம் embed',
        'CSS class-க்கு `className` பயன்படுத்தவும்',
        'ஒரே parent element அல்லது Fragment `<>...</>`',
        'Self-closing tags `/` மூலம் மூடவும்',
      ],
    },
    {
      number: 3,
      title: 'Components',
      titleEn: 'Components',
      introduction:
        'React-ல் UI முழுவதும் components மூலம் உருவாக்கப்படுகிறது. ஒவ்வொரு component-ம் ஒரு reusable, independent UI பகுதி ஆகும். Function components மற்றும் class components என இரண்டு வகை உள்ளன.',
      objectives: [
        'Function component உருவாக்க',
        'Component மறுபடியும் பயன்படுத்த (reuse)',
        'Component composition புரிந்துகொள்ள',
      ],
      notes:
        'React component என்பது UI-ன் ஒரு சிறிய, reusable பகுதி. ஒரு component என்பது JavaScript function ஆகும் — இது JSX return செய்கிறது. Component பெயர் எப்போதும் capital letter மூலம் தொடங்க வேண்டும் (உதாரணம் `Greeting`, `ProductCard`). சிறிய letter என்றால் React அதை HTML tag என கருதும். Function components நவீன React-ல் standard — class components பழைய முறை. ஒரு component-க்குள் மற்றொரு component-ஐ call செய்து composition செய்யலாம். Components props மூலம் data பெறுகின்றன மற்றும் அவற்றை UI-ல் display செய்கின்றன. ஒவ்வொரு component-ம் independent ஆக இருப்பதால் testing மற்றும் maintenance எளிது.',
      explanation: [
        'ஒரு function component உருவாக்க — function பெயர் capital letter மூலம் தொடங்கவும்.',
        'Function-க்குள் JSX return செய்யவும்.',
        'Component-ஐ வேறு component-ல் `<ComponentName />` என பயன்படுத்தவும்.',
        'பல சிறிய components சேர்த்து பெரிய UI உருவாக்கவும் (composition).',
        'Component-ஐ தனி கோப்பில் வைத்து `export default` மூலம் export செய்யவும்.',
      ],
      examples: [
        {
          title: 'முகப்பு பக்கம்',
          content: 'முகப்பு பக்கம் Header, Hero, Features, Footer என பல components சேர்த்து உருவாக்கலாம் — ஒவ்வொன்றும் independent.',
        },
        {
          title: 'கடை தளம்',
          content: 'e-commerce தளத்தில் ProductCard, Cart, Checkout என components பகுத்து உருவாக்கலாம். ProductCard பல முறை reuse செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `function Header() {
  return <header><h1>தமிழ்மதி</h1></header>;
}

function Footer() {
  return <footer><p>© 2024 தமிழ்மதி</p></footer>;
}

function App() {
  return (
    <div>
      <Header />
      <main><p>பாடங்கள் இங்கே</p></main>
      <Footer />
    </div>
  );
}`,
          output: 'தமிழ்மதி\nபாடங்கள் இங்கே\n© 2024 தமிழ்மதி',
        },
        {
          language: 'jsx',
          code: `function ProductCard() {
  return (
    <div className="product">
      <h3>புத்தகம்</h3>
      <p>விலை: ₹250</p>
      <button>வாங்க</button>
    </div>
  );
}

function ProductList() {
  return (
    <div>
      <ProductCard />
      <ProductCard />
      <ProductCard />
    </div>
  );
}`,
          output: '[புத்தகம் - ₹250 - வாங்க] × 3 cards',
        },
      ],
      practice: [
        'Header, Main, Footer என மூன்று components உருவாக்கி App-ல் compose செய்யவும்.',
        'ஒரு Button component உருவாக்கி பல முறை reuse செய்யவும்.',
        'ஒவ்வொரு component-ஐயும் தனி .jsx கோப்பில் வைத்து import செய்யவும்.',
      ],
      assignment: 'ஒரு blog தளத்திற்கு Header, Article, Sidebar, Footer components உருவாக்கி ஒன்றாக compose செய்யவும்.',
      interviewQuestions: [
        'React component என்றால் என்ன?',
        'Function component மற்றும் class component வேறுபாடு என்ன?',
        'Component பெயர் ஏன் capital letter மூலம் தொடங்க வேண்டும்?',
      ],
      faqs: [
        { q: 'ஒரு component எவ்வளவு பெரியதாக இருக்க வேண்டும்?', a: 'ஒரு component ஒரு single responsibility கொண்டிருக்க வேண்டும். பெரிய component-ஐ சிறிய components ஆக பிரிப்பது நல்லது.' },
        { q: 'Class components இன்னும் பயன்படுத்தலாமா?', a: 'பயன்படுத்தலாம், ஆனால் நவீன React function components + Hooks பயன்படுத்துவதே பரிந்துரை.' },
      ],
      summary:
        'React components என்பவை reusable UI பகுதிகள் ஆகும். Function components நவீன standard — capital letter பெயர் கொண்டு JSX return செய்கின்றன. Composition மூலம் சிறிய components சேர்த்து பெரிய UI உருவாக்கலாம்.',
      keyPoints: [
        'Component = UI-ன் reusable, independent பகுதி',
        'Function component = JSX return செய்யும் function',
        'Component பெயர் capital letter மூலம் தொடங்கவும்',
        'Composition = சிறிய components சேர்த்து பெரிய UI',
        '`export default` மூலம் component export செய்ய',
      ],
    },
    {
      number: 4,
      title: 'Props',
      titleEn: 'Props',
      introduction:
        'Props (properties) என்பது React-ல் parent component-ல் இருந்து child component-க்கு data அனுப்பும் முறை. இது components-ஐ reusable மற்றும் dynamic ஆக்குகிறது.',
      objectives: [
        'Props pass செய்ய மற்றும் receive செய்ய',
        'Props destructuring பயன்படுத்த',
        'Props immutability புரிந்துகொள்ள',
      ],
      notes:
        'Props என்பது parent component-ல் இருந்து child component-க்கு அனுப்பப்படும் data ஆகும். இவை HTML attributes போல் pass செய்யப்படுகின்றன — `<Greeting name="கணேஷ்" />`. Child component-ல் props ஒரு object ஆக receive செய்யப்படுகிறது — `function Greeting(props)`. Props read-only — child component-ல் props-ஐ modify செய்ய கூடாது. Destructuring மூலம் props-ஐ எளிதாக access செய்யலாம் — `function Greeting({ name })`. Props எந்த data type-ஐயும் carry செய்யலாம் — string, number, array, object, function. ஒரே component-ஐ வெவ்வேறு props கொண்டு பல முறை render செய்யலாம். Props-ன் திசை எப்போதும் parent-ல் இருந்து child-க்கு மட்டுமே (one-way data flow).',
      explanation: [
        'Parent component-ல் child-க்கு props pass செய்ய — `<Greeting name="கணேஷ்" />`.',
        'Child component-ல் `props` object மூலம் receive செய்ய — `props.name`.',
        'Destructuring பயன்படுத்த — `function Greeting({ name }) { ... }`.',
        'பல props pass செய்ய — `<Card title="..." price={250} />`.',
        'Props read-only — child-ல் modify செய்ய கூடாது.',
      ],
      examples: [
        {
          title: 'வாழ்த்து அட்டை',
          content: 'ஒரு Greeting component-க்கு வெவ்வேறு பெயர்களை props மூலம் pass செய்து ஒவ்வொருவருக்கும் வாழ்த்து காட்டலாம்.',
        },
        {
          title: 'பொருள் அட்டை',
          content: 'ProductCard component-க்கு name, price, image props pass செய்து வெவ்வேறு பொருட்கள் காட்டலாம் — ஒரே component reuse.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `function Greeting({ name, age }) {
  return (
    <div>
      <h2>வணக்கம், {name}!</h2>
      <p>வயது: {age}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Greeting name="கணேஷ்" age={25} />
      <Greeting name="பார்த்தி" age={22} />
    </div>
  );
}`,
          output: 'வணக்கம், கணேஷ்!\nவயது: 25\nவணக்கம், பார்த்தி!\nவயது: 22',
        },
        {
          language: 'jsx',
          code: `function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>விலை: ₹{price}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <ProductCard name="புத்தகம்" price={250} />
      <ProductCard name="பேனா" price={30} />
    </div>
  );
}`,
          output: 'புத்தகம் - விலை: ₹250\nபேனா - விலை: ₹30',
        },
      ],
      practice: [
        'ஒரு Greeting component உருவாக்கி வெவ்வேறு names props மூலம் pass செய்யவும்.',
        'ProductCard component-க்கு name, price, category props pass செய்யவும்.',
        'Destructuring பயன்படுத்தி props access செய்யவும்.',
      ],
      assignment: 'ஒரு ProfileCard component உருவாக்கி name, role, email, phone props மூலம் மூன்று பயனர்களின் விவரம் காட்டவும்.',
      interviewQuestions: [
        'Props என்றால் என்ன?',
        'Props read-only ஆக ஏன் இருக்க வேண்டும்?',
        'Props destructuring நன்மை என்ன?',
      ],
      faqs: [
        { q: 'Child component-ல் props-ஐ மாற்றலாமா?', a: 'கூடாது. Props read-only. Data மாற்ற வேண்டும் என்றால் state பயன்படுத்தவும்.' },
        { q: 'Child-ல் இருந்து parent-க்கு data அனுப்ப எப்படி?', a: 'Function props pass செய்து, child-ல் அந்த function-ஐ call செய்து parent-ல் data update செய்யலாம் (callback props).' },
      ],
      summary:
        'Props parent-ல் இருந்து child-க்கு data அனுப்பும் read-only mechanism. HTML attributes போல் pass செய்யப்படுகின்றன. Destructuring மூலம் எளிதாக access செய்யலாம். ஒரே component-ஐ வெவ்வேறு props கொண்டு reuse செய்யலாம்.',
      keyPoints: [
        'Props = parent → child data flow',
        'HTML attributes போல் pass செய்யப்படுகிறது',
        'Read-only — child-ல் modify செய்ய கூடாது',
        'Destructuring: `function Comp({ name })`',
        'எந்த data type-ஐயும் carry செய்யலாம்',
      ],
    },
    {
      number: 5,
      title: 'State',
      titleEn: 'State',
      introduction:
        'State என்பது component-ன் internal data ஆகும். இது component-ன் உள்ளே மாற்றக்கூடிய data. State மாற்றம் component-ஐ re-render செய்து UI update செய்கிறது. Props read-only, ஆனால் state mutable.',
      objectives: [
        'State concept புரிந்துகொள்ள',
        'useState hook மூலம் state create செய்ய',
        'State update செய்து UI re-render புரிந்துகொள்ள',
      ],
      notes:
        'State என்பது component-ன் உள்ளே இருக்கும் data ஆகும். இது component-ன் behavior மற்றும் UI தீர்மானிக்கிறது. `useState` hook மூலம் state create செய்யப்படுகிறது — இது ஒரு array return செய்கிறது: `[stateValue, setStateFunction]`. State-ஐ update செய்ய setStateFunction பயன்படுத்த வேண்டும் — நேரடியாக `state = newValue` என assign செய்ய கூடாது. State update asynchronous ஆகும். State மாறும்போது React component-ஐ re-render செய்கிறது. பழைய state அடிப்படையில் update செய்ய functional update பயன்படுத்தவும் — `setCount(prev => prev + 1)`. State எப்போதும் சிறியதாக வைக்க வேண்டும் — computed values state-ல் சேமிக்க கூடாது.',
      explanation: [
        "`import { useState } from 'react'` மூலம் hook import செய்யவும்.",
        '`const [count, setCount] = useState(0)` — state create (initial value 0).',
        '`setCount(count + 1)` — state update செய்யவும்.',
        'State மாற்றம் நிகழ்ந்தால் React component-ஐ re-render செய்யும்.',
        'பழைய state அடிப்படையில் update — `setCount(prev => prev + 1)`.',
      ],
      examples: [
        {
          title: 'எண் கவுண்டர்',
          content: 'ஒரு counter component-ல் count state வைத்து + / - பொத்தான் அழுத்தினால் count மாறி UI update ஆகும்.',
        },
        {
          title: 'உரை உள்ளீடு',
          content: 'ஒரு input field-ல் பயனர் தட்டச்சு செய்யும் உரை state-ல் store செய்து real-time-ல் காட்டலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>எண்ணிக்கை: {count}</p>
      <button onClick={() => setCount(count + 1)}>+ 1</button>
      <button onClick={() => setCount(count - 1)}>- 1</button>
    </div>
  );
}`,
          output: 'எண்ணிக்கை: 0  [+ 1] [- 1]  — பொத்தான் அழுத்தினால் எண் மாறும்',
        },
        {
          language: 'jsx',
          code: `import { useState } from 'react';

function TextInput() {
  const [text, setText] = useState('');
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>நீங்கள் தட்டச்சு செய்தது: {text}</p>
    </div>
  );
}`,
          output: '[input field] — தட்டச்பு நிகழ்ந்தால் உரை காட்டப்படும்',
        },
      ],
      practice: [
        'ஒரு Counter component உருவாக்கி increment, decrement பொத்தான் சேர்க்கவும்.',
        'ஒரு text input state உருவாக்கி தட்டச்பு real-time காட்டவும்.',
        'Functional update `prev => prev + 1` பயன்படுத்தி பார்க்கவும்.',
      ],
      assignment: 'ஒரு Todo list component உருவாக்கவும் — input field, add பொத்தான், மற்றும் items state array கொண்டு.',
      interviewQuestions: [
        'State மற்றும் props வேறுபாடு என்ன?',
        'useState hook எப்படி வேலை செய்கிறது?',
        'State update asynchronous ஆக இருப்பதால் என்ன பிரச்சனை?',
      ],
      faqs: [
        { q: 'State-ஐ நேரடியாக assign செய்யலாமா?', a: 'கூடாது. `state = newValue` என செய்தால் React re-render செய்யாது. setStateFunction பயன்படுத்தவும்.' },
        { q: 'ஒரு component-ல் எத்தனை state வைக்கலாம்?', a: 'எத்தனை வேண்டுமானாலும். ஆனால் related state-ஐ ஒரே object-ல் சேர்ப்பது நல்லது.' },
      ],
      summary:
        'State என்பது component-ன் internal, mutable data ஆகும். `useState` hook மூலம் create செய்யப்படுகிறது. State மாற்றம் component-ஐ re-render செய்து UI update செய்கிறது. setStateFunction மூலம் மட்டுமே state update செய்ய வேண்டும்.',
      keyPoints: [
        'State = component-ன் internal mutable data',
        '`useState(initialValue)` → `[value, setValue]`',
        'setStateFunction மூலம் மட்டுமே update',
        'State மாற்றம் → re-render',
        'Functional update: `setX(prev => prev + 1)`',
      ],
    },
    {
      number: 6,
      title: 'Events',
      titleEn: 'Events',
      introduction:
        'React-ல் user interactions (click, change, submit) events மூலம் handle செய்யப்படுகின்றன. React events HTML DOM events போன்றவை, ஆனால் camelCase syntax பயன்படுத்துகின்றன — onClick, onChange, onSubmit.',
      objectives: [
        'React event handlers எழுத',
        'onClick, onChange, onSubmit events பயன்படுத்த',
        'Event object மற்றும் preventDefault புரிந்துகொள்ள',
      ],
      notes:
        'React-ல் events camelCase மூலம் எழுதப்படுகின்றன — `onClick`, `onChange`, `onSubmit` (HTML-ல் onclick, onchange). Event handler என்பது ஒரு function ஆகும் — இது event நிகழும்போது execute ஆகும். JSX-ல் event handler `{}` மூலம் pass செய்யப்படுகிறது — `onClick={handleClick}`. Event object `e` அல்லது `event` மூலம் access செய்யப்படுகிறது — இதில் event பற்றிய தகவல் உள்ளது. `e.target.value` input field-ன் value தரும். `e.preventDefault()` default behavior தடுக்கும் — உதாரணம் form submit page reload தடுக்க. Arguments pass செய்ய arrow function பயன்படுத்தலாம் — `onClick={() => handleClick(id)}`. React events native DOM events போல் தோற்றம் அளித்தாலும் SyntheticEvent ஆக wrap செய்யப்பட்டுள்ளன — cross-browser compatibility உறுதி செய்ய.',
      explanation: [
        'Event handler function உருவாக்கி — `function handleClick() { ... }`.',
        'JSX-ல் event pass செய்ய — `<button onClick={handleClick}>`.',
        'Event object பெய்ய — `function handleChange(e) { setText(e.target.value) }`.',
        'Form submit default தடுக்க — `e.preventDefault()`.',
        'Arguments pass செய்ய — `onClick={() => deleteItem(id)}`.',
      ],
      examples: [
        {
          title: 'பொத்தான் கிளிக்',
          content: 'ஒரு பொத்தான் அழுத்தினால் message காட்ட — onClick event handler function call செய்கிறது.',
        },
        {
          title: 'படிவ சமர்ப்பிப்பு',
          content: 'Form submit செய்யும்போது onSubmit event handler data collect செய்து, preventDefault மூலம் page reload தடுக்கிறது.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import { useState } from 'react';

function ClickButton() {
  const [message, setMessage] = useState('');
  return (
    <div>
      <button onClick={() => setMessage('பொத்தான் அழுத்தப்பட்டது!')}>
        அழுத்தவும்
      </button>
      <p>{message}</p>
    </div>
  );
}`,
          output: '[அழுத்தவும் பொத்தான்] — அழுத்தினால்: பொத்தான் அழுத்தப்பட்டது!',
        },
        {
          language: 'jsx',
          code: `import { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');
  function handleSubmit(e) {
    e.preventDefault();
    alert('மின்னஞ்சல்: ' + email);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="மின்னஞ்சல்"
      />
      <button type="submit">அனுப்பு</button>
    </form>
  );
}`,
          output: '[email input] [அனுப்பு] — submit செய்தால் alert காட்டப்படும்',
        },
      ],
      practice: [
        'ஒரு பொத்தான் onClick handler உருவாக்கி message காட்டவும்.',
        'ஒரு input field onChange handler உருவாக்கி text state update செய்யவும்.',
        'ஒரு form onSubmit handler உருவாக்கி preventDefault பயன்படுத்தவும்.',
      ],
      assignment: 'ஒரு தொடர்பு படிவம் (contact form) உருவாக்கவும் — பெயர், மின்னஞ்சல், செய்தி fields கொண்டு, submit செய்தால் data display செய்ய.',
      interviewQuestions: [
        'React events மற்றும் HTML DOM events வேறுபாடு என்ன?',
        'e.preventDefault() பயன் என்ன?',
        'Event handler-க்கு arguments எப்படி pass செய்வது?',
      ],
      faqs: [
        { q: 'React-ல் onclick அல்லது onClick?', a: 'onClick (camelCase). React events camelCase பயன்படுத்துகின்றன, HTML lowercase ஆகும்.' },
        { q: 'SyntheticEvent என்றால் என்ன?', a: 'React native DOM events-ஐ wrap செய்து SyntheticEvent உருவாக்குகிறது — cross-browser consistency தருகிறது.' },
      ],
      summary:
        'React events user interactions handle செய்கின்றன — camelCase syntax (onClick, onChange, onSubmit). Event handler functions `{}` மூலம் pass செய்யப்படுகின்றன. Event object target value, preventDefault போன்ற தகவல் தருகிறது.',
      keyPoints: [
        'Events camelCase: onClick, onChange, onSubmit',
        'Event handler = function, `{}` மூலம் pass',
        '`e.target.value` = input value',
        '`e.preventDefault()` = default behavior தடுக்க',
        'Arguments: `() => handler(id)`',
      ],
    },
    {
      number: 7,
      title: 'Hooks: useState',
      titleEn: 'Hooks: useState',
      introduction:
        'Hooks என்பது React 16.8-ல் அறிமுகப்படுத்தப்பட்ட feature ஆகும். இவை function components-ல் state மற்றும் lifecycle features பயன்படுத்த உதவுகின்றன. useState என்பது மிக அடிப்படையான hook ஆகும்.',
      objectives: [
        'React Hooks என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'useState hook மூலம் state manage செய்ய',
        'Hooks-ன் rules அறிந்துகொள்ள',
      ],
      notes:
        'Hooks என்பது function components-ல் state மற்றும் other React features பயன்படுத்த உதவும் special functions ஆகும். useState என்பது முதல் மற்றும் மிக அடிப்படையான hook — இது component-ல் state variable create செய்கிறது. Syntax: `const [state, setState] = useState(initialValue)`. initialValue எந்த data type-ஆகவும் இருக்கலாம் — string, number, boolean, array, object. Object state update செய்யும்போது spread operator பயன்படுத்தவும் — `setState({ ...state, name: "new" })`. Hooks-ன் rules: hooks top-level-ல் மட்டும் call செய்ய வேண்டும் (loops, conditions-ல் அல்ல), function components-ல் மட்டும் பயன்படுத்தவும். Hooks ஒவ்வொரு render-லும் அதே வரிசையில் call ஆக வேண்டும் — React இதன் மூலம் state track செய்கிறது.',
      explanation: [
        "`import { useState } from 'react'` மூலம் hook import செய்யவும்.",
        '`const [count, setCount] = useState(0)` — state variable create.',
        'State update — `setCount(5)` அல்லது `setCount(prev => prev + 1)`.',
        'Object state update — `setUser({ ...user, name: "new" })`.',
        'Hooks top-level-ல் மட்டும் call செய்யவும் — conditions, loops-ல் அல்ல.',
      ],
      examples: [
        {
          title: 'கவுண்டர் ஆப்பு',
          content: 'ஒரு counter-ல் count state useState மூலம் manage செய்யப்படுகிறது — increment/decrement பொத்தான் state மாற்றுகிறது.',
        },
        {
          title: 'பயனர் படிவம்',
          content: 'பயர் பதிவு படிவத்தில் name, email, password ஒவ்வொன்றும் தனி useState அல்லது ஒரே object state-ல் manage செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>எண்: {count}</h2>
      <button onClick={() => setCount(count + 1)}>கூட்டு</button>
      <button onClick={() => setCount(count - 1)}>குறை</button>
      <button onClick={() => setCount(0)}>மீட்டமை</button>
    </div>
  );
}`,
          output: 'எண்: 0  [கூட்டு] [குறை] [மீட்டமை]',
        },
        {
          language: 'jsx',
          code: `import { useState } from 'react';

function UserForm() {
  const [user, setUser] = useState({ name: '', email: '' });
  return (
    <div>
      <input
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        placeholder="பெயர்"
      />
      <input
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="மின்னஞ்சல்"
      />
      <p>பெயர்: {user.name}, மின்னஞ்சல்: {user.email}</p>
    </div>
  );
}`,
          output: '[பெயர் input] [மின்னஞ்சல் input] — தட்டச்பு real-time காட்டப்படும்',
        },
      ],
      practice: [
        'ஒரு counter useState மூலம் உருவாக்கி increment, decrement, reset சேர்க்கவும்.',
        'ஒரு object state useState மூலம் manage செய்து spread operator பயன்படுத்தவும்.',
        'ஒரு toggle button (show/hide) useState boolean மூலம் உருவாக்கவும்.',
      ],
      assignment: 'ஒரு மாணவர் படிவம் உருவாக்கவும் — name, age, grade useState object state-ல் manage செய்து, submit செய்தால் display செய்ய.',
      interviewQuestions: [
        'React Hooks என்றால் என்ன?',
        'useState hook-ன் rules யாவை?',
        'Object state update செய்ய spread operator ஏன் தேவை?',
      ],
      faqs: [
        { q: 'Hooks class components-ல் பயன்படுத்தலாமா?', a: 'கூடாது. Hooks function components-ல் மட்டுமே பயன்படுத்தலாம்.' },
        { q: 'useState-ன் initial value function ஆக இருக்கலாமா?', a: 'ஆம், lazy initialization — `useState(() => expensiveComputation())` — expensive computation ஒரு முறை மட்டும் run ஆகும்.' },
      ],
      summary:
        'useState என்பது function components-ல் state manage செய்யும் React hook ஆகும். இது `[state, setState]` pair return செய்கிறது. Object state update spread operator தேவை. Hooks top-level-ல் மட்டும் call செய்ய வேண்டும்.',
      keyPoints: [
        'Hooks = function components-ல் state/lifecycle features',
        '`useState(initial)` → `[value, setValue]`',
        'Object update: `{ ...obj, key: newValue }`',
        'Rules: top-level only, function components only',
        'Lazy init: `useState(() => compute())`',
      ],
    },
    {
      number: 8,
      title: 'Hooks: useEffect',
      titleEn: 'Hooks: useEffect',
      introduction:
        'useEffect என்பது React-ன் முக்கிய hook ஆகும். இது component-ல் side effects perform செய்ய உதவுகிறது — data fetching, subscriptions, timers, DOM manipulation. இது class components-ன் lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount) க்கு சமம்.',
      objectives: [
        'useEffect hook பயன்படுத்த',
        'Dependency array புரிந்துகொள்ள',
        'Cleanup function பயன்படுத்த',
      ],
      notes:
        'useEffect என்பது component render ஆன பிறகு side effects perform செய்யும் hook ஆகும். Syntax: `useEffect(() => { ... }, [dependencies])`. முதல் argument ஒரு function (effect), இரண்டாவது argument dependency array. Dependency array காலியாக இருந்தால் (`[]`) effect mount ஆகும்போது மட்டும் ஒரு முறை run ஆகும். Array இல்லாமல் இருந்தால் ஒவ்வொரு render-லும் run ஆகும். Array-ல் variables இருந்தால், அவை மாறும்போது மட்டும் effect run ஆகும். Cleanup function return செய்தால் component unmount ஆகும்போது அல்லது next effect run ஆகும் முன் cleanup நிகழும் — இது timers, subscriptions clear செய்ய பயன்படுகிறது. Data fetching API calls useEffect-ல் perform செய்யப்படுகின்றன. Effect-க்குள் async function நேரடியாக await செய்ய கூடாது — உள்ளே ஒரு async function define செய்து call செய்யவும்.',
      explanation: [
        '`useEffect(() => { ... })` — ஒவ்வொரு render-லும் run.',
        '`useEffect(() => { ... }, [])` — mount ஆகும்போது மட்டும் ஒரு முறை.',
        '`useEffect(() => { ... }, [dep])` — dep மாறும்போது மட்டும்.',
        'Cleanup: `return () => clearInterval(timer)` — unmount ஆகும்போது clear.',
        'Async: effect-க்குள் `async function fetchData() { ... }` define செய்து call.',
      ],
      examples: [
        {
          title: 'API data fetch',
          content: 'Component mount ஆகும்போது API-ல் இருந்து data fetch செய்து state-ல் store செய்ய useEffect with empty dependency array பயன்படுத்தலாம்.',
        },
        {
          title: 'Timer',
          content: 'ஒரு countdown timer setInterval மூலம் useEffect-ல் set செய்து, cleanup function return செய்து unmount ஆகும்போது clearInterval செய்யலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return <h2>நேரம்: {seconds} விநாடிகள்</h2>;
}`,
          output: 'நேரம்: 0 விநாடிகள் — ஒவ்வொரு விநாடியும் 1 கூடும்',
        },
        {
          language: 'jsx',
          code: `import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch('https://api.example.com/users');
      const data = await res.json();
      setUsers(data);
      setLoading(false);
    }
    fetchUsers();
  }, []);

  if (loading) return <p>ஏற்றுகிறது...</p>;
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}`,
          output: 'ஏற்றுகிறது... → [பயனர் பட்டியல் API-ல் இருந்து]',
        },
      ],
      practice: [
        'ஒரு timer useEffect மூலம் உருவாக்கி cleanup function return செய்யவும்.',
        'Component mount ஆகும்போது console.log காட்டும் effect எழுதவும்.',
        'API-ல் இருந்து data fetch செய்ய useEffect பயன்படுத்தவும்.',
      ],
      assignment: 'ஒரு window resize listener உருவாக்கவும் — useEffect-ல் event listener add செய்து, cleanup-ல் remove செய்யவும், window width state-ல் காட்டவும்.',
      interviewQuestions: [
        'useEffect என்றால் என்ன?',
        'Dependency array காலியாக இருந்தால் என்ன நிகழ்கிறது?',
        'useEffect-ல் cleanup function ஏன் தேவை?',
      ],
      faqs: [
        { q: 'useEffect-ல் async நேரடியாக பயன்படுத்தலாமா?', a: 'கூடாது. Effect function async ஆக இருக்க கூடாது — உள்ளே தனி async function define செய்து call செய்யவும்.' },
        { q: 'ஒரு component-ல் பல useEffect பயன்படுத்தலாமா?', a: 'ஆம். வெவ்வேறு side effects தனித்தனி useEffect-ல் எழுதுவது நல்ல practice.' },
      ],
      summary:
        'useEffect component-ல் side effects (data fetch, timers, subscriptions) perform செய்யும் hook ஆகும். Dependency array effect run ஆகும் நிபந்தனை தீர்மானிக்கிறது. Cleanup function resources clear செய்கிறது.',
      keyPoints: [
        'useEffect = side effects perform',
        '`[]` = mount ஆகும்போது மட்டும்',
        '`[dep]` = dep மாறும்போது மட்டும்',
        'Cleanup: `return () => cleanup()`',
        'Async: உள்ளே தனி async function define',
      ],
    },
    {
      number: 9,
      title: 'Routing',
      titleEn: 'Routing',
      introduction:
        'React-ல் routing என்பது வெவ்வேறு pages/views-க்கு இடையே navigate செய்ய உதவுகிறது. React itself routing வழங்காது — React Router என்ற third-party library பயன்படுத்தப்படுகிறது. Single Page Application (SPA)-ல் page reload இல்லாமல் routing நிகழ்கிறது.',
      objectives: [
        'React Router install மற்றும் setup செய்ய',
        'Routes, Route, Link components பயன்படுத்த',
        'URL parameters மற்றும் nested routes புரிந்துகொள்ள',
      ],
      notes:
        'React Router என்பது React-ல் routing manage செய்யும் standard library ஆகும். Install: `npm install react-router-dom`. முக்கிய components: `BrowserRouter` (app wrapper), `Routes` (route container), `Route` (individual route), `Link` (navigation without reload), `useParams` (URL parameters access), `useNavigate` (programmatic navigation). Route define: `<Route path="/about" element={<About />} />`. Link: `<Link to="/about">எங்களை பற்றி</Link>`. URL parameters: `<Route path="/user/:id" element={<User />} />` — User component-ல் `useParams()` மூலம் id access. Nested routes parent Route-க்குள் child Routes அமைக்கலாம். SPA routing page reload இல்லாமல் client-side-ல் நிகழ்கிறது — இது fast user experience தருகிறது. React Router v6 syntax simple மற்றும் declarative ஆகும்.',
      explanation: [
        '`npm install react-router-dom` மூலம் library install செய்யவும்.',
        'App-ஐ `BrowserRouter` மூலம் wrap செய்யவும்.',
        '`Routes` க்குள் `Route` define செய்ய — `path` மற்றும் `element`.',
        'Navigation `Link to="/path"` பயன்படுத்தவும் — reload இல்லாமல் navigate.',
        'URL params `useParams()` hook மூலம் access செய்யவும்.',
      ],
      examples: [
        {
          title: 'கல்வி தளம்',
          content: 'தமிழ்மதி தளத்தில் Home, Courses, Lessons, About pages — ஒவ்வொன்றும் தனி Route, navigation Link மூலம்.',
        },
        {
          title: 'பயனர் சுயவிவரம்',
          content: '`/user/:id` route மூலம் ஒவ்வொரு பயருக்கும் தனி profile page — useParams() மூலம் id பெற்று data fetch.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return <h1>முகப்பு</h1>;
}
function About() {
  return <h1>எங்களை பற்றி</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">முகப்பு</Link>
        <Link to="/about">எங்களை பற்றி</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`,
          output: '[முகப்பு] [எங்களை பற்றி] — Link click செய்தால் page switch (reload இல்லாமல்)',
        },
        {
          language: 'jsx',
          code: `import { useParams } from 'react-router-dom';

function User() {
  const { id } = useParams();
  return <h1>பயனர் ID: {id}</h1>;
}

// Route: <Route path="/user/:id" element={<User />} />
// URL: /user/42 → பயனர் ID: 42`,
          output: 'URL /user/42 → பயனர் ID: 42',
        },
      ],
      practice: [
        'React Router install செய்து Home, About, Contact மூன்று routes உருவாக்கவும்.',
        'Navigation bar Link components கொண்டு உருவாக்கவும்.',
        '`/user/:id` route உருவாக்கி useParams() மூலம் id display செய்யவும்.',
      ],
      assignment: 'ஒரு சிறிய blog தளம் உருவாக்கவும் — Home (post list), Post detail (`/post/:id`), About pages, React Router மூலம் navigate.',
      interviewQuestions: [
        'React Router என்றால் என்ன?',
        'Link மற்றும் `<a>` tag வேறுபாடு என்ன?',
        'useParams hook பயன் என்ன?',
      ],
      faqs: [
        { q: 'BrowserRouter மற்றும் HashRouter வேறுபாடு?', a: 'BrowserRouter clean URLs (/about) பயன்படுத்தும், HashRouter (#/about) hash பயன்படுத்தும் — எளிய hosting-க்கு HashRouter.' },
        { q: 'SPA-ல் routing page reload இல்லாமல் எப்படி?', a: 'React Router History API பயன்படுத்தி URL மாற்றுகிறது, JavaScript-ல் component switch செய்கிறது — full reload இல்லை.' },
      ],
      summary:
        'React Router என்பது React-ல் client-side routing manage செய்யும் library ஆகும். BrowserRouter, Routes, Route, Link components முக்கியம். URL parameters useParams() hook மூலம் access. SPA routing page reload இல்லாமல் fast navigation தருகிறது.',
      keyPoints: [
        'React Router = client-side routing library',
        '`npm install react-router-dom`',
        'BrowserRouter, Routes, Route, Link',
        'URL params: `useParams()`',
        'SPA = page reload இல்லாமல் navigation',
      ],
    },
    {
      number: 10,
      title: 'React மேம்பட்ட அம்சங்கள்',
      titleEn: 'React Advanced Features',
      introduction:
        'React-ல் பல advanced features உள்ளன — Context API (global state), useReducer (complex state), useMemo/useCallback (performance optimization), React.memo, custom hooks, error boundaries. இவை large applications-ல் முக்கியம்.',
      objectives: [
        'Context API மூலம் global state manage செய்ய',
        'useMemo, useCallback, React.memo performance optimization புரிந்துகொள்ள',
        'Custom hooks create செய்ய',
      ],
      notes:
        'Context API என்பது prop drilling தவிர்த்து global state share செய்யும் React feature ஆகும் — `createContext`, `Provider`, `useContext`. useReducer என்பது complex state logic manage செய்யும் hook — Redux போன்ற pattern, `reducer` function மற்றும் `dispatch`. useMemo expensive calculations cache செய்து re-calculation தவிர்க்கிறது — `useMemo(() => compute(), [deps])`. useCallback function references cache செய்கிறது — child component re-render தவிர்க்க. React.memo component memoize செய்து props மாறாவிட்டால் re-render தவிர்க்கிறது. Custom hooks reusable logic encapsulate செய்கின்றன — `useFetch`, `useLocalStorage` போன்ற. Error boundaries component errors catch செய்து fallback UI காட்டுகின்றன. Code splitting React.lazy மற்றும் Suspense மூலம் large bundles split செய்யப்படுகின்றன — initial load fast. Performance optimization எப்போதும் premature ஆக செய்ய கூடாது — தேவையான இடங்களில் மட்டும்.',
      explanation: [
        'Context API: `createContext` → `Provider` → `useContext` — global state share.',
        'useMemo: `useMemo(() => expensiveCalc(a, b), [a, b])` — cache calculation.',
        'useCallback: `useCallback(() => handler(), [deps])` — cache function reference.',
        'React.memo: `export default React.memo(MyComponent)` — props மாறாவிட்டால் skip render.',
        'Custom hook: `function useWindowSize() { ... return { width, height } }` — reusable logic.',
      ],
      examples: [
        {
          title: 'Theme context',
          content: 'ஒரு ThemeContext create செய்து app முழுவதும் dark/light theme share செய்யலாம் — prop drilling இல்லாமல்.',
        },
        {
          title: 'Data fetch hook',
          content: 'ஒரு `useFetch(url)` custom hook create செய்து data, loading, error state reusable ஆக எல்லா components-ல் பயன்படுத்தலாம்.',
        },
      ],
      codeExamples: [
        {
          language: 'jsx',
          code: `import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div>
      <p>Theme: {theme}</p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle
      </button>
    </div>
  );
}`,
          output: 'Theme: light [Toggle] — click செய்தால் dark/light switch',
        },
        {
          language: 'jsx',
          code: `import { useMemo, useState } from 'react';

function ExpensiveList({ items }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);
  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      <ul>
        {filtered.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}`,
          output: '[search input] — filter செய்யப்பட்ட list, useMemo cache மூலம் optimized',
        },
      ],
      practice: [
        'ஒரு ThemeContext create செய்து dark/light toggle உருவாக்கவும்.',
        'useMemo பயன்படுத்தி ஒரு filtered list optimize செய்யவும்.',
        'ஒரு `useFetch(url)` custom hook create செய்து data, loading, error return செய்யவும்.',
      ],
      assignment: 'ஒரு custom hook `useLocalStorage(key, initialValue)` create செய்யவும் — useState போன்றதே ஆனால் localStorage-ல் data persist செய்யும்.',
      interviewQuestions: [
        'Context API என்றால் என்ன? prop drilling தவிர்க்க எப்படி?',
        'useMemo மற்றும் useCallback வேறுபாடு என்ன?',
        'Custom hook என்றால் என்ன? உதாரணம் தரவும்.',
      ],
      faqs: [
        { q: 'useMemo எப்போது பயன்படுத்த வேண்டும்?', a: 'Expensive calculations மற்றும் dependencies மாறாத போது re-calculation தவிர்க்க. எளிய calculations-க்கு தேவையில்லை.' },
        { q: 'Context API Redux-ஐ replace செய்யுமா?', a: 'சிறிய applications-க்கு ஆம். Large applications-ல் Redux better tooling, middleware, devtools வழங்குகிறது.' },
      ],
      summary:
        'React advanced features: Context API (global state), useMemo/useCallback (performance), React.memo, custom hooks (reusable logic), error boundaries, code splitting. இவை large applications-ல் performance மற்றும் maintainability மேம்படுத்துகின்றன.',
      keyPoints: [
        'Context API = global state, prop drilling தவிர்க்க',
        'useMemo = expensive calc cache',
        'useCallback = function reference cache',
        'React.memo = component memoize',
        'Custom hooks = reusable logic (`useXxx`)',
      ],
    },
  ],
};
