const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const AI_ML_COURSES = [
  {
    title: "Foundations of Artificial Intelligence",
    description:
      "Build strong intuition for how intelligent systems perceive, search, reason, and make decisions — plus the essentials of responsible AI.",
    thumbnail: "/courses/ai-foundations.jpg",
    price: 0,
    category: "Artificial Intelligence",
    modules: [
      {
        title: "Module 1: Core Concepts & Search",
        order: 1,
        lessons: [
          {
            title: "What Is Artificial Intelligence?",
            type: "TEXT",
            order: 1,
            content: `# What Is Artificial Intelligence?

Artificial Intelligence (AI) is the field of building computer systems capable of performing tasks that typically require human intelligence — such as **recognizing speech**, **understanding text**, **planning routes**, and **making predictions**.

## Narrow AI vs. General AI
- **Narrow AI (Weak AI):** Built for a specific task — e.g., spam filtering, medical image triage, chess engines, or language assistants. Every deployed system today falls in this category.
- **Artificial General Intelligence (AGI):** A hypothetical system that could learn and reason across virtually any cognitive task at human level.

## Two Major Paradigms
1. **Symbolic / Rule-Based AI:** Engineers write explicit rules and logic (e.g., *if fever and cough, check flu*). Great when rules are clear and verifiable.
2. **Learning-Based AI (Machine Learning):** Systems learn patterns directly from data instead of hand-coded rules. Essential for messy inputs like images, audio, and natural language.

## Quick Reflection
Think of three apps you used today. Which parts look rule-based, and which parts adapt or predict using data?`,
          },
          {
            title: "Search, Planning & Heuristics",
            type: "TEXT",
            order: 2,
            content: `# Search, Planning & Heuristics

Before modern neural networks, AI solved puzzles, games, and navigation by modeling problems as **state spaces** and searching for a path from a start state to a goal state.

## Key Ingredients of a Search Problem
- **State space:** All valid configurations (e.g., intersections on a map).
- **Actions & transitions:** Moves that take you from one state to another.
- **Goal test:** How you know you have arrived.
- **Step cost:** Distance, time, or effort of each action.

## Common Search Algorithms
- **Breadth-First Search (BFS):** Explores level by level. Guarantees the shortest path when all steps have equal cost.
- **Depth-First Search (DFS):** Explores one branch deeply before backtracking. Low memory, but may miss the shortest path.
- **A* Search:** Uses a **heuristic** \`h(n)\` estimating the remaining distance to the goal, expanding nodes with the lowest \`f(n) = g(n) + h(n)\`.

\`\`\`python
# A* priority score for a node n
def priority(cost_so_far, estimated_remaining):
    return cost_so_far + estimated_remaining
\`\`\`

> **Key idea:** A good heuristic dramatically shrinks the search space — GPS apps rely on heuristics like straight-line distance to find routes in milliseconds.`,
          },
          {
            title: "AI Foundations Check",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "AI Foundations Check",
              timeLimit: 10,
              questions: [
                {
                  text: "Which statement best describes Narrow AI?",
                  options: [
                    "An AI system specialized for a specific task or domain",
                    "An AI system that can perform every human intellectual task",
                    "A program that never uses data",
                    "Hardware built only for robotics",
                  ],
                  correctOption: 0,
                  order: 1,
                  explanation:
                    "Narrow AI excels at a focused task (like translation or spam detection), unlike hypothetical AGI.",
                },
                {
                  text: "In A* search, what does the score f(n) = g(n) + h(n) combine?",
                  options: [
                    "Random noise and step count",
                    "Actual cost so far plus estimated cost remaining to the goal",
                    "Memory usage and CPU speed",
                    "Depth squared and branching factor",
                  ],
                  correctOption: 1,
                  order: 2,
                  explanation:
                    "g(n) is the exact cost from start to node n, and h(n) is the heuristic estimate from n to the goal.",
                },
                {
                  text: "Which algorithm guarantees the shortest path when every step has equal cost?",
                  options: [
                    "Depth-First Search (DFS)",
                    "Random walk",
                    "Breadth-First Search (BFS)",
                    "Hill climbing",
                  ],
                  correctOption: 2,
                  order: 3,
                  explanation:
                    "BFS explores nodes strictly in order of step distance from the start, so the first goal reached is shortest.",
                },
                {
                  text: "When is learning-based AI usually preferred over hand-written rules?",
                  options: [
                    "When the rules are tiny and never change",
                    "When inputs are complex and noisy, like photos or human language",
                    "When no examples or data exist at all",
                    "When exact arithmetic is the only goal",
                  ],
                  correctOption: 1,
                  order: 4,
                  explanation:
                    "It is nearly impossible to hand-code pixel-level rules for vision or grammar rules for every natural sentence.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Uncertainty & Responsible AI",
        order: 2,
        lessons: [
          {
            title: "Probability & Uncertainty in AI",
            type: "TEXT",
            order: 1,
            content: `# Probability & Uncertainty in AI

Real-world AI systems rarely have perfect information. Sensors are noisy, text is ambiguous, and predictions carry risk. **Probability** gives AI a principled way to quantify uncertainty.

## Bayes' Theorem Intuition
Bayes' theorem updates our belief about a hypothesis \`H\` after observing new evidence \`E\`:

\`\`\`text
P(H | E) = P(E | H) * P(H) / P(E)
\`\`\`

- **Prior \`P(H)\`:** What you believed before seeing the evidence.
- **Likelihood \`P(E | H)\`:** How likely the evidence is if \`H\` is true.
- **Posterior \`P(H | E)\`:** Your updated belief after seeing the evidence.

## Why Base Rates Matter
Suppose a rare condition affects **1 in 1,000** people, and a test is 99% accurate. Even after a positive test, most positives are still false alarms because healthy people vastly outnumber sick ones. Always compare predictions against the **base rate**.`,
          },
          {
            title: "Responsible AI, Bias & Safety",
            type: "TEXT",
            order: 2,
            content: `# Responsible AI, Bias & Safety

An accurate model on paper can still cause real harm if it is unfair, brittle, or deployed without oversight.

## Four Pillars to Check Before Shipping
- **Bias & Fairness:** Does performance differ across user groups? Historical datasets often encode past biases.
- **Reliability & Hallucinations:** Can the model fail gracefully or say *"I don't know"* when uncertain?
- **Privacy & Security:** Avoid leaking personal data in prompts, logs, or training sets.
- **Human-in-the-Loop:** Keep humans approving high-stakes decisions (healthcare, finance, hiring, grading).

> **Practical habit:** Write down the worst plausible failure mode for your AI feature *before* writing code — then design a guardrail and test specifically for that failure.`,
          },
          {
            title: "Design an AI Problem Brief",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Design an AI Problem Brief",
              description:
                "Pick one real-world problem (education, healthcare, transit, or productivity). Write a 1-page brief covering: (1) the exact user goal, (2) why AI helps vs. simple rules, (3) what data is needed, (4) one success metric, and (5) one safety or bias risk plus how you would mitigate it.",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Machine Learning Fundamentals with Python",
    description:
      "Master the end-to-end supervised learning workflow: train/test splits, regression, classification, regularization, and evaluation metrics.",
    thumbnail: "/courses/ml-fundamentals.jpg",
    price: 0,
    category: "Machine Learning",
    modules: [
      {
        title: "Module 1: Supervised Learning",
        order: 1,
        lessons: [
          {
            title: "The Machine Learning Workflow",
            type: "TEXT",
            order: 1,
            content: `# The Machine Learning Workflow

In **supervised learning**, you train a model using labeled examples \`(X, y)\`, where \`X\` represents input features and \`y\` is the target you want to predict.

## Standard 6-Step Pipeline
1. **Frame the problem:** Regression (predict a number) or classification (predict a category)?
2. **Collect & clean data:** Handle missing values, duplicates, and outliers.
3. **Split the data:** Separate **train**, **validation**, and **test** sets *before* fitting transforms to prevent data leakage.
4. **Choose a baseline model:** Start simple (linear/logistic regression or a small tree).
5. **Evaluate honestly:** Measure on unseen validation data, then confirm once on the test set.
6. **Iterate on data & features:** Better features usually beat fancier algorithms.

\`\`\`text
Full Dataset
 ├── Training Set (70%)   -> Fit model parameters
 ├── Validation Set (15%) -> Tune hyperparameters & compare models
 └── Test Set (15%)       -> Final unbiased check
\`\`\``,
          },
          {
            title: "Regression & Classification in Practice",
            type: "TEXT",
            order: 2,
            content: `# Regression & Classification in Practice

The two workhorses of supervised learning are **Linear Regression** (continuous targets) and **Logistic Regression** (binary probabilities / classes).

## Minimal scikit-learn Example
\`\`\`python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# X: feature matrix, y: binary labels (0 or 1)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

preds = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, preds))
\`\`\`

## Watch Out for Data Leakage
If you scale features or impute missing values using the **entire dataset** before splitting, information from the test set leaks into training and makes your score look artificially high. Always fit preprocessors only on \`X_train\` (or wrap them inside a \`Pipeline\`).`,
          },
          {
            title: "Supervised Learning Check",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "Supervised Learning Check",
              timeLimit: 10,
              questions: [
                {
                  text: "Predicting next month's house sale price in dollars is an example of:",
                  options: [
                    "Regression",
                    "Classification",
                    "Clustering",
                    "Dimensionality reduction",
                  ],
                  correctOption: 0,
                  order: 1,
                  explanation:
                    "House price is a continuous numeric value, so it is a regression task.",
                },
                {
                  text: "Why should you keep a separate test set untouched during model tuning?",
                  options: [
                    "To make training run faster",
                    "To get an unbiased estimate of performance on unseen data",
                    "Because scikit-learn refuses to run without it",
                    "To eliminate the need for clean data",
                  ],
                  correctOption: 1,
                  order: 2,
                  explanation:
                    "Repeatedly tuning against the test set causes you to overfit decisions to it, hiding true generalization error.",
                },
                {
                  text: "What is data leakage?",
                  options: [
                    "When a model runs out of RAM",
                    "When information from the validation/test set sneaks into training",
                    "When training accuracy is lower than expected",
                    "When a CSV file is saved without headers",
                  ],
                  correctOption: 1,
                  order: 3,
                  explanation:
                    "Data leakage produces inflated validation metrics that fail to hold up in production.",
                },
                {
                  text: "Which parameter in train_test_split preserves class proportions for imbalanced classification?",
                  options: ["shuffle=False", "stratify=y", "copy=False", "verbose=True"],
                  correctOption: 1,
                  order: 4,
                  explanation:
                    "stratify=y ensures both train and test splits reflect the same label ratios.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Evaluation & Generalization",
        order: 2,
        lessons: [
          {
            title: "Bias–Variance Tradeoff & Regularization",
            type: "TEXT",
            order: 1,
            content: `# Bias–Variance Tradeoff & Regularization

A model's error comes from two competing sources:

- **Underfitting (High Bias):** Model is too simple — performs poorly on *both* training and validation data.
- **Overfitting (High Variance):** Model memorizes noise — scores great on training data, poorly on validation data.

## Practical Fixes for Overfitting
- Gather more representative training data.
- Reduce model complexity or drop noisy features.
- Add **regularization**:
  - **L2 (Ridge):** Shrinks weights smoothly toward zero.
  - **L1 (Lasso):** Pushes weak feature weights all the way to zero (feature selection).
- Use **k-fold cross-validation** to get reliable scores when datasets are small.`,
          },
          {
            title: "Evaluation Metrics That Matter",
            type: "TEXT",
            order: 2,
            content: `# Evaluation Metrics That Matter

Choosing the wrong metric leads teams to optimize the wrong behavior.

## Classification Metrics
- **Accuracy:** Share of correct predictions. Misleading when classes are imbalanced (a dummy predictor gets 99% accuracy on 1% fraud!).
- **Precision:** Of items predicted positive, how many actually were? Matters when false positives are costly (e.g., blocking legitimate emails).
- **Recall:** Of all true positives, how many did we catch? Matters when false negatives are costly (e.g., cancer screening).
- **F1 Score:** Harmonic mean of precision and recall — useful balance on imbalanced classes.

## Regression Metrics
- **MAE (Mean Absolute Error):** Average absolute error in the target's units; robust to outliers.
- **RMSE (Root Mean Squared Error):** Penalizes large errors more heavily than small ones.`,
          },
          {
            title: "Mini ML Experiment Plan",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Mini ML Experiment Plan",
              description:
                "Choose a tabular dataset (e.g., student churn, house prices, or spam detection). Submit a short experiment plan specifying: target variable, 5 candidate features, train/val/test split strategy, baseline model, primary evaluation metric (and why), and one way you will guard against data leakage.",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Deep Learning & Neural Networks",
    description:
      "Understand how deep neural networks learn from scratch — layers, activations, backpropagation, CNNs, and practical training techniques.",
    thumbnail: "/courses/deep-learning.jpg",
    price: 0,
    category: "Deep Learning",
    modules: [
      {
        title: "Module 1: How Neural Networks Learn",
        order: 1,
        lessons: [
          {
            title: "Perceptrons, Layers & Activation Functions",
            type: "TEXT",
            order: 1,
            content: `# Perceptrons, Layers & Activation Functions

A neural network stacks simple mathematical units called **neurons**. Each neuron computes a weighted sum of its inputs, adds a bias, and passes the result through a **nonlinear activation function**.

## Why Nonlinearity Matters
Without activation functions, stacking 100 linear layers collapses into a single linear transformation — incapable of learning curves, edges, or complex concepts.

## Common Activations
- **ReLU (\`max(0, x)\`):** Fast default for hidden layers.
- **Sigmoid:** Squashes outputs to \`(0, 1)\` — common for binary probabilities.
- **Softmax:** Turns raw scores (logits) into probabilities that sum to 1 across classes.

\`\`\`python
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(784, 128),
    nn.ReLU(),
    nn.Dropout(0.2),
    nn.Linear(128, 10),
)
\`\`\``,
          },
          {
            title: "Loss Functions, Backpropagation & Gradient Descent",
            type: "TEXT",
            order: 2,
            content: `# Loss Functions, Backpropagation & Gradient Descent

Training a neural network is a repeating four-step loop:

1. **Forward pass:** Compute predictions from inputs.
2. **Compute loss:** Measure how wrong the predictions are (e.g., Cross-Entropy for classification, MSE for regression).
3. **Backward pass (Backpropagation):** Apply the chain rule to compute the gradient of the loss with respect to every weight.
4. **Optimizer step:** Nudge each weight opposite its gradient to lower the loss.

\`\`\`python
optimizer.zero_grad()
outputs = model(inputs)
loss = criterion(outputs, targets)
loss.backward()
optimizer.step()
\`\`\`

## Learning Rate & Optimizers
- **Learning rate too high:** Loss bounces around or explodes to \`NaN\`.
- **Learning rate too low:** Training crawls or stalls.
- **Adam / AdamW:** Adaptive optimizers that are reliable defaults for most modern networks.`,
          },
          {
            title: "Neural Network Basics Quiz",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "Neural Network Basics Quiz",
              timeLimit: 10,
              questions: [
                {
                  text: "Why do neural networks need nonlinear activation functions like ReLU?",
                  options: [
                    "Without them, stacked layers collapse into a single linear function",
                    "They compress images into PNG format",
                    "They remove the need for loss functions",
                    "They guarantee zero overfitting",
                  ],
                  correctOption: 0,
                  order: 1,
                  explanation:
                    "Linear combinations of linear functions remain linear; nonlinearity enables networks to learn complex patterns.",
                },
                {
                  text: "What is the role of backpropagation?",
                  options: [
                    "Sorting the training dataset alphabetically",
                    "Computing gradients of the loss with respect to each parameter via the chain rule",
                    "Converting predictions to probabilities",
                    "Splitting data into train and test sets",
                  ],
                  correctOption: 1,
                  order: 2,
                  explanation:
                    "Backpropagation efficiently calculates how much each weight contributed to the loss.",
                },
                {
                  text: "Which output activation converts logits into class probabilities summing to 1?",
                  options: ["ReLU", "Tanh", "Softmax", "Step function"],
                  correctOption: 2,
                  order: 3,
                  explanation:
                    "Softmax exponentiates and normalizes raw class logits into a valid probability distribution.",
                },
                {
                  text: "What typically happens if the learning rate is far too high?",
                  options: [
                    "Training generalizes perfectly",
                    "The loss oscillates wildly or diverges to NaN",
                    "The model automatically adds dropout",
                    "Batch size shrinks to 1",
                  ],
                  correctOption: 1,
                  order: 4,
                  explanation:
                    "Oversized weight updates jump past minima and destabilize optimization.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Architectures & Training Tips",
        order: 2,
        lessons: [
          {
            title: "Convolutional & Sequence Models",
            type: "TEXT",
            order: 1,
            content: `# Convolutional & Sequence Models

Different data shapes reward specialized architectures:

- **CNNs (Convolutional Neural Networks):** Slide small learned filters over images to detect edges, textures, and objects while sharing weights across space.
- **RNNs / LSTMs:** Process sequences step by step using hidden state memory. Effective on shorter sequences, though harder to parallelize.
- **Transformers (Self-Attention):** Compare every token in a sequence to every other token in parallel. They dominate modern NLP, multimodal AI, and increasingly computer vision (ViT).

> **Mental model:** Choose the architecture whose built-in assumptions (spatial locality, sequence order, global attention) best match your data.`,
          },
          {
            title: "Training Tricks That Actually Work",
            type: "TEXT",
            order: 2,
            content: `# Training Tricks That Actually Work

Before hunting for exotic architectures, nail these high-leverage fundamentals:

- **Start with transfer learning:** Fine-tune a strong pretrained backbone instead of training from random weights when data is limited.
- **Normalize inputs:** Standardize pixel/numeric ranges so gradients stay well-behaved.
- **Use Dropout & Weight Decay:** Simple regularizers that cut overfitting.
- **Early Stopping:** Monitor validation loss and stop when it stops improving.
- **Always overfit one tiny batch first:** If your model can't memorize 16 examples, there is likely a bug in your training loop or labels.`,
          },
          {
            title: "Sketch a Neural Network Architecture",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Sketch a Neural Network Architecture",
              description:
                "Pick one task (e.g., classifying leaf diseases from photos, predicting sentiment from reviews, or forecasting energy demand). Describe: input shape, chosen architecture family (MLP, CNN, or Transformer) and why, output layer & loss function, optimizer, and two overfitting defenses you would apply.",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Generative AI, LLMs & Prompt Engineering",
    description:
      "Learn how Large Language Models work under the hood and how to design reliable prompts, RAG pipelines, and tool-using AI features.",
    thumbnail: "/courses/generative-ai.jpg",
    price: 0,
    category: "Generative AI",
    modules: [
      {
        title: "Module 1: Inside Large Language Models",
        order: 1,
        lessons: [
          {
            title: "Tokens, Embeddings & Self-Attention",
            type: "TEXT",
            order: 1,
            content: `# Tokens, Embeddings & Self-Attention

Large Language Models (LLMs) generate text by predicting the **next token** given all previous tokens in their context window.

## Core Building Blocks
- **Tokens:** Text is split into subword chunks (roughly 3/4 of a word in English). Token count drives both cost and context limits.
- **Embeddings:** Each token maps to a high-dimensional vector representing semantic meaning.
- **Self-Attention:** Lets each token weigh how strongly to attend to every other token (e.g., resolving what *"it"* refers to in a long sentence).
- **Temperature:** Controls sampling randomness — low values (\`0–0.3\`) produce focused, repeatable answers; higher values (\`0.7–1.0\`) produce more creative variation.

> **Why hallucinations happen:** An LLM optimizes for plausible next tokens, not truth verification. Grounding it with real source documents (RAG) and tools is essential for factual tasks.`,
          },
          {
            title: "Effective Prompt Engineering",
            type: "TEXT",
            order: 2,
            content: `# Effective Prompt Engineering

Clear prompts produce dramatically better results than vague one-liners.

## Reliable Prompt Structure
1. **Role & goal:** Define who the assistant is and the exact outcome needed.
2. **Context:** Supply relevant facts, audience level, or excerpts.
3. **Constraints:** Specify tone, length, what to avoid, and when to say *"I don't know"*.
4. **Output format:** Ask for JSON, markdown bullets, a table, or step-by-step reasoning.
5. **Few-shot examples:** Show 1–3 input/output examples for tricky formatting or classification tasks.

\`\`\`text
Role: You are a patient Python tutor.
Task: Explain list comprehensions to a beginner.
Constraints: Max 150 words, 1 analogy, 2 runnable code examples.
Format: Short intro, analogy, code block, 1 practice exercise.
\`\`\`

Tip: Try switching the **AI Tutor** widget in the bottom-right corner between **Explain Simply**, **Socratic Hint**, and **Flashcards** to see how prompt design changes behavior live!`,
          },
          {
            title: "LLM & Prompting Check",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "LLM & Prompting Check",
              timeLimit: 10,
              questions: [
                {
                  text: "At a high level, what core task are decoder-only LLMs trained to perform?",
                  options: [
                    "Searching a fixed SQL database",
                    "Predicting the next token given the preceding context",
                    "Compiling Python into machine code",
                    "Compressing videos",
                  ],
                  correctOption: 1,
                  order: 1,
                  explanation:
                    "Autoregressive LLMs iteratively predict probability distributions over the next subword token.",
                },
                {
                  text: "What is the main effect of lowering the temperature parameter?",
                  options: [
                    "Increases randomness and creative variation",
                    "Makes outputs more focused and deterministic",
                    "Doubles the maximum context window",
                    "Completely eliminates hallucinations",
                  ],
                  correctOption: 1,
                  order: 2,
                  explanation:
                    "Lower temperature sharpens the token probability distribution so high-probability tokens are chosen more consistently.",
                },
                {
                  text: "What does few-shot prompting mean?",
                  options: [
                    "Running the model with a tiny context window",
                    "Including a few input/output examples directly in the prompt",
                    "Calling the API without a system message",
                    "Limiting answers to three words",
                  ],
                  correctOption: 1,
                  order: 3,
                  explanation:
                    "Demonstrating a couple of examples clarifies exact format, style, and edge cases.",
                },
                {
                  text: "Why do LLMs sometimes hallucinate confident but wrong facts?",
                  options: [
                    "They optimize for plausible token sequences rather than verified ground truth",
                    "They cannot read English punctuation",
                    "They only work offline",
                    "Temperature is always locked to 10",
                  ],
                  correctOption: 0,
                  order: 4,
                  explanation:
                    "Without external grounding or retrieval, models extrapolate fluent-sounding text from parametric memory.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Building Real AI Apps",
        order: 2,
        lessons: [
          {
            title: "Retrieval-Augmented Generation (RAG)",
            type: "TEXT",
            order: 1,
            content: `# Retrieval-Augmented Generation (RAG)

Instead of retraining an LLM on your private documents (slow and expensive), **RAG** retrieves relevant snippets at query time and places them right into the prompt.

## Typical RAG Pipeline
1. **Ingest & chunk:** Split PDFs, lessons, or docs into overlapping 300–800 token chunks.
2. **Embed & index:** Convert each chunk into an embedding vector and store it in a vector index.
3. **Retrieve:** Embed the user's question and fetch the top-k most similar chunks.
4. **Generate with citations:** Instruct the LLM to answer *using only the retrieved chunks* and cite sources.

## When RAG Shines
- Course Q&A grounded in your exact syllabus
- Rapidly changing policies or product docs
- Reducing hallucinations while keeping answers auditable`,
          },
          {
            title: "Tool Calling, Agents & Evals",
            type: "TEXT",
            order: 2,
            content: `# Tool Calling, Agents & Evals

Modern AI apps go beyond chat by letting LLMs invoke **structured tools** (search, calculators, database queries, calendar actions).

## The Tool-Calling Loop
1. Your app sends the user message plus a list of tool schemas.
2. The model decides whether to answer directly or request a tool call with JSON arguments.
3. **Your backend validates & executes the tool** (never blindly trust model arguments).
4. The tool result is fed back to the model to compose the final answer.

## Never Skip Evals
Keep a small test set of **20–50 realistic questions** with expected traits or answers. Every time you change a prompt, chunk size, or model version, re-run your eval set so improvements are measured rather than guessed.`,
          },
          {
            title: "Build a Prompt + RAG Design Spec",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Build a Prompt + RAG Design Spec",
              description:
                "Design an AI study assistant for a specific course. Submit: (1) a clear system prompt with role, constraints, and fallback behavior, (2) a chunking and retrieval strategy for the course notes, (3) one helpful tool the assistant could call safely, and (4) 5 test questions you would put in your eval set.",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Computer Networks & Internet Protocols",
    description:
      "Understand how data travels across the internet — OSI & TCP/IP layers, IP subnetting, routing, TCP vs. UDP, DNS, HTTP/HTTPS, and TLS.",
    thumbnail: "/courses/computer-networks.jpg",
    price: 0,
    category: "Computer Networks",
    modules: [
      {
        title: "Module 1: Layers, Addressing & Routing",
        order: 1,
        lessons: [
          {
            title: "OSI & TCP/IP Models Explained",
            type: "TEXT",
            order: 1,
            content: `# OSI & TCP/IP Models Explained

Networking breaks a complex problem — moving bits reliably between two computers anywhere on Earth — into **independent layers**. Each layer wraps data from the layer above with its own header (**encapsulation**).

## The 7-Layer OSI Model vs. 4-Layer TCP/IP
- **Application (HTTP, DNS, SMTP):** Formats messages that apps understand.
- **Transport (TCP, UDP):** End-to-end communication between processes using **ports** (e.g., \`443\` for HTTPS).
- **Internet / Network (IP, ICMP):** Logical addressing and routing packets across networks.
- **Link / Physical (Ethernet, Wi-Fi):** Moving frames across a single local hop using **MAC addresses**.

\`\`\`text
App Data
  -> + TCP Header   (Segment)
  -> + IP Header    (Packet)
  -> + Ethernet Hdr (Frame)
  -> Bits on wire / Wi-Fi
\`\`\`

> **Why layering wins:** You can switch from Ethernet to Wi-Fi to fiber without rewriting your web browser or HTTP server.`,
          },
          {
            title: "IP Addressing, Subnets & Routing",
            type: "TEXT",
            order: 2,
            content: `# IP Addressing, Subnets & Routing

Every device communicating on the internet uses an **IP address** (IPv4 32-bit like \`192.168.1.10\`, or IPv6 128-bit) to identify its network and host.

## Key Concepts
- **CIDR Notation (\`/24\`):** Specifies how many leading bits identify the network. A \`192.168.1.0/24\` subnet holds \`2^8 = 256\` total addresses (254 usable hosts).
- **DHCP:** Automatically leases IP addresses, gateway, and DNS settings to newly connected devices.
- **ARP:** Resolves a local IP address to its hardware MAC address.
- **NAT (Network Address Translation):** Lets many private home/office devices share a single public IPv4 address.
- **Switch vs. Router:** A **switch** forwards frames inside a LAN (by MAC); a **router** forwards packets between different networks (by IP).`,
          },
          {
            title: "Networking Fundamentals Check",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "Networking Fundamentals Check",
              timeLimit: 10,
              questions: [
                {
                  text: "Which layer is responsible for routing packets across different networks using IP addresses?",
                  options: [
                    "Physical layer",
                    "Link layer",
                    "Network / Internet layer",
                    "Application layer",
                  ],
                  correctOption: 2,
                  order: 1,
                  explanation:
                    "IP operates at the Network (Internet) layer to forward packets hop by hop across networks.",
                },
                {
                  text: "How many total IPv4 addresses are in a /24 subnet?",
                  options: ["16", "128", "256", "1024"],
                  correctOption: 2,
                  order: 2,
                  explanation:
                    "A /24 leaves 32 - 24 = 8 host bits, giving 2^8 = 256 total addresses.",
                },
                {
                  text: "What is the primary job of NAT on a home router?",
                  options: [
                    "Encrypting HTTPS traffic",
                    "Allowing multiple private LAN devices to share a public IPv4 address",
                    "Replacing DNS servers",
                    "Compressing images in transit",
                  ],
                  correctOption: 1,
                  order: 3,
                  explanation:
                    "NAT translates private source IP/ports to the router's public IP so replies map back to the right device.",
                },
                {
                  text: "Which protocol maps a local IP address to a MAC address on the same LAN?",
                  options: ["DNS", "ARP", "HTTP", "TLS"],
                  correctOption: 1,
                  order: 4,
                  explanation:
                    "Address Resolution Protocol (ARP) broadcasts on the local network to find the hardware MAC for an IP.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Transport, DNS & Web Protocols",
        order: 2,
        lessons: [
          {
            title: "TCP vs. UDP & Congestion Control",
            type: "TEXT",
            order: 1,
            content: `# TCP vs. UDP & Congestion Control

At the transport layer, you trade **reliability** against **latency**:

## TCP (Transmission Control Protocol)
- Connection-oriented: starts with a **3-way handshake** (\`SYN -> SYN-ACK -> ACK\`).
- Guarantees **in-order, lossless delivery** via sequence numbers, acknowledgments, and retransmissions.
- Built-in **flow control** (protects the receiver) and **congestion control** (protects the network).
- Used by HTTPS (HTTP/1.1, HTTP/2), SSH, and database connections.

## UDP (User Datagram Protocol)
- Connectionless, minimal header, no automatic retransmission.
- Ideal when speed beats perfection: **DNS**, **live video/voice**, **online games**, and **QUIC (HTTP/3)** (which adds reliability & encryption cleanly over UDP).`,
          },
          {
            title: "DNS, HTTP/HTTPS & TLS Basics",
            type: "TEXT",
            order: 2,
            content: `# DNS, HTTP/HTTPS & TLS Basics

When you open \`https://example.com\`, three application-layer protocols collaborate:

1. **DNS (Domain Name System):** Translates \`example.com\` into an IP address using a cached hierarchy (browser cache -> OS -> recursive resolver -> root -> TLD -> authoritative nameserver).
2. **TLS (Transport Layer Security):** Authenticates the server via its **digital certificate** and negotiates symmetric session keys so traffic is encrypted and tamper-proof.
3. **HTTP:** Requests resources using methods (\`GET\`, \`POST\`, \`PUT\`, \`DELETE\`) and receives status codes:
   - \`2xx\` — Success (\`200 OK\`, \`201 Created\`)
   - \`3xx\` — Redirect (\`301\`, \`307\`)
   - \`4xx\` — Client error (\`400\`, \`401\`, \`403\`, \`404\`)
   - \`5xx\` — Server error (\`500\`, \`502\`, \`503\`)

\`\`\`text
Browser --(DNS lookup)--> IP Address
Browser --(TCP + TLS)--> Encrypted Channel
Browser --(GET / HTTP/2)--> 200 OK + HTML
\`\`\``,
          },
          {
            title: "Trace a Web Request End-to-End",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Trace a Web Request End-to-End",
              description:
                "Write a step-by-step walkthrough of what happens when a user enters https://smart-lms.example.com/search in a browser on home Wi-Fi. Cover: DHCP/ARP (first connection), DNS resolution, TCP handshake, TLS negotiation, HTTP request/response headers & status code, and where latency can occur at each stage.",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Computer Vision: From Pixels to Object Detection",
    description:
      "Go from raw pixel tensors and classical filtering to transfer learning, CNNs, object detection (YOLO), and image segmentation.",
    thumbnail: "/courses/computer-vision.jpg",
    price: 0,
    category: "Computer Vision",
    modules: [
      {
        title: "Module 1: Image Processing Foundations",
        order: 1,
        lessons: [
          {
            title: "How Computers See Images",
            type: "TEXT",
            order: 1,
            content: `# How Computers See Images

To a computer, a digital image is simply a **grid (tensor) of numbers** representing light intensity.

## Common Representations
- **Grayscale:** 2D array of shape \`(Height, Width)\` with values \`0\` (black) to \`255\` (white).
- **RGB Color:** 3D array of shape \`(H, W, 3)\` — Red, Green, and Blue channels.
- **Batch in PyTorch:** 4D tensor \`(Batch, Channels, H, W)\`, typically normalized to \`[0, 1]\` or zero-mean/unit-variance.

## Useful Color Spaces
- **RGB/BGR:** Standard display format (note: OpenCV loads images in **BGR** order by default!).
- **HSV (Hue, Saturation, Value):** Separates color from brightness, making color-based thresholding much more robust under changing lighting.`,
          },
          {
            title: "Filtering, Edges & Feature Extraction",
            type: "TEXT",
            order: 2,
            content: `# Filtering, Edges & Feature Extraction

Classical computer vision slides a small matrix called a **kernel (filter)** across an image to compute local weighted sums (**2D convolution**).

## Classic Kernels
- **Gaussian Blur:** Smooths noise before detecting edges.
- **Sobel Filter:** Highlights horizontal or vertical intensity gradients (edges).
- **Laplacian:** Detects sharp intensity changes in all directions.

\`\`\`python
import cv2

img = cv2.imread("sample.jpg", cv2.IMREAD_GRAYSCALE)
blurred = cv2.GaussianBlur(img, (5, 5), 0)
edges = cv2.Canny(blurred, threshold1=50, threshold2=150)
\`\`\`

> **Bridge to deep learning:** Instead of hand-crafting Sobel or Canny kernels, **Convolutional Neural Networks (CNNs)** learn hundreds of task-specific filters directly from labeled images.`,
          },
          {
            title: "Image Processing Check",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "Image Processing Check",
              timeLimit: 10,
              questions: [
                {
                  text: "What shape is a standard 224x224 RGB image represented as a PyTorch channel-first tensor?",
                  options: [
                    "(224, 224)",
                    "(3, 224, 224)",
                    "(224, 3)",
                    "(1, 224, 224)",
                  ],
                  correctOption: 1,
                  order: 1,
                  explanation:
                    "PyTorch uses channel-first layout (C, H, W), so RGB is 3 channels of 224x224 pixels.",
                },
                {
                  text: "Which default channel order does OpenCV use when loading color images with cv2.imread?",
                  options: ["RGB", "RGBA", "BGR", "HSV"],
                  correctOption: 2,
                  order: 2,
                  explanation:
                    "OpenCV historically loads images as BGR, so convert to RGB before passing them to most PyTorch/Matplotlib tools.",
                },
                {
                  text: "Why is Gaussian blur often applied before edge detection?",
                  options: [
                    "To increase image resolution",
                    "To suppress high-frequency noise that causes false edges",
                    "To convert color images to JPEG",
                    "To change aspect ratio",
                  ],
                  correctOption: 1,
                  order: 3,
                  explanation:
                    "Edge detectors respond strongly to sharp noise spikes; light smoothing stabilizes detected contours.",
                },
                {
                  text: "Why is HSV often preferred over RGB for simple color tracking?",
                  options: [
                    "It uses 10x less disk space",
                    "It separates hue (color) from brightness (value)",
                    "It automatically detects faces",
                    "It requires no calibration",
                  ],
                  correctOption: 1,
                  order: 4,
                  explanation:
                    "Keeping color in the Hue channel makes thresholding far less sensitive to shadows and lighting changes.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Deep Vision Tasks",
        order: 2,
        lessons: [
          {
            title: "Image Classification & Transfer Learning",
            type: "TEXT",
            order: 1,
            content: `# Image Classification & Transfer Learning

Training a strong vision model from scratch takes millions of images. **Transfer learning** lets you fine-tune a pretrained backbone (like **ResNet**, **EfficientNet**, or **Vision Transformer / ViT**) on just hundreds of images.

## PyTorch Fine-Tuning Pattern
\`\`\`python
import torch.nn as nn
from torchvision import models

weights = models.ResNet18_Weights.DEFAULT
model = models.resnet18(weights=weights)

# Replace the final classification head for 5 custom classes
model.fc = nn.Linear(model.fc.in_features, 5)
\`\`\`

## Data Augmentation That Pays Off
Apply realistic label-preserving transforms during training: random horizontal flips, slight crops/rotations, and mild color jitter. Never apply random augmentations to your validation or test sets.`,
          },
          {
            title: "Object Detection & Segmentation",
            type: "TEXT",
            order: 2,
            content: `# Object Detection & Segmentation

Vision tasks go far beyond assigning one label per image:

- **Classification:** *What* is in the image?
- **Object Detection:** *What* is in the image and *where* (bounding boxes + class scores)? Popular families include **YOLO** (fast single-stage) and **Faster R-CNN / DETR**.
- **Semantic Segmentation:** Classifies *every pixel* by category (e.g., road vs. sidewalk vs. car).
- **Instance Segmentation:** Separates individual objects of the same class at pixel level.

## Two Must-Know Detection Concepts
- **IoU (Intersection over Union):** Measures overlap between predicted and ground-truth boxes (\`area of overlap / area of union\`).
- **NMS (Non-Maximum Suppression):** Removes duplicate overlapping boxes pointing to the same object, keeping the highest-confidence prediction.`,
          },
          {
            title: "Design a Computer Vision Pipeline",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Design a Computer Vision Pipeline",
              description:
                "Choose one real-world vision task (defect inspection, traffic counting, plant disease detection, or document scanning). Specify: task type (classification, detection, or segmentation), dataset labeling format, augmentation plan, pretrained model family choice and latency tradeoff, and the exact evaluation metric (e.g., F1, mAP@50, or IoU).",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Advanced Deep Learning: Transformers & Optimization",
    description:
      "Dive deeper into multi-head self-attention, encoder/decoder architectures, parameter-efficient fine-tuning (LoRA), and fast quantized inference.",
    thumbnail: "/courses/advanced-deep-learning.jpg",
    price: 0,
    category: "Deep Learning",
    modules: [
      {
        title: "Module 1: The Transformer Architecture",
        order: 1,
        lessons: [
          {
            title: "Multi-Head Self-Attention & Positional Encoding",
            type: "TEXT",
            order: 1,
            content: `# Multi-Head Self-Attention & Positional Encoding

Transformers replace sequential recurrence with **parallel self-attention**, letting every token directly interact with every other token in a single matrix operation.

## Scaled Dot-Product Attention
\`\`\`text
Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V
\`\`\`

- **Q (Query), K (Key), V (Value):** Learned linear projections of each token embedding.
- **Scaling by \`sqrt(d_k)\`:** Prevents dot products from growing too large and pushing softmax into near-zero gradients.
- **Multi-Head:** Runs several attention heads in parallel so one head can track grammar while another tracks coreference or long-range topic links.
- **Positional Encoding (Sinusoidal / RoPE):** Since attention is order-agnostic, positional encodings inject where each token sits in the sequence.
- **Causal Masking:** In decoder models (like GPT), masks future tokens so position \`t\` can only attend to \`<= t\`.`,
          },
          {
            title: "Encoder, Decoder & Residual Design",
            type: "TEXT",
            order: 2,
            content: `# Encoder, Decoder & Residual Design

A standard Transformer block combines two sublayers wrapped in **residual connections** and **Layer Normalization**:

1. **Multi-Head Attention** (mixes information *across* tokens).
2. **Feed-Forward Network (MLP)** (transforms each token independently with extra capacity).

Using **Pre-Norm** (\`x + Sublayer(LayerNorm(x))\`) stabilizes gradients in very deep networks compared to Post-Norm.

## Three Classic Transformer Families
- **Encoder-only (BERT, RoBERTa):** Bidirectional attention. Great for classification, NER, and embeddings.
- **Decoder-only (GPT, Gemini, Llama):** Causal left-to-right generation. Dominates modern chat and reasoning models.
- **Encoder-Decoder (T5, BART):** Encodes source sequence, decodes target sequence. Strong for translation and structured seq2seq tasks.`,
          },
          {
            title: "Transformer Architecture Check",
            type: "QUIZ",
            order: 3,
            quiz: {
              title: "Transformer Architecture Check",
              timeLimit: 10,
              questions: [
                {
                  text: "Why do Transformers divide QK^T by sqrt(d_k) before applying softmax?",
                  options: [
                    "To double the sequence length",
                    "To keep dot products from growing too large and saturating softmax gradients",
                    "To convert float32 tensors to integers",
                    "To remove positional information",
                  ],
                  correctOption: 1,
                  order: 1,
                  explanation:
                    "Large dot products produce extremely peaked softmax outputs with tiny gradients, slowing training.",
                },
                {
                  text: "Why are positional encodings required in a Transformer?",
                  options: [
                    "Self-attention is permutation-equivariant and doesn't inherently know token order",
                    "To compress embeddings onto disk",
                    "To prevent dropout from running",
                    "Because GPUs cannot read arrays",
                  ],
                  correctOption: 0,
                  order: 2,
                  explanation:
                    "Without positional signals, shuffling input words would yield identical attention relationships.",
                },
                {
                  text: "What does a causal mask prevent during decoder training?",
                  options: [
                    "Overfitting to the tokenizer",
                    "Tokens from attending to future tokens they haven't generated yet",
                    "Using LayerNorm on residual paths",
                    "Running on multiple GPUs",
                  ],
                  correctOption: 1,
                  order: 3,
                  explanation:
                    "Causal masking enforces autoregressive next-token prediction without leaking future ground-truth tokens.",
                },
                {
                  text: "Which Transformer family uses bidirectional attention and excels at embeddings & classification?",
                  options: [
                    "Encoder-only (e.g., BERT)",
                    "Decoder-only (e.g., GPT)",
                    "Simple perceptron",
                    "K-means clustering",
                  ],
                  correctOption: 0,
                  order: 4,
                  explanation:
                    "Encoder-only models attend freely both left and right across the entire input sequence.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Module 2: Scaling, Fine-Tuning & Efficiency",
        order: 2,
        lessons: [
          {
            title: "Fine-Tuning, LoRA & PEFT",
            type: "TEXT",
            order: 1,
            content: `# Fine-Tuning, LoRA & PEFT

Updating every parameter of a billion-parameter model (**full fine-tuning**) requires huge GPU memory and risks **catastrophic forgetting**.

## Parameter-Efficient Fine-Tuning (PEFT)
**LoRA (Low-Rank Adaptation)** freezes the base weights \`W\` and learns a tiny update decomposed into two low-rank matrices \`A\` and \`B\`:

\`\`\`text
W_adapted = W_frozen + (alpha / r) * (B * A)
\`\`\`

- Typically trains **< 1%** of the model's parameters!
- Dramatic VRAM savings — pair with 4-bit base weights (**QLoRA**) to fine-tune large models on a single consumer GPU.
- Easy multi-tenant serving: swap tiny LoRA adapters on top of one shared base model.`,
          },
          {
            title: "Mixed Precision, Quantization & Inference Optimization",
            type: "TEXT",
            order: 2,
            content: `# Mixed Precision, Quantization & Inference Optimization

Deep learning workloads are often **memory-bandwidth bound**, not just compute bound.

## High-Leverage Optimization Techniques
- **Mixed Precision (BF16 / FP16):** Cuts memory usage roughly in half and accelerates Tensor Core matrix multiplications with minimal accuracy loss (\`BF16\` is usually more numerically stable than \`FP16\`).
- **Quantization (INT8 / INT4):** Stores weights in fewer bits to fit larger models in VRAM and speed up token decoding.
- **KV Caching:** During autoregressive generation, caches past attention keys and values so each new token skips recomputing the whole prefix.
- **Gradient Checkpointing:** Recomputes some activations during backprop instead of storing them all, trading modest compute for major VRAM savings during training.`,
          },
          {
            title: "Plan a Fine-Tuning & Deployment Budget",
            type: "ASSIGNMENT",
            order: 3,
            assignment: {
              title: "Plan a Fine-Tuning & Deployment Budget",
              description:
                "Suppose you need to adapt a 7B-parameter open-weights model for domain Q&A on limited hardware. Submit a concise engineering plan comparing: prompting/RAG vs. LoRA/QLoRA fine-tuning, precision choice (BF16 vs. INT4), dataset curation & validation split, KV-cache impact on latency, and how you will measure whether fine-tuning beat your baseline.",
            },
          },
        ],
      },
    ],
  },
];

async function seed() {
  const teacher =
    (await prisma.user.findFirst({
      where: { role: { in: ["TEACHER", "ADMIN"] } },
      orderBy: { createdAt: "asc" },
    })) ||
    (await prisma.user.findFirst({
      orderBy: { createdAt: "asc" },
    }));

  if (!teacher) {
    throw new Error(
      "No user found in MongoDB. Sign in to Smart LMS once so your account syncs, then re-run this script."
    );
  }

  console.log(`Using teacherId=${teacher.id} (role=${teacher.role})`);

  let createdCount = 0;
  let skippedCount = 0;

  for (const courseData of AI_ML_COURSES) {
    const existing = await prisma.course.findFirst({
      where: { title: courseData.title },
      select: { id: true },
    });

    if (existing) {
      console.log(`Skipped existing course: "${courseData.title}" (${existing.id})`);
      skippedCount++;
      continue;
    }

    const course = await prisma.course.create({
      data: {
        title: courseData.title,
        description: courseData.description,
        thumbnail: courseData.thumbnail,
        price: courseData.price,
        category: courseData.category,
        isPublished: true,
        teacherId: teacher.id,
      },
    });

    for (const moduleData of courseData.modules) {
      const mod = await prisma.module.create({
        data: {
          title: moduleData.title,
          order: moduleData.order,
          isPublished: true,
          courseId: course.id,
        },
      });

      for (const lessonData of moduleData.lessons) {
        const lesson = await prisma.lesson.create({
          data: {
            title: lessonData.title,
            type: lessonData.type,
            content: lessonData.content || null,
            order: lessonData.order,
            isPublished: true,
            moduleId: mod.id,
          },
        });

        if (lessonData.quiz) {
          await prisma.quiz.create({
            data: {
              title: lessonData.quiz.title,
              timeLimit: lessonData.quiz.timeLimit,
              lessonId: lesson.id,
              questions: {
                create: lessonData.quiz.questions.map((q) => ({
                  text: q.text,
                  options: JSON.stringify(q.options),
                  correctOption: q.correctOption,
                  order: q.order,
                  explanation: q.explanation,
                })),
              },
            },
          });
        }

        if (lessonData.assignment) {
          await prisma.assignment.create({
            data: {
              title: lessonData.assignment.title,
              description: lessonData.assignment.description,
              lessonId: lesson.id,
            },
          });
        }
      }
    }

    console.log(`Created course: "${course.title}" (${course.id})`);
    createdCount++;
  }

  console.log(`Done. created=${createdCount} skipped=${skippedCount}`);
}

seed()
  .catch((err) => {
    console.error("SEED_ERROR:", err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
