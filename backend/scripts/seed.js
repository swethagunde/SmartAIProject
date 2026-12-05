import '../config/loadEnv.js';
import mongoose from 'mongoose';
import Project from '../models/Project.js';
const rows = [
['AI Study Buddy','Artificial Intelligence','Beginner','React, Node.js, OpenAI','JavaScript, REST APIs','Builds a study helper that explains course notes and creates revision questions.'],
['Campus Helpdesk Assistant','Artificial Intelligence','Intermediate','Python, FastAPI, NLP','Python, NLP','Answers common campus questions using a curated knowledge base.'],
['Smart Resume Reviewer','Artificial Intelligence','Intermediate','Python, spaCy, React','Python, text processing','Highlights resume skills and suggests improvements for internship applications.'],
['Plant Disease Classifier','Machine Learning','Intermediate','Python, TensorFlow, Flask','Python, machine learning','Classifies common leaf diseases from a small labeled image dataset.'],
['Movie Recommendation Explorer','Machine Learning','Beginner','Python, Pandas, Streamlit','Python, data analysis','Compares collaborative and content-based recommendations on movie data.'],
['Energy Use Forecaster','Machine Learning','Advanced','Python, scikit-learn, FastAPI','Python, statistics','Forecasts building energy usage and explains important model features.'],
['Student Club Portal','Web Development','Beginner','React, Express, MongoDB','HTML, CSS, JavaScript','Lets students find clubs, see events and submit membership requests.'],
['Campus Room Booking','Web Development','Intermediate','React, Node.js, MongoDB','JavaScript, REST APIs','Provides a calendar for reserving shared campus rooms and equipment.'],
['Accessible Course Notes','Web Development','Intermediate','React, Express, MongoDB','HTML, accessibility','Organizes course notes with keyboard access, readable contrast and search.'],
['Phishing Link Learning Lab','Cybersecurity','Beginner','JavaScript, Node.js','HTTP, security basics','Teaches safe link inspection using a local set of clearly labeled examples.'],
['Secure File Vault','Cybersecurity','Intermediate','Node.js, AES, MongoDB','JavaScript, cryptography basics','Demonstrates encrypted file storage and access logs for a classroom prototype.'],
['Campus Network Monitor','Cybersecurity','Advanced','Python, Flask, SQLite','Python, networking','Visualizes simulated network events and flags unusual traffic patterns.'],
['Student Performance Insights','Data Science','Beginner','Python, Pandas, Streamlit','Python, spreadsheets','Explores an anonymized sample dataset and visualizes study patterns.'],
['Library Demand Dashboard','Data Science','Intermediate','Python, Plotly, PostgreSQL','SQL, data visualization','Shows borrowing trends by month and category with clear charts.'],
['Air Quality Data Explorer','Data Science','Intermediate','Python, Pandas, React','Python, data analysis','Combines public sample readings into an interactive local dashboard.'],
['Cloud Photo Organizer','Cloud Computing','Beginner','React, Node.js, AWS S3','JavaScript, cloud basics','Organizes demo images with tags and cloud object storage.'],
['Serverless Event Noticeboard','Cloud Computing','Intermediate','AWS Lambda, API Gateway, DynamoDB','JavaScript, cloud basics','Publishes campus announcements using a serverless architecture.'],
['Cloud Cost Learning Dashboard','Cloud Computing','Advanced','Python, AWS, React','Python, cloud architecture','Visualizes fictional cloud usage and estimates costs for learning purposes.'],
['Smart Irrigation Monitor','Internet of Things','Beginner','Arduino, ESP32, MQTT','C++, electronics','Reads simulated soil moisture and presents a simple watering status.'],
['Classroom Comfort Sensor','Internet of Things','Intermediate','ESP32, MQTT, Node.js','C++, sensors','Collects temperature and humidity readings for a classroom dashboard.'],
['Campus Waste Bin Monitor','Internet of Things','Advanced','ESP32, ultrasonic sensor, MQTT','C++, IoT','Models fill-level alerts for a small set of prototype bins.'],
['Study Habit Companion','Mobile Applications','Beginner','React Native, Expo, SQLite','JavaScript, mobile UI','Helps students plan focus sessions and track personal study goals.'],
['Campus Shuttle Tracker','Mobile Applications','Intermediate','React Native, Firebase, Maps','JavaScript, APIs','Displays sample shuttle locations and route arrival estimates.'],
['Medication Reminder Planner','Mobile Applications','Intermediate','Flutter, SQLite','Dart, mobile UI','A reminder prototype with local schedules and accessibility settings.'],
['Clinic Appointment Queue','Healthcare Technology','Beginner','React, Express, MongoDB','JavaScript, CRUD','Lets a small clinic manage appointment requests and queue status.'],
['Wellness Check-in Journal','Healthcare Technology','Intermediate','React Native, Node.js, MongoDB','JavaScript, privacy basics','Stores private mood check-ins and presents simple personal trends.'],
['Accessible Medicine Label Reader','Healthcare Technology','Advanced','Python, OCR, React Native','Python, image processing','Reads sample medicine labels aloud as an accessibility prototype.'],
['Farm Water Planner','Agriculture Technology','Beginner','React, Node.js','JavaScript, basic data handling','Creates a simple irrigation schedule from user-entered crop and weather data.'],
['Crop Price Trend Viewer','Agriculture Technology','Intermediate','Python, Pandas, Flask','Python, data visualization','Explores sample market prices and compares crop trends over time.'],
['Greenhouse Sensor Dashboard','Agriculture Technology','Advanced','ESP32, MQTT, React','C++, IoT, data visualization','Tracks simulated greenhouse conditions and shows threshold alerts.']
];
const projects = rows.map(([title, category, difficulty, technologies, requiredSkills, description], i) => ({ title, category, difficulty, technologies: technologies.split(', '), requiredSkills: requiredSkills.split(', '), description, abstract: `${title} is a ${difficulty.toLowerCase()} college project in ${category.toLowerCase()}. It gives students a practical way to explore ${technologies} while addressing a useful real-world need.`, objectives: [`Build a working ${title.toLowerCase()} prototype`, 'Apply core concepts from the selected technology stack', 'Document outcomes and limitations'], modules: ['User interface and input', 'Core processing and validation', 'Data storage or integration', 'Results dashboard', 'Testing and documentation'], estimatedDuration: difficulty === 'Beginner' ? '4-6 weeks' : difficulty === 'Intermediate' ? '8-10 weeks' : '12-14 weeks', expectedOutcomes: ['Working academic prototype', 'Technical documentation', 'Demonstration and evaluation'], learningRoadmap: ['Review prerequisites and scope', 'Design data and screens', 'Build a small end-to-end prototype', 'Add features in short iterations', 'Test with sample data', 'Document and present'] }));
try { if (!process.env.MONGO_URI) throw new Error('Set MONGO_URI in the project root .env file first.'); await mongoose.connect(process.env.MONGO_URI); await Project.deleteMany({}); await Project.insertMany(projects); console.log(`Seeded ${projects.length} projects.`); }
catch (error) { console.error(`Seed failed: ${error.message}`); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
