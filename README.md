# ❄️ Smart HVAC Optimization System (AI-Powered)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Flask](https://img.shields.io/badge/flask-%23000.svg?style=for-the-badge&logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-%23F7931E.svg?style=for-the-badge&logo=scikit-learn&logoColor=white)

**Live Demo:** hvacaisystem-h6jq8fr6i-noahfranke04s-projects.vercel.app | **API Hosted on:** https://hvac-ai-system.onrender.com

## 📌 Project Overview
A production-ready full-stack application that leverages Machine Learning to predict the optimal HVAC settings for a building based on real-time environmental factors. The system minimizes energy consumption while maximizing occupant comfort.

## 🚀 The Problem & Solution
**Problem:** Commercial and residential HVAC systems operate on static thermostats, leading to massive energy waste during low occupancy or favorable outdoor conditions.  
**Solution:** I built a Random Forest Machine Learning model that processes square footage, occupancy, current temperature, humidity, and HVAC type to output a dynamic, optimized temperature setting. It provides real-time cost comparisons and efficiency scores.

## ⚙️ Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Recharts, React-Router
- **Backend:** Python, Flask, REST API
- **Machine Learning:** Scikit-Learn (Random Forest Regressor), Pandas, NumPy
- **Database:** SQLite (History tracking)

## ✨ Core Features
- **Predictive Optimization:** ML engine predicts exact required temperature target.
- **Dynamic Scenarios:** Users can toggle between "Eco Mode" (maximizes cost savings) and "Comfort Mode".
- **Real-time Analytics:** Interactive sliders instantly update energy consumption charts and cost projections.

## 🧠 Machine Learning Details
The model was trained on a simulated dataset of 5,000 building states. I utilized a `RandomForestRegressor` due to its ability to capture non-linear relationships (e.g., the exponential energy required to cool massive square footage vs small rooms).
