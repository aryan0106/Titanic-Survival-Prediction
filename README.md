# 🚢 Titanic Survival Prediction

## 📌 Project Overview
Titanic Survival Prediction is a beginner-level Machine Learning project that predicts whether a passenger survived the Titanic disaster based on passenger information such as age, gender, ticket class, fare, and family members.

The project uses a **Random Forest Classifier** to predict passenger survival.

## 📌 Live Link:- https://multi-agent-ai-workspace-3473.onrender.com/?site=MK3t9bOyyaHQ29LBdbRTVABmcpbMOXx-

## 🎯 Objectives
- Analyze the Titanic passenger dataset.
- Perform data cleaning and preprocessing.
- Handle missing values.
- Train a Machine Learning model.
- Predict passenger survival.
- Evaluate model performance.

## 🛠️ Technologies Used
- Python
- Pandas
- NumPy
- Scikit-learn
- Random Forest Algorithm
- Joblib

## 📂 Dataset Features

| Feature | Description |
|---|---|
| PassengerId | Unique passenger ID |
| Pclass | Passenger ticket class |
| Sex | Gender |
| Age | Passenger age |
| SibSp | Siblings/Spouses aboard |
| Parch | Parents/Children aboard |
| Fare | Ticket fare |
| Embarked | Boarding port |
| Survived | Survival status (Target) |

## ⚙️ Project Workflow

1. Import required libraries.
2. Load the Titanic dataset.
3. Perform Exploratory Data Analysis.
4. Handle missing values.
5. Select important features.
6. Encode categorical variables.
7. Split data into training and testing sets.
8. Train the Random Forest model.
9. Evaluate model accuracy.
10. Predict passenger survival.

## 🚀 Installation

Install the required libraries:

```bash
pip install pandas numpy scikit-learn joblib
```

## ▶️ How to Run

1. Clone this repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder.

3. Place `train.csv` inside the project folder.

4. Run the Python file:

```bash
python titanic_survival_prediction.py
```

## 📊 Model Evaluation

The model is evaluated using:

- Accuracy Score
- Confusion Matrix
- Precision
- Recall
- F1-Score

## 💾 Output

The project generates:

- Predicted survival status.
- Survival probability.
- Trained model file (`titanic_survival_model.pkl`).
- Kaggle submission file (`submission.csv`), if `test.csv` is available.

## 🔮 Future Improvements

- Improve model accuracy through hyperparameter tuning.
- Compare different Machine Learning algorithms.
- Add data visualization.
- Develop an interactive web application using Streamlit.

## 👨‍💻 Author

**Aryan Chauhan**

Computer Science (Data Science) Student  
Galgotias University

---

⭐ If you find this project useful, don't forget to star the repository!
