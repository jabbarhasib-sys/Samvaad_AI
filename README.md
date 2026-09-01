# SamvaadAI (संवादAI) 🏛️🤖

**Citizen · AI · Empowerment** — Multilingual AI-Powered Government Scheme Assistant & Automation Suite.

SamvaadAI bridges the gap between Indian citizens and government welfare schemes by providing a seamless, voice-and-text accessible platform in 12+ Indian languages.

---

## 🌟 Key Features

- **Multilingual Support**: Supports 12 Indian languages (English, Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi).
- **Smart Scheme Discovery Engine**: Profile-based matching taking into account age, gender, education, income level, social category, state, and occupation.
- **WhatsApp Integration Prototype**: Voice and text assistant workflow natively integrated for WhatsApp messaging.
- **Automated Web Scrapers**: Dedicated scrapers for NSP (National Scholarship Portal), Buddy4Study, Project Sarthi, and IndiaScholarships.
- **AWS Serverless Lambda Microservices**: Cloud functions for PDF/text parsing via AWS Textract, Bedrock AI integration, DynamoDB indexing, and Telegram Webhooks.

---

## 📁 Repository Structure

```
Samvaad_AI/
├── index.html                           # Responsive Web App Interface
├── scripts.js                           # Web UI Logic, Multilingual Translations & Eligibility Finder
├── style.css                            # Modern UI Styling & Design Tokens
├── Scraper.py                           # Multi-source Web Scraper (NSP, Project Sarthi, India Scholarships) & S3 Uploader
├── ssp.py                               # Buddy4Study Ongoing Scholarships API Scraper
├── ssss.py                              # Clean NSP PDF Scheme Guidelines Scraper
├── merge_schemes.py                     # Data Aggregator for scheme JSON files
├── merged_schemes.json                  # Consolidated JSON Dataset of All Schemes
├── final_nsp_schemes.json               # Extracted NSP Scheme Guidelines Metadata
├── buddy4study_scholarships.json        # Buddy4Study Data Reservoir
├── buddy4study_ongoing_scholarships.json# Buddy4Study Ongoing Data Reservoir
├── ssp_schemes.json                     # SSP Schemes Reservoir
└── Lambda_files/                        # AWS Serverless Lambda Microservices
    ├── getScholarships.py               # S3-triggered DynamoDB scholarship ingestion service
    ├── result-textextract.py            # Textract & Bedrock document analysis worker
    ├── telegram-webhook.py              # Telegram/WhatsApp Webhook Bot handler
    └── text-starter.py                  # Textract Job Dispatcher for S3 events
```

---

## 🚀 Getting Started

### Web Application
Simply open `index.html` in any browser, or host via GitHub Pages / web server.

### Running Data Scrapers & Merger
Ensure Python 3.8+ and required packages (`requests`, `beautifulsoup4`, `boto3`) are installed:

```bash
# Run NSP scheme scraper
python ssss.py

# Run Buddy4Study scraper
python ssp.py

# Run full scraping pipeline
python Scraper.py

# Merge all scheme data into a consolidated file
python merge_schemes.py
```

---

## ☁️ AWS Cloud Architecture

- **S3 Bucket (`gov-schemes-raw`)**: Raw storage for PDFs and text extractions.
- **AWS Textract & Bedrock (Claude 3 / Titan)**: Document OCR and intelligent structured field extraction.
- **Amazon DynamoDB (`scholarships`)**: NoSQL storage for rapid scheme querying.
- **AWS Lambda**: Asynchronous event handlers for ingest and bot webhooks.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.