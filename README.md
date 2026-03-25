# Suggestion Engine (Rule-Based Recommendation System)

## Overview

This project is a **rule-based suggestion engine** that analyzes user input (text) and returns **3 personalized suggestions with explanations**.

The system does **NOT use any AI API**, but instead implements:

* Keyword-based tagging
* Weighted scoring
* Personalization via history
* Diversity filtering (avoid repetition)

---

## Architecture

```
Input → Tag Detection → Scoring → Selection → Output → History Update
```

### Components:

* **rules.js** → Extract tags from user input
* **scorer.js** → Score suggestions based on relevance & history
* **selector.js** → Select top results (no repetition)
* **history.js** → Store and update user preference
* **suggestions.json** → Dataset of suggestions

---

## Features

### 1. Rule-Based Processing

* Detects keywords (e.g. "mưa", "buồn")
* Maps them to semantic tags

### 2. Multi-Tag & Weighted Matching

* Supports multiple tags per input
* Each tag has a weight (importance)

### 3. Personalized Suggestions

* Tracks previous suggestions
* Prioritizes frequently selected items

### 4. History Decay

* Old preferences gradually lose influence
* Prevents bias from past data

### 5. Diversity Control

* Avoids returning duplicate types of suggestions
* Ensures variety in results

---

## Project Structure

```
suggestion-engine/
 ├── index.js
 ├── engine/
 │    ├── rules.js
 │    ├── scorer.js
 │    ├── selector.js
 │    └── history.js
 └── data/
      └── suggestions.json
```

---

## Installation

```bash
npm install
```

---

## ▶Run

```bash
npm start
```

---

## Example

### Input:

```
trời mưa mà buồn quá
```

### Output:

```
1. Xem phim  
   → Phù hợp ở nhà khi trời mưa  

2. Nghe nhạc chill  
   → Giúp thư giãn tinh thần  

3. Gọi bạn bè  
   → Kết nối giúp cải thiện tâm trạng  
```

---

## Scoring Strategy

Each suggestion is scored using:

* **Tag Matching** → relevance to input
* **User History** → personalization
* **Diversity Boost** → avoid repetition
* **Random Factor** → variation

---

## Personalization Mechanism

* Suggestions are stored in `history.json`
* Frequently used suggestions gain higher priority
* A decay factor reduces old influence over time

---

## Key Design Decisions

* No AI usage → fully rule-based
* Lightweight & fast execution
* Deterministic but still dynamic (randomness)
* Easy to extend with more tags and data

---

## Future Improvements

* Convert to REST API (Express/NestJS)
* Add real-time user tracking
* Improve NLP (fuzzy matching, synonyms)
* Add user profiles

---

## 🧑‍💻 Author

* Developed as part of a backend coding task
* Focus: system design, logic, and scalability

---
