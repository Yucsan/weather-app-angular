# 🌤️ Weather App Almería

[Versión en español](README.md)

<div align="center">
  <img src="assets/imagenes/home19.jpg" alt="Weather App interface" width="600">

  **A responsive weather app for Almería, Spain**

  [![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
</div>

---

## 📋 Description

**Weather App Almería** is a web app that shows detailed, ad-free weather information. It has an Angular frontend and a Node.js and Express backend, and its design is optimised for mobile devices.

### 🎯 Goals
- ✨ **Ad-free**: clean experience focused on content
- 📱 **Responsive**: design for mobile and tablet
- 🌐 **Separate backend**: a small API reusable by other clients
- 🎨 **UX/UI**: intuitive design

A later version of the backend was [migrated to Hexagonal Architecture](https://github.com/Yucsan/Hexagonal-n1).

---

## 🚀 Features

### 🌟 Frontend (Angular)
- Angular 20 with TypeScript, RxJS and Angular Material
- Responsive design
- Modular components: header, sidebar and weather

### ⚙️ Backend (Node.js + Express)
- REST API in front of [WeatherAPI.com](https://www.weatherapi.com/), so the key stays on the server
- Data formatted for the frontend
- CORS for communication with the frontend

### 📊 Weather data
- Temperature, humidity, wind, pressure and visibility
- Hourly forecast, requesting 5 days
- Search by city or coordinates

### API endpoints

```
GET /api/weather/:city                # Current weather by city
GET /api/weather/coords/:lat/:lon     # Current weather by coordinates
GET /api/forecast/:city               # Forecast by city
GET /api/forecast/coords/:lat/:lon    # Forecast by coordinates
GET /api/test                         # Test endpoint
GET /api/saludo                       # Greeting
```

---

## 📁 Project structure

```
Angular_tiempo_Almeria/
├── frontend/                # Angular app
│   ├── public/images/
│   ├── src/app/
│   │   ├── header/
│   │   ├── services/
│   │   ├── sidebar/
│   │   └── weather/
│   ├── angular.json
│   └── package.json
├── backend/                 # Node.js + Express API
│   ├── server.js
│   └── package.json
├── assets/imagenes/         # README images
└── README.md
```

---

## ⚡ Quick start

### Requirements
- A Node.js version supported by Angular 20, with npm
- A WeatherAPI.com key

### 🔧 Installation

1. **Clone the repository**
```bash
git clone https://github.com/Yucsan/Angular_tiempo_Almeria.git
cd Angular_tiempo_Almeria
```

2. **Configure the backend**: create `backend/.env` (do not commit it) with your key:
```
WEATHERAPI_KEY=YOUR_KEY
```
```bash
cd backend
npm install
npm start
# Server at http://localhost:3000
```

3. **Configure the frontend**, in another terminal from the project root
```bash
cd frontend
npm install
npx ng serve
# App at http://localhost:4200
```

---

## 🔮 Roadmap

### 🎯 Next features
- [ ] **PWA**: convert into a Progressive Web App
- [ ] **Geolocation**: automatic location detection
- [ ] **Notifications**: weather alerts
- [ ] **Themes**: dark/light mode
- [ ] **Multiple cities**: support for more locations
- [ ] **Charts**: weather data visualisation
- [ ] **Cache**: for better performance

### 🚀 Backend
- [ ] **Docker**: containerisation
- [ ] **Database**: historical storage
- [ ] **Rate limiting**: request control
- [ ] **API documentation**: Swagger/OpenAPI
- [ ] **Testing**: unit and integration tests
- [ ] **CI/CD**: automatic deployment pipeline

---

## 🤝 Contributing

This is a small portfolio project, open to improvements:

1. Fork the project
2. Create a branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👨‍💻 Author

**Yucsan** · [@Yucsan](https://github.com/Yucsan)
