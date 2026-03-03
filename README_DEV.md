# Developer Guide: Python & C++ Enhancements

This project now includes advanced modules for data management and high-performance calculations.

## 🐍 Python Data Suite (`scripts/`)
Located in the `scripts/` directory, this suite handles external data fetching and local caching.

### Setup
1. Install dependencies:
   ```bash
   pip install -r scripts/requirements.txt
   ```
2. Run the data manager:
   ```bash
   python scripts/data_manager.py
   ```
This will fetch prayer times for multiple regions and store them in the `cached_data/` folder as JSON files.

---

## ⚙️ C++ Core Engine (`core/`)
Located in the `core/` directory, this engine provides a high-performance foundation for mathematical prayer time calculations.

### Compilation
Using `g++` and `make`:
```bash
cd core
make
```

### Usage
Run the compiled executable:
```bash
./prayer_engine
```
The engine outputs calculated prayer times based on geographical coordinates and the day of the year.

---

## 🌐 Web Application (`index.html`)
For the best experience (especially for **Video Lessons** and local data loading), it is recommended to run the app via a local web server rather than opening the file directly.

### Running with Python
```bash
python -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000)

### Running with Node.js
```bash
npx serve .
```

---

## Integration Strategy
The web application (`script.js`) expects data in the `cached_data/` directory at the project root. If you run the Python script, ensure you move or link the generated data to the root folder.

> **Note on Videos**: If YouTube videos do not appear, ensure you are running the app via a local server as described above. Some browsers block third-party iframes on `file:///` origins.
