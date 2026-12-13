<a id="readme-top"></a>

[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />
<div align="center">
  <a href="https://github.com/khgngx/KDrama-Prediction--ML">
    <img src="KDrama/public/logoKD.png" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">K-Drama Analytics & Prediction</h3>

  <p align="center">
    A full-stack K-Drama analytics and machine learning prediction platform with a Next.js frontend, FastAPI backend, scikit-learn models, and PostgreSQL analytics storage.
    <br />
    <a href="https://github.com/khgngx/KDrama-Prediction--ML"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/khgngx/KDrama-Prediction--ML/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/khgngx/KDrama-Prediction--ML/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#project-structure">Project Structure</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#collaborators">Collaborators</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

**K-Drama Analytics & Prediction** loads pre-trained Ridge regression and TF-IDF/multi-label ML artifacts in FastAPI, reads metadata and dashboard statistics from PostgreSQL, and serves a Next.js + Recharts interactive frontend.

### Features

* AI-powered K-Drama rating prediction, expected watcher count, and popularity rank/level prediction.
* Autocomplete metadata for actors, directors, and screenwriters.
* Dashboard statistics for ratings, genres, platforms, release trends, and model factors.
* Auto-generated Swagger (`/docs`) and ReDoc (`/redoc`) OpenAPI documentation.
* Clean layered backend (`routes`, `services`, `core`, `schemas`).

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

### Built With

* [![Next.js][Next-shield]][Next-url]
* [![TypeScript][TS-shield]][TS-url]
* [![Tailwind CSS][Tailwind-shield]][Tailwind-url]
* [![FastAPI][FastAPI-shield]][FastAPI-url]
* [![scikit-learn][Sklearn-shield]][Sklearn-url]
* [![PostgreSQL][Postgres-shield]][Postgres-url]

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

### Project Structure

```txt
.
├── KDrama/                         # Next.js frontend (app, components, contexts, hooks, lib)
├── kdrama-backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/routes/             # health, metadata, prediction, stats
│   │   ├── core/                   # config, database, ml artifact loader
│   │   ├── services/               # business logic
│   │   ├── main.py & schemas.py
│   ├── models/                     # encoding_maps.pkl, models_ridge.pkl, tfidf_*.pkl, etc.
│   ├── main.py                     # compatibility entrypoint
│   ├── requirements.txt
│   └── test_db.py
└── README.md
```

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Getting Started

### Prerequisites

* Python 3.11+ (3.11 or 3.12 recommended for scikit-learn pickle compatibility)
* Node.js 18+
* PostgreSQL (`public.dramas`, `scoring_data.actor_scores`, `scoring_data.director_scores`, `scoring_data.writer_scores`)

### Installation

#### 1. Backend Setup

```sh
git clone https://github.com/khgngx/KDrama-Prediction--ML.git
cd KDrama-Prediction--ML/kdrama-backend

python3 -m venv venv
source venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
python -m pip install -r requirements.txt

cp .env.example .env
```

Default `.env` variables:
```env
APP_NAME=K-Drama Analytics API
APP_VERSION=1.0.0
CORS_ORIGINS=http://localhost:3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kdrama
DB_USER=postgres
DB_PASSWORD=123456
THRESHOLD_HOT=500
THRESHOLD_MEDIUM=1500
```

Verify PostgreSQL and start FastAPI:
```sh
python test_db.py
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

#### 2. Frontend Setup

```sh
cd ../KDrama
npm install
npm run dev
```

Frontend runs at `http://localhost:3000` and calls the backend at `http://localhost:8000`.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Usage

### Endpoints

* `GET http://127.0.0.1:8000/` – Root
* `GET http://127.0.0.1:8000/health` – Health check
* `GET http://127.0.0.1:8000/metadata` – Autocomplete metadata
* `POST http://127.0.0.1:8000/predict` – Run ML predictions
* `GET http://127.0.0.1:8000/api/stats` – Dashboard statistics
* `http://127.0.0.1:8000/docs` – Swagger UI

### Prediction Request Example

```sh
curl -X POST "http://127.0.0.1:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Moonlight Sonata",
    "main_lead1": "Kim Soo Hyun",
    "main_lead2": "Jun Ji Hyun",
    "directors": "Park Shin Woo",
    "screenwriters": "Park Ji Eun",
    "genres": "Romance, Drama",
    "tags": "Contract Relationship, Rich Male Lead, Emotional",
    "content": "A pianist loses his hearing and finds a new life through music and love.",
    "episodes": 16,
    "duration_mins": 70,
    "start_year": 2026,
    "start_month": 12,
    "age_rating": "15+"
  }'
```

Example response:
```json
{
  "predicted_rating": 8.41,
  "predicted_watchers": 13581,
  "popularity_rank": 820,
  "popularity_level": "Medium"
}
```

> **Note:** `tfidf_tag.pkl` was trained with a custom `my_tokenizer` function; `app/core/ml.py` registers it before unpickling.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Roadmap

- [x] Pre-trained Ridge & TF-IDF ML pipeline in FastAPI
- [x] PostgreSQL analytics & actor/director/writer scoring tables
- [x] Next.js + shadcn/ui + Recharts dashboard & prediction UI
- [ ] Containerize frontend, backend, and PostgreSQL with Docker Compose

See the [open issues](https://github.com/khgngx/KDrama-Prediction--ML/issues) for a full list of proposed features and known issues.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Contributing

Contributions are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## License

No explicit license file is currently included in this repository. Contact the author for usage permissions.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Contact

Nguyen Van Khang - [@khgngx](https://github.com/khgngx)

Project Link: [https://github.com/khgngx/KDrama-Prediction--ML](https://github.com/khgngx/KDrama-Prediction--ML)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Collaborators

<p>
  <a href="https://github.com/khgngx"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/khgngx-dark.png"><img src=".github/assets/khgngx-light.png" width="140" alt="Khang (@khgngx)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://antigravity.google/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/anti-dark.png"><img src=".github/assets/anti-light.png" width="140" alt="Anti (Antigravity)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://claude.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/claude-dark.png"><img src=".github/assets/claude-light.png" width="140" alt="Claude (Claude Code)"></picture></a>
</p>

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Acknowledgments

* [FastAPI](https://fastapi.tiangolo.com/)
* [Next.js](https://nextjs.org/)
* [shadcn/ui](https://ui.shadcn.com/)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

[forks-shield]: https://img.shields.io/github/forks/khgngx/KDrama-Prediction--ML.svg?style=for-the-badge
[forks-url]: https://github.com/khgngx/KDrama-Prediction--ML/network/members
[stars-shield]: https://img.shields.io/github/stars/khgngx/KDrama-Prediction--ML.svg?style=for-the-badge
[stars-url]: https://github.com/khgngx/KDrama-Prediction--ML/stargazers
[issues-shield]: https://img.shields.io/github/issues/khgngx/KDrama-Prediction--ML.svg?style=for-the-badge
[issues-url]: https://github.com/khgngx/KDrama-Prediction--ML/issues
[Next-shield]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[TS-shield]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TS-url]: https://www.typescriptlang.org/
[Tailwind-shield]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[FastAPI-shield]: https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white
[FastAPI-url]: https://fastapi.tiangolo.com/
[Sklearn-shield]: https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white
[Sklearn-url]: https://scikit-learn.org/
[Postgres-shield]: https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white
[Postgres-url]: https://www.postgresql.org/
