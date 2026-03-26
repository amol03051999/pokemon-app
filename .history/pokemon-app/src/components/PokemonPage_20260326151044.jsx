/* Reset */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #dbe6e8;
}

/* Main Container */
.container {
  width: 320px;
  margin: 60px auto;
  text-align: center;
}

/* Dropdown */
.dropdown {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: none;
  outline: none;
  margin-bottom: 15px;
  background: #e6ecef;
  font-size: 14px;
}

/* Card */
.card {
  background: #f3f6f7;
  border-radius: 12px;
   height: 400px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

/* Image circle */
.image-wrapper {
  width: 140px;
  height: 140px;
  margin: 0 auto 15px;
  border-radius: 50%;
  background: #e0e6e8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image {
  width: 90px;
}

/* Title */
.title {
  margin: 10px 0;
  font-size: 20px;
  font-weight: bold;
}

/* Description */
.description {
  font-size: 13px;
  color: #555;
  line-height: 1.4;
}

/* Buttons */
.button-container {
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
}

.button {
  width: 48%;
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #6c63ff;
  color: white;
  cursor: pointer;
  font-weight: bold;
}

.button:disabled {
  background: #b3b3b3;
  cursor: not-allowed;
}