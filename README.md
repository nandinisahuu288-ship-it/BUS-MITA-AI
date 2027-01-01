# BUS MITRA

Public Transport Demand Forecasting and
Dynamic Fleet Allocation Optimizer.

## Technologies

Frontend:
- React.js
- Vite
- Tailwind CSS
- Recharts
- Leaflet

Backend:
- Python
- Django
- Django REST Framework
- SQLite

Machine Learning:
- Scikit-learn
- Pandas
- NumPy

## Run Backend

cd backend

py -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

py manage.py makemigrations

py manage.py migrate

py manage.py runserver

## Run Frontend

Open another terminal.

cd frontend

npm install

npm run dev

## Frontend URL

http://localhost:5173

## Backend URL

http://127.0.0.1:8000

## API Endpoints

/api/routes/

/api/buses/

/api/demand/

/api/dashboard/

/api/forecast/

/api/allocation/