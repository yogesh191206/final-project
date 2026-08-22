import type { QuizQuestion } from '@/types';

export const deepLearningQuizQuestions: QuizQuestion[] = [
  {
    "id": "dl-l1-q1",
    "type": "mcq",
    "question": "Deep Learning (DL) என்பது எந்த துறையின் ஒரு பகுதி?",
    "options": [
      "Database Management",
      "Machine Learning",
      "Web Development",
      "Networking"
    ],
    "correctAnswer": "Machine Learning",
    "explanation": "Deep Learning என்பது Machine Learning-ன் ஒரு துணை துறை, Neural Network மூலம் கணினியை கற்கச் செய்யும் தொழில்நுட்பம்."
  },
  {
    "id": "dl-l1-q2",
    "type": "mcq",
    "question": "'Deep' என்ற சொல் Deep Learning-ல் எதை குறிக்கிறது?",
    "options": [
      "அதிக data size",
      "பல hidden layers கொண்ட Neural Network",
      "அதிக CPU speed",
      "குறைவான parameters"
    ],
    "correctAnswer": "பல hidden layers கொண்ட Neural Network",
    "explanation": "Deep என்பது பல hidden layers கொண்ட Neural Network-ஐ குறிக்கிறது."
  },
  {
    "id": "dl-l1-q3",
    "type": "mcq",
    "question": "ML மற்றும் DL இடையே feature engineering விஷயத்தில் என்ன வேறுபாடு?",
    "options": [
      "இரண்டிலும் feature engineering தானாக நடக்கும்",
      "ML-ல் நாமே feature engineering செய்ய வேண்டும், DL தானாக கற்கும்",
      "DL-ல் நாமே feature engineering செய்ய வேண்டும், ML தானாக கற்கும்",
      "இரண்டிலும் feature engineering தேவையில்லை"
    ],
    "correctAnswer": "ML-ல் நாமே feature engineering செய்ய வேண்டும், DL தானாக கற்கும்",
    "explanation": "ML-ல் feature engineering நாமே செய்ய வேண்டும். DL தானாக feature-ஐ கற்றுக்கொள்ளும்."
  },
  {
    "id": "dl-l1-q4",
    "type": "mcq",
    "question": "DL model-க்கு பொதுவாக எந்த hardware தேவை?",
    "options": [
      "CPU மட்டும் போதும்",
      "GPU தேவை",
      "HDD தேவை",
      "Router தேவை"
    ],
    "correctAnswer": "GPU தேவை",
    "explanation": "DL-க்கு அதிக கணக்கீடு தேவைப்படுவதால் GPU தேவை. ML-க்கு CPU போதும்."
  },
  {
    "id": "dl-l1-q5",
    "type": "mcq",
    "question": "பின்வருவனவற்றில் எது ஒரு Deep Learning framework அல்ல?",
    "options": [
      "TensorFlow",
      "PyTorch",
      "Keras",
      "MySQL"
    ],
    "correctAnswer": "MySQL",
    "explanation": "MySQL ஒரு database system. TensorFlow, PyTorch, Keras ஆகியவை DL framework-கள்."
  },
  {
    "id": "dl-l1-q6",
    "type": "mcq",
    "question": "Image processing-க்கு பொதுவாக பயன்படும் DL model type எது?",
    "options": [
      "CNN",
      "RNN",
      "Transformer",
      "GAN"
    ],
    "correctAnswer": "CNN",
    "explanation": "CNN (Convolutional Neural Network) image data processing-க்கு ஏற்றது."
  },
  {
    "id": "dl-l1-q7",
    "type": "mcq",
    "question": "2012-ல் Image Recognition-ல் பெரும் வெற்றி பெற்ற DL model எது?",
    "options": [
      "GPT",
      "AlphaGo",
      "AlexNet",
      "BERT"
    ],
    "correctAnswer": "AlexNet",
    "explanation": "AlexNet (2012) image recognition போட்டியில் பெரும் வெற்றி பெற்று DL-ன் வளர்ச்சிக்கு வழி வகுத்தது."
  },
  {
    "id": "dl-l1-q8",
    "type": "mcq",
    "question": "DL-ன் வளர்ச்சிக்கு காரணமான முக்கிய காரணிகளில் ஒன்று எது?",
    "options": [
      "குறைவான data",
      "GPU computing power",
      "குறைவான algorithm",
      "Internet இல்லாமை"
    ],
    "correctAnswer": "GPU computing power",
    "explanation": "அதிக data, GPU computing power, சிறந்த algorithm ஆகியவை DL வளர்ச்சிக்கு காரணம்."
  },
  {
    "id": "dl-l1-q9",
    "type": "mcq",
    "question": "Text processing-க்கு பொதுவாக பயன்படும் DL model type எது?",
    "options": [
      "CNN",
      "Transformer",
      "GAN மட்டும்",
      "Decision Tree"
    ],
    "correctAnswer": "Transformer",
    "explanation": "Transformer model text data processing-க்கு (எ.கா. ChatGPT) பயன்படுத்தப்படுகிறது."
  },
  {
    "id": "dl-l1-q10",
    "type": "mcq",
    "question": "ML மற்றும் DL-க்கு தேவைப்படும் data அளவு பற்றி சரியான கூற்று எது?",
    "options": [
      "ML-க்கு அதிக data, DL-க்கு குறைவான data",
      "ML-க்கு குறைவான data போதும், DL-க்கு அதிக data தேவை",
      "இரண்டுக்கும் data தேவையில்லை",
      "இரண்டுக்கும் ஒரே அளவு data தேவை"
    ],
    "correctAnswer": "ML-க்கு குறைவான data போதும், DL-க்கு அதிக data தேவை",
    "explanation": "ML-க்கு குறைவான data போதும். DL-க்கு அதிக data தேவை."
  },
  {
    "id": "dl-l2-q1",
    "type": "mcq",
    "question": "Neural Network என்ன கருத்தை பின்பற்றி வடிவமைக்கப்பட்டது?",
    "options": [
      "கணினியின் hard disk",
      "மனித மூளையின் neuron",
      "ஒளி வேகம்",
      "இணைய protocol"
    ],
    "correctAnswer": "மனித மூளையின் neuron",
    "explanation": "Neural Network மனித மூளையின் neuron-ஐ பின்பற்றி உருவாக்கப்பட்ட கணித மாதிரி."
  },
  {
    "id": "dl-l2-q2",
    "type": "mcq",
    "question": "Perceptron-ன் output எப்படி கணக்கிடப்படுகிறது?",
    "options": [
      "input + output",
      "input × weight + bias → activation",
      "weight - bias",
      "output ÷ input"
    ],
    "correctAnswer": "input × weight + bias → activation",
    "explanation": "Perceptron: input × weight + bias கணக்கிட்டு அதற்கு activation function apply செய்யப்படுகிறது."
  },
  {
    "id": "dl-l2-q3",
    "type": "mcq",
    "question": "Multi-layer Perceptron (MLP)-ல் எத்தனை வகை layer உள்ளன?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "correctAnswer": "3",
    "explanation": "MLP-ல் Input Layer, Hidden Layer, Output Layer என 3 வகை layer உள்ளன."
  },
  {
    "id": "dl-l2-q4",
    "type": "mcq",
    "question": "Weight என்பது எதை குறிக்கிறது?",
    "options": [
      "ஒரு input-ன் முக்கியத்துவம்",
      "output-ன் அளவு",
      "layer-ன் எண்ணிக்கை",
      "data-ன் அளவு"
    ],
    "correctAnswer": "ஒரு input-ன் முக்கியத்துவம்",
    "explanation": "Weight என்பது ஒவ்வொரு input-ன் முக்கியத்துவத்தை குறிக்கும் மதிப்பு."
  },
  {
    "id": "dl-l2-q5",
    "type": "mcq",
    "question": "Bias என்பதன் பங்கு என்ன?",
    "options": [
      "Input-ஐ நீக்குதல்",
      "threshold அளவை நிர்ணயித்தல்",
      "output-ஐ பெருக்குதல்",
      "layer எண்ணிக்கையை குறைத்தல்"
    ],
    "correctAnswer": "threshold அளவை நிர்ணயித்தல்",
    "explanation": "Bias என்பது ஒரு threshold போன்று செயல்பட்டு neuron-ன் activation-ஐ கட்டுப்படுத்துகிறது."
  },
  {
    "id": "dl-l2-q6",
    "type": "mcq",
    "question": "Forward Pass என்பது எதை குறிக்கிறது?",
    "options": [
      "error கண்டறிந்து weight update செய்தல்",
      "input → hidden → output வழியாக சென்று prediction பெறுதல்",
      "data-ஐ shuffle செய்தல்",
      "model-ஐ delete செய்தல்"
    ],
    "correctAnswer": "input → hidden → output வழியாக சென்று prediction பெறுதல்",
    "explanation": "Forward Pass என்பது input, hidden layer வழியாக சென்று output/prediction பெறும் செயல்முறை."
  },
  {
    "id": "dl-l2-q7",
    "type": "mcq",
    "question": "Backward Pass-ல் என்ன நடக்கிறது?",
    "options": [
      "Input data உருவாக்கப்படும்",
      "error கணக்கிட்டு gradient மூலம் weight update செய்யப்படும்",
      "output layer நீக்கப்படும்",
      "Activation function நீக்கப்படும்"
    ],
    "correctAnswer": "error கணக்கிட்டு gradient மூலம் weight update செய்யப்படும்",
    "explanation": "Backward Pass-ல் error கண்டறிந்து gradient மூலம் weight update செய்யப்படுகிறது."
  },
  {
    "id": "dl-l2-q8",
    "type": "mcq",
    "question": "Deep Neural Network என அழைக்கப்படுவதற்கு காரணம் என்ன?",
    "options": [
      "ஒரே ஒரு hidden layer இருப்பதால்",
      "பல hidden layer (10+) இருப்பதால்",
      "Output layer இல்லாததால்",
      "Input layer பெரியதாக இருப்பதால்"
    ],
    "correctAnswer": "பல hidden layer (10+) இருப்பதால்",
    "explanation": "பல hidden layer (10+) கொண்ட Neural Network Deep Neural Network என அழைக்கப்படுகிறது."
  },
  {
    "id": "dl-l2-q9",
    "type": "mcq",
    "question": "28×28 pixel digit image-ஐ input-ஆக கொடுக்கும்போது எத்தனை input node தேவைப்படும்?",
    "options": [
      "28",
      "56",
      "784",
      "1000"
    ],
    "correctAnswer": "784",
    "explanation": "28×28 = 784 pixels, ஒவ்வொரு pixel-உம் ஒரு input node ஆக இருக்கும்."
  },
  {
    "id": "dl-l2-q10",
    "type": "mcq",
    "question": "Neural Network-ல் layer-கள் பொதுவாக எப்படி இணைக்கப்படுகின்றன?",
    "options": [
      "Randomly disconnected",
      "Fully connected",
      "ஒரே node மட்டும்",
      "Sequential அல்லாமல்"
    ],
    "correctAnswer": "Fully connected",
    "explanation": "ஒவ்வொரு layer-உம் அடுத்த layer-உடன் பொதுவாக fully connected ஆக இருக்கும்."
  },
  {
    "id": "dl-l3-q1",
    "type": "mcq",
    "question": "Activation Function-ன் முக்கிய பணி என்ன?",
    "options": [
      "Data-ஐ சேமித்தல்",
      "neuron-ன் output தீர்மானித்தல்",
      "Data-ஐ delete செய்தல்",
      "Layer எண்ணிக்கையை நிர்ணயித்தல்"
    ],
    "correctAnswer": "neuron-ன் output தீர்மானித்தல்",
    "explanation": "Activation Function என்பது neuron-ன் input × weight + bias-க்கு apply செய்யப்பட்டு output தீர்மானிக்கும் கணித சார்பு."
  },
  {
    "id": "dl-l3-q2",
    "type": "mcq",
    "question": "Activation Function இல்லாவிட்டால் Neural Network என்னவாக மாறும்?",
    "options": [
      "மிக சிக்கலான non-linear model",
      "ஒரு பெரிய linear function",
      "Convolution layer",
      "Recurrent Network"
    ],
    "correctAnswer": "ஒரு பெரிய linear function",
    "explanation": "Non-linearity இல்லாவிட்டால் பல layer இருந்தும் Neural Network ஒரு linear function ஆகிவிடும்."
  },
  {
    "id": "dl-l3-q3",
    "type": "mcq",
    "question": "ReLU function-ன் formula என்ன?",
    "options": [
      "f(x) = 1/(1+e^-x)",
      "f(x) = max(0, x)",
      "f(x) = tanh(x)",
      "f(x) = x²"
    ],
    "correctAnswer": "f(x) = max(0, x)",
    "explanation": "ReLU (Rectified Linear Unit): f(x) = max(0, x)."
  },
  {
    "id": "dl-l3-q4",
    "type": "mcq",
    "question": "Sigmoid function-ன் output range என்ன?",
    "options": [
      "-1 to 1",
      "0 to 1",
      "0 to infinity",
      "-infinity to infinity"
    ],
    "correctAnswer": "0 to 1",
    "explanation": "Sigmoid function output 0 முதல் 1 வரை இருக்கும், binary classification output layer-ல் பயன்படும்."
  },
  {
    "id": "dl-l3-q5",
    "type": "mcq",
    "question": "Multi-class classification-ல் output layer-ல் பொதுவாக பயன்படும் activation function எது?",
    "options": [
      "ReLU",
      "Softmax",
      "Tanh",
      "Leaky ReLU"
    ],
    "correctAnswer": "Softmax",
    "explanation": "Softmax probability distribution தரும், sum = 1, multi-class output-க்கு ஏற்றது."
  },
  {
    "id": "dl-l3-q6",
    "type": "mcq",
    "question": "Hidden layer-ல் மிக பிரபலமாக பயன்படுத்தப்படும் activation function எது?",
    "options": [
      "Sigmoid",
      "Softmax",
      "ReLU",
      "Step Function"
    ],
    "correctAnswer": "ReLU",
    "explanation": "ReLU வேகமான training மற்றும் vanishing gradient இல்லாததால் hidden layer-ல் மிக பிரபலம்."
  },
  {
    "id": "dl-l3-q7",
    "type": "mcq",
    "question": "Dead Neuron பிரச்சினை எந்த activation function-ல் ஏற்படலாம்?",
    "options": [
      "Sigmoid",
      "Softmax",
      "ReLU",
      "Tanh"
    ],
    "correctAnswer": "ReLU",
    "explanation": "ReLU-ல் x < 0 எப்போதும் 0 output தருவதால் neuron train ஆகாமல் dead neuron ஆகலாம்."
  },
  {
    "id": "dl-l3-q8",
    "type": "mcq",
    "question": "Dead Neuron பிரச்சினைக்கு தீர்வாக பயன்படுத்தப்படும் function எது?",
    "options": [
      "Leaky ReLU",
      "Sigmoid",
      "Softmax",
      "Step Function"
    ],
    "correctAnswer": "Leaky ReLU",
    "explanation": "Leaky ReLU-ல் x < 0 என்றால் 0.01x, இது dead neuron பிரச்சினையை தீர்க்கும்."
  },
  {
    "id": "dl-l3-q9",
    "type": "mcq",
    "question": "Tanh function-ன் output range என்ன?",
    "options": [
      "0 to 1",
      "-1 to 1",
      "0 to infinity",
      "-100 to 100"
    ],
    "correctAnswer": "-1 to 1",
    "explanation": "Tanh function output -1 முதல் 1 வரை இருக்கும்."
  },
  {
    "id": "dl-l3-q10",
    "type": "mcq",
    "question": "Transformer model-ல் பொதுவாக பயன்படுத்தப்படும் activation function எது?",
    "options": [
      "Step Function",
      "GELU",
      "Sigmoid மட்டும்",
      "Linear"
    ],
    "correctAnswer": "GELU",
    "explanation": "GELU activation function Transformer architecture-ல் பயன்படுத்தப்படுகிறது."
  },
  {
    "id": "dl-l4-q1",
    "type": "mcq",
    "question": "Forward Propagation என்பது என்ன செய்கிறது?",
    "options": [
      "weight-ஐ update செய்கிறது",
      "input-ஐ hidden layer வழியாக output/prediction ஆக மாற்றுகிறது",
      "Loss function-ஐ delete செய்கிறது",
      "Data-ஐ shuffle செய்கிறது"
    ],
    "correctAnswer": "input-ஐ hidden layer வழியாக output/prediction ஆக மாற்றுகிறது",
    "explanation": "Forward Propagation: input → input layer → hidden layer → output layer → prediction."
  },
  {
    "id": "dl-l4-q2",
    "type": "mcq",
    "question": "Loss Function எதை அளவிடுகிறது?",
    "options": [
      "Model-ன் வேகம்",
      "prediction மற்றும் உண்மை output இடையே உள்ள வேறுபாடு",
      "Data-ன் அளவு",
      "Layer எண்ணிக்கை"
    ],
    "correctAnswer": "prediction மற்றும் உண்மை output இடையே உள்ள வேறுபாடு",
    "explanation": "Loss Function prediction மற்றும் actual output-க்கு இடையேயான வேறுபாட்டை அளவிடுகிறது."
  },
  {
    "id": "dl-l4-q3",
    "type": "mcq",
    "question": "Regression பிரச்சினைகளுக்கு பொதுவாக பயன்படும் Loss Function எது?",
    "options": [
      "Cross-Entropy",
      "MSE",
      "Softmax",
      "ReLU"
    ],
    "correctAnswer": "MSE",
    "explanation": "MSE (Mean Squared Error) regression பிரச்சினைகளுக்கு பொதுவாக பயன்படுகிறது."
  },
  {
    "id": "dl-l4-q4",
    "type": "mcq",
    "question": "Classification பிரச்சினைகளுக்கு பொதுவாக பயன்படும் Loss Function எது?",
    "options": [
      "MSE",
      "Cross-Entropy",
      "Sigmoid",
      "Tanh"
    ],
    "correctAnswer": "Cross-Entropy",
    "explanation": "Cross-Entropy loss classification பிரச்சினைகளுக்கு பொதுவாக பயன்படுகிறது."
  },
  {
    "id": "dl-l4-q5",
    "type": "mcq",
    "question": "Backpropagation-ன் முக்கிய நோக்கம் என்ன?",
    "options": [
      "Data collect செய்தல்",
      "Loss-ஐ குறைக்க weight மற்றும் bias-ஐ update செய்தல்",
      "Activation function-ஐ மாற்றுதல்",
      "Layer-ஐ நீக்குதல்"
    ],
    "correctAnswer": "Loss-ஐ குறைக்க weight மற்றும் bias-ஐ update செய்தல்",
    "explanation": "Backpropagation gradient கண்டறிந்து Loss-ஐ குறைக்க weight மற்றும் bias-ஐ update செய்கிறது."
  },
  {
    "id": "dl-l4-q6",
    "type": "mcq",
    "question": "Gradient Descent formula எது?",
    "options": [
      "W_new = W_old + lr × gradient",
      "W_new = W_old - lr × gradient",
      "W_new = W_old × gradient",
      "W_new = gradient ÷ lr"
    ],
    "correctAnswer": "W_new = W_old - lr × gradient",
    "explanation": "Gradient Descent: W_new = W_old - learning_rate × gradient."
  },
  {
    "id": "dl-l4-q7",
    "type": "mcq",
    "question": "Learning Rate மிக அதிகமாக இருந்தால் என்ன நடக்கும்?",
    "options": [
      "training மிக மெதுவாகும் ஆனால் stable ஆக இருக்கும்",
      "training வேகமாக இருக்கும் ஆனால் unstable ஆகலாம்",
      "எந்த மாற்றமும் இல்லை",
      "Model automatic-ஆக முடிவடையும்"
    ],
    "correctAnswer": "training வேகமாக இருக்கும் ஆனால் unstable ஆகலாம்",
    "explanation": "அதிக Learning Rate training-ஐ வேகப்படுத்தும் ஆனால் அது unstable ஆக இருக்கலாம்."
  },
  {
    "id": "dl-l4-q8",
    "type": "mcq",
    "question": "Adam என்பது எதன் ஒரு உதாரணம்?",
    "options": [
      "Loss Function",
      "Optimizer",
      "Activation Function",
      "Layer Type"
    ],
    "correctAnswer": "Optimizer",
    "explanation": "Adam ஒரு பிரபலமான Optimizer, இது SGD, RMSprop போன்ற optimizer-களை விட அதிகம் பயன்படுத்தப்படுகிறது."
  },
  {
    "id": "dl-l4-q9",
    "type": "mcq",
    "question": "Epoch என்றால் என்ன?",
    "options": [
      "ஒரு batch train செய்தல்",
      "முழு data ஒரு முறை train செய்தல்",
      "Loss function கணக்கிடுதல்",
      "ஒரு neuron-ன் output"
    ],
    "correctAnswer": "முழு data ஒரு முறை train செய்தல்",
    "explanation": "Epoch என்பது முழு training data ஒரு முறை model-க்கு கொடுத்து train செய்யப்படுவதைக் குறிக்கும்."
  },
  {
    "id": "dl-l4-q10",
    "type": "mcq",
    "question": "Training loop-ன் சரியான வரிசை எது?",
    "options": [
      "Update → Forward → Loss → Backward",
      "Forward → Loss → Backward → Update",
      "Backward → Forward → Update → Loss",
      "Loss → Update → Forward → Backward"
    ],
    "correctAnswer": "Forward → Loss → Backward → Update",
    "explanation": "Training loop: Forward Propagation → Loss கணக்கீடு → Backpropagation → Weight Update → மீண்டும்."
  },
  {
    "id": "dl-l5-q1",
    "type": "mcq",
    "question": "CNN (Convolutional Neural Network) முக்கியமாக எதற்கு ஏற்றது?",
    "options": [
      "Text translation",
      "Image மற்றும் video processing",
      "Database query optimization",
      "Network security"
    ],
    "correctAnswer": "Image மற்றும் video processing",
    "explanation": "CNN என்பது image மற்றும் video processing-க்கு ஏற்ற Neural Network architecture."
  },
  {
    "id": "dl-l5-q2",
    "type": "mcq",
    "question": "சாதாரண MLP image-ஐ flatten செய்யும்போது என்ன இழக்கப்படுகிறது?",
    "options": [
      "Pixel values",
      "Spatial information",
      "Color values",
      "File size"
    ],
    "correctAnswer": "Spatial information",
    "explanation": "MLP படத்தை flatten செய்து 1D array ஆக்கும்போது spatial (இட) information இழக்கப்படுகிறது. CNN இதை பாதுகாக்கிறது."
  },
  {
    "id": "dl-l5-q3",
    "type": "mcq",
    "question": "Convolution Layer-ன் பணி என்ன?",
    "options": [
      "Feature map-ஐ சிறியதாக்குதல்",
      "filter (kernel) slide செய்து feature map உருவாக்குதல்",
      "classification செய்தல்",
      "Data-ஐ shuffle செய்தல்"
    ],
    "correctAnswer": "filter (kernel) slide செய்து feature map உருவாக்குதல்",
    "explanation": "Convolution Layer filter-ஐ படத்தின் மீது slide செய்து feature map உருவாக்குகிறது."
  },
  {
    "id": "dl-l5-q4",
    "type": "mcq",
    "question": "Pooling Layer-ன் முக்கிய பணி என்ன?",
    "options": [
      "Feature map-ஐ downsampling செய்தல்",
      "New feature உருவாக்குதல்",
      "Classification செய்தல்",
      "Backpropagation செய்தல்"
    ],
    "correctAnswer": "Feature map-ஐ downsampling செய்தல்",
    "explanation": "Pooling Layer feature map-ஐ சிறியதாக்கும் (downsampling) பணியை செய்கிறது. Max Pooling பிரபலம்."
  },
  {
    "id": "dl-l5-q5",
    "type": "mcq",
    "question": "CNN-ல் classification பணியை செய்வது எது?",
    "options": [
      "Convolution Layer",
      "Pooling Layer",
      "Fully Connected Layer",
      "Input Layer"
    ],
    "correctAnswer": "Fully Connected Layer",
    "explanation": "Fully Connected Layer feature-ஐ பயன்படுத்தி final classification செய்கிறது."
  },
  {
    "id": "dl-l5-q6",
    "type": "mcq",
    "question": "CNN architecture-ன் பொதுவான வரிசை எது?",
    "options": [
      "FC → Pool → Conv → Output",
      "Conv → ReLU → Pool → Conv → ReLU → Pool → FC → Output",
      "Output → Conv → Pool → FC",
      "Pool → FC → Conv → ReLU"
    ],
    "correctAnswer": "Conv → ReLU → Pool → Conv → ReLU → Pool → FC → Output",
    "explanation": "CNN-ன் பொதுவான architecture: Conv → ReLU → Pool → Conv → ReLU → Pool → FC → Output."
  },
  {
    "id": "dl-l5-q7",
    "type": "mcq",
    "question": "CNN-ல் ஆரம்ப layer-கள் பொதுவாக எதை கண்டறிகின்றன?",
    "options": [
      "Object முழுவதும்",
      "Edge, corner",
      "Complete scene",
      "Text meaning"
    ],
    "correctAnswer": "Edge, corner",
    "explanation": "ஆரம்ப layer-கள் edge, corner போன்ற எளிய feature-களை கண்டறியும், நடு layer shape/texture, இறுதி layer object கண்டறியும்."
  },
  {
    "id": "dl-l5-q8",
    "type": "mcq",
    "question": "பின்வருவனவற்றில் எது ஒரு பிரபலமான CNN architecture அல்ல?",
    "options": [
      "AlexNet",
      "VGG",
      "ResNet",
      "LSTM"
    ],
    "correctAnswer": "LSTM",
    "explanation": "LSTM ஒரு RNN வகை, sequence data-க்கு ஏற்றது. AlexNet, VGG, ResNet ஆகியவை CNN architecture-கள்."
  },
  {
    "id": "dl-l5-q9",
    "type": "mcq",
    "question": "Transfer Learning என்றால் என்ன?",
    "options": [
      "புதிய model-ஐ scratch-லிருந்து train செய்தல்",
      "Pre-trained model-ஐ புதிய task-க்கு பயன்படுத்துதல்",
      "Data-ஐ transfer செய்தல் மட்டும்",
      "Model-ஐ delete செய்தல்"
    ],
    "correctAnswer": "Pre-trained model-ஐ புதிய task-க்கு பயன்படுத்துதல்",
    "explanation": "Transfer Learning-ல் pre-trained CNN model (எ.கா. ResNet, VGG) புதிய task-க்கு பயன்படுத்தப்படுகிறது, குறைவான data மற்றும் வேகமான training சாத்தியமாகும்."
  },
  {
    "id": "dl-l5-q10",
    "type": "mcq",
    "question": "CNN பொதுவாக பயன்படும் பயன்பாடு எது?",
    "options": [
      "Medical Image Analysis",
      "Spreadsheet calculation",
      "Database indexing",
      "Email spam filtering மட்டும்"
    ],
    "correctAnswer": "Medical Image Analysis",
    "explanation": "CNN Image Classification, Object Detection, Face Recognition, Medical Image Analysis, Self-driving Car போன்ற பயன்பாடுகளில் பயன்படுகிறது."
  },
  {
    "id": "dl-l6-q1",
    "type": "mcq",
    "question": "RNN (Recurrent Neural Network) எதற்காக ஏற்றது?",
    "options": [
      "Image classification",
      "Sequence data (text, speech, time series)",
      "Tabular data clustering",
      "Static feature selection"
    ],
    "correctAnswer": "Sequence data (text, speech, time series)",
    "explanation": "RNN முந்தைய output-ஐ நினைவு வைத்து அடுத்த input-ஐ process செய்வதால், sequence data-க்கு ஏற்றது."
  },
  {
    "id": "dl-l6-q2",
    "type": "mcq",
    "question": "RNN-ன் முக்கிய பிரச்சினை என்ன?",
    "options": [
      "Overfitting மட்டும்",
      "Vanishing Gradient",
      "அதிக parameter",
      "Slow inference மட்டும்"
    ],
    "correctAnswer": "Vanishing Gradient",
    "explanation": "நீண்ட sequence-ல் ஆரம்ப information gradient சிறுத்து மறக்கப்படும் — இதுவே Vanishing Gradient பிரச்சினை."
  },
  {
    "id": "dl-l6-q3",
    "type": "mcq",
    "question": "LSTM-ல் எத்தனை gate உள்ளன?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "3",
    "explanation": "LSTM-ல் Forget Gate, Input Gate, Output Gate என 3 gate உள்ளன."
  },
  {
    "id": "dl-l6-q4",
    "type": "mcq",
    "question": "LSTM-ல் 'Forget Gate'-ன் வேலை என்ன?",
    "options": [
      "புதிய information store செய்தல்",
      "என்ன information மறக்க வேண்டும் என தீர்மானித்தல்",
      "output தருதல்",
      "gradient calculate செய்தல்"
    ],
    "correctAnswer": "என்ன information மறக்க வேண்டும் என தீர்மானித்தல்",
    "explanation": "Forget Gate cell state-லிருந்து தேவையற்ற பழைய information-ஐ நீக்க தீர்மானிக்கிறது."
  },
  {
    "id": "dl-l6-q5",
    "type": "mcq",
    "question": "LSTM-ல் நீண்ட கால memory-ஐ எது பராமரிக்கிறது?",
    "options": [
      "Hidden State",
      "Cell State",
      "Output Gate",
      "Bias"
    ],
    "correctAnswer": "Cell State",
    "explanation": "Cell State நீண்ட காலத்திற்கு information-ஐ carry செய்யும் LSTM-ன் முக்கிய அங்கம்."
  },
  {
    "id": "dl-l6-q6",
    "type": "mcq",
    "question": "GRU (Gated Recurrent Unit) LSTM-உடன் ஒப்பிடும்போது எப்படி?",
    "options": [
      "அதிக complex, குறைவான gate",
      "எளிமையானது, 2 gate கொண்டது",
      "gate இல்லாதது",
      "sequence data-க்கு பொருந்தாதது"
    ],
    "correctAnswer": "எளிமையானது, 2 gate கொண்டது",
    "explanation": "GRU-ல் Reset மற்றும் Update என 2 gate மட்டுமே உள்ளன, இதனால் வேகமான training."
  },
  {
    "id": "dl-l6-q7",
    "type": "mcq",
    "question": "பங்குச்சந்தை (stock price) prediction-க்கு எந்த architecture பொருத்தமானது?",
    "options": [
      "CNN",
      "RNN/LSTM",
      "Decision Tree மட்டும்",
      "K-Means"
    ],
    "correctAnswer": "RNN/LSTM",
    "explanation": "Time series data-வில் கடந்த கால pattern வைத்து எதிர்கால மதிப்பீடு செய்ய RNN/LSTM ஏற்றது."
  },
  {
    "id": "dl-l6-q8",
    "type": "mcq",
    "question": "Bidirectional RNN என்றால் என்ன?",
    "options": [
      "Forward மட்டும் process செய்வது",
      "Forward மற்றும் Backward இரு திசைகளிலும் process செய்வது",
      "Backward மட்டும் process செய்வது",
      "Gate இல்லாத RNN"
    ],
    "correctAnswer": "Forward மற்றும் Backward இரு திசைகளிலும் process செய்வது",
    "explanation": "Bidirectional RNN sequence-ஐ இரு திசைகளிலும் ஆராய்ந்து context-ஐ சிறப்பாக புரிந்துகொள்ளும்."
  },
  {
    "id": "dl-l6-q9",
    "type": "mcq",
    "question": "Transformer வந்த பிறகு RNN/LSTM பயன்பாடு எப்படி மாறியது?",
    "options": [
      "அதிகரித்தது",
      "குறைந்தது",
      "மாற்றமில்லை",
      "முழுவதுமாக இல்லாமல் போனது"
    ],
    "correctAnswer": "குறைந்தது",
    "explanation": "Transformer parallel processing மற்றும் self-attention மூலம் சிறந்த செயல்திறன் தருவதால் RNN/LSTM பயன்பாடு குறைந்துவிட்டது."
  },
  {
    "id": "dl-l6-q10",
    "type": "mcq",
    "question": "கீழ்கண்ட எந்த பயன்பாடு RNN/LSTM-க்கு பொருத்தமானது அல்ல?",
    "options": [
      "Text Generation",
      "Speech Recognition",
      "Time Series Prediction",
      "Static image-ல் edge கண்டறிதல்"
    ],
    "correctAnswer": "Static image-ல் edge கண்டறிதல்",
    "explanation": "Image-ல் edge கண்டறிதல் CNN-ன் convolution layer வேலை; RNN/LSTM sequence data-க்கு ஏற்றது."
  },
  {
    "id": "dl-l7-q1",
    "type": "mcq",
    "question": "Transformer architecture-ஐ யார், எப்போது அறிமுகப்படுத்தினர்?",
    "options": [
      "Meta, 2016",
      "Google, 2017 ('Attention is All You Need')",
      "OpenAI, 2020",
      "Microsoft, 2015"
    ],
    "correctAnswer": "Google, 2017 ('Attention is All You Need')",
    "explanation": "Transformer-ஐ 2017-ல் Google 'Attention is All You Need' கட்டுரையில் அறிமுகப்படுத்தியது."
  },
  {
    "id": "dl-l7-q2",
    "type": "mcq",
    "question": "RNN-உடன் ஒப்பிடும்போது Transformer-ன் முக்கிய நன்மை என்ன?",
    "options": [
      "Sequential processing மட்டும்",
      "Parallel processing (வேகம்)",
      "Gate எண்ணிக்கை அதிகம்",
      "Memory தேவையில்லை"
    ],
    "correctAnswer": "Parallel processing (வேகம்)",
    "explanation": "Transformer sequential processing இல்லாமல் parallel processing செய்வதால் வேகமாக செயல்படும்."
  },
  {
    "id": "dl-l7-q3",
    "type": "mcq",
    "question": "Self-Attention mechanism என்ன செய்கிறது?",
    "options": [
      "படத்தில் edge கண்டறிதல்",
      "ஒரு சொல் பிற சொற்களுடன் எப்படி தொடர்புடையது எனக் கண்டறிதல்",
      "Neural Network-ஐ prune செய்தல்",
      "Data-வை normalize செய்தல்"
    ],
    "correctAnswer": "ஒரு சொல் பிற சொற்களுடன் எப்படி தொடர்புடையது எனக் கண்டறிதல்",
    "explanation": "Self-Attention ஒரு sequence-ல் உள்ள சொற்களுக்கிடையேயான தொடர்பை கணக்கிடுகிறது."
  },
  {
    "id": "dl-l7-q4",
    "type": "mcq",
    "question": "Positional Encoding Transformer-ல் ஏன் தேவை?",
    "options": [
      "Weight initialize செய்ய",
      "Transformer parallel processing செய்வதால் சொல் வரிசை தெரியாது, அதனால்",
      "Overfitting தவிர்க்க",
      "Activation function தேர்வு செய்ய"
    ],
    "correctAnswer": "Transformer parallel processing செய்வதால் சொல் வரிசை தெரியாது, அதனால்",
    "explanation": "Parallel processing காரணமாக sequence order தெரியாது; Positional Encoding இதை சரி செய்கிறது."
  },
  {
    "id": "dl-l7-q5",
    "type": "mcq",
    "question": "Multi-Head Attention என்றால் என்ன?",
    "options": [
      "ஒரே attention head பல முறை repeat செய்தல்",
      "பல attention head ஒரே நேரத்தில் வெவ்வேறு relationship கண்டறிதல்",
      "Output layer-ல் பல node வைத்தல்",
      "Gradient-ஐ பல பாகங்களாக பிரித்தல்"
    ],
    "correctAnswer": "பல attention head ஒரே நேரத்தில் வெவ்வேறு relationship கண்டறிதல்",
    "explanation": "Multi-Head Attention பல head மூலம் வெவ்வேறு வகையான தொடர்புகளை ஒரே நேரத்தில் கற்றுக்கொள்ளும்."
  },
  {
    "id": "dl-l7-q6",
    "type": "mcq",
    "question": "BERT எந்த வகை Transformer architecture?",
    "options": [
      "Encoder-only",
      "Decoder-only",
      "Encoder-Decoder",
      "Attention இல்லாதது"
    ],
    "correctAnswer": "Encoder-only",
    "explanation": "BERT input text-ஐ புரிந்துகொள்ள Encoder-only architecture பயன்படுத்துகிறது."
  },
  {
    "id": "dl-l7-q7",
    "type": "mcq",
    "question": "GPT எந்த வகை Transformer architecture?",
    "options": [
      "Encoder-only",
      "Decoder-only",
      "CNN-based",
      "RNN-based"
    ],
    "correctAnswer": "Decoder-only",
    "explanation": "GPT text உருவாக்குவதற்கு (text generation) Decoder-only architecture பயன்படுத்துகிறது."
  },
  {
    "id": "dl-l7-q8",
    "type": "mcq",
    "question": "T5 model-ன் architecture வகை என்ன?",
    "options": [
      "Encoder-only",
      "Decoder-only",
      "Encoder-Decoder",
      "Attention இல்லாத MLP"
    ],
    "correctAnswer": "Encoder-Decoder",
    "explanation": "T5 input புரிந்துகொள்வதற்கும் output உருவாக்குவதற்கும் Encoder மற்றும் Decoder இரண்டையும் பயன்படுத்துகிறது."
  },
  {
    "id": "dl-l7-q9",
    "type": "mcq",
    "question": "Vision Transformer (ViT) எதற்காக பயன்படுத்தப்படுகிறது?",
    "options": [
      "Text generation",
      "Image processing-க்கு Transformer பயன்படுத்துதல்",
      "Speech recognition மட்டும்",
      "Time series forecasting"
    ],
    "correctAnswer": "Image processing-க்கு Transformer பயன்படுத்துதல்",
    "explanation": "ViT படங்களை patch-களாக பிரித்து Transformer architecture மூலம் process செய்கிறது."
  },
  {
    "id": "dl-l7-q10",
    "type": "mcq",
    "question": "'The cat sat on the mat because it was tired' என்ற வாக்கியத்தில் 'it' எதை குறிக்கிறது என Self-Attention எப்படி கண்டறியும்?",
    "options": [
      "Random-ஆக தேர்வு செய்யும்",
      "மற்ற சொற்களுடனான தொடர்பு strength கணக்கிட்டு 'cat' எனக் கண்டறியும்",
      "Positional Encoding மட்டும் பயன்படுத்தும்",
      "Attention பயன்படுத்தாது"
    ],
    "correctAnswer": "மற்ற சொற்களுடனான தொடர்பு strength கணக்கிட்டு 'cat' எனக் கண்டறியும்",
    "explanation": "Self-Attention ஒவ்வொரு சொல்லுக்கும் மற்ற சொற்களுடனான relevance score கணக்கிட்டு context-ஐ புரிந்துகொள்கிறது."
  },
  {
    "id": "dl-l8-q1",
    "type": "mcq",
    "question": "TensorFlow-ஐ யார் உருவாக்கினர்?",
    "options": [
      "Meta",
      "Google",
      "OpenAI",
      "Amazon"
    ],
    "correctAnswer": "Google",
    "explanation": "TensorFlow-ஐ Google 2015-ல் வெளியிட்டது, production-க்கு ஏற்ற scalable framework."
  },
  {
    "id": "dl-l8-q2",
    "type": "mcq",
    "question": "PyTorch-ஐ யார் உருவாக்கினர்?",
    "options": [
      "Google",
      "Meta (Facebook)",
      "Microsoft",
      "IBM"
    ],
    "correctAnswer": "Meta (Facebook)",
    "explanation": "PyTorch-ஐ Meta 2016-ல் வெளியிட்டது, research-க்கு ஏற்ற dynamic computation graph கொண்டது."
  },
  {
    "id": "dl-l8-q3",
    "type": "mcq",
    "question": "Keras என்பது என்ன?",
    "options": [
      "ஒரு தனி hardware",
      "TensorFlow மேல் இயங்கும் high-level API",
      "ஒரு database",
      "ஒரு operating system"
    ],
    "correctAnswer": "TensorFlow மேல் இயங்கும் high-level API",
    "explanation": "Keras எளிதான syntax கொண்ட high-level API, TensorFlow மேல் இயங்குகிறது."
  },
  {
    "id": "dl-l8-q4",
    "type": "mcq",
    "question": "TensorFlow மற்றும் PyTorch-ன் முக்கிய வேறுபாடு என்ன?",
    "options": [
      "TensorFlow — production, PyTorch — research",
      "இரண்டும் ஒன்றே",
      "PyTorch GPU support இல்லை",
      "TensorFlow Python-ஐ ஆதரிக்காது"
    ],
    "correctAnswer": "TensorFlow — production, PyTorch — research",
    "explanation": "TensorFlow scalable deployment-க்கு ஏற்றது; PyTorch dynamic graph மற்றும் flexibility காரணமாக research-ல் பிரபலம்."
  },
  {
    "id": "dl-l8-q5",
    "type": "mcq",
    "question": "TF Lite எதற்காக பயன்படுத்தப்படுகிறது?",
    "options": [
      "Browser-ல் model run செய்ய",
      "Mobile devices-ல் model deploy செய்ய",
      "GPU training வேகப்படுத்த",
      "Data preprocessing"
    ],
    "correctAnswer": "Mobile devices-ல் model deploy செய்ய",
    "explanation": "TF Lite சிறிய, வேகமான model-களை mobile app-களில் deploy செய்ய உதவுகிறது."
  },
  {
    "id": "dl-l8-q6",
    "type": "mcq",
    "question": "Hugging Face என்ன வழங்குகிறது?",
    "options": [
      "GPU hardware",
      "Pre-trained Transformer model-கள் பகிரும் platform",
      "Database management",
      "Cloud storage மட்டும்"
    ],
    "correctAnswer": "Pre-trained Transformer model-கள் பகிரும் platform",
    "explanation": "Hugging Face BERT, GPT போன்ற pre-trained model-களை download & fine-tune செய்ய உதவும் platform."
  },
  {
    "id": "dl-l8-q7",
    "type": "mcq",
    "question": "JAX framework-ன் முக்கிய சிறப்பம்சம் என்ன?",
    "options": [
      "NumPy + autodiff + GPU/TPU support",
      "Database integration",
      "Front-end UI framework",
      "Image editing tool"
    ],
    "correctAnswer": "NumPy + autodiff + GPU/TPU support",
    "explanation": "JAX Google-ன் functional programming framework, NumPy-உடன் autodiff மற்றும் GPU/TPU acceleration வழங்குகிறது."
  },
  {
    "id": "dl-l8-q8",
    "type": "mcq",
    "question": "ONNX-ன் நோக்கம் என்ன?",
    "options": [
      "Model training வேகப்படுத்த",
      "ஒரு framework-ல் உருவாக்கிய model-ஐ வேறு framework-ல் run செய்ய (interoperability)",
      "Data cleaning",
      "Hyperparameter tuning"
    ],
    "correctAnswer": "ஒரு framework-ல் உருவாக்கிய model-ஐ வேறு framework-ல் run செய்ய (interoperability)",
    "explanation": "ONNX framework-களுக்கு இடையே model பரிமாற்றத்தை சாத்தியமாக்குகிறது."
  },
  {
    "id": "dl-l8-q9",
    "type": "mcq",
    "question": "Google Colab-ன் முக்கிய நன்மை என்ன?",
    "options": [
      "இலவச GPU (T4) browser-ல் கிடைத்தல்",
      "இலவசமாக data கிடைத்தல்",
      "Automatically model deploy செய்தல்",
      "Offline-ல் மட்டும் இயங்குதல்"
    ],
    "correctAnswer": "இலவச GPU (T4) browser-ல் கிடைத்தல்",
    "explanation": "Google Colab install தேவையின்றி browser-ல் Python notebook மற்றும் இலவச GPU வழங்குகிறது."
  },
  {
    "id": "dl-l8-q10",
    "type": "mcq",
    "question": "ஆரம்பநிலை கற்பவருக்கு பொதுவாக எந்த framework பரிந்துரைக்கப்படுகிறது?",
    "options": [
      "JAX",
      "Keras (TensorFlow)",
      "ONNX",
      "CUDA மட்டும்"
    ],
    "correctAnswer": "Keras (TensorFlow)",
    "explanation": "Keras-ன் எளிதான syntax காரணமாக ஆரம்பநிலையாளர்களுக்கு ஏற்றது."
  },
  {
    "id": "dl-l9-q1",
    "type": "mcq",
    "question": "Transfer Learning என்றால் என்ன?",
    "options": [
      "Model-ஐ ஒரு server-லிருந்து மற்றொன்றுக்கு நகர்த்துதல்",
      "Pre-trained model-ன் அறிவை புதிய task-க்கு transfer செய்தல்",
      "Data-வை encrypt செய்தல்",
      "Neural Network-ஐ prune செய்தல்"
    ],
    "correctAnswer": "Pre-trained model-ன் அறிவை புதிய task-க்கு transfer செய்தல்",
    "explanation": "Transfer Learning ஏற்கனவே பெரிய dataset-ல் train ஆன model அறிவை புதிய, தொடர்புடைய task-க்கு பயன்படுத்துகிறது."
  },
  {
    "id": "dl-l9-q2",
    "type": "mcq",
    "question": "Transfer Learning-ன் முதல் step என்ன?",
    "options": [
      "Custom layer add செய்தல்",
      "Pre-trained model load செய்தல்",
      "Fine-tune செய்தல்",
      "Model deploy செய்தல்"
    ],
    "correctAnswer": "Pre-trained model load செய்தல்",
    "explanation": "முதலில் ResNet, BERT போன்ற pre-trained model load செய்யப்படுகிறது."
  },
  {
    "id": "dl-l9-q3",
    "type": "mcq",
    "question": "'Base model freeze' செய்வதன் நோக்கம் என்ன?",
    "options": [
      "Model-ஐ delete செய்ய",
      "ஆரம்ப layer-களின் weight update ஆகாமல் இருக்க",
      "Training வேகத்தை குறைக்க",
      "Data augmentation செய்ய"
    ],
    "correctAnswer": "ஆரம்ப layer-களின் weight update ஆகாமல் இருக்க",
    "explanation": "General feature கற்ற ஆரம்ப layer-களை freeze செய்வதால் அவற்றின் weight மாறாமல் இருக்கும்."
  },
  {
    "id": "dl-l9-q4",
    "type": "mcq",
    "question": "Image classification-க்கு பொதுவாக பயன்படுத்தப்படும் pre-trained model எது?",
    "options": [
      "BERT",
      "ResNet",
      "GPT",
      "T5"
    ],
    "correctAnswer": "ResNet",
    "explanation": "ResNet, VGG போன்றவை ImageNet-ல் train செய்யப்பட்ட image pre-trained model-கள்."
  },
  {
    "id": "dl-l9-q5",
    "type": "mcq",
    "question": "Text tasks-க்கு பொதுவாக பயன்படுத்தப்படும் pre-trained model எது?",
    "options": [
      "ResNet",
      "VGG",
      "BERT",
      "EfficientNet"
    ],
    "correctAnswer": "BERT",
    "explanation": "BERT, GPT போன்றவை text-based pre-trained Transformer model-கள்."
  },
  {
    "id": "dl-l9-q6",
    "type": "mcq",
    "question": "Fine-tuning என்றால் என்ன?",
    "options": [
      "அனைத்து layer-ஐயும் scratch-ல் இருந்து train செய்தல்",
      "Pre-trained model-ன் இறுதி layer-களை மட்டும் retrain செய்தல்",
      "Data-வை normalize செய்தல்",
      "Model architecture-ஐ மாற்றுதல்"
    ],
    "correctAnswer": "Pre-trained model-ன் இறுதி layer-களை மட்டும் retrain செய்தல்",
    "explanation": "Fine-tuning-ல் task-specific இறுதி layer மட்டும் retrain செய்யப்படுகிறது, இது குறைவான data-வுடன் செயல்படும்."
  },
  {
    "id": "dl-l9-q7",
    "type": "mcq",
    "question": "Feature Extraction, Full Fine-tuning-உடன் ஒப்பிடும்போது எப்படி வேறுபடுகிறது?",
    "options": [
      "இரண்டும் ஒன்றே",
      "Feature Extraction base feature எடுத்து ML model-க்கு தரும்; Full Fine-tuning அனைத்து layer-ஐயும் retrain செய்யும்",
      "Feature Extraction அதிக data தேவைப்படும்",
      "Full Fine-tuning GPU தேவைப்படாது"
    ],
    "correctAnswer": "Feature Extraction base feature எடுத்து ML model-க்கு தரும்; Full Fine-tuning அனைத்து layer-ஐயும் retrain செய்யும்",
    "explanation": "Feature Extraction-ல் base model feature மட்டும் பயன்படுத்தப்படுகிறது; Full Fine-tuning அதிக data தேவைப்படும் broader retraining."
  },
  {
    "id": "dl-l9-q8",
    "type": "mcq",
    "question": "500 X-ray image மட்டும் உள்ள மருத்துவமனை எந்த technique மூலம் 95% accuracy அடையலாம்?",
    "options": [
      "Scratch-ல் இருந்து புதிய CNN train செய்தல்",
      "ResNet-ஐ fine-tune செய்தல்",
      "K-Means clustering",
      "Manual feature engineering மட்டும்"
    ],
    "correctAnswer": "ResNet-ஐ fine-tune செய்தல்",
    "explanation": "1.4M image-ல் train ஆன ResNet-ஐ fine-tune செய்தால் குறைவான data-வில் நல்ல accuracy கிடைக்கும்."
  },
  {
    "id": "dl-l9-q9",
    "type": "mcq",
    "question": "Transfer Learning-ன் ஒரு தீமை என்ன?",
    "options": [
      "Training data தேவையில்லாதது",
      "Pre-trained model bias மற்றும் domain mismatch problem",
      "GPU தேவைப்படாதது",
      "Overfitting ஒருபோதும் நடக்காதது"
    ],
    "correctAnswer": "Pre-trained model bias மற்றும் domain mismatch problem",
    "explanation": "Pre-trained model-ன் original training domain புதிய task-உடன் பொருந்தாவிட்டால் accuracy குறையலாம்."
  },
  {
    "id": "dl-l9-q10",
    "type": "mcq",
    "question": "Transfer Learning பொதுவாக பயன்படுத்தும் காரணம் என்ன?",
    "options": [
      "அதிக data, அதிக GPU தேவைப்படும்",
      "குறைவான data-வில் வேகமாக நல்ல accuracy பெற",
      "Model-ஐ கடினமாக்க",
      "Overfitting-ஐ அதிகரிக்க"
    ],
    "correctAnswer": "குறைவான data-வில் வேகமாக நல்ல accuracy பெற",
    "explanation": "Transfer Learning-ன் முக்கிய நன்மை குறைவான data, குறைவான GPU-வுடன் நல்ல முடிவு பெறுவதே."
  },
  {
    "id": "dl-l10-q1",
    "type": "mcq",
    "question": "MNIST dataset-ல் மொத்தம் எத்தனை train மற்றும் test image உள்ளன?",
    "options": [
      "10,000 train + 1,000 test",
      "60,000 train + 10,000 test",
      "100,000 train + 20,000 test",
      "1,000 train + 500 test"
    ],
    "correctAnswer": "60,000 train + 10,000 test",
    "explanation": "MNIST-ல் 60,000 training image-களும் 10,000 test image-களும் உள்ளன."
  },
  {
    "id": "dl-l10-q2",
    "type": "mcq",
    "question": "MNIST digit image-ன் அளவு என்ன?",
    "options": [
      "10×10 pixel",
      "28×28 pixel",
      "64×64 pixel",
      "128×128 pixel"
    ],
    "correctAnswer": "28×28 pixel",
    "explanation": "MNIST-ல் ஒவ்வொரு digit image-உம் 28×28 pixel கொண்ட grayscale image."
  },
  {
    "id": "dl-l10-q3",
    "type": "mcq",
    "question": "DL project-ல் Preprocessing step-ல் என்ன செய்யப்படுகிறது?",
    "options": [
      "Model deploy செய்தல்",
      "Normalize (0-1) மற்றும் reshape செய்தல்",
      "Confusion matrix உருவாக்குதல்",
      "Hyperparameter tuning"
    ],
    "correctAnswer": "Normalize (0-1) மற்றும் reshape செய்தல்",
    "explanation": "Pixel value-களை 0-255-லிருந்து 0-1-க்கு normalize செய்து, தேவையான shape-க்கு மாற்றுவது preprocessing."
  },
  {
    "id": "dl-l10-q4",
    "type": "mcq",
    "question": "MNIST digit recognition project-க்கு பொதுவாக பயன்படுத்தப்படும் model architecture எது?",
    "options": [
      "RNN",
      "CNN",
      "K-Means",
      "Linear Regression"
    ],
    "correctAnswer": "CNN",
    "explanation": "Image classification task-க்கு CNN (Conv → Pool → FC) architecture ஏற்றது."
  },
  {
    "id": "dl-l10-q5",
    "type": "mcq",
    "question": "Dropout layer-ன் நோக்கம் என்ன?",
    "options": [
      "Training வேகப்படுத்த",
      "Overfitting தவிர்க்க",
      "Data augment செய்ய",
      "Activation function மாற்ற"
    ],
    "correctAnswer": "Overfitting தவிர்க்க",
    "explanation": "Dropout training-ன் போது random-ஆக சில neuron-களை disable செய்து overfitting-ஐ குறைக்கிறது."
  },
  {
    "id": "dl-l10-q6",
    "type": "mcq",
    "question": "Data Augmentation எதற்காக பயன்படுத்தப்படுகிறது?",
    "options": [
      "Model architecture மாற்ற",
      "Rotate, flip, zoom மூலம் அதிக training data உருவாக்க",
      "GPU தேவையை நீக்க",
      "Loss function மாற்ற"
    ],
    "correctAnswer": "Rotate, flip, zoom மூலம் அதிக training data உருவாக்க",
    "explanation": "Data Augmentation existing image-களை rotate/zoom/shift செய்து புதிய training sample உருவாக்குகிறது, இது overfitting குறைக்க உதவும்."
  },
  {
    "id": "dl-l10-q7",
    "type": "mcq",
    "question": "DL project-ல் model.h5 save செய்வதன் நோக்கம் என்ன?",
    "options": [
      "Model-ஐ delete செய்ய",
      "Training முடிந்த model-ஐ பின்னர் பயன்படுத்த save செய்ய",
      "Data preprocess செய்ய",
      "Loss function calculate செய்ய"
    ],
    "correctAnswer": "Training முடிந்த model-ஐ பின்னர் பயன்படுத்த save செய்ய",
    "explanation": "model.h5 save செய்வதால் மீண்டும் train செய்யாமல் load செய்து predict செய்யலாம்."
  },
  {
    "id": "dl-l10-q8",
    "type": "mcq",
    "question": "Google Colab MNIST project-க்கு ஏன் பயனுள்ளது?",
    "options": [
      "இலவச GPU கிடைப்பதால் வேகமாக train செய்யலாம்",
      "Data automatically clean செய்யும்",
      "Internet தேவையில்லை",
      "Model automatically deploy ஆகும்"
    ],
    "correctAnswer": "இலவச GPU கிடைப்பதால் வேகமாக train செய்யலாம்",
    "explanation": "Google Colab இலவச T4 GPU வழங்குவதால் training வேகமாகும்."
  },
  {
    "id": "dl-l10-q9",
    "type": "mcq",
    "question": "DL project lifecycle-ன் சரியான வரிசை எது?",
    "options": [
      "Train → Data → Model → Deploy → Problem",
      "Problem → Data → Preprocess → Model → Train → Evaluate → Deploy",
      "Deploy → Train → Data",
      "Model → Problem → Train → Data"
    ],
    "correctAnswer": "Problem → Data → Preprocess → Model → Train → Evaluate → Deploy",
    "explanation": "DL project ஒரு structured lifecycle-ஐ பின்பற்றுகிறது: பிரச்சினை வரையறை முதல் deployment வரை."
  },
  {
    "id": "dl-l10-q10",
    "type": "mcq",
    "question": "MNIST CNN model-ல் Flatten layer-ன் வேலை என்ன?",
    "options": [
      "2D feature map-ஐ 1D vector-ஆக மாற்றுதல்",
      "Pooling செய்தல்",
      "Convolution செய்தல்",
      "Overfitting தவிர்த்தல்"
    ],
    "correctAnswer": "2D feature map-ஐ 1D vector-ஆக மாற்றுதல்",
    "explanation": "Flatten layer Conv/Pool layer-களின் output-ஐ Dense layer-க்கு கொடுக்க 1D-ஆக மாற்றுகிறது."
  }
];
