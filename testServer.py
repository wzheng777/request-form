import time
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Change 1: Be specific about which origins are allowed.
# This explicitly tells the server to trust your React app.
CORS(app, origins="http://localhost:5173")

# Change 2: Remove 'OPTIONS' to let the Flask-CORS library handle it automatically.
@app.route('/issues', methods=['POST'])
def create_issue():
    # Get the JSON data sent from the client
    request_data = request.get_json()
    
    # Default to an empty string if data or firstName is not provided
    first_name = ""
    if request_data and 'firstName' in request_data:
        first_name = request_data.get('firstName').lower() # Use .lower() for case-insensitive matching
    
    print(f"Received data: {request_data}")

    # Check the value of the 'firstName' field to determine the response
    if first_name == 'delay':
        # --- Delayed Success Response ---
        print("First name is 'delay'. Simulating a 5-second delay...")
        time.sleep(5)
        print("Delay finished. Sending success response.")
        response = {
            "status": "success",
            "message": "Issue created successfully after a delay.",
            "issueId": "12345-delayed"
        }
        return jsonify(response), 200

    elif first_name == 'fail':
        # --- Failure Response ---
        print("First name is 'fail'. Simulating a failure response.")
        response = {
            "status": "error",
            "message": "Validation failed: First name was 'fail'."
        }
        return jsonify(response), 400

    else:
        # --- Immediate Success Response (Default) ---
        print("Default case. Simulating an immediate success response.")
        response = {
            "status": "success",
            "message": "Issue created successfully.",
            "issueId": "12345-success"
        }
        return jsonify(response), 200

if __name__ == '__main__':
    app.run(port=5001, debug=True)