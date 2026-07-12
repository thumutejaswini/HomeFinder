import { useState } from "react";
import "./AddProperty.css";

function AddProperty() {

  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    const imageUrls = files.map((file) =>
      URL.createObjectURL(file)
    );

    setImages(imageUrls);
  };

  return (
    <div className="add-property-container">

      <div className="add-property-card">

        <h1>Add New Property</h1>

        <form className="property-form">

          <input
            type="text"
            placeholder="Property Title"
          />

          <select>
            <option>Select Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Plot</option>
          </select>

          <input
            type="text"
            placeholder="Location"
          />

          <input
            type="text"
            placeholder="Address"
          />

          <input
            type="number"
            placeholder="Price"
          />

          <input
            type="number"
            placeholder="Square Feet"
          />

          <select>
            <option>Select Facing</option>
            <option>East</option>
            <option>West</option>
            <option>North</option>
            <option>South</option>
          </select>

          <input
            type="number"
            placeholder="Bedrooms"
          />

          <input
            type="number"
            placeholder="Bathrooms"
          />

          <textarea
            rows="5"
            placeholder="Property Description"
          ></textarea>

          <div className="file-upload">

            <label>Upload Property Images</label>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />

          </div>

          <div className="preview-container">

            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="preview"
                className="preview-image"
              />
            ))}

          </div>

          <button type="submit">
            Publish Property
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddProperty;