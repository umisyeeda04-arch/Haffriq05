<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Contact Haffriq Elliya bin Abdullah.">
  <title>Contact — Haffriq Elliya</title>
  <link rel="stylesheet" href="style.css">
  <script src="main.js" defer></script>
  <script src="contact.js" defer></script>
</head>
<body>
<div class="page-loader" id="page-loader" role="status" aria-label="Loading page" hidden>
  <span class="loader-mark" aria-hidden="true">H.</span>
  <span class="loader-line" aria-hidden="true"></span>
  <span class="loader-text">LOADING</span>
</div>
  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="haffriq.html">HAFFRIQ<span>.</span></a>
      <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false"><span></span><span></span></button>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="haffriq.html">Home</a><a href="about.html">About</a><a href="perspective.html">Perspective</a><a href="journey.html">Journey</a><a href="interests.html">Interests</a><a href="education.html">Education</a><a href="skills.html">Skills</a><a href="experience.html">Experience</a><a href="achievements.html">Achievements</a><a href="projects.html">Projects</a><a href="contact.html" class="active" aria-current="page">Contact</a>
      </nav>
<button class="music-toggle" id="music-toggle" type="button"
  aria-label="Play music" aria-pressed="false">
  <span aria-hidden="true">▶</span>
</button>

<audio id="site-music" loop preload="metadata">
  <source src="Song.MPEG" type="audio/MP3">
</audio>
    </div>
  </header>

  <main>
    <section class="page-hero"><div class="container"><p class="eyebrow">CONTACT</p><h1>Let’s start<br>a conversation.</h1><p class="page-intro">For opportunities, collaboration or questions, you can reach me using the details below.</p></div></section>
    <section class="section">
      <div class="container contact-layout">
        <div class="contact-details">
          <div><span class="info-label">NAME</span><p>Haffriq Elliya bin Abdullah</p></div>
          <div><span class="info-label">EMAIL</span><p><a href="mailto:haffriqelliya2005@gmail.com">haffriqelliya2005@gmail.com</a></p></div>
          <div><span class="info-label">PHONE</span><p><a href="tel:+601133710277">01133710277</a></p></div>
          <div><span class="info-label">LOCATION</span><p>Miri, Sarawak, Malaysia</p></div>
          <div><span class="info-label">SOCIAL</span><p><a href="https://github.com/haffriqelliya2005-oss" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/haffriq-elliya-abdullah-4aa653404/" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="https://www.instagram.com/haffriq/" target="_blank" rel="noopener noreferrer">Instagram</a></p></div>
        </div>

        <form class="contact-form" id="contact-form">
          <label for="contact-name">Your name
            <input id="contact-name" name="name" type="text" autocomplete="name" required maxlength="100">
          </label>
          <label for="contact-email">Your email
            <input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="200">
          </label>
          <label for="contact-message">Message
            <textarea id="contact-message" name="message" required maxlength="3000"></textarea>
          </label>
          <button class="button button-dark" type="submit">Prepare email <span aria-hidden="true">↗</span></button>
          <p class="form-note">This form opens your email app with a draft. It does not send or store messages on this website.</p>
          <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container footer-inner"><p>© <span id="year"></span> Haffriq Elliya bin Abdullah</p><p>Miri, Sarawak, Malaysia</p><a href="mailto:umisyeeda04@gmail.com">Email me ↗</a></div></footer>
  <button class="back-to-top" type="button" aria-label="Back to top">↑</button>
</body>
</html>