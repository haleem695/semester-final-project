<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Margalla Paws Rescue</title>
  <style>
    /* Base & Layout Styles */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f9f9f6;
    }

    /* Header & Navigation */
    header {
      background-color: #2c5e3b;
      color: #fff;
      padding: 1.5rem 1rem;
      text-align: center;
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }

    header h1 {
      margin-bottom: 0.75rem;
      font-size: 2rem;
    }

    .navbar {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .navbar a {
      color: #fff;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .navbar a:hover,
    .navbar a.active {
      background-color: #1e4229;
    }

    /* Main Content Sections */
    main {
      max-width: 960px;
      margin: 2rem auto;
      padding: 0 1.25rem;
    }

    section {
      background: #fff;
      padding: 2rem;
      margin-bottom: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      scroll-margin-top: 120px;
    }

    h2 {
      color: #2c5e3b;
      margin-bottom: 1rem;
      border-bottom: 2px solid #e2ece5;
      padding-bottom: 0.5rem;
    }

    h3 {
      color: #2c5e3b;
      margin: 1.5rem 0 0.75rem;
    }

    p {
      margin-bottom: 1rem;
    }

    /* Hero Image */
    .hero-img {
      width: 100%;
      max-height: 400px;
      object-fit: cover;
      border-radius: 6px;
      margin: 1rem 0;
      background-color: #e2ece5;
      display: block;
    }

    /* Team List */
    #team ol {
      padding-left: 1.5rem;
      font-size: 1.05rem;
    }

    #team li {
      margin-bottom: 0.4rem;
    }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0 1.5rem;
    }

    caption {
      font-weight: bold;
      margin-bottom: 0.5rem;
      color: #555;
      text-align: left;
    }

    th, td {
      border: 1px solid #ddd;
      padding: 0.75rem;
      text-align: left;
    }

    th {
      background-color: #2c5e3b;
      color: #fff;
    }

    tr:nth-child(even) {
      background-color: #f4f8f5;
    }

    .status-available {
      color: #2c5e3b;
      font-weight: bold;
    }

    .status-adopted {
      color: #888;
      font-style: italic;
    }

    .status-treatment {
      color: #c27803;
      font-weight: bold;
    }

    /* Form Styling */
    form {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    label {
      font-weight: 600;
      margin-top: 0.25rem;
    }

    input[type="text"],
    input[type="email"],
    input[type="tel"],
    select,
    textarea {
      width: 100%;
      padding: 0.65rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 1rem;
      font-family: inherit;
    }

    fieldset {
      border: 1px solid #ccc;
      border-radius: 4px;
      padding: 0.75rem 1rem;
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    legend {
      font-weight: 600;
      padding: 0 0.4rem;
    }

    fieldset label {
      font-weight: normal;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      cursor: pointer;
    }

    button[type="submit"] {
      background-color: #2c5e3b;
      color: #fff;
      border: none;
      padding: 0.85rem 1.5rem;
      font-size: 1rem;
      font-weight: bold;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 0.5rem;
      transition: background-color 0.2s;
    }

    button[type="submit"]:hover {
      background-color: #1e4229;
    }

    #confirmation-message {
      margin-top: 1rem;
      font-weight: bold;
      color: #2c5e3b;
      background-color: #e8f5e9;
      padding: 0.75rem 1rem;
      border-radius: 4px;
      display: none;
    }

    /* Footer */
    footer {
      background-color: #2c5e3b;
      color: #fff;
      text-align: center;
      padding: 1.25rem;
      margin-top: 2rem;
    }

    footer p {
      margin: 0;
      font-size: 0.95rem;
    }
  </style>
</head>
<body>

  <header>
    <h1>Margalla Paws Rescue</h1>
    <nav class="navbar">
      <a href="#intro" class="active">Home</a>
      <a href="#animals">Adoptable Animals</a>
      <a href="#adopt">Adopt / Volunteer</a>
      <a href="#team">About Us</a>
    </nav>
  </header>

  <main>
    <!-- Home / Intro Section -->
    <section id="intro">
      <h2>Every Animal Deserves a Home</h2>
      <img src="images/hero.jpg" alt="A rescued dog and cat resting together" class="hero-img">
      <p>
        Margalla Paws rescues stray, injured and abandoned animals and helps them
        find loving homes. We provide food, shelter and medical care, and we
        rely on adopters, foster families and volunteers to make it all
        possible. Meet our animals, apply to adopt, or join us as a volunteer.
      </p>
    </section>

    <!-- Adoptable Animals & Visiting Hours Section -->
    <section id="animals">
      <h2>Animals Looking for a Home</h2>

      <table id="animals-table">
        <caption>Current Animals at the Shelter</caption>
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Type</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Bruno</td><td>Dog</td><td>2 years</td><td>Male</td><td class="status-available">Available</td></tr>
          <tr><td>2</td><td>Luna</td><td>Cat</td><td>1 year</td><td>Female</td><td class="status-available">Available</td></tr>
          <tr><td>3</td><td>Coco</td><td>Dog</td><td>4 months</td><td>Female</td><td class="status-adopted">Adopted</td></tr>
          <tr><td>4</td><td>Milo</td><td>Cat</td><td>3 years</td><td>Male</td><td class="status-available">Available</td></tr>
          <tr><td>5</td><td>Daisy</td><td>Rabbit</td><td>1 year</td><td>Female</td><td class="status-treatment">Under Treatment</td></tr>
          <tr><td>6</td><td>Rocky</td><td>Dog</td><td>5 years</td><td>Male</td><td class="status-available">Available</td></tr>
        </tbody>
      </table>

      <h3>Shelter Visiting Hours</h3>

      <table id="hours-table">
        <thead>
          <tr>
            <th>Day</th>
            <th>Opens</th>
            <th>Closes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Monday - Friday</td><td>9:00 AM</td><td>5:00 PM</td></tr>
          <tr><td>Saturday</td><td>10:00 AM</td><td>2:00 PM</td></tr>
          <tr><td>Sunday</td><td colspan="2">Closed</td></tr>
        </tbody>
      </table>
    </section>

    <!-- Adopt / Foster / Volunteer Form Section -->
    <section id="adopt">
      <h2>Adopt, Foster or Volunteer</h2>

      <form id="adoption-form">
        <label for="name">Full Name</label>
        <input type="text" id="name" name="name" placeholder="Enter your name" required>

        <label for="email">Email</label>
        <input type="email" id="email" name="email" placeholder="Enter your email" required>

        <label for="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" placeholder="03XX-XXXXXXX">

        <label for="animal-type">Animal You Are Interested In</label>
        <select id="animal-type" name="animal-type" required>
          <option value="">-- Select --</option>
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
          <option value="rabbit">Rabbit</option>
          <option value="any">Any</option>
        </select>

        <fieldset>
          <legend>I Want To</legend>
          <label><input type="radio" name="interest" value="adopt" checked> Adopt</label>
          <label><input type="radio" name="interest" value="foster"> Foster</label>
          <label><input type="radio" name="interest" value="volunteer"> Volunteer</label>
        </fieldset>

        <label for="message">Tell Us About Yourself</label>
        <textarea id="message" name="message" rows="4" placeholder="Your home, experience with pets, are you able to take care of the respective pet, etc."></textarea>

        <button type="submit">Submit Application</button>
      </form>

      <p id="confirmation-message"></p>
    </section>

    <!-- About Us / Team Section -->
    <section id="team">
      <h2>About Us &amp; Our Team</h2>
      <p>
        Founded as part of our initiative to support animal welfare in Islamabad,
        Margalla Paws Rescue is managed by a dedicated group of students and animal lovers:
      </p>
      <ol>
        <li>Abdul Haleem - 260401038</li>
        <li>Noor Fatima - 260401013</li>
        <li>Shan Muhammad - 260401043</li>
      </ol>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Margalla Paws Rescue | EE-109203 Applications of ICT, Group Project</p>
  </footer>

  <script>
    // Handle navigation active state
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
      });
    });

    // Handle form submission
    const adoptionForm = document.getElementById('adoption-form');
    const confirmationMessage = document.getElementById('confirmation-message');

    adoptionForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const animalType = document.getElementById('animal-type').value;
      const interest = document.querySelector('input[name="interest"]:checked').value;

      confirmationMessage.textContent = `Thank you, ${name}! Your application to ${interest} (${animalType}) has been received. Our team will contact you soon.`;
      confirmationMessage.style.display = 'block';

      adoptionForm.reset();
    });
  </script>
</body>
</html># semester-final-project
