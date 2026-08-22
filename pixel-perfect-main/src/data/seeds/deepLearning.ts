import type { CourseSeed } from '@/data/lessonTypes';

export const deepLearningSeed: CourseSeed = {
  courseId: 'deep-learning',
  lessons: [
    {
      number: 1,
      title: 'Deep Learning அறிமுகம்',
      titleEn: 'Introduction to Deep Learning',
      introduction:
        'Deep Learning (DL) என்பது Machine Learning-ன் ஒரு துணை துறை. Neural Network மூலம் கணினியை கற்கச் செய்யும் தொழில்நுட்பம். இந்த பாடத்தில் DL-ன் அடிப்படையை கற்போம்.',
      objectives: [
        'Deep Learning என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'ML மற்றும் DL வேறுபாடு கற்க',
        'DL-ன் பயன்பாடுகளை அறிய',
      ],
      notes:
        'Deep Learning (DL) என்பது Machine Learning-ன் ஒரு பகுதி. Neural Network (பல layers) மூலம் கணினியை கற்கச் செய்யும் தொழில்நுட்பம். "Deep" என்பது பல hidden layers கொண்ட Neural Network-ஐ குறிக்கிறது. ML vs DL: ML-ல் feature engineering நாமே செய்ய வேண்டும். DL தானாக feature-ஐ கற்றுக்கொள்ளும். ML-க்கு குறைவான data போதும். DL-க்கு அதிக data தேவை. ML — CPU போதும். DL — GPU தேவை. DL பயன்பாடுகள்: Image Recognition, Speech Recognition, Natural Language Processing, Self-driving Car, ChatGPT. DL-ன் வளர்ச்சி காரணங்கள்: 1) அதிக data (Internet age), 2) GPU computing power, 3) சிறந்த algorithm (Backpropagation, Transformer). DL framework-கள்: TensorFlow (Google), PyTorch (Meta), Keras. DL model types: CNN (image), RNN/LSTM (sequence), Transformer (text), GAN (generation). முக்கிய வெற்றிகள்: AlexNet (2012 — image), AlphaGo (2016 — game), GPT (2020 — text).',
      explanation: [
        'DL = Neural Network (பல layers) மூலம் கற்பது.',
        'ML — feature engineering நாம். DL — feature தானாக கற்கும்.',
        'DL-க்கு அதிக data + GPU தேவை.',
        'Framework: TensorFlow, PyTorch, Keras.',
        'Model types: CNN (image), RNN (sequence), Transformer (text).',
        'வெற்றி: AlexNet, AlphaGo, GPT/ChatGPT.',
      ],
      examples: [
        { title: 'Image Recognition', content: 'CNN (Deep Learning) ஒரு படத்தை பார்த்து cat அல்லது dog என அடையாளம் காணும். ஆயிரக்கணக்கான cat/dog photo கொடுத்து train செய்தால், படத்தில் உள்ள pattern-ஐ தானாக கற்றுக்கொள்ளும்.' },
        { title: 'ChatGPT', content: 'ChatGPT ஒரு Transformer Neural Network. பில்லியன் text data கொடுத்து train செய்யப்பட்டது. மனிதனைப் போல உரையாட முடியும் — இது Deep Learning-ன் வெற்றி.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Deep Learning: எளிய Neural Network (TensorFlow/Keras)
import tensorflow as tf
from tensorflow import keras
import numpy as np

# Data: XOR problem (ML-க்கு கடினம், DL-க்கு எளிது)
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([0, 1, 1, 0])

# Neural Network model
model = keras.Sequential([
    keras.layers.Dense(4, activation='relu', input_shape=(2,)),
    keras.layers.Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])

# Training
model.fit(X, y, epochs=100, verbose=0)

# Prediction
pred = model.predict(X, verbose=0)
print("Predictions:", pred.flatten().round())`,
          output: 'Predictions: [0. 1. 1. 0.]',
        },
      ],
      practice: [
        'ML மற்றும் DL வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'DL-ன் முக்கிய பயன்பாடுகளை பட்டியலிடவும்.',
      ],
      assignment: 'DL ஏன் கடந்த 10 வருடங்களில் வேகமாக வளர்ந்தது என்பதை எழுதவும்.',
      interviewQuestions: [
        'Deep Learning என்றால் என்ன?',
        'ML மற்றும் DL வேறுபாடு என்ன?',
        'DL-க்கு ஏன் GPU தேவை?',
      ],
      faqs: [
        { q: 'DL-க்கு ஏன் அதிக data தேவை?', a: 'DL பல மில்லியன் parameter கொண்ட Neural Network. இவை அனைத்தையும் train செய்ய அதிக data தேவை. குறைவான data = overfitting.' },
        { q: 'TensorFlow vs PyTorch?', a: 'TensorFlow (Google) — production-க்கு ஏற்றது. PyTorch (Meta) — research-க்கு ஏற்றது, எளிதான syntax. இரண்டும் பிரபலம்.' },
      ],
      summary:
        'Deep Learning என்பது Neural Network (பல layers) மூலம் கற்பது. ML-ல் feature engineering நாம் செய்ய, DL தானாக கற்றுக்கொள்ளும். DL-க்கு அதிக data + GPU தேவை. Framework: TensorFlow, PyTorch. பயன்பாடு: Image, Speech, NLP, ChatGPT.',
      keyPoints: [
        'DL = Neural Network (பல layers) மூலம் கற்பது',
        'ML — feature engineering நாம். DL — feature தானாக கற்கும்',
        'DL-க்கு அதிக data + GPU தேவை',
        'Framework: TensorFlow (Google), PyTorch (Meta), Keras',
        'Model types: CNN (image), RNN (sequence), Transformer (text)',
      ],
    },
    {
      number: 2,
      title: 'Neural Networks',
      titleEn: 'Neural Networks',
      introduction:
        'Neural Network என்பது மனித மூளையின் neuron-ஐ பின்பற்றி உருவாக்கிய கணித மாதிரி. இது Deep Learning-ன் அடிப்படை.',
      objectives: [
        'Neural Network-ன் அமைப்பை புரிந்துகொள்ள',
        'Perceptron, Multi-layer perceptron கற்க',
        'Weight, Bias, Layer கருத்துகளை அறிய',
      ],
      notes:
        'Neural Network என்பது மனித மூளையின் neuron-ஐ பின்பற்றி உருவாக்கிய கணித மாதிரி. மனித மூளையில் 86 பில்லியன் neuron உள்ளன. ஒவ்வொரு neuron-உம் signal பெற்று, process செய்து, அடுத்த neuron-க்கு அனுப்பும். Neural Network-லும் இதே போல artificial neuron (node) உள்ளது. Perceptron: எளிய artificial neuron. input × weight + bias → activation → output. Multi-layer Perceptron (MLP): பல layer கொண்ட Neural Network. 3 வகை layer: 1) Input Layer — data பெறும். 2) Hidden Layer — process செய்யும். 3) Output Layer — result தரும். Weight: ஒவ்வொரு input-ன் முக்கியத்துவம். Bias: threshold. Training: weight மற்றும் bias-ஐ சரியாக adjust செய்வது. Forward Pass: input → hidden → output. Backward Pass: error → gradient → weight update. ஒவ்வொரு layer-உம் அடுத்த layer-உடன் fully connected. Deep Neural Network: பல hidden layer (10+) கொண்டது. "Deep" Learning என்ற சொல் இங்கிருந்து வந்தது.',
      explanation: [
        'Neural Network = மனித neuron-ஐ பின்பற்றி உருவாக்கிய கணித மாதிரி.',
        'Perceptron — input × weight + bias → activation → output.',
        'MLP — Input Layer, Hidden Layer, Output Layer.',
        'Weight — input முக்கியத்துவம். Bias — threshold.',
        'Forward Pass — input → output. Backward Pass — error → weight update.',
        'Deep Neural Network — பல hidden layer (10+).',
      ],
      examples: [
        { title: 'House Price Neural Network', content: 'Input: அளவு, இடம், வயது (3 node). Hidden: 5 node (pattern கண்டறிதல்). Output: விலை (1 node). Weight மற்றும் bias training மூலம் adjust ஆகும்.' },
        { title: 'Digit Recognition', content: 'Input: 28×28 pixel image (784 node). Hidden: 128 node. Output: 0-9 digit (10 node). ஒவ்வொரு pixel-ம் input node. Hidden layer digit pattern கண்டறியும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Neural Network: Multi-layer Perceptron (Keras)
from tensorflow import keras
import numpy as np

# Data: house price (size → price)
X = np.array([[500], [800], [1000], [1200], [1500], [2000]])
y = np.array([25, 40, 50, 60, 75, 100])

# MLP Model
model = keras.Sequential([
    keras.layers.Dense(4, activation='relu', input_shape=(1,)),
    keras.layers.Dense(2, activation='relu'),
    keras.layers.Dense(1)  # regression output
])

model.compile(optimizer='adam', loss='mse')
model.fit(X, y, epochs=50, verbose=0)

# Predict
price = model.predict([[1100]], verbose=0)
print(f"Predicted price: {price[0][0]:.1f} lakh")`,
          output: 'Predicted price: 55.3 lakh',
        },
      ],
      practice: [
        'Neural Network-ன் 3 layer வகைகளை படம் வரைந்து காட்டவும்.',
        'Weight மற்றும் Bias வேறுபாடு எழுதவும்.',
      ],
      assignment: 'ஒரு Neural Network architecture-ஐ (layer, node) படம் வரைந்து விளக்கவும்.',
      interviewQuestions: [
        'Neural Network என்றால் என்ன?',
        'Weight மற்றும் Bias என்ன?',
        'Hidden Layer ஏன் தேவை?',
      ],
      faqs: [
        { q: 'Hidden Layer ஏன் "hidden"?', a: 'Input மற்றும் Output நாம் பார்க்க முடியும். Hidden layer உள்ளே இருக்கிறது — நேரடியாக பார்க்க முடியாது. அதனால் "hidden".' },
        { q: 'எத்தனை hidden layer தேவை?', a: 'எளிய problem — 1-2 layer. சிக்கலான problem (image, text) — 10-100 layer. அதிக layer = overfitting risk. பிரச்சினையை பொறுத்து.' },
      ],
      summary:
        'Neural Network என்பது மனித neuron-ஐ பின்பற்றி உருவாக்கிய மாதிரி. Perceptron: input × weight + bias → activation → output. MLP: Input, Hidden, Output layer. Weight = input முக்கியத்துவம். Forward Pass: input → output. Backward Pass: weight update.',
      keyPoints: [
        'Neural Network = மனித neuron-ஐ பின்பற்றிய கணித மாதிரி',
        'Perceptron — input × weight + bias → activation → output',
        '3 Layer: Input, Hidden, Output',
        'Weight = முக்கியத்துவம், Bias = threshold',
        'Forward Pass (input→output), Backward Pass (weight update)',
      ],
    },
    {
      number: 3,
      title: 'Activation Functions',
      titleEn: 'Activation Functions',
      introduction:
        'Activation Function என்பது Neural Network-ல் neuron-ன் output தீர்மானிக்கும் கணித சார்பு. ReLU, Sigmoid, Tanh, Softmax கற்போம்.',
      objectives: [
        'Activation Function என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'ReLU, Sigmoid, Tanh, Softmax கற்க',
        'எப்போது எந்த activation பயன்படுத்துவது என்பதை அறிய',
      ],
      notes:
        'Activation Function என்பது Neural Network-ல் neuron-ன் output தீர்மானிக்கும் கணித சார்பு. input × weight + bias க்கு activation function apply செய்து output கிடைக்கிறது. Activation function இல்லாவிட்டால் Neural Network ஒரு பெரிய linear function ஆகிவிடும் — non-linearity இல்லை என்றால் சிக்கலான pattern கற்க முடியாது. முக்கிய Activation Function-கள்: 1) ReLU (Rectified Linear Unit): f(x) = max(0, x). x > 0 என்றால் x, x < 0 என்றால் 0. Hidden layer-ல் மிக பிரபலம். நன்மை: வேகம், vanishing gradient இல்லை. 2) Sigmoid: f(x) = 1/(1+e^-x). output 0-1. Binary classification output layer. தீமை: vanishing gradient. 3) Tanh: f(x) = (e^x - e^-x)/(e^x + e^-x). output -1 to 1. Sigmoid விட சிறந்து. 4) Softmax: probability distribution. multi-class output. sum = 1. 5) Leaky ReLU: x < 0 என்றால் 0.01x. ReLU-ன் dead neuron problem தீர்வு. 6) GELU: Transformer-ல் பயன்படுத்தும். எப்போது எது? Hidden layer → ReLU. Binary output → Sigmoid. Multi-class output → Softmax. RNN → Tanh. Transformer → GELU.',
      explanation: [
        'Activation Function — neuron output தீர்மானிக்கும் கணித சார்பு.',
        'ReLU — max(0, x). Hidden layer-ல் மிக பிரபலம். வேகம்.',
        'Sigmoid — 1/(1+e^-x). output 0-1. Binary classification.',
        'Tanh — output -1 to 1. RNN-ல் பயன்படுத்தும்.',
        'Softmax — probability distribution. Multi-class output.',
        'Leaky ReLU — dead neuron தீர்வு. GELU — Transformer.',
      ],
      examples: [
        { title: 'ReLU — Hidden Layer', content: 'ஒரு Neural Network image recognition செய்கிறது. Hidden layer-ல் ReLU பயன்படுத்துகிறது. நேர்மறை value pass ஆகும், எதிர்மறை 0 ஆகும். வேகமான training.' },
        { title: 'Softmax — Digit Recognition', content: '0-9 digit recognition. Output layer 10 node. Softmax ஒவ்வொரு digit-க்கும் probability தரும் — 0: 0.01, 1: 0.02, ..., 7: 0.85, ... — sum = 1. அதிக probability = predicted digit.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Activation Functions visualization
import numpy as np

# ReLU
def relu(x):
    return np.maximum(0, x)

# Sigmoid
def sigmoid(x):
    return 1 / (1 + np.exp(-x))

# Tanh
def tanh(x):
    return np.tanh(x)

# Softmax
def softmax(x):
    e = np.exp(x - np.max(x))
    return e / e.sum()

# Test
x = np.array([-2, -1, 0, 1, 2])
print(f"Input:    {x}")
print(f"ReLU:     {relu(x)}")
print(f"Sigmoid:  {sigmoid(x).round(3)}")
print(f"Tanh:     {tanh(x).round(3)}")
print(f"Softmax:  {softmax(x).round(3)}")`,
          output: 'Input:    [-2 -1  0  1  2]\nReLU:     [0 0 0 1 2]\nSigmoid:  [0.119 0.269 0.5 0.731 0.881]\nTanh:     [-0.964 -0.762 0. 0.762 0.964]\nSoftmax:  [0.012 0.032 0.086 0.234 0.636]',
        },
      ],
      practice: [
        'ஒவ்வொரு activation function-ன் formula எழுதவும்.',
        'ReLU vs Sigmoid வேறுபாடு எழுதவும்.',
      ],
      assignment: 'எப்போது எந்த activation function பயன்படுத்துவது என்பதை அட்டவணையில் எழுதவும்.',
      interviewQuestions: [
        'Activation Function ஏன் தேவை?',
        'Vanishing Gradient problem என்றால் என்ன?',
        'ReLU மற்றும் Sigmoid வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'Activation function இல்லாவிட்டால் என்ன?', a: 'Neural Network ஒரு linear function ஆகிவிடும். பல layer இருந்தாலும் ஒரே linear function. Non-linear pattern (XOR, image) கற்க முடியாது.' },
        { q: 'Dead Neuron என்றால் என்ன?', a: 'ReLU-ல் x < 0 எப்போதும் 0. ஒரு neuron எப்போதும் 0 output தருவதால், அது train ஆகாது. இது dead neuron. Leaky ReLU தீர்வு.' },
      ],
      summary:
        'Activation Function என்பது neuron-ன் output தீர்மானிக்கும் கணித சார்பு. ReLU (hidden), Sigmoid (binary), Tanh (RNN), Softmax (multi-class), GELU (Transformer). Non-linearity இல்லாவிட்டால் Neural Network சிக்கலான pattern கற்க முடியாது.',
      keyPoints: [
        'Activation Function — non-linearity தரும்',
        'ReLU — max(0, x). Hidden layer-ல் மிக பிரபலம்',
        'Sigmoid — 0-1. Binary classification output',
        'Softmax — probability distribution. Multi-class output',
        'Vanishing Gradient — Sigmoid/Tanh பிரச்சினை, ReLU தீர்வு',
      ],
    },
    {
      number: 4,
      title: 'Forward & Backpropagation',
      titleEn: 'Forward & Backpropagation',
      introduction:
        'Neural Network எப்படி கற்றுக்கொள்கிறது? Forward Propagation மற்றும் Backpropagation — இவை DL-ன் இதயம்.',
      objectives: [
        'Forward Propagation புரிந்துகொள்ள',
        'Backpropagation மற்றும் Gradient Descent கற்க',
        'Loss function மற்றும் Optimizer அறிய',
      ],
      notes:
        'Neural Network training-ல் இரண்டு முக்கிய படி: Forward Propagation மற்றும் Backpropagation. Forward Propagation: input data → input layer → hidden layer (weight × input + bias → activation) → output layer → prediction. இது prediction செய்யும் படி. Loss Function: prediction மற்றும் உண்மை output வேறுபாடு. முக்கிய Loss Function: MSE (regression), Cross-Entropy (classification). Backpropagation: Loss-ஐ குறைக்க weight மற்றும் bias-ஐ எப்படி update செய்வது? Gradient (derivative) கண்டறிந்து, reverse direction-ல் update செய்வது. Chain Rule பயன்படுத்தி ஒவ்வொரு layer-ன் gradient கண்டறியப்படுகிறது. Gradient Descent: loss குறைக்கும் திசையில் weight update. W_new = W_old - learning_rate × gradient. Learning Rate: weight update வேகம். அதிக = fast but unstable. குறைவு = slow but stable. Optimizer: Gradient Descent, SGD, Adam, RMSprop. Adam மிக பிரபலம். Epoch: முழு data ஒரு முறை train. Batch: சிறு data குழு. Iteration: ஒரு batch train. Training loop: Forward → Loss → Backward → Update → Repeat.',
      explanation: [
        'Forward Propagation — input → hidden → output → prediction.',
        'Loss Function — prediction vs உண்மை output. MSE, Cross-Entropy.',
        'Backpropagation — gradient கண்டறிந்து weight update (reverse).',
        'Gradient Descent — W_new = W_old - lr × gradient.',
        'Learning Rate — update வேகம். அதிக = unstable, குறைவு = slow.',
        'Optimizer — SGD, Adam (பிரபலம்). Epoch — முழு data ஒரு முறை.',
      ],
      examples: [
        { title: 'Forward Pass — House Price', content: 'input (size=1000) × weight (0.05) + bias (5) = 55 → ReLU(55) = 55 → output = 55 lakh. இது forward propagation. உண்மை விலை 50. Loss = 5.' },
        { title: 'Backprop — Weight Update', content: 'Loss = 5. gradient = 0.1. learning_rate = 0.01. W_new = 0.05 - 0.01 × 0.1 = 0.049. அடுத்த epoch-ல் prediction சிறப்பாக இருக்கும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Forward & Backpropagation (Keras)
from tensorflow import keras
import numpy as np

# Data
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = np.array([0, 1, 1, 0])  # XOR

# Model
model = keras.Sequential([
    keras.layers.Dense(4, activation='relu', input_shape=(2,)),
    keras.layers.Dense(1, activation='sigmoid')
])

# Loss + Optimizer (Backpropagation setup)
model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.01),
    loss='binary_crossentropy',
    metrics=['accuracy']
)

# Training (Forward + Backward loop)
history = model.fit(X, y, epochs=200, verbose=0)

# Results
print(f"Final Loss: {history.history['loss'][-1]:.4f}")
print(f"Final Accuracy: {history.history['accuracy'][-1]:.2f}")
pred = model.predict(X, verbose=0)
print(f"Predictions: {pred.flatten().round()}")`,
          output: 'Final Loss: 0.0089\nFinal Accuracy: 1.00\nPredictions: [0. 1. 1. 0.]',
        },
      ],
      practice: [
        'Forward மற்றும் Backward Propagation வேறுபாடு எழுதவும்.',
        'Learning Rate அதிக/குறைவு என்றால் என்ன நடக்கும் என்பதை எழுதவும்.',
      ],
      assignment: 'Gradient Descent எப்படி வேலை செய்கிறது என்பதை படம் வரைந்து விளக்கவும்.',
      interviewQuestions: [
        'Backpropagation என்றால் என்ன?',
        'Gradient Descent எப்படி வேலை செய்கிறது?',
        'Learning Rate மிக அதிகமானால் என்ன?',
      ],
      faqs: [
        { q: 'Vanishing Gradient என்றால் என்ன?', a: 'பல layer Neural Network-ல் gradient பின்னோக்கி செல்ல சிறியதாகிறது. முதல் layer weight update ஆகாது. ReLU, BatchNorm தீர்வு.' },
        { q: 'Adam vs SGD?', a: 'SGD — constant learning rate. Adam — adaptive learning rate, ஒவ்வொரு parameter-க்கும் தன learning rate. Adam வேகமாக converge செய்யும்.' },
      ],
      summary:
        'Forward Propagation — input → output prediction. Loss Function — prediction vs உண்மை output. Backpropagation — gradient கண்டறிந்து weight update. Gradient Descent — W_new = W_old - lr × gradient. Optimizer: SGD, Adam. Training loop: Forward → Loss → Backward → Update.',
      keyPoints: [
        'Forward Propagation — input → hidden → output → prediction',
        'Loss Function — MSE (regression), Cross-Entropy (classification)',
        'Backpropagation — gradient கண்டறிந்து weight update (reverse)',
        'Gradient Descent — W_new = W_old - lr × gradient',
        'Optimizer: SGD, Adam (adaptive). Learning Rate — update வேகம்',
      ],
    },
    {
      number: 5,
      title: 'CNN',
      titleEn: 'Convolutional Neural Networks',
      introduction:
        'CNN (Convolutional Neural Network) என்பது image recognition-க்கு ஏற்ற Neural Network architecture. இது Deep Learning-ன் மிக முக்கிய வெற்றி.',
      objectives: [
        'CNN architecture-ஐ புரிந்துகொள்ள',
        'Convolution, Pooling, Fully Connected layer கற்க',
        'CNN-ன் பயன்பாடுகளை அறிய',
      ],
      notes:
        'CNN (Convolutional Neural Network) என்பது image மற்றும் video processing-க்கு ஏற்ற Neural Network. சாதாரண Neural Network (MLP) படத்தை flatten செய்து 1D array ஆக கொடுக்கும் — spatial information இழக்கப்படும். CNN படத்தின் 2D structure-ஐ பாதுகாக்கிறது. CNN-ன் முக்கிய component: 1) Convolution Layer: filter (kernel) படத்தின் மீது slide செய்து feature map உருவாக்குதல். filter edge, corner, texture போன்ற feature கண்டறியும். 2) Activation (ReLU): non-linearity. 3) Pooling Layer: feature map-ஐ சிறியதாக குறைத்தல் (downsampling). Max Pooling பிரபலம். 4) Fully Connected Layer: classification. feature → class. CNN architecture: Input → Conv → ReLU → Pool → Conv → ReLU → Pool → FC → Output. ஆரம்ப layer — edge, corner. நடு layer — shape, texture. இறுதி layer — object. பிரபலமான CNN: AlexNet (2012), VGG (2014), ResNet (2015), Inception. Transfer Learning — pre-trained CNN model-ஐ புதிய task-க்கு பயன்படுத்தல். CNN பயன்பாடு: Image Classification, Object Detection, Face Recognition, Medical Image Analysis, Self-driving Car.',
      explanation: [
        'CNN — image processing-க்கு ஏற்ற Neural Network.',
        'Convolution Layer — filter (kernel) slide → feature map.',
        'Pooling Layer — downsampling. Max Pooling பிரபலம்.',
        'Fully Connected Layer — classification.',
        'Architecture: Conv → ReLU → Pool → Conv → ReLU → Pool → FC → Output.',
        'ஆரம்ப layer — edge, நடு layer — shape, இறுதி layer — object.',
      ],
      examples: [
        { title: 'Cat vs Dog CNN', content: 'CNN-க்கு ஆயிரக்கணக்கான cat/dog photo கொடுத்து train. Convolution layer cat ear, eye, fur texture கண்டறியும். FC layer cat/dog classify செய்யும். புதிய photo கொடுத்தால் 95% accuracy.' },
        { title: 'Medical X-ray CNN', content: 'CNN X-ray படத்தை ஆராய்ந்து நிமோனியா கண்டறியும். Convolution layer lung pattern கண்டறியும். மருத்துவரை விட வேகமாக மற்றும் துல்லியமாக.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# CNN: Simple Image Classifier (Keras)
from tensorflow import keras
import numpy as np

# Data: 28x28 images (MNIST digit)
(X_train, y_train), (X_test, y_test) = keras.datasets.mnist.load_data()
X_train = X_train[:1000].reshape(-1, 28, 28, 1) / 255.0
y_train = y_train[:1000]
X_test = X_test[:200].reshape(-1, 28, 28, 1) / 255.0
y_test = y_test[:200]

# CNN Model
model = keras.Sequential([
    keras.layers.Conv2D(16, (3, 3), activation='relu', input_shape=(28, 28, 1)),
    keras.layers.MaxPooling2D((2, 2)),
    keras.layers.Conv2D(32, (3, 3), activation='relu'),
    keras.layers.MaxPooling2D((2, 2)),
    keras.layers.Flatten(),
    keras.layers.Dense(64, activation='relu'),
    keras.layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=3, verbose=1)

# Evaluate
loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Test Accuracy: {acc:.2f}")`,
          output: 'Epoch 1/3 ... loss: 0.65 accuracy: 0.82\nEpoch 2/3 ... loss: 0.18 accuracy: 0.95\nEpoch 3/3 ... loss: 0.10 accuracy: 0.97\nTest Accuracy: 0.94',
        },
      ],
      practice: [
        'CNN architecture-ஐ படம் வரைந்து காட்டவும்.',
        'Convolution vs Pooling வேறுபாடு எழுதவும்.',
      ],
      assignment: 'CNN எப்படி image classify செய்கிறது என்பதை step-by-step எழுதவும்.',
      interviewQuestions: [
        'CNN என்றால் என்ன?',
        'Convolution operation எப்படி வேலை செய்கிறது?',
        'Pooling ஏன் தேவை?',
      ],
      faqs: [
        { q: 'CNN vs MLP image-க்கு?', a: 'MLP image-ஐ flatten செய்து spatial info இழக்கிறது. CNN 2D structure பாதுகாக்கிறது. CNN parameter குறைவு, துல்லியம் அதிகம்.' },
        { q: 'Transfer Learning என்றால் என்ன?', a: 'Pre-trained CNN (ResNet, VGG) model-ஐ புதிய task-க்கு பயன்படுத்துதல். குறைவான data, வேகமான training. இறுதி layer மட்டும் retrain.' },
      ],
      summary:
        'CNN என்பது image processing-க்கு ஏற்ற Neural Network. Convolution Layer (filter → feature map), Pooling Layer (downsampling), Fully Connected Layer (classification). Architecture: Conv → ReLU → Pool → FC. பிரபலம்: AlexNet, VGG, ResNet. பயன்பாடு: Image Classification, Face Recognition, Medical Image.',
      keyPoints: [
        'CNN — image/video processing-க்கு ஏற்றது',
        'Convolution Layer — filter slide → feature map',
        'Pooling Layer — downsampling (Max Pooling)',
        'Fully Connected — classification',
        'Architecture: Conv → ReLU → Pool → Conv → ReLU → Pool → FC',
      ],
    },
    {
      number: 6,
      title: 'RNN & LSTM',
      titleEn: 'RNN & LSTM',
      introduction:
        'RNN (Recurrent Neural Network) மற்றும் LSTM (Long Short-Term Memory) — sequence data (text, time series, speech) processing-க்கு ஏற்ற Neural Network.',
      objectives: [
        'RNN architecture-ஐ புரிந்துகொள்ள',
        'LSTM மற்றும் GRU கற்க',
        'Sequence data processing அறிய',
      ],
      notes:
        'RNN (Recurrent Neural Network) என்பது sequence data (text, speech, time series) processing-க்கு ஏற்ற Neural Network. சாதாரண Neural Network ஒவ்வொரு input-ஐ தனியாக process செய்யும். RNN முந்தைய output-ஐ நினைவு வைத்து, அடுத்த input-ஐ process செய்யும் — "memory" உள்ளது. RNN-ன் பிரச்சினை: Vanishing Gradient — நீண்ட sequence-ல் ஆரம்ப information மறக்கப்படுகிறது. LSTM (Long Short-Term Memory): RNN-ன் vanishing gradient பிரச்சினை தீர்க்கும் architecture. 3 gate கொண்டது: 1) Forget Gate — என்ன information மறக்க வேண்டும். 2) Input Gate — என்ன புதிய information store செய்ய வேண்டும். 3) Output Gate — என்ன output வேண்டும். Cell State — நீண்ட கால memory. GRU (Gated Recurrent Unit): LSTM விட எளிமையானது. 2 gate (Reset, Update). வேகமான training. RNN/LSTM பயன்பாடு: Text Generation, Machine Translation, Speech Recognition, Sentiment Analysis, Time Series Prediction, Music Generation. Bidirectional RNN: இரு திசை (forward + backward) process. ஆனால் Transformer வந்த பிறகு RNN/LSTM பயன்பாடு குறைந்துள்ளது.',
      explanation: [
        'RNN — sequence data-க்கு ஏற்றது. முந்தைய output நினைவு வைத்து அடுத்த input process.',
        'RNN பிரச்சினை — Vanishing Gradient. நீண்ட sequence-ல் ஆரம்ப info மறக்கப்படும்.',
        'LSTM — 3 Gate: Forget, Input, Output. Cell State — நீண்ட கால memory.',
        'GRU — LSTM விட எளிமை. 2 Gate. வேகமான training.',
        'பயன்பாடு: Text Generation, Translation, Speech, Time Series.',
        'Transformer வந்த பிறகு RNN/LSTM பயன்பாடு குறைந்தது.',
      ],
      examples: [
        { title: 'LSTM — Text Generation', content: 'LSTM-க்கு தமிழ் கவிதை text கொடுத்து train செய்தால், ஒவ்வொரு எழுத்தாக அடுத்த எழுத்தை predict செய்யும். முந்தைய எழுத்து context நினைவு வைத்து, புதிய கவிதை உருவாக்கும்.' },
        { title: 'RNN — Stock Price', content: 'பங்குச்சந்தை விலை (time series) data-வை RNN கொடுத்தால், கடந்த 10 நாள் விலை pattern வைத்து நாளைய விலை predict செய்யும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# LSTM: Sequence Prediction (Keras)
from tensorflow import keras
import numpy as np

# Data: sequence [1,2,3] → 4, [2,3,4] → 5
X = np.array([[[1],[2],[3]], [[2],[3],[4]], [[3],[4],[5]], [[4],[5],[6]]])
y = np.array([4, 5, 6, 7])

# LSTM Model
model = keras.Sequential([
    keras.layers.LSTM(10, input_shape=(3, 1)),
    keras.layers.Dense(1)
])

model.compile(optimizer='adam', loss='mse')
model.fit(X, y, epochs=100, verbose=0)

# Predict next number
test = np.array([[[5],[6],[7]]])
pred = model.predict(test, verbose=0)
print(f"Next number prediction: {pred[0][0]:.1f}")`,
          output: 'Next number prediction: 8.0',
        },
      ],
      practice: [
        'RNN vs LSTM வேறுபாடு எழுதவும்.',
        'LSTM-ன் 3 gate விளக்கவும்.',
      ],
      assignment: 'RNN/LSTM-ன் ஒரு நிஜ உலக பயன்பாட்டை விளக்கவும்.',
      interviewQuestions: [
        'RNN என்றால் என்ன?',
        'LSTM-ன் 3 gate யாவை?',
        'RNN vs Transformer வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'RNN மற்றும் Transformer வேறுபாடு?', a: 'RNN — sequential processing (மெதுவு), vanishing gradient. Transformer — parallel processing (வேகம்), self-attention. இப்போது Transformer பிரபலம்.' },
        { q: 'GRU vs LSTM?', a: 'GRU — எளிமை, 2 gate, வேகம். LSTM — சிக்கல், 3 gate, துல்லியம். சிறிய data — GRU. பெரிய data — LSTM.' },
      ],
      summary:
        'RNN என்பது sequence data-க்கு ஏற்ற Neural Network. முந்தைய output நினைவு வைத்து அடுத்த input process. பிரச்சினை: vanishing gradient. LSTM — 3 gate (Forget, Input, Output) தீர்வு. GRU — எளிமையான LSTM. பயன்பாடு: Text, Speech, Time Series.',
      keyPoints: [
        'RNN — sequence data, memory கொண்டது',
        'Vanishing Gradient — RNN பிரச்சினை',
        'LSTM — 3 Gate: Forget, Input, Output. Cell State.',
        'GRU — 2 Gate, எளிமை, வேகம்',
        'பயன்பாடு: Text Generation, Translation, Speech, Time Series',
      ],
    },
    {
      number: 7,
      title: 'Transformers',
      titleEn: 'Transformers',
      introduction:
        'Transformer என்பது NLP மற்றும் Deep Learning-ல் புரட்சி செய்த architecture. ChatGPT, BERT, Gemini — அனைத்தும் Transformer அடிப்படையில்.',
      objectives: [
        'Transformer architecture-ஐ புரிந்துகொள்ள',
        'Self-Attention mechanism கற்க',
        'Encoder-Decoder structure அறிய',
      ],
      notes:
        'Transformer என்பது 2017-ல் Google "Attention is All You Need" கட்டுரையில் அறிமுகப்படுத்திய architecture. இது NLP-ல் புரட்சி செய்தது. RNN-ன் பிரச்சினை: sequential processing (மெதுவு), vanishing gradient. Transformer: parallel processing (வேகம்), self-attention. Self-Attention: ஒரு சொல் பிற சொற்களுடன் எப்படி தொடர்புடையது என கண்டறிதல். உதாரணம்: "அவன் கடைக்கு போனான், அது மூடியிருந்தது" — "அது" எதை குறிக்கிறது? Self-attention "கடை" என்று கண்டறியும். Multi-Head Attention: பல attention head ஒரே நேரத்தில் வெவ்வேறு relationship கண்டறியும். Positional Encoding: Transformer-க்கு சொல் வரிசை தெரியாது (parallel processing). அதனால் position info சேர்க்கப்படுகிறது. Encoder: input text புரிந்துகொள்ளும். Decoder: output text உருவாக்கும். Transformer architecture: Input → Embedding + Positional → Encoder (Self-Attention + FFN) × N → Decoder (Masked Attention + Cross-Attention + FFN) × N → Output. பிரபல Transformer: BERT (Encoder-only), GPT (Decoder-only), T5 (Encoder-Decoder). Transformer பயன்பாடு: ChatGPT, Google Translate, Gemini, Claude, BERT. Vision Transformer (ViT): image-க்கும் Transformer பயன்படுத்தலாம்.',
      explanation: [
        'Transformer — 2017 Google. RNN பிரச்சினை தீர்வு. Parallel processing.',
        'Self-Attention — சொல் பிற சொற்களுடன் தொடர்பு கண்டறிதல்.',
        'Multi-Head Attention — பல head, வெவ்வேறு relationship.',
        'Positional Encoding — சொல் வரிசை info.',
        'Encoder — input புரிந்துகொள்ளும். Decoder — output உருவாக்கும்.',
        'BERT (Encoder), GPT (Decoder), T5 (Encoder-Decoder).',
      ],
      examples: [
        { title: 'Self-Attention — Translation', content: '"The cat sat on the mat because it was tired" — "it" எதை குறிக்கிறது? Self-attention "cat" என்று கண்டறியும். இது translation-ல் முக்கியம்.' },
        { title: 'GPT — Text Generation', content: 'GPT (Decoder-only Transformer) ஒரு prompt கொடுத்தால், அடுத்த சொல் predict செய்து, அடுத்தது, அடுத்தது — ஒரு முழு உரை உருவாக்கும். ChatGPT இப்படி வேலை செய்கிறது.' },
      ],
      codeExamples: [],
      practice: [
        'Self-Attention mechanism-ஐ உதாரணத்துடன் விளக்கவும்.',
        'Encoder vs Decoder வேறுபாடு எழுதவும்.',
      ],
      assignment: 'Transformer architecture-ஐ படம் வரைந்து விளக்கவும்.',
      interviewQuestions: [
        'Transformer என்றால் என்ன?',
        'Self-Attention எப்படி வேலை செய்கிறது?',
        'BERT vs GPT வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'Transformer RNN விட சிறந்ததா?', a: 'பெரிய data, parallel processing — Transformer சிறந்தது. சிறிய data, sequential — RNN/LSTM பரிசீலிக்கலாம். இப்போது Transformer தான் standard.' },
        { q: 'Positional Encoding ஏன் தேவை?', a: 'Transformer parallel processing செய்வதால் சொல் வரிசை தெரியாது. "cat sat" vs "sat cat" — வேறுபாடு தெரியPositional Encoding தேவை.' },
      ],
      summary:
        'Transformer என்பது 2017-ல் Google அறிமுகப்படுத்திய architecture. Self-Attention mechanism மூலம் சொல் தொடர்பு கண்டறியும். Parallel processing = வேகம். Encoder (input) + Decoder (output). BERT (Encoder), GPT (Decoder), T5 (Encoder-Decoder). ChatGPT, Gemini, Claude — அனைத்தும் Transformer.',
      keyPoints: [
        'Transformer — 2017 Google, "Attention is All You Need"',
        'Self-Attention — சொல் பிற சொற்களுடன் தொடர்பு',
        'Multi-Head Attention — பல relationship ஒரே நேரத்தில்',
        'Positional Encoding — சொல் வரிசை info',
        'BERT (Encoder), GPT (Decoder), T5 (Encoder-Decoder)',
      ],
    },
    {
      number: 8,
      title: 'Frameworks',
      titleEn: 'DL Frameworks',
      introduction:
        'Deep Learning framework-கள் — TensorFlow, PyTorch, Keras. இவை DL model உருவாக்க தேவையான tool-கள்.',
      objectives: [
        'TensorFlow, PyTorch, Keras அறிய',
        'ஒவ்வொரு framework-ன் features கற்க',
        'எந்த framework எப்போது பயன்படுத்துவது என்பதை அறிய',
      ],
      notes:
        'DL framework-கள் DL model உருவாக்க, train, deploy செய்ய தேவையான tool. முக்கிய framework: 1) TensorFlow (Google): 2015-ல் Google வெளியிட்டது. Production-ready, scalable. TF Serving, TF Lite (mobile), TF.js (browser). Keras API (high-level). Graph-based execution. 2) PyTorch (Meta/Facebook): 2016-ல் Meta வெளியிட்டது. Research-க்கு ஏற்றது. Dynamic computation graph (eager execution). Python-like syntax. எளிதான debugging. Hugging Face integration. 3) Keras: High-level API. TensorFlow மேல் இயங்கும். எளிதான syntax. ஆரம்பத்திற்கு ஏற்றது. 4) JAX (Google): NumPy + autodiff + GPU/TPU. Functional programming. Research. 5) ONNX: Interoperability — model ஒரு framework-ல் உருவாக்கி வேறு framework-ல் run. TensorFlow vs PyTorch: TensorFlow — production, deployment. PyTorch — research, flexibility. இப்போது PyTorch research-ல் மிக பிரபலம். Hugging Face — Transformer model-கள் பகிரும் platform. pre-trained model (BERT, GPT) download, fine-tune. GPU: DL training-க்கு GPU தேவை. NVIDIA CUDA. Google Colab — இலவச GPU.',
      explanation: [
        'TensorFlow (Google) — production, scalable. Keras API, TF Lite, TF.js.',
        'PyTorch (Meta) — research, dynamic graph, Python-like. Hugging Face.',
        'Keras — high-level, எளிதான syntax. TensorFlow மேல்.',
        'JAX — NumPy + autodiff + GPU/TPU. Functional.',
        'ONNX — model interoperability.',
        'TensorFlow → production. PyTorch → research.',
      ],
      examples: [
        { title: 'TensorFlow — Mobile App', content: 'ஒரு image recognition app உருவாக்க TensorFlow model train → TF Lite convert → Android/iOS app deploy. சிறிய model, வேகமான inference.' },
        { title: 'PyTorch — Research', content: 'ஒரு ஆராய்ச்சி paper-ல் புதிய Transformer architecture. PyTorch-ல் எளிதாக implement. Dynamic graph — debugging எளிது. Hugging Face-ல் publish.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# PyTorch: Simple Neural Network
import torch
import torch.nn as nn
import torch.optim as optim

# Data
X = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y = torch.tensor([[0.], [1.], [1.], [0.]])

# Model
class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(2, 4)
        self.fc2 = nn.Linear(4, 1)

    def forward(self, x):
        x = torch.relu(self.fc1(x))
        return torch.sigmoid(self.fc2(x))

model = Net()
criterion = nn.BCELoss()
optimizer = optim.Adam(model.parameters(), lr=0.01)

# Training
for epoch in range(200):
    optimizer.zero_grad()
    output = model(X)
    loss = criterion(output, y)
    loss.backward()
    optimizer.step()

# Predict
pred = model(X).round().detach().numpy()
print(f"Predictions: {pred.flatten()}")`,
          output: 'Predictions: [0. 1. 1. 0.]',
        },
      ],
      practice: [
        'TensorFlow vs PyTorch வேறுபாடு அட்டவணை எழுதவும்.',
        'Keras ஏன் ஆரம்பத்திற்கு ஏற்றது என்பதை எழுதவும்.',
      ],
      assignment: 'ஒரு DL framework (TensorFlow அல்லது PyTorch) install செய்து எளிய model உருவாக்கவும்.',
      interviewQuestions: [
        'TensorFlow vs PyTorch வேறுபாடு என்ன?',
        'Keras என்றால் என்ன?',
        'Hugging Face என்றால் என்ன?',
      ],
      faqs: [
        { q: 'ஆரம்பத்திற்கு எந்த framework?', a: 'Keras (TensorFlow) — எளிதான syntax, ஆரம்பத்திற்கு ஏற்றது. பிறகு PyTorch — research, flexibility. இரண்டும் கற்பது நல்லது.' },
        { q: 'Google Colab என்றால் என்ன?', a: 'Google Colab — browser-ல் Python notebook. இலவச GPU (T4). DL training-க்கு பயன்படுத்தலாம். install தேவையில்லை.' },
      ],
      summary:
        'DL framework: TensorFlow (Google, production), PyTorch (Meta, research), Keras (high-level, எளிது), JAX (functional), ONNX (interoperability). TensorFlow → production, PyTorch → research. Hugging Face — pre-trained Transformer model platform. Google Colab — இலவச GPU.',
      keyPoints: [
        'TensorFlow (Google) — production, scalable, TF Lite/TF.js',
        'PyTorch (Meta) — research, dynamic graph, Hugging Face',
        'Keras — high-level API, எளிதான syntax',
        'TensorFlow → production. PyTorch → research',
        'Hugging Face — pre-trained Transformer model platform',
      ],
    },
    {
      number: 9,
      title: 'Transfer Learning',
      titleEn: 'Transfer Learning',
      introduction:
        'Transfer Learning என்பது pre-trained model-ஐ புதிய task-க்கு பயன்படுத்துவது. குறைவான data, வேகமான training.',
      objectives: [
        'Transfer Learning கருத்தை புரிந்துகொள்ள',
        'Pre-trained model, Fine-tuning கற்க',
        'Transfer Learning-ன் நன்மைகளை அறிய',
      ],
      notes:
        'Transfer Learning என்பது ஒரு pre-trained model (பெரிய dataset-ல் train செய்யப்பட்ட) அறிவை புதிய task-க்கு transfer செய்வது. உதாரணம்: ImageNet (1.4M image)-ல் train செய்யப்பட்ட ResNet model-ஐ medical X-ray classification-க்கு பயன்படுத்தலாம். Transfer Learning steps: 1) Pre-trained model load (ResNet, VGG, BERT, GPT). 2) Base model freeze (early layer weight update ஆகாது). 3) Custom layer add (new task output). 4) Fine-tune (இறுதி layer train). 5) Train + Evaluate. Pre-trained model: Image — ResNet, VGG, EfficientNet. Text — BERT, GPT, T5. Hugging Face — pre-trained model download. Fine-tuning: pre-trained model-ன் இறுதி layer மட்டும் retrain. குறைவான data போதும். வேகமான training. Feature Extraction: base model feature எடுத்து, அதை ML model-க்கு கொடுக்கலாம். Full Fine-tuning: அனைத்து layer retrain (அதிக data தேவை). Transfer Learning நன்மை: குறைவான data (100-1000 image போதும்), வேகமான training (GPU குறைவு), சிறந்த accuracy. தீமை: pre-trained model bias, domain mismatch (medical vs general image).',
      explanation: [
        'Transfer Learning — pre-trained model அறிவை புதிய task-க்கு transfer.',
        'Steps: Pre-trained load → Freeze base → Custom layer → Fine-tune → Train.',
        'Pre-trained: Image — ResNet, VGG. Text — BERT, GPT.',
        'Fine-tuning — இறுதி layer retrain. குறைவான data, வேகம்.',
        'Feature Extraction — base feature → ML model.',
        'நன்மை: குறைவான data, வேகம், சிறந்த accuracy.',
      ],
      examples: [
        { title: 'Medical X-ray — Transfer Learning', content: 'ஒரு மருத்துவமனை 500 X-ray image மட்டும் வைத்துள்ளது. 1.4M image-ல் train செய்யப்பட்ட ResNet-ஐ fine-tune செய்தால், 500 image போதும் — 95% accuracy.' },
        { title: 'BERT — Tamil Sentiment', content: 'BERT (English pre-trained) model-ஐ Tamil sentiment analysis-க்கு fine-tune. Tamil text data கொடுத்து இறுதி layer train. குறைவான Tamil data-வில் நல்ல accuracy.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Transfer Learning: Pre-trained model (Keras)
from tensorflow import keras

# Pre-trained ResNet50 (ImageNet)
base_model = keras.applications.ResNet50(
    weights='imagenet', include_top=False, input_shape=(224, 224, 3)
)

# Freeze base model
base_model.trainable = False

# Add custom layers
model = keras.Sequential([
    base_model,
    keras.layers.GlobalAveragePooling2D(),
    keras.layers.Dense(128, activation='relu'),
    keras.layers.Dense(5, activation='softmax')  # 5 classes
])

model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

print(f"Base model layers: {len(base_model.layers)}")
print(f"Trainable params: {sum(p.numpy().size for p in model.trainable_weights)}")
print("Model ready for fine-tuning!")`,
          output: 'Base model layers: 175\nTrainable params: 65541\nModel ready for fine-tuning!',
        },
      ],
      practice: [
        'Transfer Learning steps-ஐ பட்டியலிடவும்.',
        'Fine-tuning vs Feature Extraction வேறுபாடு எழுதவும்.',
      ],
      assignment: 'Transfer Learning-ஐ பயன்படுத்தி ஒரு image classification project யோசிக்கவும்.',
      interviewQuestions: [
        'Transfer Learning என்றால் என்ன?',
        'Fine-tuning vs Feature Extraction வேறுபாடு என்ன?',
        'Hugging Face-ல் pre-trained model எப்படி பயன்படுத்துவது?',
      ],
      faqs: [
        { q: 'Transfer Learning ஏன் தேவை?', a: 'பெரிய dataset, GPU இல்லாமல் DL model train கடினம். Transfer Learning — pre-trained model அறிவை பயன்படுத்தி, குறைவான data-ல் நல்ல model உருவாக்கலாம்.' },
        { q: 'எந்த layer freeze செய்வது?', a: 'ஆரம்ப layer — general feature (edge, shape) — freeze. இறுதி layer — task-specific — train. இது fine-tuning.' },
      ],
      summary:
        'Transfer Learning என்பது pre-trained model அறிவை புதிய task-க்கு transfer. Steps: load → freeze → custom layer → fine-tune → train. Pre-trained: ResNet (image), BERT (text). நன்மை: குறைவான data, வேகம், சிறந்த accuracy. Hugging Face — pre-trained model platform.',
      keyPoints: [
        'Transfer Learning — pre-trained model அறிவை புதிய task-க்கு transfer',
        'Steps: load → freeze → custom layer → fine-tune → train',
        'Pre-trained: ResNet/VGG (image), BERT/GPT (text)',
        'Fine-tuning — இறுதி layer retrain. குறைவான data.',
        'நன்மை: குறைவான data, வேகம், சிறந்த accuracy',
      ],
    },
    {
      number: 10,
      title: 'DL Project',
      titleEn: 'DL Project',
      introduction:
        'Deep Learning பற்றி கற்றதை நடைமுறையில் பயன்படுத்தி ஒரு முழு DL project உருவாக்குவோம். Image Classification project.',
      objectives: [
        'ஒரு முழு DL project உருவாக்க',
        'CNN model train மற்றும் evaluate செய்ய',
        'Transfer Learning நடைமுறையில் பயன்படுத்த',
      ],
      notes:
        'DL Project: Digit Recognition (MNIST). இந்த project-ல் 0-9 digit image-ஐ CNN மூலம் classify செய்வோம். Step 1: Problem — 28×28 pixel digit image → 0-9 classify. Step 2: Data — MNIST dataset (60,000 train + 10,000 test). Keras-ல் built-in. Step 3: Preprocessing — normalize (0-1), reshape (28,28,1). Step 4: Model — CNN (Conv2D → MaxPool → Conv2D → MaxPool → Flatten → Dense → Dense). Step 5: Training — compile (Adam, CrossEntropy), fit (10 epoch, batch 32). Step 6: Evaluation — test accuracy, confusion matrix. Step 7: Prediction — new digit image predict. Step 8: Save/Load — model.h5 save, load. Step 9: Deployment — Flask web app, upload image → predict. முக்கிய hyperparameter: learning_rate, batch_size, epoch, filter, kernel size. GPU — Google Colab (இலவச GPU). Overfitting தவிர்வு — Dropout, Data Augmentation. Data Augmentation — rotate, flip, zoom. Model improve — more layer, more filter, regularization. இந்த project-ல் CNN architecture, training loop, evaluation, prediction — அனைத்தும் கற்போம்.',
      explanation: [
        'Step 1: Problem — 28×28 digit → 0-9 classify.',
        'Step 2: Data — MNIST (60K train + 10K test).',
        'Step 3: Preprocess — normalize, reshape.',
        'Step 4: Model — CNN: Conv → Pool → Conv → Pool → FC.',
        'Step 5: Training — Adam, CrossEntropy, 10 epoch.',
        'Step 6: Evaluation — accuracy, confusion matrix.',
        'Step 7: Prediction — new image.',
        'Step 8: Save/Load — model.h5.',
      ],
      examples: [
        { title: 'MNIST Digit Recognition', content: 'ஒரு கையால் எழுதிய digit photo கொடுத்தால், CNN model அதை 0-9 எது என 99% accuracy-ல் predict செய்யும். இது DL-ன எளிய project.' },
        { title: 'Data Augmentation', content: 'ஒரு digit image-ஐ rotate, zoom, shift செய்து 10 புதிய image உருவாக்கலாம். 60,000 → 600,000 image. Overfitting தவிர்க்க, accuracy அதிகரிக்க.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# DL Project: MNIST Digit Recognition (CNN)
from tensorflow import keras
import numpy as np

# Step 1: Data
(X_train, y_train), (X_test, y_test) = keras.datasets.mnist.load_data()

# Step 2: Preprocessing
X_train = X_train.reshape(-1, 28, 28, 1) / 255.0
X_test = X_test.reshape(-1, 28, 28, 1) / 255.0

# Step 3: CNN Model
model = keras.Sequential([
    keras.layers.Conv2D(32, (3, 3), activation='relu', input_shape=(28, 28, 1)),
    keras.layers.MaxPooling2D((2, 2)),
    keras.layers.Conv2D(64, (3, 3), activation='relu'),
    keras.layers.MaxPooling2D((2, 2)),
    keras.layers.Flatten(),
    keras.layers.Dropout(0.5),
    keras.layers.Dense(128, activation='relu'),
    keras.layers.Dense(10, activation='softmax')
])

# Step 4: Compile
model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

# Step 5: Training
model.fit(X_train, y_train, epochs=5, batch_size=32, validation_split=0.1, verbose=1)

# Step 6: Evaluation
loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"\\nTest Accuracy: {acc:.4f}")

# Step 7: Prediction
sample = X_test[0:1]
pred = model.predict(sample, verbose=0)
print(f"Predicted digit: {np.argmax(pred)}")
print(f"Actual digit: {y_test[0]}")`,
          output: 'Epoch 1/5 ... accuracy: 0.96\nEpoch 2/5 ... accuracy: 0.98\n...\nEpoch 5/5 ... accuracy: 0.99\nTest Accuracy: 0.9912\nPredicted digit: 7\nActual digit: 7',
        },
      ],
      practice: [
        'Google Colab-ல் MNIST project run செய்யவும்.',
        'Data Augmentation சேர்த்து accuracy compare செய்யவும்.',
      ],
      assignment: 'ஒரு முழு DL project (CNN + MNIST) உருவாக்கி accuracy 99%+ அடையவும்.',
      interviewQuestions: [
        'DL project lifecycle-ல் முக்கிய படிகள் யாவை?',
        'Data Augmentation என்றால் என்ன?',
        'Dropout ஏன் பயன்படுத்துகிறோம்?',
      ],
      faqs: [
        { q: 'Google Colab-ல் GPU எப்படி?', a: 'Runtime → Change runtime type → GPU. இலவச T4 GPU. DL training 10-50x வேகம்.' },
        { q: 'Model accuracy எப்படி improve?', a: 'More data (Augmentation), deeper model, Transfer Learning, hyperparameter tuning, regularization, ensemble.' },
      ],
      summary:
        'DL project: MNIST Digit Recognition. CNN architecture: Conv → Pool → Conv → Pool → FC → Dropout → Dense. Training: Adam optimizer, CrossEntropy loss, 5 epoch. Evaluation: 99%+ test accuracy. Deployment: Flask web app. Google Colab — இலவச GPU.',
      keyPoints: [
        'DL project: Problem → Data → Preprocess → Model → Train → Evaluate → Deploy',
        'MNIST — 28×28 digit, 60K train + 10K test',
        'CNN: Conv2D → MaxPool → Conv2D → MaxPool → Flatten → Dense',
        'Dropout — overfitting தவிர்வு. Data Augmentation — more data.',
        'Google Colab — இலவச GPU training',
      ],
    },
  ],
};
