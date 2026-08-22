import type { QuizQuestion } from '@/types';

export const machineLearningQuizQuestions: QuizQuestion[] = [
  {
    "id": "ml-l1-q1",
    "type": "mcq",
    "question": "Machine Learning (ML) என்றால் என்ன?",
    "options": [
      "கணினியை data-லிருந்து தானாக கற்கச் செய்யும் தொழில்நுட்பம்",
      "கணினியை வேகமாக இயக்கும் தொழில்நுட்பம்",
      "Hardware-ஐ repair செய்யும் முறை",
      "Internet connection ஏற்படுத்தும் முறை"
    ],
    "correctAnswer": "கணினியை data-லிருந்து தானாக கற்கச் செய்யும் தொழில்நுட்பம்",
    "explanation": "ML என்பது கணினியை தரவிலிருந்து (data) தானாக pattern கண்டறிந்து கற்கச் செய்யும் தொழில்நுட்பம்."
  },
  {
    "id": "ml-l1-q2",
    "type": "mcq",
    "question": "ML-ன் மூன்று முக்கிய வகைகள் யாவை?",
    "options": [
      "Supervised, Unsupervised, Reinforcement",
      "Fast, Slow, Medium",
      "Static, Dynamic, Hybrid",
      "Simple, Complex, Advanced"
    ],
    "correctAnswer": "Supervised, Unsupervised, Reinforcement",
    "explanation": "ML-ன் மூன்று முக்கிய வகைகள்: Supervised Learning, Unsupervised Learning, Reinforcement Learning."
  },
  {
    "id": "ml-l1-q3",
    "type": "mcq",
    "question": "Supervised Learning-ல் data எப்படி இருக்கும்?",
    "options": [
      "Label செய்யப்பட்ட data (input + output)",
      "Label இல்லாத data",
      "Reward மட்டும் கொண்ட data",
      "Random data"
    ],
    "correctAnswer": "Label செய்யப்பட்ட data (input + output)",
    "explanation": "Supervised Learning-ல் input மற்றும் அதற்கான output (label) கொடுக்கப்படும்."
  },
  {
    "id": "ml-l1-q4",
    "type": "mcq",
    "question": "Customer segmentation என்பது எந்த வகை ML-க்கு உதாரணம்?",
    "options": [
      "Unsupervised Learning",
      "Supervised Learning",
      "Reinforcement Learning",
      "Traditional Programming"
    ],
    "correctAnswer": "Unsupervised Learning",
    "explanation": "Customer segmentation-ல் label இல்லாத data-வை பயன்படுத்தி pattern கண்டறிவதால் இது Unsupervised Learning."
  },
  {
    "id": "ml-l1-q5",
    "type": "mcq",
    "question": "Reinforcement Learning-ல் கணினி எப்படி கற்றுக்கொள்கிறது?",
    "options": [
      "Reward/penalty மூலம்",
      "Label செய்யப்பட்ட data மூலம்",
      "Clustering மூலம்",
      "Random guessing மூலம்"
    ],
    "correctAnswer": "Reward/penalty மூலம்",
    "explanation": "Reinforcement Learning-ல் agent செயல்பாட்டுக்கு reward அல்லது penalty கிடைக்கும், அதன் மூலம் கற்றுக்கொள்ளும்."
  },
  {
    "id": "ml-l1-q6",
    "type": "mcq",
    "question": "K-Means Clustering எந்த வகை ML algorithm?",
    "options": [
      "Unsupervised Learning",
      "Supervised Learning",
      "Reinforcement Learning",
      "Deep Learning மட்டும்"
    ],
    "correctAnswer": "Unsupervised Learning",
    "explanation": "K-Means Clustering label இல்லாத data-வை குழுப்படுத்த பயன்படும் Unsupervised Learning algorithm."
  },
  {
    "id": "ml-l1-q7",
    "type": "mcq",
    "question": "ML workflow-ன் சரியான வரிசை எது?",
    "options": [
      "Data Collection → Preprocessing → Feature Engineering → Model Selection → Training → Evaluation → Deployment",
      "Deployment → Training → Data Collection",
      "Training → Deployment → Data Collection",
      "Evaluation → Data Collection → Training"
    ],
    "correctAnswer": "Data Collection → Preprocessing → Feature Engineering → Model Selection → Training → Evaluation → Deployment",
    "explanation": "ML workflow முதலில் data collect செய்து, படிப்படியாக training, evaluation, deployment வரை செல்லும்."
  },
  {
    "id": "ml-l1-q8",
    "type": "mcq",
    "question": "Traditional Programming மற்றும் ML இடையேயான முக்கிய வேறுபாடு என்ன?",
    "options": [
      "Traditional: data+rules→answer; ML: data+answer→rules",
      "இரண்டும் ஒன்றே",
      "Traditional-ல் data தேவையில்லை",
      "ML-ல் rules நாமே எழுத வேண்டும்"
    ],
    "correctAnswer": "Traditional: data+rules→answer; ML: data+answer→rules",
    "explanation": "Traditional programming-ல் rule-ஐ நாமே எழுதுவோம், ML-ல் கணினி data மற்றும் answer-ஐ கொண்டு rule-ஐ தானாக கற்கும்."
  },
  {
    "id": "ml-l1-q9",
    "type": "mcq",
    "question": "Chess AI மற்றும் Self-driving car ஆகியவை எந்த வகை ML-க்கு உதாரணங்கள்?",
    "options": [
      "Reinforcement Learning",
      "Supervised Learning",
      "Unsupervised Learning",
      "Traditional Programming"
    ],
    "correctAnswer": "Reinforcement Learning",
    "explanation": "Chess AI மற்றும் Self-driving car reward/penalty அடிப்படையில் trial-and-error மூலம் கற்றுக்கொள்ளும் Reinforcement Learning உதாரணங்கள்."
  },
  {
    "id": "ml-l1-q10",
    "type": "mcq",
    "question": "ML-க்கு பொதுவாக பயன்படுத்தப்படும் Python library எது?",
    "options": [
      "scikit-learn",
      "React",
      "Express",
      "Bootstrap"
    ],
    "correctAnswer": "scikit-learn",
    "explanation": "scikit-learn என்பது ML model-களை உருவாக்க பயன்படும் பிரபலமான Python library."
  },
  {
    "id": "ml-l2-q1",
    "type": "mcq",
    "question": "Supervised Learning-ல் மாடல் எதை கற்றுக்கொள்கிறது?",
    "options": [
      "Input → Output mapping-ஐ",
      "Data-வை குழுப்படுத்துவதை",
      "Reward maximize செய்வதை",
      "Random pattern-ஐ"
    ],
    "correctAnswer": "Input → Output mapping-ஐ",
    "explanation": "Supervised Learning-ல் labeled data கொடுத்து input-லிருந்து output predict செய்யும் mapping கற்கப்படும்."
  },
  {
    "id": "ml-l2-q2",
    "type": "mcq",
    "question": "Classification-ன் output வகை என்ன?",
    "options": [
      "Category (discrete)",
      "Number (continuous)",
      "Reward score",
      "Random string"
    ],
    "correctAnswer": "Category (discrete)",
    "explanation": "Classification-ல் output ஒரு category ஆக இருக்கும், உதாரணமாக spam/ham."
  },
  {
    "id": "ml-l2-q3",
    "type": "mcq",
    "question": "Regression-ன் output வகை என்ன?",
    "options": [
      "Number (continuous)",
      "Category",
      "Boolean மட்டும்",
      "Text label மட்டும்"
    ],
    "correctAnswer": "Number (continuous)",
    "explanation": "Regression-ல் வீட்டு விலை, வெப்பநிலை போன்ற தொடர்ச்சியான எண் மதிப்புகள் predict செய்யப்படும்."
  },
  {
    "id": "ml-l2-q4",
    "type": "mcq",
    "question": "Email spam detection எந்த வகைக்கு உதாரணம்?",
    "options": [
      "Classification",
      "Regression",
      "Clustering",
      "Association Rule"
    ],
    "correctAnswer": "Classification",
    "explanation": "Spam/ham என்பது category output என்பதால் இது Classification உதாரணம்."
  },
  {
    "id": "ml-l2-q5",
    "type": "mcq",
    "question": "Features மற்றும் Labels-ன் வரையறை என்ன?",
    "options": [
      "Features = input variables, Labels = output",
      "Features = output, Labels = input",
      "இரண்டும் ஒன்றே",
      "Features training-க்கு மட்டும், Labels test-க்கு மட்டும்"
    ],
    "correctAnswer": "Features = input variables, Labels = output",
    "explanation": "Features என்பது model-க்கு கொடுக்கப்படும் input variables, Labels என்பது predict செய்ய வேண்டிய output."
  },
  {
    "id": "ml-l2-q6",
    "type": "mcq",
    "question": "Training set மற்றும் Test set-ஐ ஏன் பிரிக்க வேண்டும்?",
    "options": [
      "Model-ஐ புதிய data-வில் evaluate செய்ய",
      "Data-வை குறைக்க",
      "Model வேகமாக இயங்க",
      "Feature engineering செய்ய"
    ],
    "correctAnswer": "Model-ஐ புதிய data-வில் evaluate செய்ய",
    "explanation": "Test set model புதிய, பார்க்காத data-வில் எப்படி செயல்படுகிறது என்பதை மதிப்பீடு செய்ய பயன்படும்."
  },
  {
    "id": "ml-l2-q7",
    "type": "mcq",
    "question": "Logistic Regression உண்மையில் என்ன வகை algorithm?",
    "options": [
      "Classification algorithm",
      "Regression algorithm மட்டும்",
      "Clustering algorithm",
      "Reinforcement algorithm"
    ],
    "correctAnswer": "Classification algorithm",
    "explanation": "பெயரில் Regression இருந்தாலும், Logistic Regression category output predict செய்யும் Classification algorithm."
  },
  {
    "id": "ml-l2-q8",
    "type": "mcq",
    "question": "Supervised Learning-ன் முக்கிய தீமை என்ன?",
    "options": [
      "Label செய்யப்பட்ட data தேவை (அதிக நேரம், செலவு)",
      "Data தேவையில்லை",
      "Prediction செய்ய முடியாது",
      "மிகவும் எளிதானது"
    ],
    "correctAnswer": "Label செய்யப்பட்ட data தேவை (அதிக நேரம், செலவு)",
    "explanation": "Labeled data தயார் செய்வது அதிக நேரம் மற்றும் செலவை எடுத்துக்கொள்ளும் என்பது Supervised Learning-ன் தீமை."
  },
  {
    "id": "ml-l2-q9",
    "type": "mcq",
    "question": "வீட்டு அளவு கொடுத்து விலையை predict செய்வது எந்த வகை problem?",
    "options": [
      "Regression",
      "Classification",
      "Clustering",
      "Association"
    ],
    "correctAnswer": "Regression",
    "explanation": "விலை என்பது continuous number என்பதால் இது Regression problem."
  },
  {
    "id": "ml-l2-q10",
    "type": "mcq",
    "question": "Decision Tree, SVM, Random Forest ஆகியவை எந்த வகை algorithm-களுக்கு உதாரணங்கள்?",
    "options": [
      "Supervised Learning algorithms",
      "Unsupervised Learning algorithms",
      "Reinforcement Learning algorithms",
      "Feature Scaling techniques"
    ],
    "correctAnswer": "Supervised Learning algorithms",
    "explanation": "Decision Tree, SVM, Random Forest ஆகியவை labeled data கொண்டு train செய்யப்படும் Supervised Learning algorithm-கள்."
  },
  {
    "id": "ml-l3-q1",
    "type": "mcq",
    "question": "Unsupervised Learning-ல் data எப்படி இருக்கும்?",
    "options": [
      "Label இல்லாத data",
      "Label செய்யப்பட்ட data",
      "Reward கொண்ட data",
      "Empty data"
    ],
    "correctAnswer": "Label இல்லாத data",
    "explanation": "Unsupervised Learning-ல் output label கொடுக்கப்படாமல் input data மட்டும் கொடுக்கப்படும்."
  },
  {
    "id": "ml-l3-q2",
    "type": "mcq",
    "question": "Clustering-ன் நோக்கம் என்ன?",
    "options": [
      "ஒத்த data-வை குழுப்படுத்துதல்",
      "Data-வை label செய்தல்",
      "Reward maximize செய்தல்",
      "Feature-களை நீக்குதல்"
    ],
    "correctAnswer": "ஒத்த data-வை குழுப்படுத்துதல்",
    "explanation": "Clustering algorithm ஒத்த பண்புகள் கொண்ட data-வை ஒன்றாக குழுப்படுத்தும்."
  },
  {
    "id": "ml-l3-q3",
    "type": "mcq",
    "question": "PCA (Principal Component Analysis) எதற்கு பயன்படுகிறது?",
    "options": [
      "Dimensionality Reduction",
      "Clustering",
      "Classification",
      "Reinforcement Learning"
    ],
    "correctAnswer": "Dimensionality Reduction",
    "explanation": "PCA அதிக features-ஐ குறைத்து முக்கிய features-ஐ மட்டும் எடுக்க பயன்படும்."
  },
  {
    "id": "ml-l3-q4",
    "type": "mcq",
    "question": "Apriori algorithm எதற்கு பயன்படுகிறது?",
    "options": [
      "Association Rule mining",
      "Clustering",
      "Regression",
      "Deep Learning"
    ],
    "correctAnswer": "Association Rule mining",
    "explanation": "Apriori algorithm ஒன்றாக வாங்கப்படும் பொருட்களை கண்டறிய (market basket analysis) பயன்படும்."
  },
  {
    "id": "ml-l3-q5",
    "type": "mcq",
    "question": "\"bread வாங்குபவர் butter-உம் வாங்குவார்\" என்பது எந்த வகை உதாரணம்?",
    "options": [
      "Association Rule",
      "Classification",
      "Regression",
      "Reinforcement Learning"
    ],
    "correctAnswer": "Association Rule",
    "explanation": "இது market basket analysis-க்கான Association Rule உதாரணம்."
  },
  {
    "id": "ml-l3-q6",
    "type": "mcq",
    "question": "K-Means algorithm எந்த வகை ML-க்கு சொந்தமானது?",
    "options": [
      "Unsupervised Learning - Clustering",
      "Supervised Learning - Regression",
      "Reinforcement Learning",
      "Association Rule"
    ],
    "correctAnswer": "Unsupervised Learning - Clustering",
    "explanation": "K-Means data-வை K குழுக்களாக பிரிக்கும் Unsupervised Clustering algorithm."
  },
  {
    "id": "ml-l3-q7",
    "type": "mcq",
    "question": "Unsupervised Learning-ன் முக்கிய தீமை என்ன?",
    "options": [
      "Prediction செய்ய முடியாது, pattern மட்டும் கண்டறியும்",
      "Label தேவை",
      "மிகவும் slow ஆனது",
      "Data தேவையில்லை"
    ],
    "correctAnswer": "Prediction செய்ய முடியாது, pattern மட்டும் கண்டறியும்",
    "explanation": "Unsupervised Learning label இல்லாததால் நேரடி prediction செய்ய முடியாது, ஆனால் pattern கண்டறியும்."
  },
  {
    "id": "ml-l3-q8",
    "type": "mcq",
    "question": "K-Means-ல் சிறந்த K மதிப்பை எப்படி தேர்வு செய்யலாம்?",
    "options": [
      "Elbow method அல்லது Silhouette score மூலம்",
      "Random ஆக தேர்வு செய்வதன் மூலம்",
      "Always K=1 எடுப்பதன் மூலம்",
      "Test set பயன்படுத்தி மட்டும்"
    ],
    "correctAnswer": "Elbow method அல்லது Silhouette score மூலம்",
    "explanation": "Elbow method மற்றும் Silhouette score சிறந்த cluster எண்ணிக்கை (K) தேர்வு செய்ய பயன்படும் நுட்பங்கள்."
  },
  {
    "id": "ml-l3-q9",
    "type": "mcq",
    "question": "Clustering மற்றும் Classification-ன் முக்கிய வேறுபாடு என்ன?",
    "options": [
      "Classification-ல் label உள்ளது, Clustering-ல் label இல்லை",
      "இரண்டும் ஒன்றே",
      "Clustering-ல் label உள்ளது",
      "Classification-ல் label இல்லை"
    ],
    "correctAnswer": "Classification-ல் label உள்ளது, Clustering-ல் label இல்லை",
    "explanation": "Classification predefined category-ஐ பயன்படுத்துகிறது, Clustering தானாக குழுப்படுத்துகிறது."
  },
  {
    "id": "ml-l3-q10",
    "type": "mcq",
    "question": "1000 features-ஐ 2 features-ஆக குறைத்து visualize செய்ய எந்த algorithm பயன்படும்?",
    "options": [
      "PCA",
      "K-Means",
      "Apriori",
      "Decision Tree"
    ],
    "correctAnswer": "PCA",
    "explanation": "PCA அதிக dimension-கள் கொண்ட data-வை குறைந்த dimension-ஆக மாற்ற பயன்படும்."
  },
  {
    "id": "ml-l4-q1",
    "type": "mcq",
    "question": "Reinforcement Learning (RL) என்றால் என்ன?",
    "options": [
      "Agent trial-and-error மூலம் reward/penalty வழியாக கற்பது",
      "Labeled data மூலம் கற்பது",
      "Label இல்லாத data-வில் pattern கண்டறிதல்",
      "Data-வை நேரடியாக store செய்தல்"
    ],
    "correctAnswer": "Agent trial-and-error மூலம் reward/penalty வழியாக கற்பது",
    "explanation": "RL-ல் agent environment-ல் action எடுத்து, reward/penalty மூலம் trial-and-error முறையில் கற்றுக்கொள்கிறது."
  },
  {
    "id": "ml-l4-q2",
    "type": "mcq",
    "question": "RL-ல் Agent என்றால் என்ன?",
    "options": [
      "கற்பவன் (decision எடுப்பவர்)",
      "சூழல்",
      "பரிசு",
      "தற்போதைய நிலை"
    ],
    "correctAnswer": "கற்பவன் (decision எடுப்பவர்)",
    "explanation": "Agent என்பது environment-ல் action எடுத்து கற்றுக்கொள்பவர்."
  },
  {
    "id": "ml-l4-q3",
    "type": "mcq",
    "question": "Q-Learning algorithm எதை உருவாக்குகிறது?",
    "options": [
      "Q-table (state-action value)",
      "Cluster centers",
      "Decision tree",
      "Association rules"
    ],
    "correctAnswer": "Q-table (state-action value)",
    "explanation": "Q-Learning ஒவ்வொரு state-action pair-க்கும் value கொண்ட Q-table உருவாக்குகிறது."
  },
  {
    "id": "ml-l4-q4",
    "type": "mcq",
    "question": "Deep Q-Network (DQN) என்பது Q-table-க்கு பதிலாக எதை பயன்படுத்துகிறது?",
    "options": [
      "Neural Network",
      "Decision Tree",
      "K-Means",
      "PCA"
    ],
    "correctAnswer": "Neural Network",
    "explanation": "DQN Q-table-க்கு பதில் Neural Network பயன்படுத்தி Q-value predict செய்கிறது."
  },
  {
    "id": "ml-l4-q5",
    "type": "mcq",
    "question": "AlphaGo எந்த தொழில்நுட்பங்களை பயன்படுத்தியது?",
    "options": [
      "Reinforcement Learning + Deep Learning",
      "Supervised Learning மட்டும்",
      "Clustering மட்டும்",
      "Association Rules"
    ],
    "correctAnswer": "Reinforcement Learning + Deep Learning",
    "explanation": "AlphaGo RL மற்றும் Deep Learning இணைத்து மில்லியன் self-play games மூலம் கற்றது."
  },
  {
    "id": "ml-l4-q6",
    "type": "mcq",
    "question": "Exploration vs Exploitation tradeoff என்றால் என்ன?",
    "options": [
      "புதிய action முயற்சிப்பதற்கும் தெரிந்த சிறந்த action தேர்வதற்கும் இடையேயான சமநிலை",
      "Data preprocessing முறை",
      "Training/Test split முறை",
      "Feature scaling முறை"
    ],
    "correctAnswer": "புதிய action முயற்சிப்பதற்கும் தெரிந்த சிறந்த action தேர்வதற்கும் இடையேயான சமநிலை",
    "explanation": "Exploration புதிய சாத்தியங்களை ஆராய்கிறது, Exploitation தெரிந்த சிறந்த action-ஐ பயன்படுத்துகிறது; இவற்றுக்கிடையே சமநிலை தேவை."
  },
  {
    "id": "ml-l4-q7",
    "type": "mcq",
    "question": "RL-ன் முக்கிய சவால் எது அல்ல?",
    "options": [
      "Label தேவை",
      "அதிக training time",
      "Exploration vs Exploitation tradeoff",
      "Sparse reward problem"
    ],
    "correctAnswer": "Label தேவை",
    "explanation": "RL-ல் label தேவையில்லை; இது Supervised Learning-ன் தேவை. RL-ன் சவால்கள் training time, exploration-exploitation, sparse reward ஆகும்."
  },
  {
    "id": "ml-l4-q8",
    "type": "mcq",
    "question": "Self-driving car RL மூலம் எப்படி கற்றுக்கொள்கிறது?",
    "options": [
      "சரியான lane-ல் ஓட்டுதல் = reward, விபத்து = penalty வழியாக",
      "Labeled image data மூலம் மட்டும்",
      "Clustering மூலம்",
      "Association rule மூலம்"
    ],
    "correctAnswer": "சரியான lane-ல் ஓட்டுதல் = reward, விபத்து = penalty வழியாக",
    "explanation": "Self-driving car simulation-களில் reward/penalty பெற்று ஓட்ட கற்றுக்கொள்கிறது."
  },
  {
    "id": "ml-l4-q9",
    "type": "mcq",
    "question": "RL மற்றும் Supervised Learning இடையே முக்கிய வேறுபாடு என்ன?",
    "options": [
      "RL-ல் label இல்லை, reward/penalty மூலம் கற்பது; Supervised-ல் label உள்ளது",
      "இரண்டும் ஒன்றே",
      "RL-ல் மட்டும் data தேவை",
      "Supervised-ல் reward பயன்படுத்தப்படும்"
    ],
    "correctAnswer": "RL-ல் label இல்லை, reward/penalty மூலம் கற்பது; Supervised-ல் label உள்ளது",
    "explanation": "Supervised Learning labeled data பயன்படுத்துகிறது; RL trial-and-error மூலம் reward/penalty வழியாக கற்கிறது."
  },
  {
    "id": "ml-l4-q10",
    "type": "mcq",
    "question": "RL workflow-ன் சரியான வரிசை எது?",
    "options": [
      "State பார்த்தல் → Action எடுத்தல் → Reward பெறுதல் → New state → Repeat",
      "Reward → Action → State",
      "Deployment → Training → Testing",
      "Data Collection → Model Selection"
    ],
    "correctAnswer": "State பார்த்தல் → Action எடுத்தல் → Reward பெறுதல் → New state → Repeat",
    "explanation": "Agent state-ஐ பார்த்து action எடுத்து reward பெற்று புதிய state-க்கு செல்லும், இது repeat ஆகும்."
  },
  {
    "id": "ml-l5-q1",
    "type": "mcq",
    "question": "Training set பொதுவாக data-வின் எவ்வளவு சதவீதம் இருக்கும்?",
    "options": [
      "70-80%",
      "10-20%",
      "1-5%",
      "100%"
    ],
    "correctAnswer": "70-80%",
    "explanation": "Training set பொதுவாக மொத்த data-வின் 70-80% ஆக இருக்கும்."
  },
  {
    "id": "ml-l5-q2",
    "type": "mcq",
    "question": "Test set-ன் நோக்கம் என்ன?",
    "options": [
      "Model-ன் performance-ஐ evaluate செய்தல்",
      "Model-ஐ train செய்தல்",
      "Hyperparameter tune செய்தல்",
      "Feature engineering செய்தல்"
    ],
    "correctAnswer": "Model-ன் performance-ஐ evaluate செய்தல்",
    "explanation": "Test set model புதிய data-வில் எப்படி செயல்படுகிறது என்பதை மதிப்பிட பயன்படும்."
  },
  {
    "id": "ml-l5-q3",
    "type": "mcq",
    "question": "Validation set எதற்கு பயன்படுகிறது?",
    "options": [
      "Hyperparameter tune செய்ய",
      "Final model evaluation-க்கு",
      "Data collection-க்கு",
      "Deployment-க்கு"
    ],
    "correctAnswer": "Hyperparameter tune செய்ய",
    "explanation": "Validation set model-ன் hyperparameter-களை tune செய்ய பயன்படும்."
  },
  {
    "id": "ml-l5-q4",
    "type": "mcq",
    "question": "Cross-validation-ல் K-fold எப்படி வேலை செய்கிறது?",
    "options": [
      "Data-வை K பாகங்களாக பிரித்து K-1 train, 1 test — K முறை repeat",
      "Data-வை ஒரே முறை மட்டும் split செய்தல்",
      "Data-வை label செய்தல்",
      "Data-வை clustering செய்தல்"
    ],
    "correctAnswer": "Data-வை K பாகங்களாக பிரித்து K-1 train, 1 test — K முறை repeat",
    "explanation": "K-fold cross-validation-ல் data K பாகங்களாக பிரிக்கப்பட்டு, ஒவ்வொரு முறையும் ஒரு பாகம் test-ஆகவும் மற்றவை train-ஆகவும் பயன்படும்."
  },
  {
    "id": "ml-l5-q5",
    "type": "mcq",
    "question": "Overfitting என்றால் என்ன?",
    "options": [
      "Model training data-வை மனப்பாடம் செய்து, புதிய data-வில் தோல்வி",
      "Model training data கூட கற்காது",
      "Model சிறப்பாக generalize செய்கிறது",
      "Model reward பெறுவது"
    ],
    "correctAnswer": "Model training data-வை மனப்பாடம் செய்து, புதிய data-வில் தோல்வி",
    "explanation": "Overfitting-ல் model training data-வை மிக அதிகமாக கற்று, புதிய data-வில் தவறாக predict செய்யும்."
  },
  {
    "id": "ml-l5-q6",
    "type": "mcq",
    "question": "Underfitting என்றால் என்ன?",
    "options": [
      "Model training data-வை கூட சரியாக கற்காது",
      "Model training data-வை மனப்பாடம் செய்யும்",
      "Model perfect performance தரும்",
      "Model reward maximize செய்யும்"
    ],
    "correctAnswer": "Model training data-வை கூட சரியாக கற்காது",
    "explanation": "Underfitting-ல் model training data-வின் pattern-ஐ கூட சரியாக கற்றுக்கொள்ளாது."
  },
  {
    "id": "ml-l5-q7",
    "type": "mcq",
    "question": "\"மாணவன் question paper மனப்பாடம் செய்து, புதிய question-ல் தோல்வி\" என்பது எந்த concept-க்கான உதாரணம்?",
    "options": [
      "Overfitting",
      "Underfitting",
      "Cross-validation",
      "Clustering"
    ],
    "correctAnswer": "Overfitting",
    "explanation": "Training data-வை மனப்பாடம் செய்து புதிய data-வில் தோல்வியடைவது Overfitting-ன் உதாரணம்."
  },
  {
    "id": "ml-l5-q8",
    "type": "mcq",
    "question": "5-fold cross-validation-ல் 1000 data இருந்தால் ஒவ்வொரு fold-லும் எத்தனை data test-ஆக இருக்கும்?",
    "options": [
      "200",
      "1000",
      "500",
      "50"
    ],
    "correctAnswer": "200",
    "explanation": "1000 data-வை 5 பாகங்களாக பிரித்தால் ஒவ்வொரு fold-லும் 200 data test-ஆக இருக்கும்."
  },
  {
    "id": "ml-l5-q9",
    "type": "mcq",
    "question": "Cross-validation ஏன் சிறந்தது என ஒரு காரணம் கூறவும்.",
    "options": [
      "அனைத்து data-வையும் test செய்ய பயன்படுத்துவதால் நம்பகமான evaluation கிடைக்கும்",
      "இது வேகமாக இயங்கும்",
      "இது label தேவையை நீக்கும்",
      "இது feature scaling செய்யும்"
    ],
    "correctAnswer": "அனைத்து data-வையும் test செய்ய பயன்படுத்துவதால் நம்பகமான evaluation கிடைக்கும்",
    "explanation": "ஒரே test set-ஐ மட்டும் நம்பாமல், cross-validation அனைத்து data-வையும் பயன்படுத்தி நம்பகமான evaluation தரும்."
  },
  {
    "id": "ml-l5-q10",
    "type": "mcq",
    "question": "Good model எப்படி performance காட்ட வேண்டும்?",
    "options": [
      "Training மற்றும் Test data-வில் சரிசமமாக perform செய்ய வேண்டும்",
      "Training-ல் மட்டும் நன்றாக செய்ய வேண்டும்",
      "Test-ல் மட்டும் நன்றாக செய்ய வேண்டும்",
      "Random-ஆக perform செய்ய வேண்டும்"
    ],
    "correctAnswer": "Training மற்றும் Test data-வில் சரிசமமாக perform செய்ய வேண்டும்",
    "explanation": "ஒரு நல்ல model overfitting/underfitting இல்லாமல் training மற்றும் test data இரண்டிலும் சமமான performance காட்ட வேண்டும்."
  },
  {
    "id": "ml-l6-q1",
    "type": "mcq",
    "question": "ML-ல் Features என்றால் என்ன?",
    "options": [
      "Output variable",
      "Input variables",
      "Model accuracy",
      "Error rate"
    ],
    "correctAnswer": "Input variables",
    "explanation": "Features என்பவை model predict செய்ய பயன்படும் input variables."
  },
  {
    "id": "ml-l6-q2",
    "type": "mcq",
    "question": "Labels என்றால் என்ன?",
    "options": [
      "Input data",
      "Model predict செய்ய வேண்டிய output",
      "Feature scaling",
      "Column பெயர்"
    ],
    "correctAnswer": "Model predict செய்ய வேண்டிய output",
    "explanation": "Label என்பது model predict செய்ய வேண்டிய output மதிப்பு."
  },
  {
    "id": "ml-l6-q3",
    "type": "mcq",
    "question": "Missing values-ஐ கையாள எந்த method பயன்படுத்தப்படுகிறது?",
    "options": [
      "One-Hot Encoding",
      "fillna / dropna",
      "StandardScaler",
      "PCA"
    ],
    "correctAnswer": "fillna / dropna",
    "explanation": "Missing values-ஐ fillna (mean/median fill) அல்லது dropna மூலம் கையாளலாம்."
  },
  {
    "id": "ml-l6-q4",
    "type": "mcq",
    "question": "category data-வை number-ஆக மாற்ற பயன்படும் technique எது?",
    "options": [
      "Scaling",
      "One-Hot Encoding",
      "Feature Selection",
      "Imputation"
    ],
    "correctAnswer": "One-Hot Encoding",
    "explanation": "One-Hot Encoding மற்றும் Label Encoding category-ஐ number-ஆக மாற்றும்."
  },
  {
    "id": "ml-l6-q5",
    "type": "mcq",
    "question": "Features-ஐ ஒரே scale-க்கு கொண்டு வர பயன்படும் technique எது?",
    "options": [
      "Encoding",
      "StandardScaler / MinMaxScaler",
      "One-Hot Encoding",
      "Lasso"
    ],
    "correctAnswer": "StandardScaler / MinMaxScaler",
    "explanation": "Scaling techniques ஆன StandardScaler, MinMaxScaler feature-களை ஒரே scale-க்கு கொண்டு வரும்."
  },
  {
    "id": "ml-l6-q6",
    "type": "mcq",
    "question": "முக்கிய feature-களை மட்டும் தேர்வு செய்ய பயன்படும் technique எது?",
    "options": [
      "Feature Creation",
      "Feature Selection",
      "Encoding",
      "Scaling"
    ],
    "correctAnswer": "Feature Selection",
    "explanation": "Feature Selection-ல் Correlation, SelectKBest, Lasso போன்றவை பயன்படுத்தப்படும்."
  },
  {
    "id": "ml-l6-q7",
    "type": "mcq",
    "question": "date column-லிருந்து day, month, year எடுப்பது எந்த வகை?",
    "options": [
      "Feature Selection",
      "Feature Creation",
      "Scaling",
      "Encoding"
    ],
    "correctAnswer": "Feature Creation",
    "explanation": "date-லிருந்து புதிய feature (day, month, year) உருவாக்குவது Feature Creation."
  },
  {
    "id": "ml-l6-q8",
    "type": "mcq",
    "question": "'Garbage In, Garbage Out' என்ற கூற்று எதை குறிக்கிறது?",
    "options": [
      "அதிக data தேவை",
      "கெட்ட data கொடுத்தால் கெட்ட model கிடைக்கும்",
      "Model overfit ஆகும்",
      "Encoding தேவையில்லை"
    ],
    "correctAnswer": "கெட்ட data கொடுத்தால் கெட்ட model கிடைக்கும்",
    "explanation": "data quality மோசமாக இருந்தால் model performance-உம் மோசமாக இருக்கும்."
  },
  {
    "id": "ml-l6-q9",
    "type": "mcq",
    "question": "Scaling ஏன் தேவை?",
    "options": [
      "Category-ஐ number ஆக்க",
      "பெரிய மற்றும் சிறிய number-கள் ஒரே முக்கியத்துவம் பெற",
      "Missing values நீக்க",
      "Duplicate rows நீக்க"
    ],
    "correctAnswer": "பெரிய மற்றும் சிறிய number-கள் ஒரே முக்கியத்துவம் பெற",
    "explanation": "income போன்ற பெரிய எண்கள் age போன்ற சிறிய எண்களை விட அதிக முக்கியத்துவம் பெறாமல் இருக்க scaling தேவை."
  },
  {
    "id": "ml-l6-q10",
    "type": "mcq",
    "question": "வீட்டு விலை prediction-ல் 'விலை' எதை குறிக்கிறது?",
    "options": [
      "Feature",
      "Label",
      "Scaler",
      "Encoder"
    ],
    "correctAnswer": "Label",
    "explanation": "வீட்டு விலை என்பது model predict செய்ய வேண்டிய output ஆகையால் அது Label."
  },
  {
    "id": "ml-l7-q1",
    "type": "mcq",
    "question": "Linear relationship கண்டறிய பயன்படும் algorithm எது?",
    "options": [
      "Decision Tree",
      "Linear Regression",
      "K-Means",
      "Naive Bayes"
    ],
    "correctAnswer": "Linear Regression",
    "explanation": "Linear Regression input-output இடையேயான linear relationship-ஐ கண்டறியும்."
  },
  {
    "id": "ml-l7-q2",
    "type": "mcq",
    "question": "Classification-க்காக probability output தரும் algorithm எது?",
    "options": [
      "Logistic Regression",
      "Linear Regression",
      "K-Means",
      "PCA"
    ],
    "correctAnswer": "Logistic Regression",
    "explanation": "Logistic Regression output-ஐ probability (0-1) வடிவில் தரும், classification-க்கு பயன்படுகிறது."
  },
  {
    "id": "ml-l7-q3",
    "type": "mcq",
    "question": "if-else rules வடிவில் decision எடுக்கும் algorithm எது?",
    "options": [
      "SVM",
      "Decision Tree",
      "KNN",
      "Naive Bayes"
    ],
    "correctAnswer": "Decision Tree",
    "explanation": "Decision Tree tree வடிவில் if-else rules மூலம் decision எடுக்கும்."
  },
  {
    "id": "ml-l7-q4",
    "type": "mcq",
    "question": "பல Decision Tree ஒன்றாக சேர்ந்து முடிவெடுக்கும் algorithm எது?",
    "options": [
      "Random Forest",
      "KNN",
      "SVM",
      "Linear Regression"
    ],
    "correctAnswer": "Random Forest",
    "explanation": "Random Forest என்பது பல Decision Tree-களை ensemble செய்யும் algorithm, துல்லியம் அதிகம்."
  },
  {
    "id": "ml-l7-q5",
    "type": "mcq",
    "question": "அருகில் உள்ள K data point-ஐ வைத்து classify செய்யும் algorithm எது?",
    "options": [
      "K-Means",
      "KNN",
      "Naive Bayes",
      "SVM"
    ],
    "correctAnswer": "KNN",
    "explanation": "K-Nearest Neighbors (KNN) அருகில் உள்ள K point-ஐ வைத்து classify செய்யும்."
  },
  {
    "id": "ml-l7-q6",
    "type": "mcq",
    "question": "hyperplane மூலம் class பிரிக்கும் algorithm எது?",
    "options": [
      "SVM",
      "Decision Tree",
      "K-Means",
      "Linear Regression"
    ],
    "correctAnswer": "SVM",
    "explanation": "Support Vector Machine (SVM) hyperplane மூலம் class-களை பிரிக்கும்."
  },
  {
    "id": "ml-l7-q7",
    "type": "mcq",
    "question": "Text classification-க்கு ஏற்ற probability அடிப்படையிலான algorithm எது?",
    "options": [
      "Naive Bayes",
      "Random Forest",
      "K-Means",
      "SVM"
    ],
    "correctAnswer": "Naive Bayes",
    "explanation": "Naive Bayes probability அடிப்படையில் வேலை செய்யும், text classification-க்கு பொருத்தமானது."
  },
  {
    "id": "ml-l7-q8",
    "type": "mcq",
    "question": "'No Free Lunch theorem' என்பது எதை குறிக்கிறது?",
    "options": [
      "ML இலவசம் இல்லை",
      "ஒரே algorithm அனைத்து problem-க்கும் சிறந்தது அல்ல",
      "அதிக data தேவை",
      "Overfitting தவிர்க்க முடியாது"
    ],
    "correctAnswer": "ஒரே algorithm அனைத்து problem-க்கும் சிறந்தது அல்ல",
    "explanation": "No Free Lunch theorem-படி, எந்த ஒரு algorithm-உம் எல்லா பிரச்சினைக்கும் சிறந்தது அல்ல."
  },
  {
    "id": "ml-l7-q9",
    "type": "mcq",
    "question": "Random Forest, Decision Tree-ஐ விட ஏன் சிறந்தது?",
    "options": [
      "வேகமானது",
      "overfitting குறைவு, துல்லியம் அதிகம்",
      "training தேவையில்லை",
      "label தேவையில்லை"
    ],
    "correctAnswer": "overfitting குறைவு, துல்லியம் அதிகம்",
    "explanation": "Random Forest பல tree-களின் ensemble ஆகையால் overfitting குறைவாகவும், துல்லியம் அதிகமாகவும் இருக்கும்."
  },
  {
    "id": "ml-l7-q10",
    "type": "mcq",
    "question": "Fraud detection-க்கு உயர் துல்லியத்துடன் பயன்படும் algorithm எது?",
    "options": [
      "Random Forest",
      "K-Means",
      "PCA",
      "Apriori"
    ],
    "correctAnswer": "Random Forest",
    "explanation": "Random Forest பல Decision Tree vote செய்து fraud transaction-ஐ அதிக துல்லியத்துடன் கண்டறியும்."
  },
  {
    "id": "ml-l8-q1",
    "type": "mcq",
    "question": "Confusion Matrix-ல் TP என்றால் என்ன?",
    "options": [
      "உண்மையில் negative, predict negative",
      "உண்மையில் positive, predict positive",
      "உண்மையில் negative, predict positive",
      "உண்மையில் positive, predict negative"
    ],
    "correctAnswer": "உண்மையில் positive, predict positive",
    "explanation": "True Positive (TP) — உண்மையிலும் positive, prediction-உம் positive."
  },
  {
    "id": "ml-l8-q2",
    "type": "mcq",
    "question": "Type I error என்பது எதை குறிக்கிறது?",
    "options": [
      "False Negative",
      "False Positive",
      "True Positive",
      "True Negative"
    ],
    "correctAnswer": "False Positive",
    "explanation": "Type I error = False Positive, உண்மையில் negative-ஐ positive என தவறாக predict செய்தல்."
  },
  {
    "id": "ml-l8-q3",
    "type": "mcq",
    "question": "Accuracy-ஐ கணக்கிடும் formula எது?",
    "options": [
      "TP/(TP+FP)",
      "TP/(TP+FN)",
      "(TP+TN)/(TP+TN+FP+FN)",
      "2*P*R/(P+R)"
    ],
    "correctAnswer": "(TP+TN)/(TP+TN+FP+FN)",
    "explanation": "Accuracy = மொத்த prediction-ல் சரியாக predict செய்தவை / மொத்த prediction."
  },
  {
    "id": "ml-l8-q4",
    "type": "mcq",
    "question": "Precision-ஐ கணக்கிடும் formula எது?",
    "options": [
      "TP/(TP+FP)",
      "TP/(TP+FN)",
      "(TP+TN)/Total",
      "2*P*R/(P+R)"
    ],
    "correctAnswer": "TP/(TP+FP)",
    "explanation": "Precision = positive predict செய்ததில் உண்மையில் positive எவ்வளவு."
  },
  {
    "id": "ml-l8-q5",
    "type": "mcq",
    "question": "Recall-ஐ கணக்கிடும் formula எது?",
    "options": [
      "TP/(TP+FP)",
      "TP/(TP+FN)",
      "(TP+TN)/Total",
      "2*P*R/(P+R)"
    ],
    "correctAnswer": "TP/(TP+FN)",
    "explanation": "Recall = உண்மையில் positive-ல் எவ்வளவு correct-ஆக predict செய்யப்பட்டது."
  },
  {
    "id": "ml-l8-q6",
    "type": "mcq",
    "question": "Cancer detection-ல் எந்த metric முக்கியம்?",
    "options": [
      "Precision",
      "Recall",
      "Accuracy",
      "F1-score மட்டும்"
    ],
    "correctAnswer": "Recall",
    "explanation": "Cancer detection-ல் False Negative ஆபத்தானது, அதனால் Recall முக்கியம்."
  },
  {
    "id": "ml-l8-q7",
    "type": "mcq",
    "question": "Spam filter-ல் எந்த metric முக்கியம்?",
    "options": [
      "Recall",
      "Precision",
      "Accuracy",
      "MSE"
    ],
    "correctAnswer": "Precision",
    "explanation": "Spam filter-ல் முக்கிய email தவறாக spam-ல் போகக்கூடாது, அதனால் Precision முக்கியம்."
  },
  {
    "id": "ml-l8-q8",
    "type": "mcq",
    "question": "F1-score என்பது எதன் harmonic mean?",
    "options": [
      "Accuracy மற்றும் Recall",
      "Precision மற்றும் Recall",
      "TP மற்றும் FP",
      "MSE மற்றும் RMSE"
    ],
    "correctAnswer": "Precision மற்றும் Recall",
    "explanation": "F1-score = Precision மற்றும் Recall-ன் harmonic mean, இரண்டையும் balance செய்யும்."
  },
  {
    "id": "ml-l8-q9",
    "type": "mcq",
    "question": "Imbalanced data-ல் accuracy மட்டும் ஏன் போதாது?",
    "options": [
      "Accuracy கணக்கிட முடியாது",
      "majority class predict செய்தாலே accuracy அதிகமாக தோன்றும்",
      "Accuracy எப்போதும் தவறு",
      "Recall-ஐ விட மோசம்"
    ],
    "correctAnswer": "majority class predict செய்தாலே accuracy அதிகமாக தோன்றும்",
    "explanation": "90% negative data-ல் எல்லாம் negative predict செய்தாலும் 90% accuracy வரும், ஆனால் model பயனற்றது."
  },
  {
    "id": "ml-l8-q10",
    "type": "mcq",
    "question": "Regression model evaluation-க்கு பயன்படும் metric எது?",
    "options": [
      "Precision",
      "RMSE",
      "F1-score",
      "Confusion Matrix"
    ],
    "correctAnswer": "RMSE",
    "explanation": "Regression-க்கு MSE, RMSE, MAE, R² போன்ற metrics பயன்படுத்தப்படும்."
  },
  {
    "id": "ml-l9-q1",
    "type": "mcq",
    "question": "Overfitting என்றால் என்ன?",
    "options": [
      "Model training data-வையும் கற்காது",
      "Model training data-வை memorize செய்து test-ல் தோல்வி",
      "Model எப்போதும் சரியாக predict செய்யும்",
      "Model-க்கு data தேவையில்லை"
    ],
    "correctAnswer": "Model training data-வை memorize செய்து test-ல் தோல்வி",
    "explanation": "Overfitting-ல் training accuracy அதிகமாகவும், test accuracy குறைவாகவும் இருக்கும்."
  },
  {
    "id": "ml-l9-q2",
    "type": "mcq",
    "question": "Underfitting-ன் அறிகுறி எது?",
    "options": [
      "Training accuracy மட்டும் அதிகம்",
      "Training மற்றும் test accuracy இரண்டும் குறைவு",
      "Test accuracy மட்டும் அதிகம்",
      "Training data இல்லாமல் model வேலை செய்யும்"
    ],
    "correctAnswer": "Training மற்றும் test accuracy இரண்டும் குறைவு",
    "explanation": "Underfitting-ல் model மிக எளிமையாக இருப்பதால் training-லும் test-லும் accuracy குறைவாக இருக்கும்."
  },
  {
    "id": "ml-l9-q3",
    "type": "mcq",
    "question": "High Bias என்பது எதை குறிக்கிறது?",
    "options": [
      "Overfitting",
      "Underfitting",
      "சரியான model",
      "அதிக data தேவை"
    ],
    "correctAnswer": "Underfitting",
    "explanation": "High Bias = model மிக எளிமையானது, இது Underfitting-ஐ குறிக்கிறது."
  },
  {
    "id": "ml-l9-q4",
    "type": "mcq",
    "question": "High Variance என்பது எதை குறிக்கிறது?",
    "options": [
      "Underfitting",
      "Overfitting",
      "Balanced model",
      "Regularization"
    ],
    "correctAnswer": "Overfitting",
    "explanation": "High Variance = model மிக complex-ஆக இருப்பதால் Overfitting ஏற்படும்."
  },
  {
    "id": "ml-l9-q5",
    "type": "mcq",
    "question": "L1 Regularization (Lasso) என்ன செய்கிறது?",
    "options": [
      "Feature weight-ஐ குறைக்கும்",
      "சில feature-களை zero ஆக்கும்",
      "Feature scaling செய்யும்",
      "Missing values நிரப்பும்"
    ],
    "correctAnswer": "சில feature-களை zero ஆக்கும்",
    "explanation": "L1 Regularization (Lasso) முக்கியமற்ற feature-களின் weight-ஐ zero ஆக்கும்."
  },
  {
    "id": "ml-l9-q6",
    "type": "mcq",
    "question": "L2 Regularization (Ridge) என்ன செய்கிறது?",
    "options": [
      "Feature-ஐ முழுவதுமாக நீக்கும்",
      "Feature weight-ஐ குறைக்கும்",
      "Feature-ஐ encode செய்யும்",
      "Data-வை cluster செய்யும்"
    ],
    "correctAnswer": "Feature weight-ஐ குறைக்கும்",
    "explanation": "L2 Regularization (Ridge) feature weight-ஐ குறைத்து overfitting தவிர்க்கும்."
  },
  {
    "id": "ml-l9-q7",
    "type": "mcq",
    "question": "Overfitting-ஐ தவிர்க்க பயன்படும் தீர்வுகள் எவை?",
    "options": [
      "Regularization, more data, simpler model",
      "Complex model மட்டும்",
      "Data குறைத்தல்",
      "Feature அதிகரித்தல் மட்டும்"
    ],
    "correctAnswer": "Regularization, more data, simpler model",
    "explanation": "Regularization, அதிக data, simpler model, dropout, cross-validation ஆகியவை overfitting தவிர்க்க உதவும்."
  },
  {
    "id": "ml-l9-q8",
    "type": "mcq",
    "question": "Underfitting-ஐ தவிர்க்க என்ன செய்யலாம்?",
    "options": [
      "Model-ஐ simplify செய்தல்",
      "Complex model பயன்படுத்துதல்",
      "Regularization அதிகரித்தல்",
      "Features குறைத்தல்"
    ],
    "correctAnswer": "Complex model பயன்படுத்துதல்",
    "explanation": "Underfitting-ல் model complexity அதிகரிக்க வேண்டும், features சேர்க்க வேண்டும்."
  },
  {
    "id": "ml-l9-q9",
    "type": "mcq",
    "question": "Learning Curve எதை காட்ட உதவுகிறது?",
    "options": [
      "Feature importance",
      "Training/validation error curve",
      "Cluster centers",
      "Confusion Matrix"
    ],
    "correctAnswer": "Training/validation error curve",
    "explanation": "Learning Curve training மற்றும் validation error-ஐ காட்டி overfitting/underfitting கண்டறிய உதவும்."
  },
  {
    "id": "ml-l9-q10",
    "type": "mcq",
    "question": "முந்தைய 5 வருட question paper மனப்பாடம் செய்த மாணவன் புதிய question-ல் தோல்வி அடைவது எதற்கு உதாரணம்?",
    "options": [
      "Underfitting",
      "Overfitting",
      "Regularization",
      "Bias"
    ],
    "correctAnswer": "Overfitting",
    "explanation": "பழைய question memorize செய்து புதிய question-ல் தோல்வி அடைவது overfitting-க்கு நல்ல உதாரணம்."
  },
  {
    "id": "ml-l10-q1",
    "type": "mcq",
    "question": "Titanic Survival Prediction எந்த வகை ML problem?",
    "options": [
      "Regression",
      "Binary Classification",
      "Clustering",
      "Dimensionality Reduction"
    ],
    "correctAnswer": "Binary Classification",
    "explanation": "Survived (0/1) predict செய்வது binary classification problem."
  },
  {
    "id": "ml-l10-q2",
    "type": "mcq",
    "question": "ML project-ன் முதல் step என்ன?",
    "options": [
      "Model Training",
      "Problem Definition",
      "Deployment",
      "Hyperparameter Tuning"
    ],
    "correctAnswer": "Problem Definition",
    "explanation": "ML project lifecycle-ல் முதலில் problem-ஐ தெளிவாக define செய்ய வேண்டும்."
  },
  {
    "id": "ml-l10-q3",
    "type": "mcq",
    "question": "Titanic dataset-ல் FamilySize feature எப்படி உருவாக்கப்படுகிறது?",
    "options": [
      "Age + Fare",
      "SibSp + Parch + 1",
      "Pclass * Sex",
      "Name length"
    ],
    "correctAnswer": "SibSp + Parch + 1",
    "explanation": "FamilySize = SibSp (siblings/spouse) + Parch (parents/children) + 1 (self)."
  },
  {
    "id": "ml-l10-q4",
    "type": "mcq",
    "question": "Tabular data-க்கு பொதுவாக ஏற்ற algorithm எது?",
    "options": [
      "CNN",
      "Random Forest",
      "BERT",
      "RNN"
    ],
    "correctAnswer": "Random Forest",
    "explanation": "Random Forest, XGBoost போன்றவை tabular data-க்கு ஏற்ற algorithm-கள்."
  },
  {
    "id": "ml-l10-q5",
    "type": "mcq",
    "question": "சிறந்த hyperparameter combination கண்டறிய பயன்படும் தொழில்நுட்பம் எது?",
    "options": [
      "GridSearchCV",
      "One-Hot Encoding",
      "PCA",
      "Confusion Matrix"
    ],
    "correctAnswer": "GridSearchCV",
    "explanation": "GridSearchCV பல hyperparameter combination-ஐ try செய்து சிறந்ததை கண்டறியும்."
  },
  {
    "id": "ml-l10-q6",
    "type": "mcq",
    "question": "Kaggle என்பது என்ன?",
    "options": [
      "ஒரு Python library",
      "ML competition மற்றும் dataset platform",
      "ஒரு algorithm",
      "Data visualization tool"
    ],
    "correctAnswer": "ML competition மற்றும் dataset platform",
    "explanation": "Kaggle என்பது இலவச dataset, notebook மற்றும் competition வழங்கும் platform."
  },
  {
    "id": "ml-l10-q7",
    "type": "mcq",
    "question": "Titanic project-ல் Sex column-ஐ encode செய்ய பயன்படுத்தியது எது?",
    "options": [
      "OneHotEncoder",
      "LabelEncoder",
      "StandardScaler",
      "SimpleImputer"
    ],
    "correctAnswer": "LabelEncoder",
    "explanation": "code example-ல் LabelEncoder பயன்படுத்தி Sex-ஐ male=1, female=0 என encode செய்யப்பட்டது."
  },
  {
    "id": "ml-l10-q8",
    "type": "mcq",
    "question": "ML model-ஐ web app ஆக மாற்றும் deployment step-ல் பொதுவாக பயன்படும் framework எது?",
    "options": [
      "Flask/FastAPI",
      "NumPy",
      "Pandas",
      "Matplotlib"
    ],
    "correctAnswer": "Flask/FastAPI",
    "explanation": "Flask அல்லது FastAPI பயன்படுத்தி ML model-ஐ web app ஆக deploy செய்யலாம்."
  },
  {
    "id": "ml-l10-q9",
    "type": "mcq",
    "question": "Titanic dataset-ல் பெண்கள் மற்றும் குழந்தைகள் அதிகம் உயிர்வாழ்ந்ததை model எப்படி கண்டறியும்?",
    "options": [
      "Random guess மூலம்",
      "Sex, Age, Pclass feature pattern மூலம்",
      "Fare-ஐ மட்டும் வைத்து",
      "Deployment மூலம்"
    ],
    "correctAnswer": "Sex, Age, Pclass feature pattern மூலம்",
    "explanation": "model இந்த features-லுள்ள pattern-ஐ கற்று survival predict செய்யும்."
  },
  {
    "id": "ml-l10-q10",
    "type": "mcq",
    "question": "ML project lifecycle-ல் Evaluation step-க்கு பிறகு வரும் step எது?",
    "options": [
      "Data Collection",
      "Hyperparameter Tuning",
      "Problem Definition",
      "Feature Engineering"
    ],
    "correctAnswer": "Hyperparameter Tuning",
    "explanation": "Evaluation-க்கு பிறகு model-ஐ மேலும் மேம்படுத்த Hyperparameter Tuning செய்யப்படும்."
  }
];
