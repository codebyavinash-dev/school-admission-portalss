// ===================================
// SCHOOL OF DREAMWAY
// ADMISSION ENQUIRY FORM
const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const parentName = document.getElementById("parentName").value.trim();
        const studentName = document.getElementById("studentName").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const className = document.getElementById("className").value;
        const branch = document.getElementById("branch").value;

        const schoolNumber = "918789644560";

        // Google Forms background submission
        const googleForm = document.createElement("form");

        googleForm.method = "POST";
        googleForm.action =
            "https://docs.google.com/forms/d/e/1FAIpQLSdJWjXfupajzuyJJY5glLXtWXQnTDL21VNSCTIQq7gRPOFo8w/formResponse";
        googleForm.target = "googleFormFrame";
        googleForm.style.display = "none";

        const fields = {
            "entry.1088278208": parentName,
            "entry.378658666": studentName,
            "entry.181334281": mobile,
            "entry.1794449364": className,
            "entry.474879631": branch
        };

        Object.entries(fields).forEach(([name, value]) => {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = name;
            input.value = value;
            googleForm.appendChild(input);
        });

        let frame = document.getElementById("googleFormFrame");

        if (!frame) {
            frame = document.createElement("iframe");
            frame.name = "googleFormFrame";
            frame.id = "googleFormFrame";
            frame.style.display = "none";
            document.body.appendChild(frame);
        }

        document.body.appendChild(googleForm);
        googleForm.submit();

        // Open WhatsApp with enquiry details
        const message = `
*NEW ADMISSION ENQUIRY*
School of Dreamway

Parent / Guardian: ${parentName}
Student Name: ${studentName}
Mobile Number: ${mobile}
Admission For: ${className}
Preferred Branch: ${branch}

Session: 2027-28
        `;

        const whatsappURL =
            "https://wa.me/" + schoolNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

        googleForm.remove();
    });
}

// ===================================
// MOBILE HAMBURGER MENU
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll("#navLinks a");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navbar.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a navigation link

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}