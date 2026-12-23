from flask import Flask, render_template, request, url_for
from rembg import remove
from PIL import Image
import os

app = Flask(__name__)

# Folder paths
UPLOAD_FOLDER = "uploads"
OUTPUT_FOLDER = "static"

# Create folders if they don't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Background removal route
@app.route("/remove", methods=["POST"])
def remove_background():

    # Check if image is uploaded
    if "image" not in request.files:
        return "No image uploaded"

    file = request.files["image"]

    if file.filename == "":
        return "No image selected"

    # Save uploaded image
    input_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(input_path)

    # Open image
    input_image = Image.open(input_path)

    # ---------- PRE-TRAINED AI MODEL ----------
    # rembg internally uses the pre-trained U²-Net model
    output_image = remove(input_image)

    # Save processed image
    output_filename = "output.png"
    output_path = os.path.join(OUTPUT_FOLDER, output_filename)

    output_image.save(output_path)

    # Send image back to HTML
    return render_template(
        "index.html",
        output=url_for("static", filename=output_filename)
    )


if __name__ == "__main__":
    app.run(debug=True)