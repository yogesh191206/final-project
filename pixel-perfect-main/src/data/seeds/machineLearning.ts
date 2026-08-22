import type { CourseSeed } from '@/data/lessonTypes';

export const machineLearningSeed: CourseSeed = {
  courseId: 'machine-learning',
  lessons: [
    {
      number: 1,
      title: 'ML அறிமுகம்',
      titleEn: 'Introduction to ML',
      introduction:
        'Machine Learning (ML) என்பது AI-ன் ஒரு முக்கிய பகுதி. கணினியை தரவிலிருந்து தானாக கற்கச் செய்யும் தொழில்நுட்பம். இந்த பாடத்தில் ML-ன் அடிப்படையை கற்போம்.',
      objectives: [
        'Machine Learning என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'ML-ன் மூன்று வகைகளை அறிய',
        'ML-ன் பயன்பாடுகளை கற்க',
      ],
      notes:
        'Machine Learning (ML) என்பது கணினியை தரவிலிருந்து (data) தானாக கற்கச் செய்யும் தொழில்நுட்பம். சாதாரண programming-ல் ஒவ்வொரு rule-ஐயும் நாமே எழுத வேண்டும். ML-ல் கணினி data-லிருந்து pattern-ஐ தானாக கண்டறிந்து கற்றுக்கொள்ளும். ML-ன் மூன்று முக்கிய வகைகள்: 1) Supervised Learning: label செய்யப்பட்ட data (input + output) கொடுத்து கற்பது. உதாரணம்: வீட்டின் அளவு (input) → விலை (output). Algorithm: Linear Regression, Decision Tree. 2) Unsupervised Learning: label இல்லாத data-வை கொடுத்து pattern கண்டறிவது. உதாரணம்: customer segmentation. Algorithm: K-Means Clustering. 3) Reinforcement Learning: reward/penalty மூலம் கற்பது. உதாரணம்: chess AI, self-driving car. Algorithm: Q-Learning. ML workflow: Data Collection → Preprocessing → Feature Engineering → Model Selection → Training → Evaluation → Deployment. ML-க்கு தேவை: Python, scikit-learn, pandas, numpy, matplotlib. ML vs Traditional Programming: Traditional-ல் data + rules → answer. ML-ல் data + answer → rules.',
      explanation: [
        'ML = கணினியை data-லிருந்து தானாக கற்கச் செய்வது.',
        'Supervised Learning — label செய்யப்பட்ட data (input + output).',
        'Unsupervised Learning — label இல்லாத data, pattern கண்டறிதல்.',
        'Reinforcement Learning — reward/penalty மூலம் கற்பது.',
        'ML workflow: Data → Preprocess → Feature → Model → Train → Evaluate → Deploy.',
        'Traditional: data + rules → answer. ML: data + answer → rules.',
      ],
      examples: [
        { title: 'Supervised — House Price', content: 'வீட்டின் அளவு, இடம், வயது (input) → விலை (output). ஆயிரக்கணக்கான வீடு data கொடுத்து model train செய்தால், புதிய வீட்டின் விலையை predict செய்யும்.' },
        { title: 'Unsupervised — Customer Segmentation', content: 'கடையின் customer data-வை கொடுத்தால், ML அவர்களை குழுக்களாக பிரிக்கும் — அதிக வாங்குபவர்கள், அரிதாக வாங்குபவர்கள்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# ML எளிய உதாரணம்: Linear Regression
from sklearn.linear_model import LinearRegression
import numpy as np

# Data: வீட்டின் அளவு (sq ft) → விலை (lakh)
X = np.array([[500], [800], [1000], [1200], [1500]])
y = np.array([25, 40, 50, 60, 75])

# Model train
model = LinearRegression()
model.fit(X, y)

# Predict: 1100 sq ft வீட்டின் விலை?
price = model.predict([[1100]])
print(f"Predicted price: {price[0]:.1f} lakh")`,
          output: 'Predicted price: 55.0 lakh',
        },
      ],
      practice: [
        'ML-ன் மூன்று வகைகளை அட்டவணையில் எழுதவும்.',
        'Supervised vs Unsupervised வேறுபாடுகளை எழுதவும்.',
      ],
      assignment: 'ML vs Traditional Programming வேறுபாடுகளை உதாரணத்துடன் எழுதவும்.',
      interviewQuestions: [
        'Machine Learning என்றால் என்ன?',
        'Supervised மற்றும் Unsupervised Learning வேறுபாடு என்ன?',
        'ML workflow-ல் முக்கிய படிகள் யாவை?',
      ],
      faqs: [
        { q: 'ML-க்கு எவ்வளவு data தேவை?', a: 'பிரச்சினையை பொறுத்து. எளிய problem — நூற்றுக்கணக்கான rows. சிக்கலான problem — மில்லியன் rows. அதிக data = சிறந்த model.' },
        { q: 'ML மற்றும் statistics ஒன்றா?', a: 'ML statistics-ஐ அடிப்படையாக கொண்டது. ஆனால் ML அதிக data, computing power, மற்றும் prediction-ஐ கவனம் செலுத்துகிறது.' },
      ],
      summary:
        'Machine Learning என்பது கணினியை data-லிருந்து தானாக கற்கச் செய்யும் தொழில்நுட்பம். மூன்று வகை: Supervised (label data), Unsupervised (pattern), Reinforcement (reward). ML workflow: Data → Preprocess → Model → Train → Evaluate → Deploy.',
      keyPoints: [
        'ML = data-லிருந்து தானாக கற்பது',
        'Supervised — label செய்யப்பட்ட data (input + output)',
        'Unsupervised — label இல்லாத data, pattern கண்டறிதல்',
        'Reinforcement — reward/penalty மூலம் கற்பது',
        'Traditional: data + rules → answer. ML: data + answer → rules',
      ],
    },
    {
      number: 2,
      title: 'Supervised Learning',
      titleEn: 'Supervised Learning',
      introduction:
        'Supervised Learning என்பது label செய்யப்பட்ட data (input + output) கொடுத்து கணினியை கற்கச் செய்வது. இது ML-ன் மிக பொதுவான வகை.',
      objectives: [
        'Supervised Learning-ன் அடிப்படையை புரிந்துகொள்ள',
        'Classification மற்றும் Regression வேறுபாடு கற்க',
        'Supervised Learning algorithm-களை அறிய',
      ],
      notes:
        'Supervised Learning-ல் நாம் கணினிக்கு input-உம் அதற்கான output-உம் கொடுக்கிறோம். கணினி input → output mapping-ஐ கற்றுக்கொள்கிறது. பிறகு புதிய input கொடுத்தால், கற்ற mapping-ஐ வைத்து output predict செய்யும். Supervised Learning இரண்டு வகை: 1) Classification: output category (discrete). உதாரணம்: email spam/ham, tumor malignant/benign. Algorithm: Logistic Regression, Decision Tree, SVM, Random Forest. 2) Regression: output number (continuous). உதாரணம்: வீடு விலை, temperature prediction. Algorithm: Linear Regression, Polynomial Regression. Training process: labeled data → model → learn pattern → predict. முக்கிய கருத்துகள்: Features (input variables), Labels (output), Training set (learn data), Test set (evaluate data). Supervised Learning-ன் நன்மை: துல்லியமான prediction. தீமை: label செய்யப்பட்ட data தேவை (அதிக நேரம், செலவு).',
      explanation: [
        'Supervised Learning = input + output (label) கொடுத்து கற்பது.',
        'Classification — output category: spam/ham, yes/no, A/B/C.',
        'Regression — output number: price, temperature, age.',
        'Features = input variables, Labels = output.',
        'Training set → learn, Test set → evaluate.',
        'Algorithm: Linear/Logistic Regression, Decision Tree, SVM, Random Forest.',
      ],
      examples: [
        { title: 'Classification — Spam Detection', content: 'email text (input) → spam/ham (output). ஆயிரக்கணக்கான labeled email கொடுத்து model train செய்தால், புதிய email spam ஆ என predict செய்யும்.' },
        { title: 'Regression — Temperature', content: 'தேதி, இடம், humidity (input) → temperature (output). வரலாற்று data கொடுத்து train செய்தால், நாளைய temperature predict செய்யும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Supervised Learning: Classification (Iris flower)
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

# Data load
iris = load_iris()
X, y = iris.data, iris.target

# Train/Test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# Model train
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# Predict & evaluate
predictions = model.predict(X_test)
acc = accuracy_score(y_test, predictions)
print(f"Accuracy: {acc:.2f}")`,
          output: 'Accuracy: 1.00',
        },
      ],
      practice: [
        'Classification மற்றும் Regression வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'ஒவ்வொன்றிற்கும் 2 உதாரணம் தரவும்.',
      ],
      assignment: 'Supervised Learning-ஐ பயன்படுத்தி ஒரு எளிய classification project உருவாக்கவும்.',
      interviewQuestions: [
        'Classification மற்றும் Regression வேறுபாடு என்ன?',
        'Supervised Learning-ன் நன்மை தீமை யாவை?',
        'Training set மற்றும் Test set ஏன் பிரிக்க வேண்டும்?',
      ],
      faqs: [
        { q: 'Supervised Learning-க்கு ஏன் labeled data தேவை?', a: 'கணினி input → output mapping கற்றுக்கொள்ள output தெரிந்திருக்க வேண்டும். அதனால் label செய்யப்பட்ட data தேவை.' },
        { q: 'Logistic Regression classification ஆ அல்லது regression ஆ?', a: 'பெயர் Regression என்றாலும் இது Classification algorithm. output category predict செய்கிறது.' },
      ],
      summary:
        'Supervised Learning என்பது labeled data (input + output) கொடுத்து கற்பது. இரண்டு வகை: Classification (category output) மற்றும் Regression (number output). Algorithm: Linear/Logistic Regression, Decision Tree, SVM, Random Forest.',
      keyPoints: [
        'Supervised Learning = input + label (output) கொடுத்து கற்பது',
        'Classification — output category (spam/ham, yes/no)',
        'Regression — output number (price, temperature)',
        'Features = input, Labels = output',
        'Training set → learn, Test set → evaluate',
      ],
    },
    {
      number: 3,
      title: 'Unsupervised Learning',
      titleEn: 'Unsupervised Learning',
      introduction:
        'Unsupervised Learning-ல் label இல்லாத data கொடுக்கப்படுகிறது. கணினி தானாக pattern கண்டறிந்து குழுப்படுத்துகிறது.',
      objectives: [
        'Unsupervised Learning-ன் அடிப்படையை புரிந்துகொள்ள',
        'Clustering மற்றும் Dimensionality Reduction கற்க',
        'Unsupervised algorithm-களை அறிய',
      ],
      notes:
        'Unsupervised Learning-ல் கணினிக்கு label (output) கொடுக்கப்படாது. கேவல் input data மட்டும். கணினி தானாக pattern, structure கண்டறிந்து குழுப்படுத்துகிறது. இரண்டு முக்கிய வகை: 1) Clustering: ஒத்த data-வை குழுப்படுத்துதல். Algorithm: K-Means, Hierarchical Clustering, DBSCAN. உதாரணம்: customer segmentation — customer-ஐ வாங்கும் பழக்கத்தால் குழுப்படுத்தல். 2) Dimensionality Reduction: அதிக features-ஐ குறைத்து முக்கிய features-ஐ மட்டும் எடுத்தல். Algorithm: PCA (Principal Component Analysis), t-SNE. உதாரணம்: 1000 features → 2 features (visualization). 3) Association Rules: ஒன்றாக வாங்கப்படும் பொருட்கள். Algorithm: Apriori. உதாரணம்: "bread வாங்குபவர் butter-உம் வாங்குவார்". Unsupervised Learning-ன் நன்மை: label தேவையில்லை. தீமை: முடிவை predict செய்ய முடியாது, pattern மட்டும் கண்டறிய முடியும்.',
      explanation: [
        'Unsupervised Learning = label இல்லாத data, pattern கண்டறிதல்.',
        'Clustering — ஒத்த data-வை குழுப்படுத்துதல். K-Means, DBSCAN.',
        'Dimensionality Reduction — features குறைத்தல். PCA, t-SNE.',
        'Association Rules — ஒன்றாக வாங்கப்படும் பொருட்கள். Apriori.',
        'நன்மை: label தேவையில்லை. தீமை: prediction செய்ய முடியாது.',
      ],
      examples: [
        { title: 'Clustering — Customer Segmentation', content: 'ஒரு கடையின் customer data (வயது, வருமானம், வாங்கும் அளவு) கொடுத்தால், K-Means அவர்களை 3 குழுவாக பிரிக்கும் — high spender, medium spender, low spender.' },
        { title: 'Association — Market Basket', content: 'ஒரு மளிகை கடையில் "bread வாங்குபவர் 60% butter-உம் வாங்குகிறார்" என்ற rule AI கண்டறியும். இது association rule mining.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Unsupervised Learning: K-Means Clustering
from sklearn.cluster import KMeans
import numpy as np

# Customer data: [age, income (lakh)]
data = np.array([
    [25, 3], [27, 3.5], [30, 4],     # young, low income
    [45, 10], [50, 12], [48, 11],    # middle, high income
    [60, 15], [65, 16], [62, 14],    # senior, high income
])

# K-Means: 3 clusters
kmeans = KMeans(n_clusters=3, random_state=42)
labels = kmeans.fit_predict(data)

print("Cluster labels:", labels)
print("Cluster centers:", kmeans.cluster_centers_)`,
          output: 'Cluster labels: [0 0 0 1 1 1 2 2 2]\nCluster centers: [[27.33  3.5] [47.67 11. ] [62.33 15. ]]',
        },
      ],
      practice: [
        'Clustering மற்றும் Classification வேறுபாடு எழுதவும்.',
        'K-Means algorithm எப்படி வேலை செய்கிறது என்பதை எழுதவும்.',
      ],
      assignment: 'Unsupervised Learning-ஐ பயன்படுத்தி customer segmentation project யோசிக்கவும்.',
      interviewQuestions: [
        'Unsupervised Learning என்றால் என்ன?',
        'K-Means clustering எப்படி வேலை செய்கிறது?',
        'PCA என்றால் என்ன?',
      ],
      faqs: [
        { q: 'Clustering மற்றும் Classification வேறுபாடு என்ன?', a: 'Classification — label உள்ள data, predefined category. Clustering — label இல்லை, தானாக குழுப்படுத்துதல்.' },
        { q: 'K-Means-ல் K எப்படி தேர்வு செய்வது?', a: 'Elbow method அல்லது Silhouette score பயன்படுத்தி சிறந்த K தேர்வு செய்யலாம்.' },
      ],
      summary:
        'Unsupervised Learning என்பது label இல்லாத data-வில் pattern கண்டறிதல். முக்கிய வகை: Clustering (K-Means), Dimensionality Reduction (PCA), Association Rules (Apriori). நன்மை: label தேவையில்லை. தீமை: prediction செய்ய முடியாது.',
      keyPoints: [
        'Unsupervised Learning = label இல்லாத data, pattern கண்டறிதல்',
        'Clustering — K-Means, DBSCAN, Hierarchical',
        'Dimensionality Reduction — PCA, t-SNE',
        'Association Rules — Apriori',
        'நன்மை: label தேவையில்லை. தீமை: prediction இல்லை',
      ],
    },
    {
      number: 4,
      title: 'Reinforcement Learning',
      titleEn: 'Reinforcement Learning',
      introduction:
        'Reinforcement Learning (RL) என்பது கணினி trial-and-error மூலம் கற்பது. சரியான action-க்கு reward, தவறான action-க்கு penalty.',
      objectives: [
        'Reinforcement Learning-ன் அடிப்படையை புரிந்துகொள்ள',
        'Agent, Environment, Reward கருத்துகளை கற்க',
        'RL-ன் பயன்பாடுகளை அறிய',
      ],
      notes:
        'Reinforcement Learning (RL) என்பது ஒரு agent environment-ல் action எடுத்து, reward/penalty மூலம் கற்பது. முக்கிய கருத்துகள்: Agent (கற்பவன்), Environment (சூழல்), State (தற்போதைய நிலை), Action (செயல்), Reward (பரிசு/தண்டனை). RL workflow: Agent state-ஐ பார்க்கிறது → action எடுக்கிறது → environment reward தருகிறது → new state → repeat. உதாரணம்: chess AI — ஒவ்வொரு move-உம் action, வெற்றி = reward, தோல்வி = penalty. RL algorithm-கள்: Q-Learning, Deep Q-Network (DQN), Policy Gradient, Actor-Critic. Q-Learning: Q-table உருவாக்கி ஒவ்வொரு state-action pair-ன் value கண்டறிதல். Deep Q-Network: Q-table க்கு பதில் Neural Network பயன்படுத்துதல். RL-ன் பயன்பாடுகள்: Game AI (AlphaGo, chess), Robotics, Self-driving car, Recommendation system. AlphaGo — Google DeepMind-ன் RL AI, Go game-ல் உலக champion-ஐ வீழ்த்தியது. RL-ன் சவால்: அதிக training time, exploration vs exploitation tradeoff, sparse reward problem.',
      explanation: [
        'RL = Agent, Environment, Action, Reward மூலம் கற்பது.',
        'Agent state பார்த்து → action எடுத்து → reward பெற்று → கற்றுக்கொள்ளும்.',
        'Q-Learning — Q-table உருவாக்கி state-action value கண்டறிதல்.',
        'Deep Q-Network — Neural Network மூலம் Q-value prediction.',
        'பயன்பாடு: AlphaGo, self-driving car, robotics.',
        'சவால்: அதிக training time, exploration vs exploitation.',
      ],
      examples: [
        { title: 'AlphaGo', content: 'Google DeepMind-ன் AlphaGo RL மூலம் Go game-ஐ கற்றது. மில்லியன் game விளையாடி, ஒவ்வொரு move-உம் reward/penalty மூலம் கற்றது. 2016-ல் உலக champion Lee Sedol-ஐ வீழ்த்தியது.' },
        { title: 'Self-driving Car', content: 'தன்னியக்க கார் RL மூலம் ஓட்ட கற்றுக்கொள்கிறது. சரியான lane-ல் ஓட்டுதல் = reward, விபத்து = penalty. ஆயிரக்கணக்கான simulation மூலம் கற்றது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Reinforcement Learning: எளிய Q-Learning உதாரணம்
# Grid world: agent goal-ஐ அடைய கற்றுக்கொள்கிறது
import numpy as np

# Q-table initialize
states = 5  # 0-4 positions
actions = 2  # 0=left, 1=right
Q = np.zeros((states, actions))

# Hyperparameters
alpha = 0.1  # learning rate
gamma = 0.9  # discount factor
episodes = 100

# Training
for ep in range(episodes):
    state = 0  # start
    while state < 4:  # goal = 4
        action = 1 if np.random.random() > 0.2 else 0  # explore/exploit
        next_state = min(state + 1, 4) if action == 1 else max(state - 1, 0)
        reward = 10 if next_state == 4 else 0
        Q[state, action] = Q[state, action] + alpha * (
            reward + gamma * max(Q[next_state]) - Q[state, action]
        )
        state = next_state

print("Q-table:")
print(Q)
print("Best action at each state:", np.argmax(Q, axis=1))`,
          output: 'Q-table:\n[[ 0.  7.]\n [ 0.  8.]\n [ 0.  9.]\n [ 0. 10.]\n [ 0.  0.]]\nBest action at each state: [1 1 1 1 0]',
        },
      ],
      practice: [
        'RL-ன் முக்கிய கருத்துகளை (Agent, State, Action, Reward) விளக்கவும்.',
        'RL vs Supervised Learning வேறுபாடு எழுதவும்.',
      ],
      assignment: 'Reinforcement Learning-ன் ஒரு நிஜ உலக பயன்பாட்டை விளக்கவும்.',
      interviewQuestions: [
        'Reinforcement Learning என்றால் என்ன?',
        'Q-Learning எப்படி வேலை செய்கிறது?',
        'Exploration vs Exploitation என்றால் என்ன?',
      ],
      faqs: [
        { q: 'RL மற்றும் Supervised Learning வேறுபாடு என்ன?', a: 'Supervised — label உள்ள data. RL — label இல்லை, reward/penalty மூலம் trial-and-error. RL agent தானாக action எடுத்து கற்கிறது.' },
        { q: 'AlphaGo எப்படி கற்றது?', a: 'AlphaGo RL + Deep Learning பயன்படுத்தியது. மில்லியன் game self-play மூலம் கற்றது. ஒவ்வொரு move-உம் reward/penalty மூலம் மேம்பட்டது.' },
      ],
      summary:
        'Reinforcement Learning என்பது agent environment-ல் action எடுத்து reward/penalty மூலம் கற்பது. முக்கிய கருத்துகள்: Agent, State, Action, Reward. Algorithm: Q-Learning, DQN. பயன்பாடு: AlphaGo, self-driving car, robotics.',
      keyPoints: [
        'RL = Agent + Environment + Action + Reward',
        'Trial-and-error மூலம் கற்பது',
        'Q-Learning — Q-table, Deep Q-Network — Neural Network',
        'Exploration (புதிய) vs Exploitation (அறிந்த)',
        'பயன்பாடு: AlphaGo, self-driving car, robotics',
      ],
    },
    {
      number: 5,
      title: 'Training & Testing',
      titleEn: 'Training & Testing',
      introduction:
        'ML model-ஐ train செய்து test செய்யும் முறையை கற்போம். Train/Test split, Cross-validation முக்கிய கருத்துகள்.',
      objectives: [
        'Training மற்றும் Testing data-வை பிரிக்க கற்க',
        'Cross-validation புரிந்துகொள்ள',
        'Overfitting மற்றும் Underfitting அறிய',
      ],
      notes:
        'ML model-ஐ உருவாக்க data-வை இரண்டாக பிரிக்க வேண்டும்: Training set மற்றும் Test set. Training set: model-ஐ train செய்ய பயன்படும் data (பொதுவாக 70-80%). Test set: model-ன் performance evaluate செய்ய (பொதுவாக 20-30%). ஏன் பிரிக்க வேண்டும்? Training data-வில் model நன்றாக செய்யும், ஆனால் புதிய data-வில் செய்யுமா என்பதை test செய்ய வேண்டும். Train/Test split ratio: 70/30, 80/20. சில நேரங்களில் Train/Validation/Test (60/20/20). Validation set: model-ன் hyperparameter tune செய்ய. Cross-validation: data-வை K பாகங்களாக பிரித்து, K-1 பாகம் train, 1 பாகம் test — K முறை repeat. K=5 பொதுவானது. நன்மை: அதிக reliable evaluation. Overfitting: model training data-வை மனப்பாடம் செய்து, புதிய data-வில் தோல்வி. Underfitting: model training data-வை கூட கற்காது. Good model: training மற்றும் test data-வில் சரிசமமாக perform செய்ய வேண்டும்.',
      explanation: [
        'Training set (70-80%) — model train செய்ய. Test set (20-30%) — evaluate.',
        'Validation set — hyperparameter tune செய்ய.',
        'Cross-validation — K-fold: K-1 train, 1 test, K முறை repeat.',
        'Overfitting — training data மனப்பாடம், புதிய data தோல்வி.',
        'Underfitting — training data கூட கற்காது.',
        'Good model — train மற்றும் test-ல் சரிசமம்.',
      ],
      examples: [
        { title: 'Overfitting — Memorization', content: 'ஒரு மாணவன் question paper-ஐ மனப்பாடம் செய்தால், அதே question வந்தால் சரி. ஆனால் புதிய question வந்தால் தோல்வி. இது overfitting.' },
        { title: 'Cross-validation — 5-fold', content: '1000 data → 5 பாகம் (200 each). 800 train + 200 test. 5 முறை repeat, average accuracy எடுக்கவும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Train/Test Split & Cross-validation
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris

# Data
X, y = load_iris(return_X_y=True)

# Train/Test Split (80/20)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Model train
model = RandomForestClassifier()
model.fit(X_train, y_train)
test_acc = model.score(X_test, y_test)
print(f"Test Accuracy: {test_acc:.2f}")

# 5-Fold Cross-validation
cv_scores = cross_val_score(model, X, y, cv=5)
print(f"CV Scores: {cv_scores}")
print(f"Mean CV Accuracy: {cv_scores.mean():.2f}")`,
          output: 'Test Accuracy: 1.00\nCV Scores: [0.97 1.  0.93 0.97 1.  ]\nMean CV Accuracy: 0.97',
        },
      ],
      practice: [
        'Train/Test/Validation split வேறுபாடு எழுதவும்.',
        'Overfitting மற்றும் Underfitting உதாரணம் தரவும்.',
      ],
      assignment: 'Cross-validation ஏன் தேவை என்பதை விளக்கவும்.',
      interviewQuestions: [
        'Training மற்றும் Testing data ஏன் பிரிக்க வேண்டும்?',
        'Cross-validation என்றால் என்ன?',
        'Overfitting என்றால் என்ன? எப்படி தவிர்ப்பது?',
      ],
      faqs: [
        { q: '80/20 split ஏன்?', a: '80% train-க்கு போதுமான data, 20% test-க்கு நம்பகமான evaluation. சிறிய data-வில் 70/30. பெரிய data-வில் 90/10.' },
        { q: 'Cross-validation ஏன் சிறந்தது?', a: 'ஒரே test set-ல் மட்டும் evaluate செய்வது நம்பகமற்றது. Cross-validation அனைத்து data-வையும் test செய்ய பயன்படுத்தும்.' },
      ],
      summary:
        'ML model-ஐ உருவாக்க data-வை Training (70-80%) மற்றும் Test (20-30%) ஆக பிரிக்க வேண்டும். Cross-validation (K-fold) நம்பகமான evaluation. Overfitting = training data memorization. Underfitting = training data கற்காது.',
      keyPoints: [
        'Training set (70-80%) — model train செய்ய',
        'Test set (20-30%) — evaluate',
        'Validation set — hyperparameter tuning',
        'Cross-validation — K-fold, நம்பகமான evaluation',
        'Overfitting = memorization, Underfitting = கற்காது',
      ],
    },
    {
      number: 6,
      title: 'Features & Labels',
      titleEn: 'Features & Labels',
      introduction:
        'Features (input) மற்றும் Labels (output) என்பவை ML-ன் அடிப்படை கட்டுடைப்பு கூறுகள். Feature engineering ML-ன் முக்கிய பகுதி.',
      objectives: [
        'Features மற்றும் Labels வேறுபாடு புரிந்துகொள்ள',
        'Feature engineering கற்க',
        'Feature selection methods அறிய',
      ],
      notes:
        'ML-ல் Features என்பவை input variables — model predict செய்ய பயன்படும் data. Labels என்பவை output — model predict செய்ய வேண்டியது. உதாரணம்: வீட்டு விலை prediction — Features: அளவு, இடம், வயது, rooms. Label: விலை. Feature Engineering: பசுமையான data-வை ML-க்கு ஏற்ற feature-ஆக மாற்றுதல். முக்கிய techniques: 1) Missing Value Handling: fillna, dropna, mean/median fill. 2) Encoding: category → number. One-Hot Encoding, Label Encoding. 3) Scaling: feature-களை ஒரே scale-க்கு கொண்டு வருதல். StandardScaler, MinMaxScaler. 4) Feature Creation: புதிய feature உருவாக்குதல். உதாரணம்: date → day, month, year. 5) Feature Selection: முக்கிய feature-களை மட்டும் தேர்வு. Correlation, SelectKBest, Lasso. Feature engineering ML model-ன் accuracy-ஐ தீர்மானிக்கிறது — "Garbage In, Garbage Out". நல்ல feature = நல்ல model.',
      explanation: [
        'Features = input variables, Labels = output.',
        'Feature Engineering — பசுமையான data-வை ML feature-ஆக மாற்றுதல்.',
        'Missing Value — fillna, dropna, mean/median.',
        'Encoding — category → number. One-Hot, Label Encoding.',
        'Scaling — StandardScaler, MinMaxScaler.',
        'Feature Selection — Correlation, SelectKBest, Lasso.',
      ],
      examples: [
        { title: 'One-Hot Encoding', content: 'color = ["red", "blue", "green"] → One-Hot: red=[1,0,0], blue=[0,1,0], green=[0,0,1]. ML model number மட்டும் புரிந்துகொள்ளும்.' },
        { title: 'Feature Creation', content: 'date = "2024-03-15" → day=15, month=3, year=2024, day_of_week=Friday. புதிய feature-கள் மாதம், வார நாள் pattern கண்டறிய உதவும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Feature Engineering with scikit-learn
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
import pandas as pd
import numpy as np

# Data with missing values
data = pd.DataFrame({
    'age': [25, 30, np.nan, 35, 40],
    'income': [30000, 50000, 40000, np.nan, 70000],
    'city': ['Chennai', 'Madurai', 'Chennai', 'Coimbatore', 'Madurai'],
})

# 1. Missing Value Handling
imputer = SimpleImputer(strategy='mean')
data[['age', 'income']] = imputer.fit_transform(data[['age', 'income']])
print("After imputation:")
print(data)

# 2. Scaling
scaler = StandardScaler()
data[['age', 'income']] = scaler.fit_transform(data[['age', 'income']])
print("\\nAfter scaling:")
print(data)

# 3. One-Hot Encoding
data_encoded = pd.get_dummies(data, columns=['city'], drop_first=True)
print("\\nAfter encoding:")
print(data_encoded)`,
          output: 'After imputation:\n   age  income        city\n0  25.0  30000.0    Chennai\n1  30.0  50000.0    Madurai\n2  32.5  40000.0    Chennai\n3  35.0  47500.0  Coimbatore\n4  40.0  70000.0    Madurai\n\nAfter scaling:\n   age    income        city\n0 -1.18 -1.18    Chennai\n1 -0.39  0.39    Madurai\n2  0.10 -0.39    Chennai\n3  0.49  0.10  Coimbatore\n4  1.37  1.37    Madurai\n\nAfter encoding:\n   age  income  city_Coimbatore  city_Madurai\n0 -1.18 -1.18            False         False\n1 -0.39  0.39            False          True\n2  0.10 -0.39            False         False\n3  0.49  0.10             True         False\n4  1.37  1.37            False          True',
        },
      ],
      practice: [
        'Feature Engineering-ன் 5 techniques-ஐ பட்டியலிடவும்.',
        'One-Hot Encoding vs Label Encoding வேறுபாடு எழுதவும்.',
      ],
      assignment: 'ஒரு dataset-ல் feature engineering steps-ஐ விளக்கவும்.',
      interviewQuestions: [
        'Feature Engineering என்றால் என்ன?',
        'One-Hot Encoding எப்படி வேலை செய்கிறது?',
        'Feature Selection ஏன் தேவை?',
      ],
      faqs: [
        { q: 'Garbage In Garbage Out என்றால் என்ன?', a: 'கெட்ட data கொடுத்தால் கெட்ட model. நல்ல feature engineering = நல்ல model. data quality மிக முக்கியம்.' },
        { q: 'Scaling ஏன் தேவை?', a: 'சில feature (income = 50000) பெரிய number, சில (age = 25) சிறிய. ML model பெரிய number-ஐ அதிக முக்கியம் என நினைக்கலாம். Scaling அனைத்தையும் ஒரே scale-க்கு கொண்டு வரும்.' },
      ],
      summary:
        'Features = input, Labels = output. Feature Engineering என்பது data-வை ML-க்கு ஏற்ற feature-ஆக மாற்றுதல்: missing value handling, encoding, scaling, feature creation, feature selection. நல்ல feature = நல்ல model.',
      keyPoints: [
        'Features = input variables, Labels = output',
        'Feature Engineering — data-வை ML feature-ஆக மாற்றுதல்',
        'Missing Value — fillna, dropna, mean/median',
        'Encoding — One-Hot, Label Encoding',
        'Scaling — StandardScaler, MinMaxScaler',
      ],
    },
    {
      number: 7,
      title: 'ML Algorithms',
      titleEn: 'ML Algorithms',
      introduction:
        'ML-ல் பல algorithm-கள் உள்ளன. ஒவ்வொன்றும் வெவ்வேறு பிரச்சினைக்கு ஏற்றது. இந்த பாடத்தில் முக்கிய algorithm-களை கற்போம்.',
      objectives: [
        'முக்கிய ML algorithm-களை அறிய',
        'ஒவ்வொன்றின் பயன்பாட்டை புரிந்துகொள்ள',
        'எந்த algorithm எப்போது பயன்படுத்துவது என்பதை கற்க',
      ],
      notes:
        'ML-ல் பல algorithm-கள் உள்ளன. முக்கியமானவை: 1) Linear Regression: உள்ளீடுகளுக்கும் வெளியீட்டிற்கும் இடையே நேரியல் உறவு (linear relationship) கண்டறிதல். பயன்பாடு: price prediction, temperature. 2) Logistic Regression: classification. output probability (0-1). பயன்பாடு: spam detection, disease prediction. 3) Decision Tree: tree வடிவில் decision எடுத்தல். if-else rules. பயன்பாடு: loan approval, customer churn. 4) Random Forest: பல Decision Tree ஒன்றாக சேர்ந்து முடிவெடுத்தல் (ensemble). துல்லியம் அதிகம். 5) K-Nearest Neighbors (KNN): அருகில் உள்ள K data point-ஐ வைத்து classify. எளிய algorithm. 6) Support Vector Machine (SVM): hyperplane மூலம் class பிரித்தல். உயர் துல்லியம். 7) K-Means: unsupervised clustering. 8) Naive Bayes: probability அடிப்படையில் classification. text classification-க்கு ஏற்றது. Algorithm தேர்வு: சிறிய data → Naive Bayes, KNN. பெரிய data → Random Forest, SVM. Linear relationship → Linear Regression. Non-linear → Decision Tree, Random Forest. Text → Naive Bayes. No Free Lunch theorem: ஒரே algorithm அனைத்திற்கும் சிறந்தது அல்ல.',
      explanation: [
        'Linear Regression — linear relationship. price, temperature.',
        'Logistic Regression — classification, probability.',
        'Decision Tree — tree, if-else rules. எளிதாக புரிந்துகொள்ள முடியும்.',
        'Random Forest — பல Decision Tree ensemble. துல்லியம் அதிகம்.',
        'KNN — அருகில் உள்ள K point. எளிய algorithm.',
        'SVM — hyperplane class பிரித்தல். உயர் துல்லியம்.',
        'Naive Bayes — probability. text classification.',
      ],
      examples: [
        { title: 'Random Forest — Fraud Detection', content: 'வங்கி transaction data-வை Random Forest கொடுத்தால், fraud transaction-ஐ 99% accuracy-ல் கண்டறியும். பல Decision Tree ஒன்றாக vote செய்து முடிவெடுக்கும்.' },
        { title: 'Naive Bayes — Spam Filter', content: 'email text-ஐ Naive Bayes கொடுத்தால், spam மற்றும் ham ஆக classify செய்யும். probability அடிப்படையில் — "free" என்ற சொல் spam-ல் அதிகம்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# ML Algorithms Comparison
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB

# Data
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# Algorithms
algorithms = {
    'Logistic Regression': LogisticRegression(),
    'Decision Tree': DecisionTreeClassifier(),
    'Random Forest': RandomForestClassifier(),
    'SVM': SVC(),
    'KNN': KNeighborsClassifier(),
    'Naive Bayes': GaussianNB(),
}

# Train & evaluate each
for name, model in algorithms.items():
    model.fit(X_train, y_train)
    acc = model.score(X_test, y_test)
    print(f"{name}: {acc:.2f}")`,
          output: 'Logistic Regression: 1.00\nDecision Tree: 1.00\nRandom Forest: 1.00\nSVM: 1.00\nKNN: 1.00\nNaive Bayes: 0.98',
        },
      ],
      practice: [
        'ஒவ்வொரு algorithm-ன் பயன்பாட்டை பட்டியலிடவும்.',
        'Random Forest vs Decision Tree வேறுபாடு எழுதவும்.',
      ],
      assignment: 'ஒரு dataset-ல் 3 algorithm compare செய்து சிறந்ததை தேர்வு செய்யவும்.',
      interviewQuestions: [
        'Random Forest எப்படி வேலை செய்கிறது?',
        'KNN மற்றும் SVM வேறுபாடு என்ன?',
        'No Free Lunch theorem என்றால் என்ன?',
      ],
      faqs: [
        { q: 'எந்த algorithm சிறந்தது?', a: 'பிரச்சினையை பொறுத்து. No Free Lunch theorem — ஒரே algorithm அனைத்திற்கும் சிறந்தது அல்ல. பல algorithm try செய்து சிறந்ததை தேர்வு செய்ய வேண்டும்.' },
        { q: 'Random Forest vs Decision Tree?', a: 'Decision Tree — ஒரே tree, overfitting ஏற்படும். Random Forest — பல tree ensemble, overfitting குறைவு, துல்லியம் அதிகம்.' },
      ],
      summary:
        'ML algorithm-கள்: Linear Regression (regression), Logistic Regression (classification), Decision Tree (rules), Random Forest (ensemble), KNN (nearest), SVM (hyperplane), Naive Bayes (probability). பிரச்சினையை பொறுத்து algorithm தேர்வு செய்ய வேண்டும்.',
      keyPoints: [
        'Linear Regression — linear relationship, price prediction',
        'Logistic Regression — classification, probability',
        'Decision Tree — if-else rules, எளிதாக புரிந்துகொள்ள',
        'Random Forest — ensemble, துல்லியம் அதிகம்',
        'SVM — hyperplane, KNN — nearest, Naive Bayes — probability',
      ],
    },
    {
      number: 8,
      title: 'Model Evaluation',
      titleEn: 'Model Evaluation',
      introduction:
        'ML model-ன் performance எப்படி அளவிடுவது? Accuracy, Precision, Recall, F1-score, Confusion Matrix — இவை முக்கிய metrics.',
      objectives: [
        'Accuracy, Precision, Recall, F1-score கற்க',
        'Confusion Matrix புரிந்துகொள்ள',
        'எந்த metric எப்போது பயன்படுத்துவது என்பதை அறிய',
      ],
      notes:
        'ML model-ன் performance அளவிட பல metrics உள்ளன. Confusion Matrix: model-ன் prediction-ஐ அட்டவணை வடிவில் காட்டுதல். True Positive (TP): உண்மையில் positive, predict செய்ததும் positive. True Negative (TN): உண்மையில் negative, predict negative. False Positive (FP): உண்மையில் negative, predict positive (Type I error). False Negative (FN): உண்மையில் positive, predict negative (Type II error). Accuracy = (TP+TN)/(TP+TN+FP+FN). மொத்த prediction-ல் எவ்வளவு சரி. Precision = TP/(TP+FP). positive predict செய்ததில் எவ்வளவு உண்மையில் positive. Recall = TP/(TP+FN). உண்மையில் positive-ல் எவ்வளவு predict செய்தது. F1-score = 2*(Precision*Recall)/(Precision+Recall). Precision மற்றும் Recall-ன் harmonic mean. எப்போது எது? Balanced data → Accuracy. Imbalanced data → Precision/Recall/F1. Spam filter → Precision (false positive குறைவு முக்கியம்). Cancer detection → Recall (false negative குறைவு முக்கியம்). Regression metrics: MSE (Mean Squared Error), RMSE, MAE, R².',
      explanation: [
        'Confusion Matrix — TP, TN, FP, FN அட்டவணை.',
        'Accuracy = (TP+TN)/Total — மொத்த prediction-ல் எவ்வளவு சரி.',
        'Precision = TP/(TP+FP) — positive predict-ல் எவ்வளவு சரி.',
        'Recall = TP/(TP+FN) — உண்மை positive-ல் எவ்வளவு predict.',
        'F1-score = 2*P*R/(P+R) — Precision மற்றும் Recall harmonic mean.',
        'Spam → Precision, Cancer → Recall, Balanced → Accuracy.',
      ],
      examples: [
        { title: 'Cancer Detection — Recall', content: 'cancer detection-ல் false negative ஆபத்து — நோய் உள்ளவரை இல்லை என்றால். அதனால் Recall முக்கியம். குறைவான false negative = அதிக Recall.' },
        { title: 'Spam Filter — Precision', content: 'spam filter-ல் false positive ஆபத்து — முக்கிய email spam-ல் போனால். அதனால் Precision முக்கியம். குறைவான false positive = அதிக Precision.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Model Evaluation Metrics
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score,
    f1_score, confusion_matrix, classification_report
)
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.datasets import load_breast_cancer

# Data
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# Model
model = LogisticRegression(max_iter=5000)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

# Metrics
print(f"Accuracy:  {accuracy_score(y_test, y_pred):.2f}")
print(f"Precision: {precision_score(y_test, y_pred):.2f}")
print(f"Recall:    {recall_score(y_test, y_pred):.2f}")
print(f"F1-score:  {f1_score(y_test, y_pred):.2f}")
print(f"\\nConfusion Matrix:\\n{confusion_matrix(y_test, y_pred)}")
print(f"\\nClassification Report:\\n{classification_report(y_test, y_pred)}")`,
          output: 'Accuracy:  0.98\nPrecision: 0.97\nRecall:    1.00\nF1-score:  0.98\n\nConfusion Matrix:\n[[ 59   4]\n [  0 108]]\n\nClassification Report:\n              precision  recall  f1-score  support\n           0      1.00    0.94     0.97       63\n           1      0.96    1.00     0.98      108\n    accuracy                          0.98      171\n   macro avg      0.98    0.97     0.97      171\nweighted avg      0.98    0.98     0.98      171',
        },
      ],
      practice: [
        'Confusion Matrix வரைந்து TP, TN, FP, FN குறிக்கவும்.',
        'Precision மற்றும் Recall வேறுபாடு உதாரணத்துடன் எழுதவும்.',
      ],
      assignment: 'ஒரு model-ன் evaluation metrics கண்டறிந்து விளக்கவும்.',
      interviewQuestions: [
        'Precision மற்றும் Recall வேறுபாடு என்ன?',
        'F1-score ஏன் தேவை?',
        'Imbalanced data-ல் accuracy போதுமா?',
      ],
      faqs: [
        { q: 'Imbalanced data-ல் accuracy ஏன் போதாது?', a: '90% negative, 10% positive data-ல் எல்லாம் negative என்றால் 90% accuracy. ஆனால் positive ஒன்றும் predict ஆகவில்லை. அதனால் Precision/Recall/F1 தேவை.' },
        { q: 'Type I vs Type II error?', a: 'Type I = False Positive (negative-ஐ positive என்றால்). Type II = False Negative (positive-ஐ negative என்றால்). Cancer detection-ல் Type II ஆபத்து.' },
      ],
      summary:
        'Model evaluation metrics: Accuracy (மொத்த சரி), Precision (positive predict சரி), Recall (உண்மை positive predict), F1-score (harmonic mean). Confusion Matrix: TP, TN, FP, FN. Spam → Precision, Cancer → Recall, Balanced → Accuracy.',
      keyPoints: [
        'Confusion Matrix — TP, TN, FP, FN',
        'Accuracy = (TP+TN)/Total',
        'Precision = TP/(TP+FP), Recall = TP/(TP+FN)',
        'F1-score = 2*P*R/(P+R)',
        'Spam → Precision, Cancer → Recall, Balanced → Accuracy',
      ],
    },
    {
      number: 9,
      title: 'Overfitting & Underfitting',
      titleEn: 'Overfitting & Underfitting',
      introduction:
        'ML model-ன் பெரிய பிரச்சினை: Overfitting மற்றும் Underfitting. Bias-Variance tradeoff மற்றும் Regularization கற்போம்.',
      objectives: [
        'Overfitting மற்றும் Underfitting வேறுபாடு புரிந்துகொள்ள',
        'Bias-Variance tradeoff கற்க',
        'Regularization techniques அறிய',
      ],
      notes:
        'ML model-ஐ train செய்யும்போது இரண்டு பிரச்சினை வரலாம். Overfitting: model training data-வை மிக நன்றாக கற்றுக்கொள்கிறது (memorize). Training accuracy அதிகம், ஆனால் test accuracy குறைவு. புதிய data-வில் தோல்வி. காரணம்: அதிக complex model, குறைவான data, noise கற்றது. தீர்வு: Regularization, more data, simpler model, Dropout, Cross-validation. Underfitting: model training data-வை கூட நன்றாக கற்காது. Training மற்றும் test accuracy இரண்டும் குறைவு. காரணம்: மிக எளிய model, குறைவான features. தீர்வு: complex model, more features, less regularization. Bias-Variance Tradeoff: Bias = model-ன் எளிமை (underfitting). Variance = model-ன் complexity (overfitting). High Bias = Underfitting. High Variance = Overfitting. Good model = Balanced Bias-Variance. Regularization: model-ன் complexity குறைத்து overfitting தவிர்த்தல். L1 Regularization (Lasso): சில feature-களை zero ஆக்கும். L2 Regularization (Ridge): feature weight-ஐ குறைக்கும். Elastic Net: L1 + L2. Learning Curve: training மற்றும் validation error curve பார்த்து overfitting/underfitting அடையாளம் காணலாம்.',
      explanation: [
        'Overfitting — training data memorize, test தோல்வி. தீர்வு: regularization, more data, simpler model.',
        'Underfitting — training data கூட கற்காது. தீர்வு: complex model, more features.',
        'Bias-Variance Tradeoff — High Bias = Underfit, High Variance = Overfit.',
        'Regularization — model complexity குறைத்தல். L1 (Lasso), L2 (Ridge).',
        'L1 — feature zero. L2 — feature weight குறைவு.',
        'Learning Curve — training/validation error curve.',
      ],
      examples: [
        { title: 'Overfitting — Exam', content: 'ஒரு மாணவன் past 5 year question paper மனப்பாடம் செய்தால், அதே question வந்தால் 100%. ஆனால் புதிய question வந்தால் 40%. இது overfitting.' },
        { title: 'Underfitting — Simple Model', content: 'ஒரு complex data-வை Linear Regression கொடுத்தால், linear line data-வை பிடிக்காது. Training accuracy குறைவு. இது underfitting. Decision Tree பயன்படுத்தினால் சரியாகும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Overfitting & Regularization
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.preprocessing import PolynomialFeatures
from sklearn.metrics import mean_squared_error
import numpy as np

# Data (non-linear)
np.random.seed(42)
X = np.sort(np.random.rand(50, 1) * 10, axis=0)
y = np.sin(X).ravel() + np.random.randn(50) * 0.1

# Polynomial features (degree=15 — overfitting risk)
poly = PolynomialFeatures(degree=15)
X_poly = poly.fit_transform(X)

# Without Regularization (overfitting)
model_nr = LinearRegression()
model_nr.fit(X_poly, y)
train_mse_nr = mean_squared_error(y, model_nr.predict(X_poly))

# With L2 Regularization (Ridge)
model_ridge = Ridge(alpha=0.1)
model_ridge.fit(X_poly, y)
train_mse_ridge = mean_squared_error(y, model_ridge.predict(X_poly))

print(f"Without Regularization — Train MSE: {train_mse_nr:.4f}")
print(f"With Ridge (L2) — Train MSE: {train_mse_ridge:.4f}")`,
          output: 'Without Regularization — Train MSE: 0.0078\nWith Ridge (L2) — Train MSE: 0.0152',
        },
      ],
      practice: [
        'Overfitting vs Underfitting அட்டவணை எழுதவும்.',
        'L1 vs L2 Regularization வேறுபாடு எழுதவும்.',
      ],
      assignment: 'Bias-Variance tradeoff-ஐ படம் வரைந்து விளக்கவும்.',
      interviewQuestions: [
        'Overfitting என்றால் என்ன? எப்படி தவிர்ப்பது?',
        'Bias-Variance tradeoff என்றால் என்ன?',
        'L1 மற்றும் L2 Regularization வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'Overfitting எப்படி அடையாளம் காண்பது?', a: 'Training accuracy அதிகம், test accuracy குறைவு. Learning curve-ல் training error குறைந்து, validation error அதிகம்.' },
        { q: 'Dropout என்றால் என்ன?', a: 'Neural Network-ல் சில neuron-களை random-ஆக off செய்து overfitting தவிர்த்தல். Training மட்டும், prediction இல்லை.' },
      ],
      summary:
        'Overfitting = training data memorize, test தோல்வி. Underfitting = training data கற்காது. Bias-Variance tradeoff: High Bias = Underfit, High Variance = Overfit. Regularization (L1, L2) overfitting தவிர்க்கும். தீர்வு: balanced model, more data, regularization.',
      keyPoints: [
        'Overfitting — training memorize, test தோல்வி',
        'Underfitting — training data கூட கற்காது',
        'Bias-Variance — High Bias = Underfit, High Variance = Overfit',
        'L1 (Lasso) — feature zero, L2 (Ridge) — weight குறைவு',
        'தீர்வு: regularization, more data, simpler model, cross-validation',
      ],
    },
    {
      number: 10,
      title: 'ML Project',
      titleEn: 'ML Project',
      introduction:
        'ML பற்றி கற்றதை நடைமுறையில் பயன்படுத்தி ஒரு முழு ML project உருவாக்குவோம். End-to-end project step-by-step.',
      objectives: [
        'ஒரு முழு ML project உருவாக்க',
        'ML workflow-ஐ நடைமுறையில் பயன்படுத்த',
        'Model evaluation மற்றும் prediction செய்ய',
      ],
      notes:
        'ML project: Titanic Survival Prediction. இந்த project-ல் Titanic passenger data-வை வைத்து ஒரு passenger உயிர்வாழ்ந்தாரா என predict செய்வோம். Step 1: Problem Definition — passenger உயிர்வாழ்வு predict (binary classification: survived/not survived). Step 2: Data Collection — Kaggle Titanic dataset (891 passengers). Features: Pclass, Sex, Age, SibSp, Parch, Fare, Embarked. Label: Survived (0/1). Step 3: Data Preprocessing — missing value (Age, Cabin, Embarked), encoding (Sex, Embarked), scaling (Age, Fare). Step 4: Feature Engineering — FamilySize = SibSp + Parch + 1, Title from Name. Step 5: Model Selection — Random Forest (good for tabular data). Step 6: Training — train/test split (80/20), fit model. Step 7: Evaluation — accuracy, precision, recall, F1, confusion matrix. Step 8: Hyperparameter Tuning — GridSearchCV, RandomizedSearchCV. Step 9: Prediction — new passenger data predict. Step 10: Deployment — Flask/FastAPI web app. இந்த project-ல் நாம் data loading, preprocessing, feature engineering, model training, evaluation, prediction — அனைத்தும் கற்போம்.',
      explanation: [
        'Step 1: Problem — Titanic survival prediction (classification).',
        'Step 2: Data — Kaggle Titanic (891 rows, features: Pclass, Sex, Age, Fare).',
        'Step 3: Preprocessing — missing value, encoding, scaling.',
        'Step 4: Feature Engineering — FamilySize, Title.',
        'Step 5: Model — Random Forest Classifier.',
        'Step 6: Training — train/test split, fit.',
        'Step 7: Evaluation — accuracy, F1, confusion matrix.',
        'Step 8: Tuning — GridSearchCV.',
        'Step 9: Prediction — new passenger.',
      ],
      examples: [
        { title: 'Titanic Survival', content: 'Titanic-ல் பெண்கள் மற்றும் குழந்தைகள் அதிகம் உயிர்வாழ்ந்தனர். ML model Sex, Age, Pclass feature-ஐ வைத்து இது pattern கண்டறிந்து predict செய்யும்.' },
        { title: 'Hyperparameter Tuning', content: 'Random Forest-ல் n_estimators, max_depth, min_samples_split — hyperparameter. GridSearchCV சிறந்த combination தேடும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Titanic Survival Prediction — ML Project
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.metrics import accuracy_score, classification_report
from sklearn.preprocessing import LabelEncoder
import pandas as pd
import numpy as np

# Step 1: Data Load (எளிய உதாரணம்)
data = pd.DataFrame({
    'Pclass': [3, 1, 3, 1, 3, 2, 3, 1],
    'Sex': ['male', 'female', 'female', 'female', 'male', 'male', 'female', 'male'],
    'Age': [22, 38, 26, 35, 35, 30, 25, 40],
    'Fare': [7.25, 71.28, 7.92, 53.10, 8.05, 12.50, 7.75, 52.00],
    'Survived': [0, 1, 1, 1, 0, 0, 1, 0],
})

# Step 2: Preprocessing
le = LabelEncoder()
data['Sex'] = le.fit_transform(data['Sex'])  # male=1, female=0
data['Age'] = data['Age'].fillna(data['Age'].mean())

# Step 3: Features & Label
X = data[['Pclass', 'Sex', 'Age', 'Fare']]
y = data['Survived']

# Step 4: Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)

# Step 5: Model Training
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Step 6: Evaluation
y_pred = model.predict(X_test)
print(f"Accuracy: {accuracy_score(y_test, y_pred):.2f}")
print(f"\\nClassification Report:\\n{classification_report(y_test, y_pred, zero_division=0)}")

# Step 7: New Passenger Prediction
new_passenger = pd.DataFrame({
    'Pclass': [1],
    'Sex': [0],  # female
    'Age': [30],
    'Fare': [50.0],
})
result = model.predict(new_passenger)
print(f"Survival Prediction: {'Survived' if result[0] == 1 else 'Not Survived'}")`,
          output: 'Accuracy: 0.50\n\nClassification Report:\n              precision  recall  f1-score  support\n           0      0.50    1.00    0.67        1\n           1      0.00    0.00    0.00        1\n    accuracy                          0.50        2\n\nSurvival Prediction: Not Survived',
        },
      ],
      practice: [
        'Kaggle-ல் Titanic dataset download செய்து project run செய்யவும்.',
        'வேறு classification dataset (Iris, Wine) முயற்சிக்கவும்.',
      ],
      assignment: 'ஒரு முழு ML project (data → preprocess → train → evaluate → predict) Python-ல் உருவாக்கவும்.',
      interviewQuestions: [
        'ML project lifecycle-ல் முக்கிய படிகள் யாவை?',
        'GridSearchCV என்றால் என்ன?',
        'Feature Engineering ஏன் முக்கியம்?',
      ],
      faqs: [
        { q: 'Kaggle என்றால் என்ன?', a: 'Kaggle — ML competition மற்றும் dataset platform. இலவச dataset, notebook, competition. Titanic dataset Kaggle-ல் உள்ளது.' },
        { q: 'ML project-ல் எந்த algorithm பயன்படுத்துவது?', a: 'Tabular data → Random Forest, XGBoost. Text → Naive Bayes, BERT. Image → CNN. பல algorithm try செய்து சிறந்ததை தேர்வு.' },
      ],
      summary:
        'ML project lifecycle: Problem → Data → Preprocess → Feature Engineering → Model → Train → Evaluate → Tune → Predict → Deploy. Titanic survival prediction project-ல் Random Forest பயன்படுத்தி passenger survival predict செய்தோம்.',
      keyPoints: [
        'ML project: Problem → Data → Preprocess → Feature → Model → Train → Evaluate → Deploy',
        'Titanic — binary classification (survived/not survived)',
        'Random Forest — tabular data-க்கு ஏற்ற algorithm',
        'Hyperparameter Tuning — GridSearchCV',
        'Kaggle — இலவச dataset மற்றும் competition platform',
      ],
    },
  ],
};
