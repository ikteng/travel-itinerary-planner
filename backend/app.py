from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy data (replace later with API)
PLACES = {
    "tokyo": ["Shibuya", "Shinjuku", "Asakusa", "Akihabara", "Ginza", "Ueno"],
    "paris": ["Eiffel Tower", "Louvre", "Notre Dame", "Montmartre", "Champs-Élysées"]
}

@app.route("/plan", methods=["POST"])
def plan_trip():
    data = request.json
    city = data.get("city", "").lower()
    days = int(data.get("days", 1))

    places = PLACES.get(city, [])

    if not places:
        return jsonify({"error": "City not found"}), 404

    itinerary = {}
    per_day = max(1, len(places) // days)

    for i in range(days):
        start = i * per_day
        end = start + per_day
        itinerary[f"Day {i+1}"] = places[start:end]

    return jsonify(itinerary)

if __name__ == "__main__":
    app.run(debug=True)