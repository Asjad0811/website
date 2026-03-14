document.getElementById('homeBtn').addEventListener('click', function() {
    location.reload();
});

document.getElementById('resumeBtn').addEventListener('click', function() {
    document.getElementById('content').innerHTML = `
        <div class="resume-section">
            <h1>My Resume</h1>
            <a href="resume.docx" target="_blank">VIEW PDF</a>
        </div>
    `;
});

document.getElementById('contactBtn').addEventListener('click', function() {
    document.getElementById('content').innerHTML = `
        <div class="contact-section">
            <h1>Contact Me</h1>
            <p>Email: imamasjad77@gmail.com</p>
            <p>Phone: +91 7439582593</p>
            <p>Address: Kolkata , West Bengal</p>
        </div>
    `;
});

document.getElementById('readmore').addEventListener('click', function() {
    document.getElementById('about').innerHTML = `
        <h2>About Me</h2>
        <h3>Hello! I'm Asjad Imam, Hi my name is Asjad Imam. I am currently persuing B. tech in Electronics and Communication Engineering from RCC Institute of Information Technology.I am a aspiring web developer with a strong interest in building modern and functional websites. I enjoy learning how the web works, especially backend development using Python and Flask, along with database concepts and frontend technologies like HTML , CSS , JAVASCRIPT and REACT js. I like solving programming problems, experimenting with new ideas, and turning concepts into working applications. My goal is to continuously improve my technical skills and create efficient, user-friendly web applications while growing as a developer.
</h3>
    `;
});

document.getElementById('linkedinBtn').addEventListener('click', function() {
    window.open('https://www.linkedin.com/in/asjad-imam-3369472a7/', '_blank');
});
function toggleMenu(){
    document.getElementById("menu").classList.toggle("show");
}